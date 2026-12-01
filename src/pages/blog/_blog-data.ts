interface BlogArticle {
  slug: string;
  title: string;
  /** Title tag (< 60); si falta, el render usa `${title} | Furgonetas Alicante`. */
  metaTitle?: string;
  excerpt: string;
  category: string;
  date: string;
  content: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'mudanzas-alicante-guia-barrios',
    title: 'Cómo organizar una mudanza en Alicante por barrios',
    metaTitle: 'Cómo organizar una mudanza en Alicante por barrios',
    excerpt: 'Qué furgoneta necesitas según tu barrio de Alicante, los permisos municipales que casi nadie conoce y trucos para cargar y aparcar sin sustos.',
    category: 'mudanzas',
    date: '2026-07-20',
    content: `<p>Alicante no es una ciudad homogénea: un piso en el Casco Antiguo no se muda igual que un chalet en el Cabo de las Huertas. Calles estrechas, zonas peatonales, cuestas y urbanizaciones con normas propias cambian por completo la logística. Esta guía te ayuda a elegir la furgoneta adecuada, a planificar tu mudanza barrio por barrio y a evitar los trámites municipales que casi nadie te cuenta.</p>

<h2>Lo primero: qué furgoneta necesitas</h2>
<p>Antes de mirar el barrio, mira el volumen. Como regla rápida:</p>
<ul>
<li><strong>Furgoneta pequeña (3-4 m³ · 35 €/día)</strong>: estudios, habitaciones sueltas, traslados puntuales.</li>
<li><strong>Furgoneta mediana (6-7 m³ · 45 €/día)</strong>: pisos de 2-3 habitaciones. La más pedida.</li>
<li><strong>Furgoneta grande (8-10 m³ · 55 €/día)</strong>: pisos grandes (3-4 habitaciones), cargas voluminosas.</li>
<li><strong>Furgoneta extra grande (12-15 m³ · 65 €/día)</strong>: chalets, trasteros completos, uso profesional.</li>
</ul>
<p>Todas se conducen con <strong>carnet B</strong>: son vehículos de menos de 3.500 kg, así que no necesitas ningún permiso especial. Si tienes dudas de medidas o capacidad, mira las fichas de <a href="/furgoneta-pequeña-alicante/">furgoneta pequeña</a>, <a href="/furgoneta-mediana-alicante/">mediana</a>, <a href="/furgoneta-grande-alicante/">grande</a> y <a href="/furgoneta-extra-grande-alicante/">extra grande</a>.</p>

<h2>Los barrios de Alicante, uno a uno</h2>

<h3>Casco Antiguo y Santa Cruz</h3>
<p>Es la zona más complicada de la ciudad: calles peatonales, escalonadas y muy estrechas, donde un vehículo grande directamente no entra. Además, el Casco Antiguo es el <strong>Anillo I de la Zona de Bajas Emisiones (ZBE)</strong> y tiene <strong>acceso restringido</strong> a residentes y vehículos autorizados. <strong>Recomendación: furgoneta pequeña</strong>, y cuenta con llevar los muebles a mano desde el punto más cercano. Abajo te explico cómo gestionar el acceso.</p>

<h3>Centro y Ensanche</h3>
<p>Avenidas amplias (Maisonnave, Alfonso X el Sabio) pero con mucho tráfico y con trámites de estacionamiento. La mayoría de portales tienen carga y descarga cerca, aunque caer en hora punta es una trampa. <strong>Recomendación: furgoneta mediana</strong> para pisos de 2-3 habitaciones. <strong>Consejo:</strong> evita la primera hora de la mañana y la primera de la tarde.</p>

<h3>Benalúa y Carolinas</h3>
<p>Barrios residenciales con calles de ancho medio y edificios de varias plantas. En Carolinas y la zona norte hay cuestas suaves y bastante coche aparcado, así que reserva hueco o madruga. <strong>Recomendación: mediana</strong>; si el piso es grande, la <a href="/furgoneta-grande-alicante/">grande</a>.</p>

<h3>Babel, La Florida y San Blas</h3>
<p>Zona residencial e industrial con calles amplias y acceso cómodo desde la A-70 y la V-31. Aquí maniobrar con un vehículo grande no es problema. <strong>Recomendación: grande o extra grande</strong>, sobre todo si mueves mercancía, palés o un trastero completo.</p>

<h3>Playa de San Juan y PAU 5</h3>
<p>La zona más agradecida para una mudanza: avenidas anchas, garajes comunitarios y ascensores modernos. Ojo con una cosa: muchas comunidades tienen <strong>normas internas</strong> (horarios permitidos, reserva de ascensor, protección de zonas comunes). Avisa a la comunidad antes. <strong>Recomendación: mediana o grande</strong> según el volumen. Para esta zona tenemos <a href="/alquiler-furgonetas-san-juan-alicante/">página específica de alquiler de furgonetas en San Juan de Alicante</a>.</p>

<h3>Cabo de las Huertas</h3>
<p>Viviendas amplias y de alto valor, con accesos correctos pero volúmenes grandes de mobiliario. Aquí importa más proteger bien los muebles que el tamaño del vehículo. <strong>Recomendación: grande o extra grande</strong>, con especial cuidado en el embalaje.</p>

<h3>Zona norte: Virgen del Remedio, Juan XXIII, Garbinet</h3>
<p>Calles con pendiente y tráfico denso. Ojo al cargar en cuesta: calza las ruedas y reparte bien el peso. <strong>Recomendación: pequeña o mediana</strong>; evita la extra grande salvo que la calle sea llana y amplia.</p>

<h2>Aparcar y cargar: la parte que casi nadie te cuenta</h2>
<p>Aquí está la mayor parte de los disgustos. En Alicante, <strong>ocupar la vía pública para una mudanza requiere autorización municipal</strong>. Según el Ayuntamiento de Alicante, los plazos para pedirla son:</p>
<ul>
<li><strong>5 días hábiles</strong> si ocupas una zona de estacionamiento, ORA o carga y descarga.</li>
<li><strong>10 días hábiles</strong> si afectas una zona peatonal.</li>
</ul>
<p>Las señales de "prohibido estacionar" se colocan <strong>48 horas antes</strong> y una ocupación por mudanza no puede superar las <strong>48 horas</strong>. El trámite se pide online, con certificado digital o Cl@ve. Y el día de la mudanza:</p>
<ul>
<li>En las <strong>plazas de carga y descarga</strong>, el tiempo máximo es de <strong>30 minutos</strong>. Se saca un <strong>tique gratuito</strong> en el parquímetro y solo pueden usarlas vehículos de mercancías, comerciales, de mudanzas y similares.</li>
<li>Las mercancías <strong>no se dejan en el suelo</strong>: se trasladan directamente del inmueble al vehículo y viceversa.</li>
<li>En <strong>zonas peatonales</strong>, los vehículos de mercancías autorizados son de categoría <strong>N1, hasta 3.500 kg</strong> — justo el tipo de furgoneta que alquilamos.</li>
</ul>

<h2>Casco Antiguo: cómo hacerlo sin sustos</h2>
<p>El Casco Antiguo está en una <strong>zona de acceso restringido</strong> para residentes y vehículos autorizados. Si no eres residente, puedes solicitar un <strong>acceso puntual</strong> para cargar y descargar, pero conviene gestionarlo con antelación. El resto de la ciudad —el Anillo II (Centro Tradicional) y el Anillo III (Gran Vía)— <strong>no tiene restricciones de acceso</strong> en la fase actual de la ZBE. <strong>Plan realista:</strong> furgo pequeña, aparcar lo más cerca que te dejen y hacer el último tramo a mano o con ayuda.</p>

<h2>Checklist del día de la mudanza</h2>
<ul>
<li>Reserva la furgoneta con margen (y el permiso municipal, si lo necesitas).</li>
<li>Avisa a la comunidad y reserva el ascensor si lo vas a usar.</li>
<li>Mide sofá, nevera y armarios antes de cerrarlos: que pasen por puertas y escaleras.</li>
<li>Etiqueta las cajas por estancias y marca las frágiles.</li>
<li>Lleva material: mantas, cinta, cuerdas y guantes.</li>
<li>Comprueba neumáticos y combustible antes de salir.</li>
</ul>

<h2>Cómo cargar la furgoneta sin romper nada</h2>
<ul>
<li><strong>Peso abajo, ligero arriba</strong>: lo más pesado pegado al suelo y bien repartido.</li>
<li><strong>Nada suelto</strong>: todo amarrado o encajado, para que no golpee en una frenada.</li>
<li><strong>Protege lo frágil</strong>: entre mantas y cajas, nunca pegado a la chapa.</li>
<li>Deja hueco al fondo para lo que descargues primero.</li>
</ul>

<h2>Errores comunes</h2>
<ul>
<li>Subestimar el número de viajes: mide el volumen, no improvises.</li>
<li>No reservar hueco para la furgoneta y perder media mañana aparcando.</li>
<li>Mudarse durante las <strong>Hogueras de San Juan (20-24 de junio)</strong>: el centro se corta y la movilidad es casi nula.</li>
<li>Ignorar la humedad del litoral: si guardas cosas, usa materiales transpirables.</li>
</ul>

<h2>Preguntas frecuentes</h2>
<h3>¿Necesito permiso del Ayuntamiento para una mudanza?</h3>
<p>Solo si vas a ocupar la vía pública (reservar aparcamiento, cortar un carril o usar una zona peatonal). Si aparcas en un sitio normal y no reservas espacio, no hace falta. Para reservar, la antelación es de 5 días hábiles (zona de aparcamiento) o 10 (peatonal).</p>
<h3>¿Cuánto tiempo puedo estar en una plaza de carga y descarga?</h3>
<p>Máximo <strong>30 minutos</strong>, con el tique gratuito del parquímetro.</p>
<h3>¿Puedo meter una furgoneta grande en el centro?</h3>
<p>En el Casco Antiguo, no: usa la pequeña. En el resto del centro y el Ensanche, una mediana o grande circula sin problema, aunque aparcar puede costar.</p>
<h3>¿Qué furgoneta necesito para una mudanza?</h3>
<p>Estudio o habitación: pequeña. Piso de 2-3 habitaciones: mediana. Piso grande o trastero: grande. Chalet: extra grande. Si dudas, <a href="/blog/alquiler-furgonetas-alicante-guia-completa/">aquí tienes la guía completa de alquiler</a>.</p>

<h2>Consejo final</h2>
<p>Elige barrio, mide el volumen y reserva hueco: con esas tres cosas, una mudanza en Alicante deja de ser un problema. Todos nuestros alquileres incluyen seguro a todo riesgo, asistencia 24h y 200 km diarios, con opción de <a href="/alquiler-furgonetas-por-horas-alicante/">alquiler por horas</a> para traslados cortos. Si vas a organizar una mudanza completa, en la página de <a href="/furgonetas-mudanzas-alicante/">furgonetas para mudanzas en Alicante</a> tienes la flota entera y el checklist de carga. Si no sabes qué furgoneta encaja con tu zona, pregúntanos: conocemos cada rincón de Alicante.</p>`,
  },
  {
    slug: 'alquiler-furgonetas-alicante-guia-completa',
    title: 'Cómo alquilar una furgoneta en Alicante: requisitos y precios',
    metaTitle: 'Cómo alquilar furgoneta en Alicante: requisitos y precios',
    excerpt: 'Todo lo que necesitas saber antes de alquilar una furgoneta en Alicante. Documentación, precios, seguros y consejos prácticos.',
    category: 'guia',
    date: '2026-07-10',
    content: `<p>Alquilar una furgoneta en Alicante es más fácil de lo que parece, pero hay detalles importantes que conviene conocer antes de reservar. Si buscas directamente el <a href="/">alquiler de furgonetas en Alicante</a> con precios y flota, eso está en la portada. Esta guía cubre todo lo demás: desde la documentación necesaria hasta los precios reales y los trucos que te ahorrarán dinero.</p>

<h2>¿Qué documentación necesito?</h2>
<p>Solo tres cosas: <strong>permiso de conducir B</strong> (el estándar, todos nuestros vehículos están por debajo de 3.500 kg), <strong>DNI o pasaporte</strong> en vigor, y una <strong>tarjeta de crédito o débito</strong> a tu nombre para la fianza. El permiso debe tener al menos 2 años de antigüedad. Si tienes un permiso extranjero (UE), también es válido sin necesidad de traducción.</p>

<h2>Precios reales: ¿cuánto cuesta alquilar una furgoneta en Alicante?</h2>
<p>Nuestros precios son transparentes, sin costes ocultos:</p>
<ul>
<li><strong>Furgoneta pequeña (3-4m³)</strong>: 35€/día. Ideal para pisos pequeños o traslados puntuales.</li>
<li><strong>Furgoneta mediana (6-7m³)</strong>: 45€/día. La más popular para mudanzas de 2-3 habitaciones.</li>
<li><strong>Furgoneta grande (8-10m³)</strong>: 55€/día. Para pisos grandes y transporte profesional.</li>
<li><strong>Extra grande (12-15m³)</strong>: 65€/día. Máxima capacidad para chalets y uso industrial.</li>
</ul>
<p>Todos los precios incluyen: seguro a todo riesgo con franquicia, asistencia en carretera 24h, 200 km diarios y revisión técnica pre-alquiler. No cobramos suplementos ocultos ni tasas de limpieza.</p>

<h2>¿Qué incluye el seguro?</h2>
<p>Seguro a todo riesgo con franquicia variable según el vehículo (desde 300€ en la mediana hasta 500€ en la extra grande). Cubre daños propios, robo, incendio y responsabilidad civil frente a terceros. Si quieres reducir la franquicia a 0€, consúltanos por la cobertura adicional.</p>

<h2>¿Hay límite de kilómetros?</h2>
<p>200 km diarios incluidos en el precio base. Si necesitas más, ofrecemos paquetes adicionales: 100 km extra desde 10€, o tarifa plana sin límite de kilómetros para alquileres de larga duración. La mayoría de mudanzas dentro de Alicante y provincia no superan los 150 km diarios.</p>

<h2>Consejos para ahorrar en tu alquiler</h2>
<p>Reserva entre semana (lunes a jueves), los precios son más bajos y hay más disponibilidad. Si puedes, evita los fines de semana de verano (junio-septiembre), que es temporada alta de mudanzas. Alquila por días completos en vez de por horas si la mudanza va a llevar más de 4 horas: el precio por día es más económico proporcionalmente.</p>

<h2>¿Puedo alquilar por horas?</h2>
<p>Sí, alquiler mínimo de 4 horas. Ideal para traslados puntuales, recoger muebles de tienda o llevar material a la obra. El precio por hora es proporcional al precio diario más un pequeño suplemento. Consúltanos para presupuesto personalizado.</p>`,
  },
  {
    slug: 'cobertura-alicante-provincia',
    title: 'Zonas de cobertura en Alicante y provincia',
    metaTitle: 'Zonas de cobertura en Alicante y provincia',
    excerpt: 'Damos servicio en toda la provincia de Alicante. Desde Elche hasta Dénia.',
    category: 'cobertura',
    date: '2026-07-05',
    content: `<p>Nuestro servicio de alquiler de furgonetas cubre toda la provincia de Alicante. Desde la capital hasta las localidades más alejadas de la costa y el interior. Estas son las zonas donde más servicios realizamos cada mes.</p>

<h2>Alicante capital y área metropolitana</h2>
<p>La zona de mayor demanda. Cubrimos todos los barrios de la capital más las localidades del área metropolitana: <strong>San Vicente del Raspeig, Sant Joan d'Alacant, El Campello y Mutxamel</strong>. Para el norte costero tienes las páginas de <a href="/alquiler-furgonetas-san-juan-alicante/">furgonetas en San Juan de Alicante</a> y <a href="/alquiler-furgonetas-san-vicente/">alquiler de furgonetas en San Vicente del Raspeig</a>. La mayoría de servicios son mudanzas de pisos y traslado de muebles, con trayectos cortos de menos de 20 km. La furgoneta pequeña y mediana son las más solicitadas aquí por la facilidad de moverse entre estas localidades conectadas.</p>

<h2>Elche y comarca del Bajo Vinalopó</h2>
<p>Segunda zona en volumen de servicios. <strong>Elche, Santa Pola, Crevillent</strong> y alrededores concentran muchas mudanzas de viviendas unifamiliares y traslados comerciales. La furgoneta mediana y grande son las protagonistas aquí. Elche tiene buenos accesos desde la A-70 y la circunvalación, lo que facilita las mudanzas entre pedanías.</p>

<h2>Marina Alta: Benidorm, Altea, Dénia</h2>
<p>Zona turística por excelencia. Mucha demanda estacional (mayo-octubre) de traslados a segundas residencias. Los trayectos suelen ser más largos (40-80 km desde Alicante capital), por lo que recomendamos la furgoneta grande o extra grande con más kilómetros incluidos para amortizar el desplazamiento. <strong>Benidorm, Altea, Calpe y Dénia</strong> son las localidades más frecuentes.</p>

<h2>Interior: Alcoy, Villena, Elda</h2>
<p>Zona industrial con mucha demanda de transporte de mercancías y maquinaria ligera. Los trayectos desde Alicante capital son de 40-60 km por la A-31. La furgoneta grande con kit de amarre profesional es la más práctica para estas rutas. <strong>Elda, Petrer, Villena y Alcoy</strong> concentran la mayoría de servicios industriales.</p>

<h2>Vega Baja: Torrevieja, Orihuela</h2>
<p>La zona sur de la provincia tiene demanda creciente, especialmente en <strong>Torrevieja, Orihuela Costa y Guardamar</strong>. Muchas mudanzas de residentes internacionales y traslados de mobiliario de apartamentos turísticos. Recomendamos reservar con antelación para esta zona, especialmente en temporada alta.</p>`,
  },
];
