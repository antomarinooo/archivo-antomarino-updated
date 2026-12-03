pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const loadedDynamicFonts = new Set();
const videoPosterCache = new Map();

function buildExtendaVariants() {
  const scales = [
    { code: '10', name: 'Pica' },
    { code: '15', name: 'Nano' },
    { code: '20', name: 'Micro' },
    { code: '30', name: 'Deca' },
    { code: '40', name: 'Hecto' },
    { code: '50', name: 'Mega' },
    { code: '60', name: 'Giga' },
    { code: '70', name: 'Tera' },
    { code: '80', name: 'Peta' },
    { code: '90', name: 'Exa' },
    { code: '100', name: 'Yotta' },
  ];
  const styles = [
    { suffix: '', label: 'Regular' },
    { suffix: '-Italic', label: 'Italic', fontStyle: 'italic' },
    { suffix: '-Backslant', label: 'Backslant', fontStyle: 'oblique' },
  ];
  const prefixes = [
    { code: '', label: '' },
    { code: 'XS-', label: 'XS ' },
  ];

  const variants = [
    { label: 'Variable', family: 'Extenda Variable' },
    { label: 'Extendable', family: 'Extenda Dynamic Extendable', source: 'assets/fonts/extenda/Extendable-TRIAL.ttf' },
  ];

  scales.forEach((scale) => {
    styles.forEach((style) => {
      prefixes.forEach((prefix) => {
        const familyToken = `${prefix.code}${scale.code}-${scale.name}${style.suffix}`;
        variants.push({
          label: `${prefix.label}${scale.name} ${style.label}`.trim(),
          family: `Extenda Dynamic ${familyToken}`,
          source: `assets/fonts/extenda/Extenda-${familyToken}-TRIAL.ttf`,
          fontStyle: style.fontStyle || 'normal',
        });
      });
    });
  });

  return variants;
}

function buildSequentialGallery(basePath, prefix, total, captionPrefix) {
  return Array.from({ length: total }, (_, index) => {
    const number = index + 1;
    return {
      src: encodeURI(`${basePath}/${prefix}-${number}.jpg`),
      caption: `${captionPrefix} ${number}`,
    };
  });
}
/* ════════════════════════════════════════════════════
   DATOS — Editá aquí para agregar o cambiar proyectos
   ════════════════════════════════════════════════════ */
const PROJECTS = [
  {
    id: 'p1',
    number: '02',
    title: 'Identidad Visual Perro Caliente',
    subject: 'Taller Gráfico I',
    icon: '🗄️',
    archived: true,
    year: '2026',
    parte: 'Etapa 1: Investigación · Etapa 2: Construcción de marca',
    tags: ['investigación', 'identidad de marca', 'branding', 'perro caliente'],
    description: 'Investigación histórica, cultural y visual sobre el perro caliente como objeto de diseño. Incluye antecedentes históricos de la salchicha, análisis de variedades latinoamericanas, estudio de referentes gráficos, estado del arte de marcas existentes y propuesta de diseño.\n\nDocentes:\nAndrea Torres, Ignacia Santillán\nTaller Gráfico I\nMarzo de 2026.',
    cover: 'assets/proyectos/rebalse/img/perritoschao-1.jpg',

    text: `
## Sobre el proyecto

Esta investigación aborda el **perro caliente como objeto de diseño de identidad de marca**, explorando su historia, sus variaciones culturales en Latinoamérica y el panorama visual de marcas existentes.

El trabajo está dividido en tres secciones principales que conforman la lámina.

    `,

    timeline: [
      { title: 'Investigación histórica', desc: 'Rastreo del origen de la salchicha desde la Antigua Grecia hasta su llegada a América. Fuentes documentales y académicas.' },
      { title: 'Análisis de variantes latinoamericanas', desc: 'Estudio comparativo del perro caliente en Venezuela, Chile, Argentina/Uruguay y Colombia.' },
      { title: 'Selección de base cultural', desc: 'Decisión de centrar la identidad en el perro caliente latinoamericano por su riqueza narrativa y filosfía "con todo".' },
      { title: 'Estado del arte — Norteamérica', desc: 'Análisis visual de marcas: Nathan\'s Famous, Oscar Mayer, Ball Park, Pink\'s Hot Dogs.' },
      { title: 'Estado del arte — Latinoamérica', desc: 'Análisis de Chori (AR), Perritos Chao (CL), Rulo (VE) y referentes gráficos de food branding contemporáneo.' },
      { title: 'Diagramación de lámina en Illustrator', desc: 'Síntesis visual de toda la investigación en 3 láminas A3.' },
    ],

    gallery: [
      { src: 'assets/proyectos/rebalse/img/img-sabro.png', caption: 'Sabro brand identity — sistema gráfico con color oscuro de fondo (Pixel Picasso Studio, 2025)' },
      { src: 'assets/proyectos/rebalse/img/img-pizzino.png', caption: 'Pizzino — letras como personajes, stickers como sistema' },
      { src: 'assets/proyectos/rebalse/img/img-bigchill.png', caption: 'Big Chill — referencia visual' },
      { src: 'assets/proyectos/rebalse/img/barrio-italia.jpg', caption: 'Barrio Italia — Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/barrio-italia-1.jpg', caption: 'Barrio Italia — Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/barrio-italia-2.jpg', caption: 'Barrio Italia — Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/barrio-italia-4.jpg', caption: 'Barrio Italia — Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/barrio-italia-3.jpg', caption: 'Barrio Italia — Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/barrio-italia-5.jpg', caption: 'Barrio Italia — Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-1.jpg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-4.jpg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-5.jpg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-6.jpg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-8.jpg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-13.jpg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-14.jpg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-19.jpeg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-20.jpeg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-21.jpeg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-22.jpeg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-23.jpeg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
      { src: 'assets/proyectos/rebalse/img/mut-24.jpeg', caption: 'Mercado Urbano Tobalaba - Autoría propia, 2026' },
    ],

    videos: [],

    pdfs: [
      {
        src: 'assets/proyectos/rebalse/pdf/c1-lamina-investigacion-taller-grafico-i-antonia-cajigal-copy.pdf',
        label: 'Lámina Investigación Identidad de Marca · Perro Caliente',
        description: '3 láminas A3 · Illustrator · Taller Gráfico I'
      },
    ],

    downloads: [
      { name: 'Lámina investigación', desc: 'PDF · 3 láminas A3', url: 'assets/proyectos/rebalse/pdf/c1-lamina-investigacion-taller-grafico-i-antonia-cajigal-copy.pdf', ext: 'PDF', size: '' },
      { name: 'Etapa 2 · Investigación completa actualizada', desc: 'PDF · investigación completa actualizada', url: 'assets/proyectos/rebalse/pdf/L1-INVESTIGACION_CAJIGAL_ANTONIA.pdf', ext: 'PDF', size: '' },
      { name: 'Etapa 2 · Investigación compactada + construcción de marca', desc: 'PDF · lámina vertical', url: 'assets/proyectos/rebalse/pdf/L2-3-INVESTIGACION_CAJIGAL_ANTONIA.pdf', ext: 'PDF', size: '' },
      { name: 'Etapa 2 · Bocetos y apuntes', desc: 'PDF · proceso y exploraciones', url: 'assets/proyectos/rebalse/pdf/bocetos y apuntes.pdf', ext: 'PDF', size: '' },
    ],

    notes: `
**Herramientas:** Adobe Illustrator CC 2025

**Formato de entrega:** PDF · 3 láminas doble carta (420 × 297 mm)

**Metodología:** La investigación combina fuentes historiográficas, gastronómicas, periodísticas y referencias de diseño contemporáneo. El análisis del estado del arte se realizó sobre marcas activas durante 2024–2025 en Behance, Instagram y sitios oficiales.

    `,

    stage1: {
      title: 'Etapa 1: Investigación',
      description: 'Levantamiento histórico, cultural y visual del perro caliente para definir fundamentos conceptuales, referentes de marca y criterios estratégicos de diseño.'
    },

    stage2: {
      title: 'Etapa 2: Construcción de marca',
      description: `
En esta etapa se desarrolló la **formalización técnica de la investigación** y la **construcción inicial del sistema de identidad**, trabajando en **Affinity Studio** (Publisher + Designer).

Se estructuraron **dos láminas doble carta en formato vertical** para ordenar jerarquías de información, narrativa visual y criterios de síntesis gráfica.

### Procesos técnicos aplicados

- Definición de conceptos e ideación
- Lluvia de ideas y selección de naming
- Construcción de paleta CMYK
- Selección tipográfica display + sans serif
- Sistema de formas y geometría
- Integración fotografía e ilustración
- Sistema de stickers y elementos gráficos
- Copywriting y brand voice
      `,
      pdfs: [
        {
          src: 'assets/proyectos/rebalse/pdf/L1-INVESTIGACION_CAJIGAL_ANTONIA.pdf',
          label: 'Lámina de investigación completa actualizada',
          description: 'PDF de investigación completa actualizada · Affinity Studio'
        },
        {
          src: 'assets/proyectos/rebalse/pdf/L2-3-INVESTIGACION_CAJIGAL_ANTONIA.pdf',
          label: 'Lámina de investigación compactada y construcción de marca',
          description: 'PDF de lámina vertical compacta · Affinity Studio'
        },
        {
          src: 'assets/proyectos/rebalse/pdf/bocetos y apuntes.pdf',
          label: 'Bocetos y apuntes',
          description: 'PDF de proceso, bocetos y notas de desarrollo'
        },
      ],
    },

    typography: {
      title: 'Visualizador de tipografías',
      sample: 'REBALSE',
      fonts: [
        {
          name: 'Extenda',
          family: 'Extenda Trial',
          source: 'Zetafonts',
          style: '68 variantes',
          license: 'Free for personal use',
          usage: 'Títulos, logotipo y acentos de marca',
          variants: buildExtendaVariants(),
        },
        {
          name: 'Poppins',
          family: 'Poppins',
          source: 'Google Fonts',
          style: '18 variantes',
          license: 'Open source license',
          usage: 'Textos corridos, subtítulos y UI',
          variants: [
            { label: 'Thin 100', family: 'Poppins', weight: 100 },
            { label: 'ExtraLight 200', family: 'Poppins', weight: 200 },
            { label: 'Light 300', family: 'Poppins', weight: 300 },
            { label: 'Regular 400', family: 'Poppins', weight: 400 },
            { label: 'Medium 500', family: 'Poppins', weight: 500 },
            { label: 'SemiBold 600', family: 'Poppins', weight: 600 },
            { label: 'Bold 700', family: 'Poppins', weight: 700 },
            { label: 'ExtraBold 800', family: 'Poppins', weight: 800 },
            { label: 'Black 900', family: 'Poppins', weight: 900 },
            { label: 'Thin 100 Italic', family: 'Poppins', weight: 100, fontStyle: 'italic' },
            { label: 'ExtraLight 200 Italic', family: 'Poppins', weight: 200, fontStyle: 'italic' },
            { label: 'Light 300 Italic', family: 'Poppins', weight: 300, fontStyle: 'italic' },
            { label: 'Regular 400 Italic', family: 'Poppins', weight: 400, fontStyle: 'italic' },
            { label: 'Medium 500 Italic', family: 'Poppins', weight: 500, fontStyle: 'italic' },
            { label: 'SemiBold 600 Italic', family: 'Poppins', weight: 600, fontStyle: 'italic' },
            { label: 'Bold 700 Italic', family: 'Poppins', weight: 700, fontStyle: 'italic' },
            { label: 'ExtraBold 800 Italic', family: 'Poppins', weight: 800, fontStyle: 'italic' },
            { label: 'Black 900 Italic', family: 'Poppins', weight: 900, fontStyle: 'italic' },
          ],
        },
      ],
    },

    references: [
  { text: 'Apitz, C. (2024). Filippo Costa, un ícono de la Cultura Urbana de Caracas.', url: 'https://carlosapitz.com/filippo-costa/' },
  { text: 'BBC Mundo. (2019). El sorprendente origen del hot dog.', url: 'https://www.bbc.com/mundo/vert-tra-49067202' },
  { text: 'Behance / Pixel Picasso Studio. (2025). Sabro brand identity.', url: 'https://www.behance.net/gallery/238949703/Sabro-Brand-Identity-Food-Branding' },
  { text: 'Behance / Taqwah. (2025). Chompo visual identity.', url: 'https://www.behance.net/gallery/239242725/Chompo-Visual-Identity-Business-Solution' },
  { text: 'Behance / Yassine. (2025). GRUB retro inspired restaurant branding.', url: 'https://www.behance.net/gallery/229056079/GRUB-Retro-Inspired-Restaurant-Branding' },
  { text: 'Bioilustraciones. (s.f.). Bioilustraciones [Instagram].', url: 'https://www.instagram.com/bioilustraciones.cl/' },
  { text: 'Bosque Chileno. (s.f.). Novedades.', url: 'https://bosquechileno.cl/collections/novedades' },
  { text: 'Castro, J. (2007). Puesto callejero de asquerositos [Fotografía].', url: 'https://www.flickr.com/photos/cibergaita/2058298398/in/photostream/' },
  { text: 'Chile es Tuyo. (s.f.). Flora endémica de Chile: nuestra propia naturaleza.', url: 'https://chileestuyo.cl/flora-endemica-de-chile-nuestra-propia-naturaleza/' },
  { text: 'Chile Travel. (2023). Completo o "hotdog" chileno: uno de los platos más queridos en el país.', url: 'https://www.chile.travel/diario-de-viajes/completo-hotdog-chileno-uno-de-los-platos-mas-queridos-de-chile/' },
  { text: 'Chori. (2020). Chori brand identity [Facebook].', url: 'https://web.facebook.com/chorithames/' },
  { text: 'ComaBeba. (s.f.). Chori Buenos Aires.', url: 'https://comabeba.com/argentina/es/chori-buenos-aires/' },
  { text: 'El Colombiano. (s.f.). Perros calientes en Medellín: sin salchicha, con chorizo, mariscos y solomo.', url: 'https://www.elcolombiano.com/tendencias/perros-calientes-en-medellin-sin-salchica-con-chorizo-mariscos-y-solomo-KC24370138' },
  { text: 'El Tiempo. (2022). El maravilloso encanto del perro caliente colombiano.', url: 'https://www.eltiempo.com/cultura/gastronomia/hot-dogs-el-maravilloso-encanto-de-los-perros-calientes-colombianos-706278' },
  { text: 'EcoCamp Patagonia. (s.f.). Flora nativa de la Patagonia.', url: 'https://www.ecocamp.travel/es/flora-nativa-de-la-patagonia' },
  { text: 'Food Republic. (2023). 40 ways the world makes awesome hot dogs (ilustraciones de M. Houston).', url: 'https://www.foodrepublic.com/2015/05/19/40-ways-the-world-makes-awesome-hot-dogs/' },
  { text: 'FSIS / USDA. (2020). Sausage operations [PDF].', url: 'https://www.fsis.usda.gov/sites/default/files/media_file/2021-03/FPLIC_4a_Sausage_Operations.pdf' },
  { text: 'Gastronoming. (s.f.). Asquerositos: la versión venezolana de unos perritos calientes al completo.', url: 'https://www.gastronoming.com/asquerositos-la-version-venezolana-de-unos-perritos-calientes-al-completo/' },
  { text: 'Gibbs, A. (s.f.). El perro caliente y su historia en un viaje de siete sabores.', url: 'https://adrianagibbs.com/300-2/' },
  { text: 'Goldbelly. (s.f.). Pink\'s hot dogs chili cheese hot dog kit.', url: 'https://www.goldbelly.com/restaurants/pinks-hot-dogs/chili-cheese-hot-dog-kit-12-pack' },
  { text: 'History Cooperative. (2022). Why are hot dogs called hot dogs?', url: 'https://historycooperative.org/origin-of-hot-dogs/' },
  { text: 'Hola. (2021). Recetas de perrito caliente: día mundial del hot dog.', url: 'https://www.hola.com/cocina/noticias/20210423188256/recetas-perrito-caliente-hot-dog-dia-mundial/' },
  { text: 'HuffPost UK. (s.f.). Running a hot dog stand in New York.', url: 'https://www.huffingtonpost.co.uk/entry/running-a-hot-dog-stand-in-new-york-can-cost-you-as-much-as-r4-million-per-year_uk_5c7ea092e4b06e0d4c251463' },
  { text: 'Ilustradores de Naturaleza. (s.f.). Galería [CINC].', url: 'https://ilustradoresnatura.wixsite.com/cinc/galeria' },
  { text: 'Kurz-Gut. (s.f.). Historia de las salchichas alemanas: un símbolo de la gastronomía germana.', url: 'https://www.kurz-gut.com/historia-de-las-salchichas-alemanas-un-simbolo-de-la-gastronomia-germana' },
  { text: 'La Guía de Caracas. (2020). Filippo Saglimbeni: el primer perrocalentero de Caracas.', url: 'http://laguiadecaracas.net/18521/filippo-saglimbeni-el-primer-perrocalentero-de-caracas/' },
  { text: 'Lemoine, E. (2023). Venezuelan street-style hot dogs: perros calientes recipe.', url: 'https://enrilemoine.com/en/2023/07/04/venezuelan-street-style-hot-dogs-recipe-perros-calientes/' },
  { text: 'Ministerio del Medio Ambiente. (s.f.). Libro para colorear [PDF].', url: 'https://repositorioambiental.mma.gob.cl/wp-content/uploads/2019/10/Libro-Colorear.pdf' },
  { text: 'Museum of the City of New York. (s.f.). The hot dog [Historia].', url: 'https://www.mcny.org/story/hot-dog' },
  { text: 'MyPanna. (s.f.). Hot dogs en Venezuela: adaptación criolla de un clásico americano.', url: 'https://mypanna.com/gastronomia-internacional/hot-dogs-en-venezuela-adaptacion-criolla-de-un-clasico-americano/' },
  { text: 'Municipality of Providencia. (2024). Barrio Italia [Fotografías].', url: 'https://providencia.cl/provi/explora/noticias/hub-providencia/la-novena-semana-de-la-cocina-italiana-lleno-de-sabor-y-tradicion-a' },
  { text: 'Mukherjee, T. (2014, 27 de enero). Hot dogs: how do you eat yours? The Guardian.', url: 'https://www.theguardian.com/lifeandstyle/wordofmouth/2014/jan/27/hotdogs-beef-pork-mustard-beer' },
  { text: 'National Hot Dog and Sausage Council. (s.f.). Hot dog etiquette.', url: 'https://www.hot-dog.org/culture/hot-dog-etiquette' },
  { text: 'Oscar Mayer. (s.f.). Oscar Mayer sausages [Imagen].', url: 'https://www.oscarmayer.com' },
  { text: 'Panes Venezolanos. (2025). Pan de perro caliente venezolano.', url: 'https://panesvenezolanos.com/panes-venezolanos/pan-de-perro-caliente/' },
  { text: 'Real Academia Española. (s.f.). Abundancia. Diccionario de la lengua española. Recuperado el 15 de marzo de 2026.', url: 'https://dle.rae.es/abundancia' },
  { text: 'Real Academia Española. (s.f.). Atrever. Diccionario de la lengua española. Recuperado el 15 de marzo de 2026.', url: 'https://dle.rae.es/atrever' },
  { text: 'Real Academia Española. (s.f.). Mezcla. Diccionario de la lengua española. Recuperado el 15 de marzo de 2026.', url: 'https://dle.rae.es/mezcla' },
  { text: 'SA Expeditions. (s.f.). Panchos, completos and cachorros-quentes: Latin America\'s giant hot dogs.', url: 'https://www.saexpeditions.com/blog/post/panchos-completos-cachorros-quentes-latams-giant-hotdogs' },
  { text: 'Smithfield Foods. (2024). Nathan\'s Famous introduces talking hot dog.', url: 'https://www.smithfieldfoods.com/press-room/nathan-s-famous-introduces-talking-hot-dog-to-promote-new-brand-platform/' },
  { text: 'The Conversation. (2016). How sausages conquered the globe.', url: 'https://theconversation.com/how-sausages-conquered-the-globe-67405' },
  { text: 'Trekking Chile. (s.f.). Flora chilena: Chile Altiplano.', url: 'https://www.trekkingchile.com/es/informaciones/flora-chilena/chile-altiplano/' },
  { text: 'Wikimedia Commons. (s.f.). Puesto callejero de completos [Fotografía].', url: 'https://commons.wikimedia.org/wiki/File:Puesto_callejero_de_Completos_%28%22hot_dogs%29.JPG' },
  { text: 'Wikipedia. (s.f.). Flora de Bolivia.', url: 'https://es.wikipedia.org/wiki/Flora_de_Bolivia' },
]
  },
  {
    id: 'p2',
    slug: 'examen-tg1',
    number: '01',
    title: 'Examen Taller Gráfico I',
    subject: 'Taller Gráfico I',
    icon: '⛰️',
    year: '2026',
    parte: 'Examen',
    tags: ['Examen', 'Taller Gráfico I', 'Aconcagua', 'Naturaleza como fuerza superior'],
    description: 'Proyecto conceptual inspirado en Los Jaivas, materializado en un contenedor FluxKit que explora la naturaleza como fuerza superior mediante una representación 3D del monte Aconcagua y una pieza editorial de poesía de Gabriela Mistral y Stéphane Mallarmé, encuadernada con técnica japonesa.',
    cover: 'assets/proyectos/examen-tg1/imgs/final/cover.jpg',

    gallery: [
      { src: 'assets/proyectos/examen-tg1/imgs/13_-Latina-Producciones_-LOS-JAIVAS-GRUPO-MUSICAL-_-CONTRATACIONES_-CANTANTES-PARA-EVENTOS_-SHOW-MUSICAL_-SHOW-ON-LINE_-PRESENTACIONES-PRIVADAS_-CONTRATACIONES-CHILE_-scaled.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/15648606-07060507666f1dfeecfc0666f1dfeecfc11718558206666f1dfeecfc4.webp' },
      { src: 'assets/proyectos/examen-tg1/imgs/5044243.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/8552049.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/Los-Jaivas-La-Ventana.jpeg' },
      { src: 'assets/proyectos/examen-tg1/imgs/Los-Jaivas-musica-chilena.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/Los_Jaivas_1972.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/Los_Jaivas_2017_(cropped).jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/Los_Jaivas_en_Machu_Picchu.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/Los_jaivas.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/images.jpeg' },
      { src: 'assets/proyectos/examen-tg1/imgs/los-jaivas-el-volantin.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/los_jaivas_aconcagua.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/los_jaivas_alturas_machu_picchu.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/los_jaivas_musica_chilena.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/los_jaivas_zona_1.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/los_jaivas_zona_2.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/los_jaivas_zona_3.jpg' },
    ],

    referentes: [
      { src: 'assets/proyectos/examen-tg1/referentes/referente-1.jpg' },
      { src: 'assets/proyectos/examen-tg1/referentes/referente-2.jpeg' },
      { src: 'assets/proyectos/examen-tg1/referentes/referente-3.jpeg' },
      { src: 'assets/proyectos/examen-tg1/referentes/referente-4.jpeg' },
      { src: 'assets/proyectos/examen-tg1/referentes/referente-5.jpg' },
      { src: 'assets/proyectos/examen-tg1/referentes/referente-6.jpg' },
      { src: 'assets/proyectos/examen-tg1/referentes/referente-7.jpg' },
    ],

    aconcaguaImages: [
      { src: 'assets/proyectos/examen-tg1/imgs/aconcagua/aconcagua-1.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/aconcagua/aconcagua-2.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/aconcagua/aconcagua-3.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/aconcagua/aconcagua-4.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/aconcagua/aconcagua-5.jpg' },
    ],

    mainVideo: {
      title: 'video-examen',
      src: 'assets/proyectos/examen-tg1/videos/video-examen.mp4',
      type: 'video/mp4',
    },

    videos: [
      { title: 'video-pieza-editorial', src: 'assets/proyectos/examen-tg1/videos/video-pieza-editorial.MP4', type: 'video/mp4' },
    ],

    finalImages: [
      { src: 'assets/proyectos/examen-tg1/imgs/final/imgfinal-1.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/final/imgfinal-2.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/final/imgfinal-3.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/final/imgfinal-4.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/final/imgfinal-5.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/final/imgfinal-6.jpg' },
      { src: 'assets/proyectos/examen-tg1/imgs/final/imgfinal-7.jpg' },
    ],

    pdfSections: [
      {
        title: 'Documentos del Proyecto y Pieza Editorial',
        scope: 'laminas-unificadas',
        pdfs: [
          {
            src: 'assets/proyectos/examen-tg1/pdfs/lamina-investigacion.pdf',
            label: 'lamina-investigacion.pdf'
          },
          {
            src: 'assets/proyectos/examen-tg1/pdfs/lamina-final.pdf',
            label: 'lamina-final.pdf'
          },
          {
            src: 'assets/proyectos/examen-tg1/pdfs/planimetr%C3%ADa%20versi%C3%B3n%201.pdf',
            label: 'planimetría versión 1.pdf'
          },
          {
            src: 'assets/proyectos/examen-tg1/pdfs/pieza-editorial.pdf',
            label: 'pieza-editorial.pdf'
          }
        ]
      }
    ],

    model3d: {
      title: 'Modelo 3D del Aconcagua',
      src: 'assets/proyectos/examen-tg1/otros/aconcagua.stl',
    },
stage1: {
      title: 'Aspectos generales proyecto',
      description: 'Repositorio del proyecto Fluxkit, desarrollado para Taller Gráfico I. Basado en el concepto de la naturaleza como fuerza superior mediante un contenedor editorial que integra una representación tridimensional del Aconcagua, poesía y diseño gráfico.'
    },
    // Nueva propiedad para la información institucional
    infoAdicional: {
      docentes: 'Andrea Torres, Ignacia Santillán',
      anoAcademico: '2026',
      institucion: 'Universidad del Desarrollo'
    },
    references: [
      { text: 'Consult Packaging. (2024). The Roachambeau Club - Presentation Boxes.', url: 'https://www.behance.net/gallery/212331937/The-Roachambeau-Club-Presentation-Boxes' },
      { text: 'Hill, J. (s. f.). Mt. Everest 3D Print.', url: 'https://www.joshuahillportfolio.com/portfolio-collections/my-portfolio/mt-everest-3d-print' },
      { text: 'Mallarme, S. (s. f.). Un coup de des jamais n\'abolira le hasard.', url: 'https://fr.wikisource.org/wiki/Un_coup_de_d%C3%A9s_jamais_n%E2%80%99abolira_le_hasard' },
      { text: 'Mistral, G. (1938). Cordillera. En Tala.', url: 'https://www.poemas-del-alma.com/gabriela-mistral-cordillera.htm' },
      { text: 'Mistral, G. (1967). Monte Aconcagua. En Poema de Chile.', url: 'https://www.poemas-del-alma.com/gabriela-mistral-monte-aconcagua.htm' },
      { text: 'Mistral, G. (s. f.). Montanas mias.', url: 'https://www.poemas-del-alma.com/gabriela-mistral-montanas-mias.htm' },
      { text: 'Studio GAGA. (2020). Bridge Making Exhibition.', url: 'https://www.behance.net/gallery/105851653/Bridge-Making-Exhibition' },
    ],
  },
  {
    id: 'p3',
    slug: 'flora-nativa-chilena',
    number: '02',
    title: 'Proyecto Flora Nativa Chilena',
    subject: 'Taller Gráfico II',
    icon: '🌿',
    year: '2026',
    tags: ['flora nativa', 'biodiversidad', 'Chile', 'Sistema gráfico'],
    description: 'Colección de papelería e ilustración botánica proyectada para valorizar el patrimonio natural chileno. La propuesta aborda la resiliencia de la fragilidad en la flora nativa desértica, planteando que la adaptabilidad de estas especies convive con una extrema vulnerabilidad cuando su entorno se ve amenazado, por lo que la conservación resulta indispensable.\n\nIntegrantes:\nAntonia Cajigal - Martina Merino - Isabel Zapata',
    cover: 'assets/proyectos/proyecto-flora-nativa-chilena/img/fotos%20finales/foto_final_8.jpeg',
    floraLayout: true,
    gallerySections: [
      {
        title: 'Flora nativa',
        scope: 'flora-nativa',
        images: [
          ...buildSequentialGallery('assets/proyectos/proyecto-flora-nativa-chilena/img/fotos flora/guayacan', 'guayacan', 35, 'Guayacán'),
          ...buildSequentialGallery('assets/proyectos/proyecto-flora-nativa-chilena/img/fotos flora/pata de guanaco', 'patadeguanaco', 32, 'Pata de guanaco'),
          ...buildSequentialGallery('assets/proyectos/proyecto-flora-nativa-chilena/img/fotos flora/yareta', 'yareta', 14, 'Yareta'),
          ...buildSequentialGallery('assets/proyectos/proyecto-flora-nativa-chilena/img/fotos flora/tamarugo', 'tamarugo', 15, 'Tamarugo'),
        ],
      },
      {
        title: 'Bocetos proceso',
        scope: 'bocetos-proceso',
        images: [
          'Scan 1 Large.jpeg', 'Scan 2 Large.jpeg', 'Scan 3 (1) Large.jpeg', 'Scan 4 Large.jpeg', 'Scan 5 Large.jpeg',
          'Scan 6 Large.jpeg', 'bocetos grafito 2 Large.jpeg', 'bocetos grafito 3 Large.jpeg', 'bocetos grafito Large.jpeg',
          'hoja acuarela 2 Large.jpeg', 'hoja acuarela Large.jpeg',
        ].map((name) => ({ src: encodeURI(`assets/proyectos/proyecto-flora-nativa-chilena/img/bocetos proceso/${name}`), caption: name })),
      },
      {
        title: 'Ilustraciones',
        scope: 'ilustraciones',
        images: Array.from({ length: 13 }, (_, index) => ({
          src: `assets/proyectos/proyecto-flora-nativa-chilena/img/ilustraciones/ilustraciones_${index + 1}.jpeg`,
          caption: `ilustraciones_${index + 1}`,
        })),
      },
    ],
    videos: [
      {
        title: 'Animación flora nativa desértica',
        src: encodeURI('assets/proyectos/proyecto-flora-nativa-chilena/animacio\u0301n_flora_nativa_dese\u0301rtica.mp4'),
        type: 'video/mp4',
      },
    ],
    pdfSections: [
      {
        title: 'Lámina investigativa',
        scope: 'laminas-principales',
        pdfs: [
          {
            src: 'assets/proyectos/proyecto-flora-nativa-chilena/pdfs/lamina-investigacion.pdf',
            label: 'Lámina investigativa',

          },
        ],
      },
      {
        title: 'Ficha técnica',
        scope: 'ficha-tecnica',
        pdfs: [
          {
            src: 'assets/proyectos/proyecto-flora-nativa-chilena/pdfs/ficha-tecnica.pdf',
            label: 'Ficha técnica',

          },
        ],
      },
      {
        title: 'Manual de marca',
        scope: 'manual-de-marca',
        pdfs: [
          { src: 'assets/proyectos/proyecto-flora-nativa-chilena/pdfs/manual-de-marca.pdf', label: 'Manual de marca', description: 'Visor preparado para cuando agregues el archivo.' },
        ],
      },
      {
        title: 'Afiches',
        scope: 'afiches',
        pdfs: [
          { src: 'assets/proyectos/proyecto-flora-nativa-chilena/pdfs/afiches-chicos.pdf', label: 'Afiches chicos' },
          { src: 'assets/proyectos/proyecto-flora-nativa-chilena/pdfs/afiche-final.pdf', label: 'Afiche grande' },
        ],
      },
    ],
    showOnlyGalleryAndReferences: true,
  references: [
  { text: 'Academia del Paisaje. (2026, 7 de mayo). Cómo restaurar ecosistemas mediante el rescate de flora nativa.', url: 'https://www.academiapaisaje.org/post/restauracion-y-rescate-de-flora-nativa' },
  { text: 'Agencia SINC. (2023, 7 de noviembre). El gran abuelo de los alerces continúa a salvo.', url: 'https://www.agenciasinc.es/Reportajes/El-gran-abuelo-de-los-alerces-continua-a-salvo' },
  { text: 'Berger, M. (2019). Prosopis tamarugo [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/36395818' },
  { text: 'Bioilustraciones.cl. (s. f.). Bioilustraciones.cl [Instagram].', url: 'https://www.instagram.com/bioilustraciones.cl/' },
  { text: 'Broodryk, K. (s. f.). Close-up flowers yareta plant, also known as cushion llareta (Azorella compacta) located Altiplano Bolivia [Fotografía]. Dreamstime.', url: 'https://www.dreamstime.com/close-up-flowers-yareta-plant-also-known-as-cushion-llareta-azorella-compacta-located-altiplano-bolivia-image299901857' },
  { text: 'Charif_tala. (2024). Flor de Prosopis tamarugo [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/205991864' },
  { text: 'Chile es TUYO. (2021, 15 de octubre). Flora endémica de Chile: Nuestra propia naturaleza.', url: 'https://chileestuyo.cl/flora-endemica-de-chile-nuestra-propia-naturaleza/' },
  { text: 'Chile Travel. (2024, 4 de julio). Conoce el árbol más viejo del mundo: Trekking en el Parque Nacional Alerce Costero.', url: 'https://chile.travel/blog/conoce-el-arbol-mas-viejo-del-mundo-trekking-en-el-parque-nacional-alerce-costero/' },
  { text: 'Chilebosque. (s. f.). Coriaria ruscifolia: Matarratones, Deu.', url: 'https://www.chilebosque.cl/epiv/coriaria_ruscifolia.html' },
  { text: 'Círculo de Ilustradores Naturalistas de Chile. (s. f.). Galería [Galería de ilustraciones].', url: 'https://ilustradoresnatura.wixsite.com/cinc/galeria' },
  { text: 'Deutsche Welle. (2025, 9 de octubre). “Pata de guanaco”: La flor que vence la sequía del desierto.', url: 'https://www.dw.com/es/pata-de-guanaco-la-flor-que-vence-la-sequ%C3%ADa-del-desierto/a-74295406' },
  { text: 'EcoCamp Patagonia. (2022, 4 de octubre). Flora nativa de la Patagonia.', url: 'https://www.ecocamp.travel/es/flora-nativa-de-la-patagonia' },
  { text: 'eltontitodelosbichos. (2026, 11 de agosto). Porlieria chilensis [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/390471470' },
  { text: 'Enterrios, M. (2026). Pattern illustration | Bridgerton x Williams Sonoma. Behance.', url: 'https://www.behance.net/gallery/243171087/Pattern-Illustration-Bridgerton-x-Williams-Sonoma' },
  { text: 'Fernández, V. (2020, 19 de septiembre). Cistanthe grandiflora [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/60063221' },
  { text: 'Fundación Chilena de Endemismos & Royal Botanic Gardens, Kew. (s. f.). Strombocarpa tamarugo (Phil.) C.E. Hughes & G.P. Lewis. Las plantas endémicas de Chile.', url: 'https://chileanendemics.rbge.org.uk/es/taxa/strombocarpa-tamarugo-phil-c-e-hughes-g-p-lewis' },
  { text: 'idouglas. (2019). Prosopis tamarugo [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/27597344' },
  { text: 'Instituto de Investigaciones Agropecuarias. (2023). Guayacán: Porlieria chilensis. En C. Pizarro A., E. Ibacache C., & C. Pañitrur D. (Eds.), Propagación de especies nativas de Chile (p. 243). INIA Intihuasi.', url: 'https://biblioteca.inia.cl/server/api/core/bitstreams/252eec3b-f2d8-4990-8749-59b784cfffd1/content' },
  { text: 'Instituto de Salud Pública de Chile. (2023). Lobelia tupa.', url: 'https://www.ispch.cl/wp-content/uploads/2023/03/Lobelia-tupa-21022023A.pdf' },
  { text: 'Ladera Sur. (2024, 28 de mayo). Araucaria: El árbol sagrado que es memoria viva y se resiste a desaparecer.', url: 'https://laderasur.com/articulo/especial-chile-araucaria-el-arbol-sagrado-que-es-memoria-viva-y-se-resiste-a-desaparecer/' },
  { text: 'Ladera Sur. (2025, 24 de octubre). Pata de guanaco, la flor que domina el Desierto Florido por su increíble capacidad de adaptación.', url: 'https://laderasur.com/articulo/pata-de-guanaco-la-flor-que-domina-el-desierto-florido-por-su-increible-capacidad-de-adaptacion/' },
  { text: 'Lucianativa. (s. f.). [Fotografía de Porlieria chilensis] [Fotografía]. Flickr.', url: 'https://www.flickr.com/photos/lucianativa/44278126084/' },
  { text: 'Meteored. (2024, 21 de marzo). El ciprés de las Guaitecas: Conoce al árbol del sur de Chile que puede vivir hasta 800 años.', url: 'https://www.meteored.cl/noticias/actualidad/el-cipres-de-las-guaitecas-conoce-al-arbol-del-sur-de-chile-que-puede-vivir-hasta-800-anos.html' },
  { text: 'Ministerio del Medio Ambiente. (2017). Libro coloreable de flora nativa de Magallanes.', url: 'https://repositorioambiental.mma.gob.cl/wp-content/uploads/2019/10/Libro-Colorear.pdf' },
  { text: 'Ministerio del Medio Ambiente. (2018). Azorella compacta [PDF]. Clasificación de Especies.', url: 'https://clasificacionespecies.mma.gob.cl/wp-content/uploads/2019/10/Azorella_compacta_FINAL.pdf' },
  { text: 'Ministerio del Medio Ambiente. (2018). Biodiversidad de Chile: Patrimonio y desafíos (3.ª ed.).', url: 'https://mma.gob.cl/wp-content/uploads/2020/10/Biodiversidad-LIBRO-REUNIDO-FINAL-web.pdf' },
  { text: 'Ministerio del Medio Ambiente. (2026a). Porlieria chilensis I. M. Johnst. Plataforma Políticas de la Biodiversidad (SIMBIO).', url: 'https://simbio.mma.gob.cl/Especies/VistaImpresion/10144' },
  { text: 'Ministerio del Medio Ambiente. (2026b). Prosopis tamarugo Phil. [Ficha de especie]. Plataforma Políticas de la Biodiversidad (SIMBIO).', url: 'https://simbio.mma.gob.cl/Especies/VistaImpresion/13297' },
  { text: 'Ministerio del Medio Ambiente. (2026c). Azorella compacta. Plataforma Políticas de la Biodiversidad (SIMBIO).', url: 'https://simbio.mma.gob.cl/Especies/VistaImpresion/9671' },
  { text: 'Ministerio del Medio Ambiente. (s. f.). Manual Proyecto Cayumanque.', url: 'https://mma.gob.cl/wp-content/uploads/2020/10/Manual-Proyecto-Cayumanque.pdf' },
  { text: 'nautico_sur. (s. f.). Bosque Magallánico [Fotografía]. Instagram.', url: 'https://www.instagram.com/p/DXp8KiejFTy/?img_index=4' },
  { text: 'Navarrete, B. (2024). Fruto de Prosopis tamarugo [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/200668995' },
  { text: 'Ñuble Naturaleza. (s. f.). Palqui.', url: 'https://www.nublenaturaleza.cl/articulos/flora/arbustos/palqui' },
  { text: 'Omerovic, L. I. (2017, 9 de septiembre). Cistanthe grandiflora [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/26616681' },
  { text: 'País Circular. (2021, 22 de diciembre). Palma chilena podría extinguirse por acción de roedores exóticos si no se toman medidas urgentes.', url: 'https://www.paiscircular.cl/biodiversidad/palma-chilena-podria-extinguirse-por-accion-de-roedores-exoticos-si-no-se-toman-medidas-urgentes/' },
  { text: 'Panul para Todos. (s. f.). Maitén (Maytenus boaria).', url: 'https://www.panulparatodos.cl/es/biodiversidad/flora/maytenus-boaria' },
  { text: 'Pumahuida. (s. f.). Lobelia tupa.', url: 'https://www.pumahuida.cl/especies/lobelia-tupa/' },
  { text: 'Pumahuida. (s. f.). Pata de guanaco: Cistanthe grandiflora. Vivero Pumahuida.', url: 'https://www.pumahuida.cl/especies/pata-de-guanaco/' },
  { text: 'Renca Nativa. (2025). [Fotografía de Porlieria chilensis] [Fotografía]. Instagram.', url: 'https://www.instagram.com/p/Db1pkIUDnd6/?img_index=1' },
  { text: 'Roelplant. (s. f.). Reforestación y regeneración de bosques nativos.', url: 'https://roelplant.cl/contenido/reforestacion-nativas-chile.html' },
  { text: 'Rodríguez, R., Marticorena, C., Alarcón, D., Baeza, C., Cavieres, L., Finot, V. L., Fuentes, N., Kiessling, A., Mihoc, M., Pauchard, A., Ruiz, E., Sanchez, P., & Marticorena, A. (2018). Catálogo de las plantas vasculares de Chile. Gayana Botánica, 75(1), 1–430.', url: 'https://catalogoplantas.udec.cl/?q=node/4577' },
  { text: 'Santore, J. (s. f.). The incredible llareta: Azorella compacta. Crime Pays But Botany Doesn’t.', url: 'https://www.crimepaysbutbotanydoesnt.com/blog/the-incredible-llareta-azorella-compacta' },
  { text: 'TrekkingChile. (s. f.). Flora chilena: Chile altiplano.', url: 'https://www.trekkingchile.com/es/informaciones/flora-chilena/chile-altiplano/' },
  { text: 'Toledo Gálvez, L. N. (2026, 29 de enero). Cistanthe grandiflora [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/340326573' },
  { text: 'Velloso, M. (2026). Bare Earth. Fivestar Branding.', url: 'https://www.fivestarlogo.com/post/bare-earth-skincare-branding-packaging-design-madalena-velloso' },
  { text: 'Villaseca Merino, N. (2023, 7 de noviembre). Porlieria chilensis [Fotografía]. iNaturalist.', url: 'https://www.inaturalist.org/observations/190440278' },
  { text: 'Wikipedia. (s. f.). Flora de Bolivia. Wikipedia, la enciclopedia libre.', url: 'https://es.wikipedia.org/wiki/Flora_de_Bolivia' },
  { text: 'YerbATECA. (s. f.). Palqui (Cestrum parqui): Para qué sirve y 8 usos.', url: 'https://yerbateca.org/plantas/cestrum-parqui/' },
  { text: 'Yurasova. (s. f.). Yareta (Azorella compacta) plant texture growing in Altiplano [Fotografía]. Dreamstime.', url: 'https://www.dreamstime.com/stock-photo-yareta' },
],
  },
  {
    id: 'p5',
    slug: 'examen-tg2',
    number: '04',
    title: 'Examen Taller Gráfico II',
    subject: 'Taller Gráfico II',
    icon: '⚡',
    year: '2026',
    parte: 'Examen',
    tags: ['Examen', 'Taller Gráfico II', 'La Torre', 'Tarot', 'Caos y regeneración', 'Bioplásticos', 'Pieza editorial'],
    description: 'Pieza editorial desplegable con troqueles en bioplásticos, desarrollada a partir de la carta del tarot La Torre (Arcano XVI) y el concepto “Caos como principio de regeneración”. El proyecto aborda la regeneración de ecosistemas volcánicos desde una escala microscópica: la colonización microbiana de la lava solidificada y la aparición de nuevas comunidades biológicas, mucho antes de que la regeneración sea visible en el paisaje. La propuesta materializa la ruptura de un orden previo y la proliferación de nueva vida mediante cortes, rasgados y capas de bioplástico elaborado con residuos de naranja, café y mango.\n\nAutora: Antonia Cajigal\n\nDocentes:\nAndrea Torres, Ignacia Santillán\nTaller Gráfico II · Sección 1\nFacultad de Diseño, Universidad del Desarrollo.',
    cover: 'assets/proyectos/examen-tg2/img/examen-taller2-01.webp',
    infoAdicional: {
      autora: 'Antonia Cajigal',
      docentes: 'Andrea Torres, Ignacia Santillán',
      anoAcademico: '2026',
      institucion: 'Universidad del Desarrollo · Facultad de Diseño'
    },
    gallerySections: [
      {
        title: 'Investigación',
        scope: 'investigacion',
        images: [
          { src: 'assets/proyectos/examen-tg2/img/tg2-examen-investigacion-1.png', caption: 'Investigación Examen Taller Gráfico II — lámina 1' },
          { src: 'assets/proyectos/examen-tg2/img/tg2-examen-investigacion-2.png', caption: 'Investigación Examen Taller Gráfico II — lámina 2' },
          { src: 'assets/proyectos/examen-tg2/img/tg2-examen-investigacion-3.jpg', caption: 'Investigación Examen Taller Gráfico II — lámina 3' },
          { src: 'assets/proyectos/examen-tg2/img/tg2-examen-investigacion-4.jpg', caption: 'Investigación Examen Taller Gráfico II — lámina 4' },
        ],
      },
      {
        title: 'Fotos finales',
        scope: 'fotos-finales',
        images: [
          { src: 'assets/proyectos/examen-tg2/img/examen-taller2-01.webp', caption: 'Pieza editorial abierta: libro de formato abanico con troqueles en papel y bioplástico, y contenedor desplegado con referencias bibliográficas.' },
          { src: 'assets/proyectos/examen-tg2/img/examen-taller2-02.webp', caption: 'Libro abanico desplegado sobre el contenedor rojo, con sus troqueles, láminas translúcidas y bioplásticos.' },
          { src: 'assets/proyectos/examen-tg2/img/examen-taller2-03.webp', caption: 'Pliego con troquel en bioplástico y texto “Pero algo comienza a suceder”, junto a lámina translúcida verde con texto en espiral.' },
          { src: 'assets/proyectos/examen-tg2/img/examen-taller2-04.webp', caption: 'Contenedor rojo “Entropía” abriéndose a través del troquel rasgable negro.' },
          { src: 'assets/proyectos/examen-tg2/img/examen-taller2-05.webp', caption: 'Contenedor negro con troquel rasgable de perforaciones circulares, antes de ser abierto.' },
        ],
      },
    ],
    embedVideo: {
      youtubeId: 'ReOIJFFT9kw',
      title: 'Video · Examen Taller Gráfico II',
    },
    pdfs: [
      {
        src: 'assets/proyectos/examen-tg2/investigacion-examen-tg2.pdf',
        label: 'Investigación Examen Taller Gráfico II',
        description: 'PDF · investigación completa',
      },
      {
        src: 'assets/proyectos/examen-tg2/lamina-examen-tg2.pdf',
        label: 'Lámina Examen Taller Gráfico II',
        description: 'PDF · lámina de examen · Taller Gráfico II',
      },
      {
        src: 'assets/proyectos/examen-tg2/investigacion-2-examen-tg2.pdf',
        label: 'Investigación 2 · Examen Taller Gráfico II',
        description: 'PDF · conceptualización, bajada formal, referentes y propuesta de contenido',
      },
    ],
    text: `
## Sobre el proyecto

La propuesta plantea el **caos como principio de regeneración** a partir de la ruptura de un orden previo y la posterior proliferación de nueva vida. En los entornos volcánicos, la destrucción de un paisaje abre grietas, cavidades y condiciones extremas donde los microorganismos logran establecerse e iniciar procesos biológicos. De este modo, el quiebre y la dispersión impulsan la reorganización y la continuidad de los sistemas vivos.

### Carta del tarot asignada: La Torre (Arcano XVI)

Representa la destrucción repentina de estructuras rígidas, la ruptura de un orden establecido y el colapso de aquello que parecía estable. Aunque suele asociarse con crisis abruptas, también simboliza la liberación necesaria para comenzar desde cero y dar paso a una nueva configuración. En el mapa conceptual, la carta se vincula con el rayo y la corona (verdad repentina, ego y poder), con la liberación de los constructos sociales, familiares e individuales, y con la pérdida de estabilidad que decanta en desorden, colapso y derrumbe. Esta lectura se conecta con la erupción volcánica: ruptura, acumulación, regeneración, reorganización y reconstrucción después del colapso.

### Conceptos clave

- **Entropía:** medida del desorden de un sistema.
- **Erupción:** emisión de materias sólidas, líquidas o gaseosas por aberturas o grietas de la corteza terrestre, que puede ser repentina y violenta.
- **Regeneración:** reconstrucción que hace un organismo vivo por sí mismo de sus partes perdidas o dañadas.

### Propuesta de contenido

El contenido aborda la regeneración de ecosistemas volcánicos desde una **escala microscópica**, enfocándose en procesos biológicos invisibles a simple vista. A través de la colonización microbiana de la lava solidificada y la aparición de nuevas comunidades biológicas, muestra cómo la vida comienza a reorganizar un entorno devastado, mucho antes de que la regeneración sea visible en el paisaje. Como referencia visual se trabajaron cultivos en agar de *Sphingomonas phyllosphaerae* y *Bacillus licheniformis*, microorganismos asociados a la colonización pionera de la lava recién enfriada.

### Antecedentes y referentes

- **Contraste cromático** para generar impacto.
- **Encuadernaciones desplegables tipo abanico** para extender el contenido en una secuencia continua (Elbel).
- **Estructuras pop-up** para generar composiciones tridimensionales a partir del despliegue del papel (Kelli Anderson, Maria Chernakova).
- **Modos de apertura** de piezas editoriales con troquel, plegado y desplegado (Rang Li).
- **Rasgado como recurso gráfico** y mecanismo para descubrir el contenido (Kakao Pay).

### Conceptualización

El caos, entendido como una ruptura del orden existente, puede constituir el punto de partida para la aparición de nuevas formas de vida y organización. En los entornos volcánicos, la transformación radical del paisaje genera condiciones extremas en las que ciertos microorganismos pueden establecerse y participar en la formación de nuevos sistemas biológicos. El recorrido conceptual va de la destrucción y el caos (erupción volcánica, desplazamiento, reorganización de componentes) a la regeneración (colonización microbiana, nuevo orden, crecimiento, reparación): incluso en medio de la destrucción, la vida encuentra nuevas formas de comenzar.

### Bajada formal

- **Caos** (fragmentación, dispersión, ruptura, irregularidad, desorden): se representa mediante formas irregulares, fragmentadas y asimétricas, líneas quebradas, texturas rugosas y tonos oscuros como el negro, el gris y el rojo volcánico.
- **Regeneración** (proliferación, ramificación, conexión, expansión, recomposición): se expresa a través de formas orgánicas, ramificaciones, patrones celulares y estructuras conectadas, incorporando tonos minerales, ocres y verdes que sugieren la aparición de nuevas formas de vida.

### Referentes gráficos de la investigación

- **Hesign, *Another reading*:** técnica de corte de papel que genera sensación de desorden.
- **Koliadimas (2018):** contraste de color rojo sobre imagen en modo de fusión multiplicar o similar, para crear apariencia de algo brusco.
- **Christie’s, *Phrases* (Survage y Adler, 1950):** aplicación de diferentes materialidades, texturas e irregularidades; el contraste cromático acentúa la profundidad y refuerza su carácter material y escultórico.
- **PaperPan:** referente de papeles calados con patrón reticular.
- **Double Dutch Design, *Flower-gathering*:** uso de texturas irregulares y técnicas de creación de sustrato irregular con aspecto líquido o rocoso.

### Fuentes de la propuesta de contenido

1. **Los terrenos volcánicos jóvenes son ventanas a la colonización microbiana** (Hadland et al., 2024): las erupciones generan sustratos inicialmente estériles, como fuentes termales, fumarolas y coladas de lava, colonizados por microorganismos pioneros; un modelo clave para estudiar la Tierra primitiva y guiar la búsqueda de vida en Marte.
2. **Perturbaciones volcánicas y recuperación de los ecosistemas** (del Moral y Grishin, 1999): cómo responden las comunidades biológicas y se recuperan los ecosistemas tras las erupciones; las etapas iniciales dependen de eventos estocásticos y de legados biológicos o micrositios de refugio.
3. **Recuperación temprana de la vegetación tras la erupción explosiva del volcán Chaitén** (Moreno-Gonzalez et al., 2024): un año después de la erupción de 2008, la recuperación mostró un gradiente de daño según la distancia y la altitud, con regeneración principalmente por rebrote vegetativo.
4. **She fell in love with the majesty of volcanoes—and changed how science sees them** (Wei-Haas, 2023): artículo sobre el documental *Fire of Love* y la pareja de vulcanólogos Katia y Maurice Krafft.
5. **Cómo las erupciones volcánicas ayudan a nutrir el mundo** (Wei-Haas, 2021): colonias microbianas de colores en cuevas de lava hawaianas, fotografiadas por Kenneth Ingham.
6. **Tres erupciones en el volcán Fagradalsfjall, en Islandia** (Hadland et al., 2025): la vida microbiana llega a la lava en cuestión de horas, en un proceso de colonización ordenado en dos pasos y predecible entre erupciones.
    `,
    stage2: {
      title: 'Fotografías utilizadas en la pieza editorial',
      description: `
- **Imagen 1:** Gry, T. (2021). *A lava flow in the middle of a mountain* [Fotografía]. [Unsplash](https://unsplash.com/photos/a-lava-flow-in-the-middle-of-a-mountain-As0MSiLXOsQ).
- **Imagen 2:** Zotov, D. (2022). *A group of people on a rock* [Fotografía]. [Unsplash](https://unsplash.com/photos/a-group-of-people-on-a-rock-VPRt-yIeJEg).
- **Imagen 3:** Faulkner, R. (2022). *A large rock formation with a sky background* [Fotografía]. [Unsplash](https://unsplash.com/photos/a-large-rock-formation-with-a-sky-background-A9jFsAI-0kg).
- **Imagen 4:** Renter, R. (2021). *Brown and black abstract painting* [Fotografía]. [Unsplash](https://unsplash.com/photos/brown-and-black-abstract-painting-lY86nIeUbQA).
- **Imagen 5:** Alan. (2013). *Sphingomonas phyllosphaerae* [Fotografía]. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sphingomonas_phyllosphaerae_Alan.jpg).
- **Imagen 6:** Department of Medical Microbiology and Infectious Diseases, Erasmus MC. (s. f.). *Bacillus licheniformis: Blood agar 48h culture incubated with O2* [Fotografía]. [Microbe Canvas](https://microbecanvas.com/Bacteria/gram-positive-rods/cells-with-spores/facultative-anaerobic-1/lecithinase-negative/bacillus-licheniformis.html).
      `,
    },
    timeline: [
      { title: 'Conceptualización y estructura editorial', desc: 'Exploración inicial de la estructura editorial y la secuencia narrativa a partir del concepto de caos y regeneración.' },
      { title: 'Maquetas blancas', desc: 'Iteraciones de maqueta blanca para revisar mecanismos y, luego, con contenido e imágenes.' },
      { title: 'Modelado y matrices', desc: 'Modelado digital de moldes en Blender y producción física de las matrices mediante impresión 3D.' },
      { title: 'Pruebas de bioplásticos', desc: 'Bioplásticos con hidrocoloide de gelatina, usando residuos de mango y de naranja como carga orgánica. Testeo de láminas y de cantidad de carga para equilibrar capacidad de corte y aspecto.' },
      { title: 'Diseño de troqueles', desc: 'Diseño de troqueles, prueba de corte y armado en cartulina, y prueba de impresión láser sobre cartulina verde claro.' },
      { title: 'Troqueles en bioplásticos', desc: 'Prueba de corte de troqueles en bioplásticos de naranja, café y mango.' },
      { title: 'Troquel rasgable del contenedor', desc: 'Prueba de corte del troquel rasgable y planimetría del troquel del contenedor.' },
      { title: 'Fotografías finales y lámina', desc: 'Registro fotográfico de la pieza final y síntesis del proceso en la lámina de examen.' },
    ],
    downloads: [
      { name: 'Investigación Examen Taller Gráfico II', desc: 'PDF · investigación completa', url: 'assets/proyectos/examen-tg2/investigacion-examen-tg2.pdf', ext: 'PDF', size: '' },
      { name: 'Lámina Examen Taller Gráfico II', desc: 'PDF · lámina de examen', url: 'assets/proyectos/examen-tg2/lamina-examen-tg2.pdf', ext: 'PDF', size: '' },
      { name: 'Investigación 2 · Examen Taller Gráfico II', desc: 'PDF · conceptualización, referentes y contenido', url: 'assets/proyectos/examen-tg2/investigacion-2-examen-tg2.pdf', ext: 'PDF', size: '' },
    ],
    references: [
      { text: 'Alan. (2013). Sphingomonas phyllosphaerae [Fotografía]. Wikimedia Commons.', url: 'https://commons.wikimedia.org/wiki/File:Sphingomonas_phyllosphaerae_Alan.jpg' },
      { text: 'Anderson, K. (2025). Alphabet in motion [Libro pop-up].', url: 'https://www.kellianderson.com/books/alphabetinmotion.html' },
      { text: 'Archtober. (2026). Make your own pop-up book with Kelli Anderson [Taller]. Poster House.', url: 'https://www.archtober.org/2026-events/make-your-own-pop-up-book-with-kelli-anderson-214934' },
      { text: 'Christie’s. (s. f.). Phrases [Libro de Léopold Survage y Rose Adler, publicado por PAB en 1950].', url: 'https://www.christies.com/en/lot/lot-6251233' },
      { text: 'Daley, J. (2025, 28 de marzo). Tower tarot card meanings with infographic. PlayingCardDecks.com.', url: 'https://playingcarddecks.com/blogs/news/tower-tarot-card-meanings-with-infographic' },
      { text: 'D.designh. (s. f.). [Referentes de diseño editorial] [Publicación de Instagram]. Instagram.', url: 'https://www.instagram.com/p/DeW_k75AMK9/?img_index=9&xtok=a3c2eWZmbjZjbnJ4' },
      { text: 'D.designh. (s. f.). [Modo de apertura de una pieza editorial] [Publicación de Instagram]. Instagram.', url: 'https://www.instagram.com/p/DNvIUw22Apu/?hl=en&img_index=4' },
      { text: 'del Moral, R., & Grishin, S. Y. (1999). Volcanic disturbances and ecosystem recovery. En L. R. Walker (Ed.), Ecosystems of disturbed ground (pp. 137–160). Elsevier.', url: 'https://faculty.washington.edu/moral/publications/RDM_Grishin.pdf' },
      { text: 'Department of Medical Microbiology and Infectious Diseases, Erasmus MC. (s. f.). Bacillus licheniformis: Blood agar 48h culture incubated with O2 [Fotografía]. Microbe Canvas.', url: 'https://microbecanvas.com/Bacteria/gram-positive-rods/cells-with-spores/facultative-anaerobic-1/lecithinase-negative/bacillus-licheniformis.html' },
      { text: 'Double Dutch Design. (s. f.). Flower-gathering.', url: 'https://doubledutch-design.com/artwork/4901574.html' },
      { text: 'Elbel, B. (s. f.). Bookbinding tutorials. Ben Elbel.', url: 'https://benelbel.com/collections/bookbinding-tutorials' },
      { text: 'Faulkner, R. (2022). A large rock formation with a sky background [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-large-rock-formation-with-a-sky-background-A9jFsAI-0kg' },
      { text: 'gritney. (2026). [Fotografía de texturas orgánicas y patrones celulares]. Instagram.' },
      { text: 'Gry, T. (2021). A lava flow in the middle of a mountain [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-lava-flow-in-the-middle-of-a-mountain-As0MSiLXOsQ' },
      { text: 'Hadland, N., Hamilton, C. W., Björnsdóttir, S., & Duhamel, S. (2025). Three eruptions at the Fagradalsfjall Volcano in Iceland show rapid and predictable microbial community establishment. Communications Biology, 8, Artículo 1657.', url: 'https://doi.org/10.1038/s42003-025-09044-1' },
      { text: 'Hadland, N., Hamilton, C. W., & Duhamel, S. (2024). Young volcanic terrains are windows into early microbial colonization. Communications Earth & Environment, 5, Artículo 114.', url: 'https://doi.org/10.1038/s43247-024-01280-3' },
      { text: 'Hesign. (s. f.). Another reading.', url: 'https://www.hesign.com/works/another-reading' },
      { text: 'Kakao Pay Corp. (2021). Kakao Pay New Normal Kit [Proyecto de diseño]. Behance.', url: 'https://www.behance.net/gallery/131603375/Kakao-Pay-New-Normal-Kit' },
      { text: 'Koliadimas, D. [@dimitris_koliadimas]. (2018). [Publicación de Instagram]. Instagram.', url: 'https://www.instagram.com/p/BoR6l8whkB6/' },
      { text: 'Lequart. (1890). T16 Tarot.png [Carta de tarot, La Torre, Tarot de Marsella]. Wikimedia Commons.', url: 'https://commons.wikimedia.org/wiki/File:T16_Tarot.png' },
      { text: 'Manasses, C. (siglo XIV). Construction and destruction of the Tower of Babel [Miniatura de la Crónica de Manasés]. Wikimedia Commons.', url: 'https://commons.wikimedia.org/wiki/File:08-manasses-chronicle.jpg' },
      { text: 'Moreno-Gonzalez, R., Díaz, I. A., Christie, D. A., & Lara, A. (2024). Early vegetation recovery after the 2008–2009 explosive eruption of the Chaitén volcano, Chile. Diversity, 17(1), Artículo 14.', url: 'https://doi.org/10.3390/d17010014' },
      { text: 'PaperPan. (s. f.). PaperPan.', url: 'https://www.paperpan.it/' },
      { text: 'Pérez León, C. (2024). La Torre: significado, número y signo que representa. Lecturas.', url: 'https://www.lecturas.com/horoscopo/astrologia/torre-tarot-significado-numero-y-signo-que-representa_141348' },
      { text: 'Prado, T. (2015, 10 de marzo). La Torre y su implicancia en el tarot. Tarot de Tiziana.', url: 'https://tarotdetiziana.com/la-torre-y-su-implicancia-en-el-tarot/' },
      { text: 'Rang Li. (2023). Chinese nursery rhymes [Diseño de publicación]. ADC Awards, The One Club for Creativity.', url: 'https://www.oneclub.org/awards/adcawards/-award/49473/chinese-nursery-rhymes/' },
      { text: 'Real Academia Española. (s. f.). Caos. En Diccionario de la lengua española.', url: 'https://dle.rae.es/caos' },
      { text: 'Real Academia Española. (s. f.). Entropía. En Diccionario de la lengua española.', url: 'https://dle.rae.es/entrop%C3%ADa' },
      { text: 'Real Academia Española. (s. f.). Erupción. En Diccionario de la lengua española.', url: 'https://dle.rae.es/erupci%C3%B3n' },
      { text: 'Real Academia Española. (s. f.). Regeneración. En Diccionario de la lengua española.', url: 'https://dle.rae.es/regeneraci%C3%B3n' },
      { text: 'Renter, R. (2021). Brown and black abstract painting [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/brown-and-black-abstract-painting-lY86nIeUbQA' },
      { text: 'Smith, P. C. (1910). RWS Tarot 16 Tower [Carta de tarot, La Torre, Rider-Waite-Smith]. Wikimedia Commons.', url: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_16_Tower.jpg' },
      { text: 'smile_adventure_iceland. (2024). [Fotografía de flujos de lava incandescente y fisuras térmicas]. Instagram.' },
      { text: 'Staugaitis, L. (2018, 30 de julio). A pop-up homage to Caspar Henderson’s Book of Barely Imagined Beings by Maria Chernakova. Colossal.', url: 'https://www.thisiscolossal.com/2018/07/pop-up-book-by-maria-chernakova/' },
      { text: 'The Tower of Babel [Pintura de Pieter Bruegel el Viejo]. (1563). Wikimedia Commons.', url: 'https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_%28Vienna%29_-_Google_Art_Project_-_edited.jpg' },
      { text: 'The Tower (Major Arcana), Swiss 1JJ Tarot [Carta de tarot]. (ca. 1831–1838). Wikimedia Commons.', url: 'https://commons.wikimedia.org/wiki/File:1JJ_Tarot_-_Trump_16_-_French_-_La_Maison_de_Dieu.jpg' },
      { text: 'Wei-Haas, M. (2021, 30 de noviembre). How volcanic eruptions help nourish the world. National Geographic.', url: 'https://www.nationalgeographic.com/magazine/article/how-volcanic-eruptions-help-nourish-the-world' },
      { text: 'Wei-Haas, M. (2023, 9 de enero). She fell in love with the majesty of volcanoes—and changed how science sees them. National Geographic.', url: 'https://www.nationalgeographic.com/premium/article/fire-of-love-documentary-volcano-volcanologist-katia-krafft' },
      { text: 'Zotov, D. (2022). A group of people on a rock [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-group-of-people-on-a-rock-VPRt-yIeJEg' },
    ],
  },
  {
    id: 'p4',
    slug: 'proyecto-editorial-tgii',
    number: '03',
    title: 'Proyecto editorial unidad II',
    subject: 'Taller Gráfico II',
    icon: '📖',
    year: '2026',
    tags: ['editorial', 'Taller Gráfico II'],
    description: 'Pieza editorial desarrollada para la unidad II de Taller Gráfico II.',
    cover: 'assets/proyectos/proyecto-editorial-tgii/img/lance-anderson-G2SDLsJp3rg-unsplash.webp',
    gallery: [
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/ahtziri-lagarde-vWjm-jwJXN0-unsplash.webp', caption: 'Ahtziri Lagarde — fotografía de paisaje; fecha no consignada en las referencias bibliográficas.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/slnc-baoFb7tALIw-unsplash.webp', caption: 'SLNC (2026) — “A large school of small silver fish swimming underwater”. Fig. 2.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/juanma-clemente-alloza-tHbSmexz5Mk-unsplash.webp', caption: 'Juanma Clemente-Alloza (2018) — “School of gray fish”. Fig. 3.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/lance-anderson-G2SDLsJp3rg-unsplash.webp', caption: 'Lance Anderson (2017) — “School of gray fish”. Fig. 4.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/cooper-white-sCLjBcXeEB0-unsplash.webp', caption: 'Cooper White (2025) — “A bright orange goldfish swims in dark water”. Fig. 5.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/mtsjrdl-iswOz5fo-Vw-unsplash.webp', caption: 'mtsjrdl (2024) — “A man standing in front of a display of fish”. Fig. 6.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/siva-t-jTyBPNtGcR0-unsplash.webp', caption: 'Siva T. (2020) — “Gray fish on black surface”. Fig. 7.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/sergey-semin-DuhRJm_KBTA-unsplash.webp', caption: 'Sergey Semin (2020) — “Black and brown snake on brown sand”. Fig. 8.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/tarikul-raana-mSF6ikPWFrA-unsplash.webp', caption: 'Tarikul Raana (2022) — “A group of fish”. Fig. 9.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/bernd-dittrich-XAcNBd3s7MY-unsplash.webp', caption: 'Bernd Dittrich (2022) — “A white feather on the ground”. Fig. 10.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/maximilian-brand-qqd_cjBc1ws-unsplash.webp', caption: 'Maximilian Brand (2025) — “A dead bird on a gravel ground”. Fig. 11.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/max-griss-zl_j1Azc77I-unsplash.webp', caption: 'Max Griss (2021) — “Strawberry fruit on white ceramic plate”. Fig. 12.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/marcos-paulo-prado-OkethWwIIEU-unsplash.webp', caption: 'Marcos Paulo Prado (2020) — “School of fish in water”. Fig. 13.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/tien-vu-ngoc-0U8uFS_g5Yo-unsplash.webp', caption: 'Tien Vu Ngoc — fotografía de peces; fecha no consignada en las referencias bibliográficas.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/karyna-panchenko-2BDrlJL7uA0-unsplash.webp', caption: 'Karyna Panchenko (2022) — “A piece of raw salmon sitting on top of a cutting board”. Fig. 15.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/david-dvoracek-tQk3y00flv4-unsplash.webp', caption: 'David Dvořáček (2019) — “White and orange koi fish”. Fig. 16.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/annie-spratt-fNAF-MypQqI-unsplash.webp', caption: 'Annie Spratt — imagen complementaria; fecha no consignada en las referencias bibliográficas.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/jet-kim-_w-VVA8PrC0-unsplash.webp', caption: 'Jet Kim — imagen complementaria; fecha no consignada en las referencias bibliográficas.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/kenneth-cossin-dpkpkJn7nfY-unsplash.webp', caption: 'Kenneth Cossin — imagen complementaria; fecha no consignada en las referencias bibliográficas.' },
      { src: 'assets/proyectos/proyecto-editorial-tgii/img/sebastian-pena-lambarri-YV593oyMKmo-unsplash.webp', caption: 'Sebastian Peña Lambarri — imagen complementaria; fecha no consignada en las referencias bibliográficas.' },
    ],
    pdfs: [
      {
        src: 'assets/proyectos/proyecto-editorial-tgii/pdf/editorial-tgii.pdf',
        label: 'Pieza editorial · Unidad II',
        description: 'PDF · Taller Gráfico II',
      },
    ],
    emptyGallerySections: [
      { title: 'Fotos finales', scope: 'fotos-finales' },
    ],
    references: [
  { text: 'Fig. 1. Takeda, A. (2019). Yellow and green road sign near rocky wall [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/yellow-and-green-road-sign-near-rocky-wall--461rTEnnso' },
  { text: 'Fig. 2. SLNC. (2026). A large school of small silver fish swimming underwater [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-large-school-of-small-silver-fish-swimming-underwater-baoFb7tALIw' },
  { text: 'Fig. 3. Clemente-Alloza, J. (2018). School of gray fish [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/school-of-gray-fish-tHbSmexz5Mk' },
  { text: 'Fig. 4. Anderson, L. (2017). School of gray fish [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/school-of-gray-fish-G2SDLsJp3rg' },
  { text: 'Fig. 5. White, C. (2025). A bright orange goldfish swims in dark water [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-bright-orange-goldfish-swims-in-dark-water-sCLjBcXeEB0' },
  { text: 'Fig. 6. mtsjrdl. (2024). A man standing in front of a display of fish [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-man-standing-in-front-of-a-display-of-fish-iswOz5fo-Vw' },
  { text: 'Fig. 7. T, S. (2020). Gray fish on black surface [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/gray-fish-on-black-surface-jTyBPNtGcR0' },
  { text: 'Fig. 8. Semin, S. (2020). Black and brown snake on brown sand [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/black-and-brown-snake-on-brown-sand-DuhRJm_KBTA' },
  { text: 'Fig. 9. Raana, T. (2022). A group of fish [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-group-of-fish-mSF6ikPWFrA' },
  { text: 'Fig. 10. Dittrich, B. (2022). A white feather on the ground [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-white-feather-on-the-ground-XAcNBd3s7MY' },
  { text: 'Fig. 11. Brand, M. (2025). A dead bird on a gravel ground [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-dead-bird-on-a-gravel-ground-qqd_cjBc1ws' },
  { text: 'Fig. 12. Griss, M. (2021). Strawberry fruit on white ceramic plate [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/strawberry-fruit-on-white-ceramic-plate-zl_j1Azc77I' },
  { text: 'Fig. 13. Prado, M. P. (2020). School of fish in water [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/school-of-fish-in-water-OkethWwIIEU' },
  { text: 'Fig. 14. Raana, T. (2022). A pile of fish [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-pile-of-fish-FhCwSs77ivI' },
  { text: 'Fig. 15. Panchenko, K. (2022). A piece of raw salmon sitting on top of a cutting board [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/a-piece-of-raw-salmon-sitting-on-top-of-a-cutting-board-2BDrlJL7uA0' },
  { text: 'Fig. 16. Dvořáček, D. (2019). White and orange koi fish [Fotografía]. Unsplash.', url: 'https://unsplash.com/photos/white-and-orange-koi-fish-tQk3y00flv4' },

  { text: 'Nardone, G. (2016). La terapia degli attacchi di panico: Un trattamento efficace e rapido. Ponte alle Grazie.' },
  { text: 'Han, B.-C. (2012). La sociedad del cansancio. Herder.' },
],
  },
  /* ─── Acá agregar más proyectos ─── */
];
// Filtra el proyecto para que permanezca en los datos locales pero no se renderice en la web
const ACTIVE_PROJECTS = PROJECTS.filter((project) => !project.archived && project.id !== 'p1');
const ARCHIVED_PROJECTS = [];
/* ════════════════════════════════════════════════════
   FIN DE DATOS
   ════════════════════════════════════════════════════ */

let currentView = 'home', lbImages = [], lbIdx = 0;
const isFileProtocol = window.location.protocol === 'file:';
const sidebar   = document.getElementById('sidebar');
const overlay   = document.getElementById('overlay');
const hamburger = document.getElementById('hamburger');
const sidebarClose = document.getElementById('sidebar-close');
const viewRoot  = document.getElementById('view-root');
const sidebarNav = document.getElementById('sidebar-nav');
const topbarName = document.getElementById('topbar-name');
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const lbCounter = document.getElementById('lb-counter');
const scrollFab = document.getElementById('scroll-fab');
const scrollFabIcon = document.getElementById('scroll-fab-icon');

const openSidebar  = () => { sidebar.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow='hidden'; };
const closeSidebar = () => { sidebar.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow=''; };
hamburger.addEventListener('click', openSidebar);
sidebarClose.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);

function buildNav() {
  sidebarNav.innerHTML = `
    <div class="sb-group">
      <span class="sb-group-label">General</span>
      <button class="sb-item ${currentView==='home'?'active':''}" data-view="home">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        Inicio
      </button>
    </div>
    <div class="sb-sep"></div>
    <div class="sb-group">
      <span class="sb-group-label">Proyectos</span>
      ${ACTIVE_PROJECTS.map(p=>`
        <button class="sb-item ${currentView===p.id?'active':''}" data-view="${p.id}">
          <span class="sb-project-icon" aria-hidden="true">${p.icon || '•'}</span>
          ${p.number} — ${p.title}
        </button>`).join('')}
    </div>`;

  if (ARCHIVED_PROJECTS.length) {
    sidebarNav.innerHTML += `
      <div class="sb-sep"></div>
      <div class="sb-group">
        <span class="sb-group-label">Archivados</span>
        ${ARCHIVED_PROJECTS.map(p=>`
          <button class="sb-item ${currentView===p.id?'active':''}" data-view="${p.id}">
            <span class="sb-project-icon" aria-hidden="true">${p.icon || '🗃️'}</span>
            ${p.number} — ${p.title}
          </button>`).join('')}
      </div>`;
  }

  sidebarNav.querySelectorAll('.sb-item').forEach(btn => {
    btn.addEventListener('click', () => { navigate(btn.dataset.view); if(window.innerWidth<=768) closeSidebar(); });
  });
}

function routeForProject(project) { return project?.slug || project?.id || 'home'; }
function projectForRoute(route) { return PROJECTS.find((project) => route === project.slug || route === project.id); }

function navigate(id, replace = false) {
  currentView = id;
  const project = PROJECTS.find((item) => item.id === id);
  const route = project ? routeForProject(project) : 'home';
  const url = `${window.location.pathname}${window.location.search}${route === 'home' ? '' : `#${route}`}`;
  window.history[replace ? 'replaceState' : 'pushState']({}, '', url);
  buildNav();
  renderView();
  window.scrollTo({ top: 0 });
}

function updateScrollFab() {
  if (!scrollFab || !scrollFabIcon) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;

  if (maxScroll < 260) {
    scrollFab.classList.add('hidden');
    return;
  }

  // boton scroll top bottom
  scrollFab.classList.remove('hidden');
  const goTop = scrollTop > maxScroll * 0.45;
  scrollFab.dataset.direction = goTop ? 'up' : 'down';
  scrollFabIcon.textContent = goTop ? '↑' : '↓';
  const label = goTop ? 'Ir arriba' : 'Ir abajo';
  scrollFab.setAttribute('aria-label', label);
  scrollFab.title = label;
}

function renderView() {
  if (currentView==='home') { renderHome(); topbarName.textContent='Inicio'; }
  else { const p=PROJECTS.find(x=>x.id===currentView); if(p){ renderProject(p); topbarName.textContent=p.title; } }
}

function renderHome() {
  const cards = ACTIVE_PROJECTS.map((p, index)=>`
    <div class="project-card" data-view="${p.id}" tabindex="0" role="button" style="--card-index:${index}">
      <img class="project-card-img" src="${p.cover}" alt="${p.title}" loading="lazy"/>
      <div class="project-card-body">
        <div class="project-card-num">${p.number} · ${p.subject} · ${p.parte||p.year}</div>
        <div class="project-card-title">${p.title}</div>
        <div class="project-card-sub">${p.year}</div>
        <div class="project-card-tags">${p.tags.map(t=>`<span class="badge">${t}</span>`).join('')}</div>
      </div>
    </div>`).join('');

  viewRoot.innerHTML = `
    <div class="page">
      <div class="page-header">
        <h1 class="page-title">Archivo Anto Marino</h1>
        <p class="page-desc">Repositorio de proyectos académicos de diseño · 2025–2026</p>
      </div>
      <div class="section">
        <div class="projects-grid">${cards}</div>
      </div>
    </div>
    ${footerHTML()}`;

  viewRoot.querySelectorAll('.project-card').forEach(card=>{
    const go=()=>navigate(card.dataset.view);
    card.addEventListener('click',go);
    card.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' ')go(); });
  });
}

function renderProject(p) {
  const projectDesc = esc(p.description || '').replace(/\n/g, '<br>');
  const isMinimalProject = !!p.showOnlyGalleryAndReferences;
  const isFloraProject = !!p.floraLayout;
  const galleryThumbHTML = (img) => `<div class="gallery-thumb" data-gallery-src="${esc(img.src)}" data-gallery-caption="${esc(img.caption || '')}" tabindex="0" role="button"><img src="${esc(img.src)}" alt="${esc(img.caption || 'Imagen de galería')}" loading="eager" decoding="async" fetchpriority="high"/><div class="gallery-thumb-overlay"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></div></div>`;
  const renderImageSection = (title, images, scope) => {
    if (!images?.length) return '';
    const hasMore = images.length > 10;
    return `<div class="section" data-gallery-section${scope ? ` data-gallery-scope="${esc(scope)}"` : ''}><div class="section-label">${esc(title)} - ${images.length} archivos</div><div class="gallery-grid${hasMore ? ' gallery-grid-limited' : ''}">${images.map((img) => galleryThumbHTML(img)).join('')}</div>${hasMore ? '<button class="btn btn-outline gallery-load-more" type="button">Cargar más imágenes</button>' : ''}</div>`;
  };
  const renderEmptyGallerySection = (title, scope) => `<div class="section gallery-empty-section" data-gallery-section${scope ? ` data-gallery-scope="${esc(scope)}"` : ''}><div class="section-label">${esc(title)} - 0 archivos</div><div class="gallery-empty">Aún no hay fotos cargadas en esta galería.</div></div>`;
  let html = `<div class="project-page">
    <button class="back-btn" id="back-btn">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
      Volver a proyectos
    </button>
    <div class="project-header-card">
      <img class="project-cover" src="${p.cover}" alt="${p.title}"/>
      <div class="project-header-body">
        <div class="project-kicker">${p.subject} · ${p.year}${p.parte?' · '+p.parte:''}</div>
        <h2 class="project-title">${p.title}</h2>
        <p class="project-desc">${projectDesc}</p>
        <div class="project-meta-row">${p.tags.map(t=>`<span class="badge badge-secondary">${t}</span>`).join('')}</div>
      </div>
    </div>`;

  if (p.callout) {
    html += `<div class="callout">${p.callout.icon ? `<span class="callout-icon">${p.callout.icon}</span>` : ''}<div class="callout-body">${p.callout.text}</div></div>`;
  }

  if (p.infoAdicional && !isMinimalProject) {
    html += `
    <div class="section">
      <div class="section-label">Información Institucional</div>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-family: var(--font); font-size: 14px;">${p.infoAdicional.autora ? `
        <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
          <td style="padding: 10px 0; font-weight: 600; color: #111; width: 30%;">Autora:</td>
          <td style="padding: 10px 0; color: #444;">${esc(p.infoAdicional.autora)}</td>
        </tr>` : ''}
        <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
          <td style="padding: 10px 0; font-weight: 600; color: #111; width: 30%;">Año Académico:</td>
          <td style="padding: 10px 0; color: #444;">${esc(p.infoAdicional.anoAcademico || '')}</td>
        </tr>
        <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
          <td style="padding: 10px 0; font-weight: 600; color: #111;">Docentes Guías:</td>
          <td style="padding: 10px 0; color: #444;">${esc(p.infoAdicional.docentes || '')}</td>
        </tr>
        <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
          <td style="padding: 10px 0; font-weight: 600; color: #111;">Institución:</td>
          <td style="padding: 10px 0; color: #444;">${esc(p.infoAdicional.institucion || '')}</td>
        </tr>
      </table>
    </div>`;
  }

  const videoGallery = [
    ...(p.videos || []).map((video) => ({ ...video, vertical: false })),
    ...(p.verticalVideos || []).map((video) => ({ ...video, vertical: true })),
  ];

  if (isFloraProject) {
    const galleryByScope = (scope) => p.gallerySections?.find((section) => section.scope === scope);
    const pdfByScope = (scope) => p.pdfSections?.find((section) => section.scope === scope);
    const renderPdfScope = (scope) => {
      const section = pdfByScope(scope);
      return section?.pdfs?.length ? renderPdfSection(p.id, section.title, section.pdfs, section.scope) : '';
    };

    html += renderImageSection('Flora nativa', galleryByScope('flora-nativa')?.images, 'flora-nativa');
    html += renderPdfScope('laminas-principales');
    html += renderPdfScope('ficha-tecnica');
    html += renderPdfScope('manual-de-marca');
    html += renderImageSection('Bocetos proceso', galleryByScope('bocetos-proceso')?.images, 'bocetos-proceso');
    html += renderImageSection('Ilustraciones', galleryByScope('ilustraciones')?.images, 'ilustraciones');
    html += renderPdfScope('afiches');
    if (videoGallery.length) {
      html += `<div class="section"><div class="section-label">Animación</div><div class="video-grid">${videoGallery.map((video) => `<article class="video-card"><div class="video-frame"><video controls playsinline preload="metadata" data-video-thumb data-video-src="${esc(video.src)}"><source src="${esc(video.src)}" type="${esc(video.type || 'video/mp4')}"></video></div><div class="media-caption"><span>${esc(video.title || 'Animación')}</span></div></article>`).join('')}</div></div>`;
    }
  } else if (p.gallerySections?.length) {
    p.gallerySections.forEach((section, index) => {
      if (section?.images?.length) {
        html += renderImageSection(section.title || `Galería ${index + 1}`, section.images, section.scope || `gallery-${index}`);
      }
    });
  } else {
    html += renderImageSection('Galería', p.gallery, 'gallery');
  }
  if (p.emptyGallerySections?.length) {
    p.emptyGallerySections.forEach((section) => {
      html += renderEmptyGallerySection(section.title, section.scope);
    });
  }

  if (!isFloraProject && p.pdfs?.length) {
    html += renderPdfSection(p.id, 'Láminas PDF', p.pdfs, 'primary');
  }

  if (!isFloraProject && p.pdfSections?.length) {
    p.pdfSections.forEach((section, index) => {
      if (section?.pdfs?.length) {
        html += renderPdfSection(p.id, section.title || `PDF ${index + 1}`, section.pdfs, section.scope || `custom-${index}`);
      }
    });
  }

  if (!isMinimalProject && p.text?.trim()) html+=`<div class="section"><div class="section-label">Contenido de la investigación</div><div class="prose">${marked.parse(p.text)}</div></div>`;

  if (!isMinimalProject && p.textMedia?.length) {
    html += `<div class="section"><div class="section-label">Fotos de apoyo</div><div class="support-grid">${p.textMedia.map((item, idx) => `<figure class="support-card support-card-${(idx % 3) + 1}"><img src="${esc(item.src)}" alt="${esc(item.caption || '')}" loading="lazy" decoding="async"/><figcaption>${esc(item.caption || '')}</figcaption></figure>`).join('')}</div></div>`;
  }

  if (!isMinimalProject && p.svgViewer?.src) {
    html += `<div class="section"><div class="section-label">${esc(p.svgViewer.title || 'Visualizador SVG')}</div><figure class="svg-viewer"><img src="${esc(p.svgViewer.src)}" alt="${esc(p.svgViewer.caption || p.svgViewer.title || 'SVG')}" loading="lazy" decoding="async"/></figure></div>`;
  }

  if (!isFloraProject && p.mainVideo?.src) {
    html += `<div class="section"><div class="section-label">Video principal</div><article class="video-main"><div class="video-frame"><video controls playsinline preload="metadata" data-video-thumb data-video-src="${esc(p.mainVideo.src)}"><source src="${esc(p.mainVideo.src)}" type="${esc(p.mainVideo.type || 'video/mp4')}"></video></div><div class="media-caption"><span>${esc(p.mainVideo.title || 'Video principal')}</span></div></article></div>`;
  }

  if (!isFloraProject && p.embedVideo?.youtubeId) {
    const embedTitle = p.embedVideo.title || 'Video';
    html += `<div class="section"><div class="section-label">Video</div><article class="video-main"><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.embedVideo.youtubeId)}" title="${esc(embedTitle)}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen style="display:block;width:100%;aspect-ratio:16/9;border:0;background:#0f0f10;"></iframe></div><div class="media-caption"><span>${esc(embedTitle)}</span></div></article></div>`;
  }

  if (!isFloraProject && videoGallery.length) {
    html += `<div class="section"><div class="section-label">Galería de video</div><div class="video-grid">${videoGallery.map((video, idx) => {
      const hasSrc = !!video.src;
      const videoClass = video.vertical ? ' video-card-vertical' : '';
      const frameClass = video.vertical ? ' video-frame-vertical' : '';
      return `<article class="video-card${videoClass}${hasSrc ? '' : ' is-placeholder'}"><div class="video-frame${frameClass}${hasSrc ? '' : ' video-frame-placeholder'}">${hasSrc ? `<video controls playsinline preload="metadata" data-video-thumb data-video-src="${esc(video.src)}"><source src="${esc(video.src)}" type="${esc(video.type || 'video/mp4')}"></video>` : `<div class="video-empty"><strong>${esc(video.title || 'Video')}</strong><span>${esc(video.description || 'Sube aqui tu video para previsualizarlo.')}</span></div>`}</div><div class="media-caption"><span>${esc(video.title || `Video ${idx + 1}`)}</span><p>${esc(video.description || '')}</p></div></article>`;
    }).join('')}</div></div>`;
  }

  if (!isMinimalProject) {
    html += renderImageSection('Referentes', p.referentes, 'referentes');
    html += renderImageSection('Fotos Aconcagua', p.aconcaguaImages, 'aconcagua');
    html += renderImageSection('Fotos finales', p.finalImages, 'final');
  }

  if (!isMinimalProject && p.model3d) {
    const modelStageId = `model-stage-${p.id}`;
    const modelSrc = p.model3d.src || '';
    html += `<div class="section"><div class="model-viewer model-viewer-full"><div class="model-scene${modelSrc ? ' model-scene-stl' : ''}"${modelSrc ? ` id="${modelStageId}" data-stl-viewer="${p.id}" data-stl-src="${esc(modelSrc)}"` : ''} aria-label="${esc(p.model3d.title || 'Visualizador 3D')}">${modelSrc ? `<div class="model-loading" aria-hidden="true"><div class="model-loading-text">El visor 3D se activa solo cuando pulses “Ver modelo 3D”.</div><button class="btn btn-outline btn-sm" type="button" data-stl-open="${p.id}">Ver modelo 3D</button></div>` : `<div class="model-cube"><div class="cube-face cube-front"></div><div class="cube-face cube-back"></div><div class="cube-face cube-right"></div><div class="cube-face cube-left"></div><div class="cube-face cube-top"></div><div class="cube-face cube-bottom"></div></div>`}</div></div></div>`;
  }

  if (!isMinimalProject && p.timeline?.length) {
    html+=`<div class="section"><div class="section-label">Proceso de trabajo</div><div class="timeline">${
      p.timeline.map(t=>`<div class="tl-item"><div class="tl-line"><div class="tl-dot"></div><div class="tl-connector"></div></div><div class="tl-content"><div class="tl-title">${t.title}</div><div class="tl-subtitle">${t.desc}</div></div></div>`).join('')
    }</div></div>`;
  }

  if (!isMinimalProject && p.downloads?.length) {
    html+=`<div class="section"><div class="section-label">Descargables</div><div class="downloads-list">${
      p.downloads.map(d=>`<a class="dl-row" href="${esc(d.url)}" download target="_blank" rel="noopener">
        <div class="dl-ext ${d.ext.toLowerCase()}">${esc(d.ext)}</div>
        <div class="dl-info"><span class="dl-name">${esc(d.name)}</span><span class="dl-desc">${esc(d.desc)}</span></div>
        <span class="dl-size">${esc(d.size)}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color:var(--muted-foreground);flex-shrink:0"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </a>`).join('')
    }</div></div>`;
  }

  if (!isMinimalProject && p.stage2) {
    html += `<div class="section"><div class="section-label">${esc(p.stage2.title)}</div>${p.stage2.description?.trim() ? `<div class="prose">${marked.parse(p.stage2.description)}</div>` : ''}</div>`;

    if (p.stage2.pdfs?.length) {
      html += renderPdfSection(p.id, 'Láminas PDF', p.stage2.pdfs, 'stage2');
    }
  }

  if (!isMinimalProject && p.typography?.fonts?.length) {
    const typeInputId = `type-preview-input-${p.id}`;
    const defaultSample = esc(p.typography.sample || 'REBALSE');
    html += `<div class="section">
      <div class="section-label">${esc(p.typography.title || 'Visualizador de tipografías')}</div>
      <div class="type-viewer-controls">
        <label for="${typeInputId}" class="type-viewer-label">Texto de prueba</label>
        <input id="${typeInputId}" class="type-viewer-input" type="text" value="${defaultSample}" maxlength="90"/>
      </div>
      <div class="type-viewer-grid">
        ${p.typography.fonts.map((font) => {
          const variants = font.variants?.length ? font.variants : [{ label: font.style || 'Default', family: font.family }];
          const first = variants[0];
          const family = first.family || font.family;
          const weight = first.weight ? `font-weight:${first.weight};` : '';
          const fstyle = first.fontStyle ? `font-style:${first.fontStyle};` : '';
          return `<article class="type-card">
            <div class="type-card-head">
              <div>
                <div class="type-card-name">${esc(font.name)}</div>
                <div class="type-card-meta">${esc(font.source || '')}</div>
              </div>
              <div class="type-card-meta type-card-meta-right">${esc(font.style || '')}</div>
            </div>
            <div class="type-sample" style="font-family:${esc(family)};${weight}${fstyle}" data-type-preview="${p.id}">${defaultSample}</div>
            <div class="type-card-info">
              <span>${esc(font.license || '')}</span>
              <span>${esc(font.usage || '')}</span>
            </div>
            <div class="type-variant-list">
              ${variants.map((variant) => `<button class="type-variant-select" type="button" data-type-preview="${p.id}" data-family="${esc(variant.family || font.family)}" data-weight="${esc(variant.weight || '')}" data-font-style="${esc(variant.fontStyle || '')}">${esc(variant.label || variant.family || font.family)}</button>`).join('')}
            </div>
          </article>`;
        }).join('')}
      </div>
    </div>`;
  }

  if (p.references?.length) {
    html += `<div class="section"><div class="section-label">Referencias bibliográficas</div><div class="ref-list">${p.references.map((ref, idx) => `<div class="ref-item"><span class="ref-index">${idx + 1}.</span> <span class="ref-text">${esc(ref.text)}</span> <a href="${esc(ref.url)}" target="_blank" rel="noopener">${esc(ref.url)}</a></div>`).join('')}</div></div>`;
  }

  viewRoot.innerHTML = html + footerHTML();

  // Asignar la función de regresar al inicio al presionar el botón
  const backBtn = document.getElementById('back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      navigate('home');
    });
  }

  setupGalleryInteractions();
  setupTypographyViewer(p.id);
  setupPdfInteractions();
  setupStlLauncher(p.id);
  setupVideoThumbnails(p.id);

  if (p.pdfs?.length) p.pdfs.forEach((pdf, i) => { if (pdf.src) renderPDF(pdf.src, `pdfcanvas-${p.id}-primary-${i}`); });
  if (p.pdfSections?.length) {
    p.pdfSections.forEach((section, sectionIndex) => {
      const scope = section.scope || `custom-${sectionIndex}`;
      section.pdfs?.forEach((pdf, idx) => {
        if (pdf.src) renderPDF(pdf.src, `pdfcanvas-${p.id}-${scope}-${idx}`);
      });
    });
  }
  if (p.stage2?.pdfs?.length) p.stage2.pdfs.forEach((pdf, i) => { if (pdf.src) renderPDF(pdf.src, `pdfcanvas-${p.id}-stage2-${i}`); });
}

function setupStlLauncher(projectId) {
  const trigger = viewRoot.querySelector(`[data-stl-open="${projectId}"]`);
  if (!trigger) return;

  trigger.addEventListener('click', () => {
    setupStlViewer(projectId);
  });
}

function setupGalleryInteractions() {
  const sections = Array.from(viewRoot.querySelectorAll('[data-gallery-section]'));
  if (!sections.length) return;

  sections.forEach((section) => {
    const grid = section.querySelector('.gallery-grid-limited');
    const loadMore = section.querySelector('.gallery-load-more');
    if (grid && loadMore) {
      loadMore.addEventListener('click', () => {
        grid.classList.remove('gallery-grid-limited');
        loadMore.remove();
      });
    }
    const thumbs = Array.from(section.querySelectorAll('.gallery-thumb[data-gallery-src]'));
    const images = thumbs.map((thumb) => ({
      src: thumb.getAttribute('data-gallery-src') || '',
      caption: thumb.getAttribute('data-gallery-caption') || '',
    })).filter((img) => img.src);

    thumbs.forEach((thumb, idx) => {
      const open = () => {
        if (!images.length) return;
        lbImages = images;
        openLightbox(idx);
      };

      thumb.addEventListener('click', open);
      thumb.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open();
        }
      });
    });
  });
}

function renderPdfSection(projectId, title, pdfs, scope) {
  const sectionId = `pdf-section-${projectId}-${scope}`;
  const gridId = `pdf-grid-${projectId}-${scope}`;
  return `<div class="section pdf-section" id="${sectionId}" data-pdf-section>
    <div class="pdf-section-head">
      <div class="section-label">${esc(title)}</div>
      <button class="pdf-toggle-btn" type="button" data-pdf-toggle data-target="${gridId}" aria-expanded="true">Ocultar PDFs / láminas</button>
    </div>
    <div class="pdf-grid" id="${gridId}">
      ${pdfs.map((pdf, idx) => {
        const cid = `pdfcanvas-${projectId}-${scope}-${idx}`;
        return `<article class="pdf-card" tabindex="0" role="button" data-pdf-card data-target="${cid}" aria-expanded="false">
          <div class="pdf-card-preview">
            <div class="pdf-pages pdf-pages--compact" id="${cid}"><div class="pdf-loading">Cargando lámina…</div></div>
          </div>
          <div class="pdf-card-meta">
            <div class="pdf-card-title">${esc(pdf.label)}</div>
            <div class="pdf-card-desc">${esc(pdf.description || '')}</div>
            <div class="pdf-card-actions">
              <span class="pdf-card-hint">Click para agrandar</span>
              <a href="${esc(pdf.src)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm pdf-open-link">Abrir PDF</a>
            </div>
          </div>
        </article>`;
      }).join('')}
    </div>
  </div>`;
}

function setupPdfInteractions() {
  const sections = viewRoot.querySelectorAll('[data-pdf-section]');
  if (!sections.length) return;

  sections.forEach((section) => {
    const toggleBtn = section.querySelector('[data-pdf-toggle]');
    const grid = section.querySelector('.pdf-grid');
    if (toggleBtn && grid) {
      toggleBtn.addEventListener('click', () => {
        const hidden = grid.classList.toggle('is-hidden');
        toggleBtn.setAttribute('aria-expanded', String(!hidden));
        toggleBtn.textContent = hidden ? 'Mostrar PDFs / láminas' : 'Ocultar PDFs / láminas';
      });
    }

    section.querySelectorAll('[data-pdf-card]').forEach((card) => {
      const toggleCard = () => {
        const expanded = card.classList.toggle('is-expanded');
        card.setAttribute('aria-expanded', String(expanded));
      };

      card.addEventListener('click', (event) => {
        if (event.target.closest('a, button')) return;
        toggleCard();
      });
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleCard();
        }
      });
    });
  });
}

function setupStlViewer(projectId) {
  const stage = viewRoot.querySelector(`[data-stl-viewer="${projectId}"]`);
  if (!stage || !stage.dataset.stlSrc || stage.dataset.stlReady === 'true') return;
  const src = stage.dataset.stlSrc;
  stage.dataset.stlReady = 'true';
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.className = 'model-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);

  const overlay = document.createElement('div');
  overlay.className = 'model-overlay';
  overlay.innerHTML = '<div class="model-loading"><div class="model-loading-dot"></div><div class="model-loading-text">Cargando STL...</div></div>';
  stage.appendChild(overlay);

  const context = canvas.getContext('2d');
  if (!context) {
    stage.innerHTML = '<div class="model-loading">No se pudo inicializar el visor 3D.</div>';
    return;
  }

  const state = {
    yaw: 0.7,
    pitch: -0.35,
    zoom: 1,
    dragging: false,
    lastX: 0,
    lastY: 0,
    autoRotate: true,
  };

  const lightDirection = normalizeVector({ x: 0.35, y: 0.7, z: 0.6 });

  const resize = () => {
    const width = Math.max(1, stage.clientWidth || 320);
    const height = Math.max(1, stage.clientHeight || 420);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(stage);

  const draw = (triangles, bounds) => {
    const width = stage.clientWidth || 320;
    const height = stage.clientHeight || 420;
    context.clearRect(0, 0, width, height);

    const bg = context.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, '#fcfcfd');
    bg.addColorStop(1, '#f2f2ef');
    context.fillStyle = bg;
    context.fillRect(0, 0, width, height);

    const size = Math.max(bounds.maxX - bounds.minX, bounds.maxY - bounds.minY, bounds.maxZ - bounds.minZ) || 1;
    const scale = Math.min(width, height) * 0.34 / size;
    const cameraDistance = Math.max(280, size * 2.4);

    const projected = triangles
      .map((triangle) => {
        const p1 = projectStlVertex(triangle[0], state.yaw, state.pitch, width, height, scale, cameraDistance, state.zoom);
        const p2 = projectStlVertex(triangle[1], state.yaw, state.pitch, width, height, scale, cameraDistance, state.zoom);
        const p3 = projectStlVertex(triangle[2], state.yaw, state.pitch, width, height, scale, cameraDistance, state.zoom);
        const faceNormal = normalizeVector(crossVector(subtractVector(p2.rotated, p1.rotated), subtractVector(p3.rotated, p1.rotated)));
        const depth = (p1.z + p2.z + p3.z) / 3;
        const lighting = Math.max(0.15, 0.25 + dotVector(faceNormal, lightDirection) * 0.75);
        return { points: [p1, p2, p3], depth, lighting };
      })
      .sort((a, b) => a.depth - b.depth);

    projected.forEach((triangle) => {
      context.beginPath();
      context.moveTo(triangle.points[0].x, triangle.points[0].y);
      context.lineTo(triangle.points[1].x, triangle.points[1].y);
      context.lineTo(triangle.points[2].x, triangle.points[2].y);
      context.closePath();
      const shade = Math.round(28 + triangle.lighting * 180);
      context.fillStyle = `rgb(${shade}, ${shade}, ${shade + 2})`;
      context.strokeStyle = 'rgba(15, 15, 16, 0.12)';
      context.lineWidth = 1;
      context.fill();
      context.stroke();
    });

    context.strokeStyle = 'rgba(17, 17, 19, 0.08)';
    context.lineWidth = 1;
    context.strokeRect(0.5, 0.5, width - 1, height - 1);
  };

  const renderState = (geometry) => {
    const triangles = geometry.triangles.map((triangle) => triangle.map((vertex) => ({
      x: vertex.x - geometry.center.x,
      y: vertex.y - geometry.center.y,
      z: vertex.z - geometry.center.z,
    })));

    const bounds = geometry.bounds;
    const animate = () => {
      if (state.autoRotate && !state.dragging) {
        state.yaw += 0.0025;
      }
      draw(triangles, bounds);
      requestAnimationFrame(animate);
    };

    resize();
    overlay.remove();
    animate();
  };

  const onPointerDown = (event) => {
    state.dragging = true;
    state.autoRotate = false;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    stage.classList.add('is-dragging');
    canvas.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!state.dragging) return;
    const deltaX = event.clientX - state.lastX;
    const deltaY = event.clientY - state.lastY;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.yaw += deltaX * 0.008;
    state.pitch = clampValue(state.pitch + deltaY * 0.008, -1.25, 1.25);
  };

  const onPointerUp = (event) => {
    state.dragging = false;
    stage.classList.remove('is-dragging');
    canvas.releasePointerCapture?.(event.pointerId);
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerUp);
  canvas.addEventListener('wheel', (event) => {
    event.preventDefault();
    const delta = Math.sign(event.deltaY) * 0.08;
    state.zoom = clampValue(state.zoom - delta, 0.55, 2.15);
    state.autoRotate = false;
  }, { passive: false });
  canvas.addEventListener('dblclick', () => {
    state.yaw = 0.7;
    state.pitch = -0.35;
    state.zoom = 1;
    state.autoRotate = true;
  });

  fetch(new URL(src, document.baseURI).href)
    .then((response) => {
      if (!response.ok) throw new Error('No se pudo leer el STL');
      return response.arrayBuffer();
    })
    .then((buffer) => parseBinaryStl(buffer))
    .then((geometry) => renderState(geometry))
    .catch(() => {
      observer.disconnect();
      stage.innerHTML = '<div class="model-loading">No se pudo cargar el STL.</div>';
    });
}

function parseBinaryStl(buffer) {
  const data = new DataView(buffer);
  const triangleCount = data.getUint32(80, true);
  const triangles = [];
  let offset = 84;
  const bounds = {
    minX: Infinity,
    minY: Infinity,
    minZ: Infinity,
    maxX: -Infinity,
    maxY: -Infinity,
    maxZ: -Infinity,
  };

  for (let index = 0; index < triangleCount; index += 1) {
    offset += 12;
    const triangle = [];

    for (let vertexIndex = 0; vertexIndex < 3; vertexIndex += 1) {
      const vertex = {
        x: data.getFloat32(offset, true),
        y: data.getFloat32(offset + 4, true),
        z: data.getFloat32(offset + 8, true),
      };
      triangle.push(vertex);
      bounds.minX = Math.min(bounds.minX, vertex.x);
      bounds.minY = Math.min(bounds.minY, vertex.y);
      bounds.minZ = Math.min(bounds.minZ, vertex.z);
      bounds.maxX = Math.max(bounds.maxX, vertex.x);
      bounds.maxY = Math.max(bounds.maxY, vertex.y);
      bounds.maxZ = Math.max(bounds.maxZ, vertex.z);
      offset += 12;
    }

    triangles.push(triangle);
    offset += 2;
  }

  const center = {
    x: (bounds.minX + bounds.maxX) / 2,
    y: (bounds.minY + bounds.maxY) / 2,
    z: (bounds.minZ + bounds.maxZ) / 2,
  };

  return { triangles, bounds, center };
}

function projectStlVertex(vertex, yaw, pitch, width, height, scale, cameraDistance, zoom) {
  const rotated = rotateVertex(vertex, yaw, pitch);
  const perspective = cameraDistance / (cameraDistance - rotated.z);
  return {
    x: width / 2 + rotated.x * scale * perspective * zoom,
    y: height / 2 - rotated.y * scale * perspective * zoom,
    z: rotated.z,
    rotated,
  };
}

function rotateVertex(vertex, yaw, pitch) {
  const cosYaw = Math.cos(yaw);
  const sinYaw = Math.sin(yaw);
  const cosPitch = Math.cos(pitch);
  const sinPitch = Math.sin(pitch);

  const x1 = vertex.x * cosYaw - vertex.z * sinYaw;
  const z1 = vertex.x * sinYaw + vertex.z * cosYaw;
  const y1 = vertex.y * cosPitch - z1 * sinPitch;
  const z2 = vertex.y * sinPitch + z1 * cosPitch;

  return { x: x1, y: y1, z: z2 };
}

function subtractVector(a, b) {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function crossVector(a, b) {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function dotVector(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function normalizeVector(vector) {
  const length = Math.hypot(vector.x, vector.y, vector.z) || 1;
  return { x: vector.x / length, y: vector.y / length, z: vector.z / length };
}

function clampValue(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function setupVideoThumbnails(projectId) {
  const videos = viewRoot.querySelectorAll(`video[data-video-thumb][data-video-src]`);
  if (!videos.length) return;

  videos.forEach((videoEl) => {
    const src = videoEl.dataset.videoSrc;
    if (!src || videoPosterCache.has(src)) {
      const cached = videoPosterCache.get(src);
      if (cached) cached.then((poster) => { if (poster && videoEl.isConnected) videoEl.poster = poster; });
      return;
    }

    const posterPromise = captureVideoPoster(src)
      .then((poster) => {
        if (poster && videoEl.isConnected) videoEl.poster = poster;
        return poster;
      })
      .catch(() => null);

    videoPosterCache.set(src, posterPromise);
  });
}

async function captureVideoPoster(src) {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.preload = 'auto';
    video.muted = true;
    video.playsInline = true;
    video.src = src;

    const cleanup = () => {
      video.removeAttribute('src');
      video.load();
    };

    const fail = () => {
      cleanup();
      reject(new Error('No se pudo generar la miniatura del video.'));
    };

    video.addEventListener('error', fail, { once: true });
    video.addEventListener('loadeddata', async () => {
      try {
        const seekTime = Math.min(0.3, Math.max(0.05, (video.duration || 1) * 0.05));
        video.currentTime = seekTime;
      } catch (error) {
        fail();
      }
    }, { once: true });

    video.addEventListener('seeked', () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Canvas no disponible');
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const poster = canvas.toDataURL('image/jpeg', 0.82);
        cleanup();
        resolve(poster);
      } catch (error) {
        fail();
      }
    }, { once: true });

    video.load();
  });
}

function setupTypographyViewer(projectId) {
  const input = document.getElementById(`type-preview-input-${projectId}`);
  if (!input) return;

  const samples = viewRoot.querySelectorAll(`.type-sample[data-type-preview="${projectId}"]`);
  const variantSelects = viewRoot.querySelectorAll(`.type-variant-select[data-type-preview="${projectId}"]`);
  const updateSamples = () => {
    const text = input.value?.trim() || 'REBALSE';
    samples.forEach((sample) => {
      sample.textContent = text;
    });
  };

  input.addEventListener('input', updateSamples);

  variantSelects.forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.type-card');
      const sample = card?.querySelector('.type-sample');
      if (!sample) return;

      const family = button.dataset.family || 'Poppins';
      const weight = button.dataset.weight || '';
      const fontStyle = button.dataset.fontStyle || '';

      sample.style.fontFamily = `'${family}', var(--font)`;
      sample.style.fontWeight = weight || '400';
      sample.style.fontStyle = fontStyle || 'normal';
    });
  });
}

async function ensureDynamicFont(family, source) {
  if (!family || !source || loadedDynamicFonts.has(family)) return;

  try {
    const fontFace = new FontFace(family, `url('${source}')`);
    await fontFace.load();
    document.fonts.add(fontFace);
    loadedDynamicFonts.add(family);
  } catch (error) {
    console.warn('No se pudo cargar la variante tipografica:', source, error);
  }
}

function setupReferencesToggle() {
  const buttons = viewRoot.querySelectorAll('.ref-more-btn');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-ref-target');
      if (!targetId) return;

      const list = document.getElementById(targetId);
      if (!list) return;

      const hiddenItems = list.querySelectorAll('.ref-item.is-hidden');
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const nextExpanded = !isExpanded;

      hiddenItems.forEach((item) => {
        item.style.display = nextExpanded ? 'block' : 'none';
      });

      btn.setAttribute('aria-expanded', String(nextExpanded));
      const label = btn.querySelector('.ref-more-label');
      if (label) label.textContent = nextExpanded ? 'Ver menos' : 'Ver más';
      btn.classList.toggle('expanded', nextExpanded);
    });
  });
}

async function renderPDF(src, cid) {
  const el=document.getElementById(cid); if(!el) return;

  if (isFileProtocol) {
    el.innerHTML = `<object class="pdf-embed" data="${esc(src)}" type="application/pdf">
      <div class="pdf-loading">No se pudo abrir el visor incrustado. Podés usar <a href="${esc(src)}" target="_blank" rel="noopener">este enlace directo al PDF</a>.</div>
    </object>`;
    return;
  }

  try {
    const pdf=await pdfjsLib.getDocument(src).promise;
    el.innerHTML='';
    const page=await pdf.getPage(1);
    const vp=page.getViewport({scale:1.2});
    const canvas=document.createElement('canvas');
    canvas.width=vp.width; canvas.height=vp.height;
    await page.render({canvasContext:canvas.getContext('2d'),viewport:vp}).promise;
    el.appendChild(canvas);
  } catch(e){
    el.innerHTML=`<div class="pdf-loading">No se pudo cargar la lámina. Prueba abrir el archivo en una pestaña nueva: <a href="${esc(src)}" target="_blank" rel="noopener">abrir PDF</a>.</div>`;
  }
}

function openLightbox(i){ lbIdx=i; updateLB(); lightbox.classList.add('open'); document.body.style.overflow='hidden'; }
function closeLightbox(){ lightbox.classList.remove('open'); document.body.style.overflow=''; }
function updateLB(){
  const img = lbImages[lbIdx];
  if (!img) return;
  lbImg.classList.add('is-loading');
  lbImg.alt=img.caption||'Imagen de galería';
  lbImg.onload = () => lbImg.classList.remove('is-loading');
  lbImg.onerror = () => {
    lbImg.classList.remove('is-loading');
    lbCaption.textContent = 'No se pudo cargar esta imagen';
  };
  lbImg.src='';
  lbImg.src=img.src;
  lbCaption.textContent=img.caption||'';
  lbCounter.textContent=`${lbIdx+1} / ${lbImages.length}`;
}
document.getElementById('lb-close').addEventListener('click',closeLightbox);
document.getElementById('lb-prev').addEventListener('click',()=>{ lbIdx=(lbIdx-1+lbImages.length)%lbImages.length; updateLB(); });
document.getElementById('lb-next').addEventListener('click',()=>{ lbIdx=(lbIdx+1)%lbImages.length; updateLB(); });
lightbox.addEventListener('click',e=>{ if(e.target===lightbox) closeLightbox(); });
document.addEventListener('keydown',e=>{
  if(!lightbox.classList.contains('open')) return;
  if(e.key==='Escape') closeLightbox();
  if(e.key==='ArrowLeft'){ lbIdx=(lbIdx-1+lbImages.length)%lbImages.length; updateLB(); }
  if(e.key==='ArrowRight'){ lbIdx=(lbIdx+1)%lbImages.length; updateLB(); }
});

if (scrollFab) {
  scrollFab.addEventListener('click', () => {
    const direction = scrollFab.dataset.direction === 'up' ? 'up' : 'down';
    const targetTop = direction === 'up' ? 0 : document.documentElement.scrollHeight;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
  window.addEventListener('scroll', updateScrollFab, { passive: true });
  window.addEventListener('resize', updateScrollFab);
}

function footerHTML(){
  return `<footer>
    <div class="footer-grid">
      <div class="footer-about">
        <h3 class="footer-h">Sobre este archivo</h3>
        <p class="footer-p">Repositorio personal de proyectos académicos de diseño.</p>
        <div class="footer-bullets">
          <div class="footer-bullet"><div class="footer-dot"></div><span>Uso personal</span></div>
          <div class="footer-bullet"><div class="footer-dot"></div><span>Sin recolección de datos</span></div>
          <div class="footer-bullet"><div class="footer-dot"></div><span>Procesamiento local</span></div>
        </div>
      </div>
      <div class="footer-contact">
        <h3 class="footer-h">Contacto</h3>
        <div class="footer-btns">
          <a href="https://github.com/antomarinooo/" target="_blank" rel="noopener" class="footer-social">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
            GitHub
          </a>
          <a href="https://www.instagram.com/archivoantoo/" target="_blank" rel="noopener" class="footer-social">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            Instagram
          </a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-copy">© ${new Date().getFullYear()} - Anto Marino</p>
      <div class="footer-tech">
        <span class="footer-tech-label">Hecho con</span>
        <span class="footer-tech-item">HTML</span>
        <span class="footer-tech-item">JS</span>
        <span class="footer-tech-item">CSS</span>
      </div>
    </div>
  </footer>`;
}

function esc(s){ if(!s) return ''; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

const initialProject = projectForRoute(window.location.hash.slice(1));
currentView = initialProject?.id || 'home';
window.addEventListener('popstate', () => {
  const project = projectForRoute(window.location.hash.slice(1));
  currentView = project?.id || 'home';
  buildNav();
  renderView();
  window.scrollTo({ top: 0 });
});

buildNav();
renderView();
updateScrollFab();
