import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Contrato JSON-LD sobre el build (npm test = astro build && vitest run).
 *
 * Corte GSC #0 (30-nov): la inspección de /furgoneta-extra-grande-alicante/
 * daba FAIL con Products sin image y BreadcrumbList con ítems sin name. Los
 * fixes quedaron en producción (a58bf90 imagen+url del catálogo, f938653
 * offers). Este contrato impide la regresión, con el patrón del fleet
 * (seo-contract de COR, PR #28).
 */
const distDir = path.resolve('dist');

function htmlPages(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlPages(full);
    return entry.name === 'index.html' ? [full] : [];
  });
}

interface SchemaObject {
  '@type'?: unknown;
  [key: string]: unknown;
}

function isSchemaObject(value: unknown): value is SchemaObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Objetos con el @type dado (o incluido en un @type array), en profundidad. */
function collectByType(node: unknown, type: string, out: SchemaObject[] = []): SchemaObject[] {
  if (Array.isArray(node)) {
    for (const child of node) collectByType(child, type, out);
    return out;
  }
  if (!isSchemaObject(node)) return out;
  const nodeType = node['@type'];
  const matches = nodeType === type || (Array.isArray(nodeType) && nodeType.includes(type));
  if (matches) out.push(node);
  for (const value of Object.values(node)) collectByType(value, type, out);
  return out;
}

function jsonLdBlocks(html: string): unknown[] {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
}

/** image válido: string no vacía o array con alguna string no vacía. */
function hasImage(product: SchemaObject): boolean {
  const image = product['image'];
  if (typeof image === 'string') return image.trim() !== '';
  if (Array.isArray(image)) {
    return image.some((entry) => typeof entry === 'string' && entry.trim() !== '');
  }
  return false;
}

/** Products sin image, con su name como identificación del fallo. */
function productsWithoutImage(html: string): string[] {
  const broken: string[] = [];
  for (const block of jsonLdBlocks(html)) {
    for (const product of collectByType(block, 'Product')) {
      if (!hasImage(product)) broken.push(String(product['name'] ?? '(sin nombre)'));
    }
  }
  return broken;
}

/** Ítems de BreadcrumbList sin name, identificados por su position. */
function breadcrumbItemsWithoutName(html: string): string[] {
  const broken: string[] = [];
  for (const block of jsonLdBlocks(html)) {
    for (const breadcrumb of collectByType(block, 'BreadcrumbList')) {
      const items = breadcrumb['itemListElement'];
      if (!Array.isArray(items)) continue;
      for (const item of items) {
        const name = isSchemaObject(item) ? item['name'] : undefined;
        if (typeof name !== 'string' || name.trim() === '') {
          const position = isSchemaObject(item) ? item['position'] : undefined;
          broken.push(String(position ?? '?'));
        }
      }
    }
  }
  return broken;
}

const pages = htmlPages(distDir);

describe('Contrato JSON-LD del build', () => {
  it('encuentra las páginas del build', () => {
    expect(pages.length).toBeGreaterThan(5);
  });

  it.each(pages.map((file) => [path.relative(distDir, file), file]))(
    'Products con image en %s',
    (_rel, file) => {
      const html = fs.readFileSync(file, 'utf-8');
      expect(productsWithoutImage(html)).toEqual([]);
    },
  );

  it.each(pages.map((file) => [path.relative(distDir, file), file]))(
    'breadcrumbs con name en %s',
    (_rel, file) => {
      const html = fs.readFileSync(file, 'utf-8');
      expect(breadcrumbItemsWithoutName(html)).toEqual([]);
    },
  );

  it('el detector marca un Product sin image (demo del contrato)', () => {
    const html = `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Furgoneta sin foto',
    })}</script>`;
    expect(productsWithoutImage(html)).toEqual(['Furgoneta sin foto']);
  });

  it('el detector marca un breadcrumb sin name (demo del contrato)', () => {
    const html = `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://example.com/' },
        { '@type': 'ListItem', position: 2, item: 'https://example.com/ficha/' },
      ],
    })}</script>`;
    expect(breadcrumbItemsWithoutName(html)).toEqual(['2']);
  });
});
