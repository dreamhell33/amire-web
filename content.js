// AMIRE · Contenido curado (sin IA). Textos originales de psicoeducación general,
// apoyados en fuentes públicas (OMS, APA). No diagnostican ni reemplazan la atención profesional.
'use strict';

// Caritas propias de Amire: círculo plano de color con rasgos mínimos (dibujo original en SVG).
const FACE = (c, eyes, mouth) => `<svg class="fc" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10.2"/>${eyes}${mouth}</g></svg>`;
const DOTS = c => `<circle cx="8.6" cy="10" r="1.2" fill="${c}" stroke="none"/><circle cx="15.4" cy="10" r="1.2" fill="${c}" stroke="none"/>`;
const MOOD = (n, c, eyes, mouth) => ({ n, c, e: FACE(c, eyes || DOTS(c), mouth) });
const MOODS = [null,
  MOOD('Muy mal', '#c0567a', '<path d="M7 8.8l3 1.5M17 8.8l-3 1.5"/>', '<path d="M8 17q4-4.4 8 0"/>'),
  MOOD('Mal', '#d08a5b', '', '<path d="M8.6 16.4q3.4-2.6 6.8 0"/>'),
  MOOD('Neutral', '#8d86a8', '', '<path d="M8.6 15.4h6.8"/>'),
  MOOD('Bien', '#5f9fc4', '', '<path d="M8.2 14.2q3.8 3.6 7.6 0"/>'),
  MOOD('Muy bien', '#4fa98a', '<path d="M7.2 10.4q1.4-2 2.8 0M14 10.4q1.4-2 2.8 0"/>', '<path d="M7.4 13.2q4.6 6.2 9.2 0z" fill="#4fa98a"/>')];
const ACT_EMOJIS = ['⭐', '🎨', '🐶', '🙏', '🧩', '🚲', '☕', '🛍️', '✈️', '🎬', '🍳', '🌙', '💃', '⚽', '📝', '🤒'];

// Iconos propios de Amire: trazo vectorial, nítidos a cualquier tamaño.
const ICONS = {
  hoy: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  evo: '<path d="M4 4v16h16M8 16v-4M12 16V8M16 16v-6"/>',
  asis: '<path d="M4 5h16v11H10l-5 4v-4H4zM8.5 9h7M8.5 12h4"/>',
  prac: '<path d="M12 19q-6-2-6-9 4 1 6 5 2-4 6-5 0 7-6 9zM12 14V5M3 14q3 5 9 5t9-5"/>',
  apr: '<path d="M4 5q4-2 8 0v14q-4-2-8 0zM12 5q4-2 8 0v14q-4-2-8 0z"/>',
  fam: '<circle cx="7.5" cy="7" r="2.5"/><circle cx="16.5" cy="7" r="2.5"/><circle cx="12" cy="14" r="1.8"/><path d="M3 19q0-6 4.5-6M21 19q0-6-4.5-6M9 20.5q0-3 3-3t3 3"/>',
  ami: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20q0-6 6-6t6 6M16 14q5 0 5 6"/>',
  tra: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
  est: '<path d="M3 9l9-5 9 5-9 5zM7 12v5q5 3 10 0v-5M21 9v5"/>',
  eje: '<circle cx="14.5" cy="4.5" r="2"/><path d="M6 21l4-6-2-4 4-3 3 4h4M10 15l4 2v4"/>',
  sue: '<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10zM15 4h4l-4 4h4"/>',
  com: '<path d="M12 8q-6-3-7 4 0 8 7 9 7-1 7-9-1-7-7-4zM12 8q0-4 3-5"/>',
  mus: '<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  nat: '<path d="M12 21v-6M12 3l5 7h-2.5l4.5 6H5l4.5-6H7z"/>',
  oci: '<rect x="2" y="8" width="20" height="10" rx="5"/><path d="M7 11v4M5 13h4M15.5 12h.01M18 14h.01"/>',
  cal: '<circle cx="12" cy="5" r="2"/><path d="M12 8v5M7 11q5-3 10 0M4 19q4-5 8-3 4-2 8 3M8 20h8"/>',
  cas: '<path d="M4 11l8-7 8 7v9H4zM10 20v-5h4v5"/>',
  med: '<g transform="rotate(-45 12 12)"><rect x="3" y="8" width="18" height="8" rx="4"/><path d="M12 8v8"/></g>',
  ter: '<path d="M3 4h11v8H8l-3 3v-3H3zM16 9h5v8h-2v3l-3-3h-4v-2"/>',
  sol: '<path d="M6 21V3h12v18M3 21h18M14.5 12h.01"/>',
  pan: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  par: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  mas: '<circle cx="6" cy="11" r="1.5"/><circle cx="10" cy="7" r="1.5"/><circle cx="14" cy="7" r="1.5"/><circle cx="18" cy="11" r="1.5"/><path d="M8 16.5q0-4 4-4t4 4q0 3-4 3t-4-3z"/>',
  ayu: '<rect x="4" y="10" width="16" height="10"/><path d="M3 7h18v3H3zM12 7v13M12 7q-4-5-6-2 0 2 6 2zM12 7q4-5 6-2 0 2-6 2z"/>',
  cam: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
  dep: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6q4 6.4 0 12.8M18.4 5.6q-4 6.4 0 12.8"/>',
  sie: '<path d="M4 12V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M2 12h20v5H2zM5 17v2M19 17v2"/>',
  caf: '<path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 9h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2"/>',
  aut: '<path d="M12 3q6 7 6 11a6 6 0 0 1-12 0q0-4 6-11z"/>',
  air: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  lee: '<path d="M6 3h12v18H6zM9 3v18M12 8h3"/>',
  art: '<path d="M4 20q0-4 3-4t3 3q0 2-6 1zM9 15L19 4l2 2-10 11"/>',
  esc: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
  cin: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4M10 9l5 2.5-5 2.5z"/>',
  jug: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01"/>',
  esp: '<path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 5v3M4.5 9.5l2 2M19.5 9.5l-2 2"/>',
  via: '<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
  cmp: '<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
  log: '<path d="M12 3l2.5 6 6.5.5-5 4.2 1.6 6.3L12 16.6 6.4 20l1.6-6.3-5-4.2L9.5 9z"/>',
  tar: '<path d="M4 6h2M4 12h2M4 18h2M10 6h10M10 12h10M10 18h10"/>',
  exa: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 13l2 2 4-4"/>',
  doc: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  enf: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 17v-6"/>',
  red: '<path d="M9 4L7 20M17 4l-2 16M4 9h17M3 15h17"/>',
  not: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  dis: '<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
  llo: '<path d="M7 15a4 4 0 0 1 0-8 5 5 0 0 1 9.6 1A3.5 3.5 0 0 1 17 15zM9 18v2M13 18v2M17 18v2"/>',
  alc: '<path d="M7 3h10l-1 8a4 4 0 0 1-8 0zM12 15v6M8 21h8"/>',
};
const IC = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;
const ACT_GROUPS = [
  ['Personas', [['fam', 'Familia'], ['ami', 'Amigos'], ['par', 'Pareja'], ['mas', 'Mascota'], ['ayu', 'Ayudé a alguien']]],
  ['Cuerpo', [['eje', 'Ejercicio'], ['cam', 'Caminar'], ['dep', 'Deporte'], ['sue', 'Dormí bien'], ['sie', 'Descanso'], ['com', 'Comí bien'], ['caf', 'Pausa o café'], ['aut', 'Autocuidado'], ['air', 'Aire libre']]],
  ['Mente y gustos', [['mus', 'Música'], ['lee', 'Leer'], ['art', 'Arte'], ['esc', 'Escribir'], ['cin', 'Series o cine'], ['oci', 'Videojuegos'], ['jug', 'Jugar'], ['nat', 'Naturaleza'], ['cal', 'Calma'], ['esp', 'Fe o reflexión'], ['via', 'Salir o viajar'], ['cmp', 'Compras'], ['log', 'Logré algo']]],
  ['Deberes', [['tra', 'Trabajo'], ['est', 'Estudio'], ['tar', 'Tareas'], ['exa', 'Examen o entrega'], ['cas', 'Casa']]],
  ['Salud', [['med', 'Medicación'], ['ter', 'Terapia'], ['doc', 'Cita médica'], ['enf', 'Enfermo o dolor']]],
  ['Momentos difíciles', [['sol', 'A solas'], ['pan', 'Mucha pantalla'], ['red', 'Redes sociales'], ['not', 'Noticias'], ['dis', 'Discusión'], ['llo', 'Lloré'], ['alc', 'Alcohol']]],
].map(g => [g[0], g[1].map(a => [a[0], IC(a[0]), a[1]])]);
const ACTS = [].concat(...ACT_GROUPS.map(g => g[1]));

// Líneas de ayuda (Colombia). Editar aquí si cambian.
// 123 Emergencias es NACIONAL. La Línea 106 (apoyo emocional en crisis, 24 h) opera en Bogotá, Cali
// y varias ciudades; NO es nacional. 141 ICBF es nacional. Verificado: diciembre de 2026
// (fuentes: Secretaría Distrital de Salud de Bogotá/Cali e ICBF).
const LINES = [['123', 'Emergencias · todo el país', 'Peligro inmediato para ti o para alguien más. Funciona en toda Colombia.'],
  ['106', 'Línea 106 · apoyo en crisis', 'Escucha y apoyo emocional gratis, 24 h, en Bogotá, Cali y varias ciudades. Marca 106 desde tu celular.'],
  ['141', 'Línea 141 ICBF', 'Protección de niños, niñas y adolescentes, gratis, 24 horas, en todo el país.']];

// Líneas para casos de violencia (Colombia). Fuentes: policia.gov.co (155), Fiscalía/ACNUR (122), icbf.gov.co (141).
const VLINES = [['123', 'Emergencias', 'Si hay peligro ahora mismo.'],
  ['155', 'Línea 155', 'Orientación gratuita a mujeres víctimas de violencia: derechos y cómo denunciar.'],
  ['122', 'Línea 122 Fiscalía', 'Para denunciar violencia intrafamiliar, sexual o de género.'],
  ['141', 'Línea 141 ICBF', 'Si la víctima es un niño, niña o adolescente.']];
const VIO = {
  tipos: [['Física', 'golpes, empujones, jalones, encierro.'], ['Psicológica', 'insultos, humillación, amenazas, celos que controlan, aislarte de tu gente.'], ['Sexual', 'cualquier acto sexual sin tu consentimiento, también dentro de la pareja.'], ['Económica', 'quitarte o controlar tu dinero, impedirte trabajar o estudiar.'], ['Digital', 'revisar tu celular, vigilarte, difundir o amenazar con difundir cosas tuyas.']],
  plan: ['Identifica las señales de que la situación va a escalar y sal antes, si puedes.', 'Ten a mano documentos, algo de dinero, llaves, medicamentos y un cargador.', 'Acuerda una palabra clave con alguien de confianza para pedir ayuda.', 'Define adónde ir: familiar, amiga, vecino, estación de Policía.', 'Guarda pruebas fuera de casa o con alguien: fotos, mensajes, fechas.', 'Si hay niños, enséñales a ir a un lugar seguro y a marcar el 123.'],
  donde: [['Comisaría de Familia', 'Dicta medidas de protección en violencia intrafamiliar. No necesitas abogado.', 'web:Comisaría de familia cerca de mí'], ['Fiscalía', 'Recibe la denuncia penal, verbal o escrita, sin abogado.', 'web:Fiscalía dónde denunciar violencia intrafamiliar cerca de mí'], ['Urgencias', 'Atención médica y psicológica; en violencia sexual es gratuita y prioritaria.', 'web:Urgencias hospital cerca de mí'], ['Defensoría o Personería', 'Orientación legal gratuita sobre tus derechos.', 'web:Defensoría del Pueblo orientación víctimas de violencia'], ['Apoyo psicológico', 'Para recuperarte y decidir con calma, denuncies o no.', 'pro']]
};

// ---- Rutas y líneas por municipio (departamento de Córdoba) ----
// Líneas verificadas (dic. 2026), NO inventar números:
//  - Línea Psicosocial de Córdoba (321 576 3189 / 318 282 6134, 24/7): Gobernación de Córdoba y
//    Directorio del Ministerio de Salud (ago. 2025). CRUE Córdoba 604 795 5824 (mismo directorio).
//  - E.S.E. Hospital San Juan de Sahagún (604 758 9700): sitio oficial del hospital.
// Las demás líneas (123, 106, 155, 122, 141) son nacionales y funcionan en todos los municipios.
// Los lugares de cada municipio se resuelven con una búsqueda del navegador (no se envían datos).
// Antes de publicar, confirmar los números con la Secretaría de Salud. Para otro departamento, edita.
const DEP_NAME = 'Córdoba';
// Los 30 municipios de Córdoba (división oficial DANE / DIVIPOLA).
const MUNIS = ['Montería', 'Ayapel', 'Buenavista', 'Canalete', 'Cereté', 'Chimá', 'Chinú', 'Ciénaga de Oro', 'Cotorra', 'La Apartada', 'Lorica', 'Los Córdobas', 'Momil', 'Montelíbano', 'Moñitos', 'Planeta Rica', 'Pueblo Nuevo', 'Puerto Escondido', 'Puerto Libertador', 'Purísima', 'Sahagún', 'San Andrés de Sotavento', 'San Antero', 'San Bernardo del Viento', 'San Carlos', 'San José de Uré', 'San Pelayo', 'Tierralta', 'Tuchín', 'Valencia'];
// Líneas válidas en cualquier municipio del departamento. [número, nombre, para qué sirve]
const DEP_LINES = [
  ['123', 'Emergencias y Policía', 'Peligro inmediato, Policía o ambulancia. Gratis, 24 horas, en todo el país.'],
  ['106', 'Línea Nacional de Salud Mental', 'Apoyo emocional gratuito, 24 horas, por llamada y videollamada.'],
  ['3215763189', 'Línea Psicosocial de Córdoba', 'Apoyo emocional de la Gobernación de Córdoba, 24 horas, todos los días.'],
  ['3182826134', 'Línea Psicosocial de Córdoba · 2', 'El mismo servicio; si el primero no contesta, usa este.'],
  ['6047955824', 'CRUE Córdoba · urgencias en salud', 'Centro Regulador de Urgencias del departamento.'],
  ['155', 'Línea 155 · mujeres', 'Orientación a mujeres víctimas de violencia. Gratis, 24 horas.'],
  ['122', 'Línea 122 · Fiscalía', 'Para denunciar violencia intrafamiliar, sexual o de género.'],
  ['141', 'Línea 141 · ICBF', 'Protección de niños, niñas y adolescentes. Gratis, 24 horas.']];
// Contactos directos verificados por municipio (se suman a las líneas del departamento).
const MUNI_DIR = {
  'Sahagún': [['E.S.E. Hospital San Juan de Sahagún', 'Urgencias 24 h y consulta de psicología. Calle 18 N.° 1-60.', 'dial:6047589700']]
};
const REGION_NOTE = 'Las líneas del departamento funcionan en todos los municipios. Los lugares de tu municipio se abren en una búsqueda del navegador; Amire no envía ningún dato. Verifica los números con la línea de atención de tu localidad.';

// Lenguaje de crisis: si aparece en una nota o en el diario, Amire muestra la ayuda. No se envía a nadie.
const CRISIS_WORDS = ['suicid', 'matarme', 'quitarme la vida', 'no quiero vivir', 'quiero morir', 'morirme', 'mejor muert',
  'hacerme dano', 'lastimarme', 'autolesi', 'cortarme', 'acabar con todo', 'acabar con mi vida', 'no vale la pena vivir',
  'desaparecer para siempre', 'no aguanto mas', 'ya no puedo mas', 'sin salida', 'soy una carga'];

const BREATH = {
  relajar: { n: 'Relajar (4 · 2 · 6)', d: 'Exhalar más largo calma el cuerpo.', ph: [['Inhala', 4, 1], ['Sostén', 2, 1], ['Exhala', 6, 0]] },
  caja: { n: 'En caja (4 · 4 · 4 · 4)', d: 'Para recuperar el control.', ph: [['Inhala', 4, 1], ['Sostén', 4, 1], ['Exhala', 4, 0], ['Sostén', 4, 0]] },
  equilibrio: { n: 'Equilibrio (5 · 5)', d: 'Ritmo parejo, para cualquier momento.', ph: [['Inhala', 5, 1], ['Exhala', 5, 0]] }
};

const STEPS = {
  ancla: { t: 'Anclaje 5-4-3-2-1', s: [['5', 'Cosas que puedas VER', 'Mira alrededor y nómbralas en voz baja.'], ['4', 'Cosas que puedas TOCAR', 'Siente su textura y su temperatura.'], ['3', 'Cosas que puedas OÍR', 'Sonidos cercanos o lejanos.'], ['2', 'Cosas que puedas OLER', 'O dos olores que te gusten.'], ['1', 'Cosa que puedas SABOREAR', 'O algo bueno que reconozcas en ti.']] },
  pmr: { t: 'Relajación muscular', s: [['✊', 'Manos y brazos', 'Aprieta los puños 5 segundos… y suelta. Nota la diferencia.'], ['🤷', 'Hombros', 'Súbelos hacia las orejas 5 segundos… y déjalos caer.'], ['😬', 'Cara', 'Aprieta ojos y mandíbula 5 segundos… y afloja.'], ['💨', 'Pecho y abdomen', 'Toma aire, tensa el abdomen 5 segundos… y suelta el aire despacio.'], ['🦵', 'Piernas', 'Estira y tensa las piernas 5 segundos… y relaja.'], ['🦶', 'Pies', 'Encoge los dedos 5 segundos… y suelta.'], ['🌙', 'Todo el cuerpo', 'Recorre tu cuerpo. Quédate un momento con esa sensación de peso y calma.']] },
  stop: { t: 'Técnica STOP (parar antes de reaccionar)', s: [['✋', 'Para', 'No hagas nada todavía. Quédate quieto un instante.'], ['🌬️', 'Toma aire', 'Una respiración lenta. Suelta el aire más despacio de lo que entró.'], ['👀', 'Observa', '¿Qué siento? ¿Qué pienso? ¿Qué está pasando de verdad?'], ['🧭', 'Procede con intención', '¿Qué acción me acerca a lo que de verdad quiero? Hazla, aunque sea pequeña.']] },
  frio: { t: 'Bajar una emoción muy intensa', s: [['💧', 'Agua fría', 'Moja tu cara y tus muñecas con agua fría 30 segundos. Baja el ritmo del cuerpo.'], ['🏃', 'Mueve el cuerpo', 'Un minuto de movimiento fuerte: saltar, subir escaleras, caminar rápido.'], ['🌬️', 'Exhala largo', 'Inhala en 4 y exhala en 6 u 8, durante dos minutos.'], ['✊', 'Tensa y suelta', 'Aprieta todo el cuerpo 5 segundos y suelta. Repite tres veces.'], ['⏳', 'Espera la ola', 'Las emociones intensas suben, llegan a un pico y bajan. No decidas nada importante en el pico.']] },
  autocomp: { t: 'Pausa de autocompasión', s: [['💗', 'Reconoce', 'Di para ti: «este es un momento difícil». No lo minimices ni lo exageres.'], ['🌍', 'No estás solo/a', '«A muchas personas les pasa. Sentir esto es humano».'], ['🤲', 'Trátate con amabilidad', 'Pon una mano en el pecho. ¿Qué le dirías a alguien que quieres? Dítelo a ti.'], ['🌱', 'Un gesto de cuidado', 'Elige algo pequeño que te haga bien ahora: agua, una ducha, salir a la luz.']] }
};

// Visualizaciones guiadas por texto (mismo motor que la atención plena).
const SCRIPTS = {
  mind: { t: 'Atención plena', l: null },
  mar: { t: 'Lugar seguro: la orilla', l: ['Cierra los ojos si quieres. Imagina una playa tranquila al atardecer.', 'El aire es tibio. Sientes la arena firme bajo tus pies.', 'Las olas llegan despacio… y se retiran despacio.', 'Con cada ola que llega, tomas aire. Con cada ola que se va, lo sueltas.', 'Pétalos claros caen sobre el agua y se alejan flotando.', 'Pon sobre un pétalo una preocupación. Mira cómo el mar se la lleva.', 'Aquí no tienes que demostrar nada. Estás a salvo en este momento.', 'Siente el calor suave del sol en los hombros.', 'Guarda esta imagen: puedes volver a ella cuando la necesites.', 'Respira hondo y vuelve despacio al lugar donde estás.'] }
};

const MINDFUL = ['Acomódate. Deja que el cuerpo se afloje un poco.', 'Lleva la atención a tu respiración, sin cambiarla.',
  'Siente el aire que entra… y el aire que sale.', 'Si tu mente se va, está bien. Vuelve con suavidad.',
  'Afloja los hombros. Afloja la mandíbula.', 'Nota los puntos de apoyo: los pies, la silla, las manos.',
  'No tienes que resolver nada ahora. Solo estar aquí.', 'Date las gracias por regalarte este momento.',
  'Respira hondo una vez más, a tu ritmo.', 'Cuando quieras, vuelve despacio.'];

const PROMPTS = ['Escritura libre: lo que tengas en la cabeza.', '¿Qué pasó hoy que quieras recordar?', '¿Qué te preocupa en este momento? ¿Qué parte depende de ti?',
  'Tres cosas, por pequeñas que sean, que hoy agradeces.', '¿Qué le dirías a un amigo que estuviera pasando por lo mismo?',
  '¿Qué necesitas hoy y a quién podrías pedírselo?', 'Una cosa que hiciste bien esta semana.'];

const GUIDES = [
  { id: 'ansiedad', e: '🌬️', t: 'Cuando la ansiedad sube', i: 'La ansiedad es una alarma del cuerpo. Molesta, pero no es peligrosa y siempre baja.', ex: 'ex:resp:relajar', s: [
    ['Nómbrala', 'Di para ti: «esto es ansiedad, ya la conozco, va a pasar». Ponerle nombre le quita fuerza.'],
    ['Baja el cuerpo', 'Exhala más largo de lo que inhalas durante dos minutos. Apoya los pies en el piso.'],
    ['Vuelve al presente', 'Usa el anclaje 5-4-3-2-1: lo que ves, tocas y oyes ahora mismo.'],
    ['Revisa el pensamiento', '¿Qué estoy temiendo? ¿Qué tan probable es? ¿Qué haría si pasara?'],
    ['Un paso pequeño', 'Haz una sola cosa sencilla. Evitar todo alimenta la ansiedad; avanzar poco a poco la reduce.'],
    ['Si se repite mucho', 'Cuéntaselo a tu psicólogo. La ansiedad frecuente tiene tratamiento y mejora.']] },
  { id: 'tristeza', e: '🌧️', t: 'Días de tristeza', i: 'La tristeza es una emoción válida. No tienes que quitártela a la fuerza, sí cuidarte mientras pasa.', s: [
    ['Permítela', 'No te juzgues por sentirte así. Llorar o estar bajo de ánimo no es debilidad.'],
    ['Lo básico primero', 'Come algo, toma agua, dúchate. El cuerpo sostiene al ánimo.'],
    ['Muévete un poco', 'Diez minutos de caminata o estirarte. No esperes a tener ganas: las ganas llegan después.'],
    ['Acércate a alguien', 'Un mensaje corto a una persona de confianza. No hace falta explicar todo.'],
    ['Una actividad con sentido', 'Algo pequeño que antes disfrutabas o que te haga sentir útil.'],
    ['Observa el tiempo', 'Si la tristeza dura más de dos semanas casi todos los días, habla con un profesional.']] },
  { id: 'duelo', e: '🕊️', t: 'Atravesar un duelo', i: 'El duelo es la respuesta natural a una pérdida. No tiene una forma correcta ni un plazo.', s: [
    ['Date permiso', 'Tristeza, rabia, culpa, alivio: todo puede aparecer, a veces el mismo día.'],
    ['Sin reloj', 'No te compares. Cada duelo tiene su ritmo y sus oleadas.'],
    ['Cuida las rutinas', 'Dormir, comer y moverte te dan suelo cuando lo demás se mueve.'],
    ['Habla de la persona o de lo perdido', 'Recordar no retrasa el duelo; lo acompaña.'],
    ['Decisiones grandes, después', 'Si puedes, aplaza cambios importantes unos meses.'],
    ['Pide compañía', 'Si el dolor no te deja funcionar o aparecen ideas de hacerte daño, busca ayuda hoy.']] },
  { id: 'cambios', e: '🧭', t: 'Cambios que descolocan', i: 'Mudanzas, rupturas, trabajo, estudio: todo cambio pide un tiempo de adaptación.', s: [
    ['Reconoce lo que pierdes', 'Aunque el cambio sea bueno, algo se deja atrás. Está bien extrañarlo.'],
    ['Separa lo que controlas', 'Haz dos listas: lo que depende de ti y lo que no. Pon tu energía en la primera.'],
    ['Conserva anclas', 'Mantén dos o tres rutinas fijas: tu hora de dormir, una comida, una caminata.'],
    ['Pasos pequeños', 'Divide lo nuevo en tareas de 15 minutos. Una al día ya es avance.'],
    ['Apóyate', 'Cuenta lo que vives a alguien. Pedir ayuda acelera la adaptación.']] },
  { id: 'sueno', e: '🌙', t: 'Dormir mejor', i: 'El sueño se entrena con hábitos. Los cambios se notan en una o dos semanas.', s: [
    ['Horario estable', 'Levántate a la misma hora todos los días, también los fines de semana.'],
    ['Luz y movimiento de día', 'Luz natural en la mañana y algo de actividad física ayudan a dormir en la noche.'],
    ['Apaga antes', 'Deja pantallas y noticias 30 a 60 minutos antes de acostarte.'],
    ['Cama solo para dormir', 'Si en 20 minutos no duermes, levántate, haz algo tranquilo y vuelve con sueño.'],
    ['Cuida lo que tomas', 'Evita café, energizantes y alcohol en la tarde y la noche.'],
    ['Descarga la mente', 'Anota pendientes y preocupaciones antes de acostarte: ya están guardados para mañana.']] },
  { id: 'enojo', e: '🔥', t: 'Manejar el enojo', i: 'El enojo avisa que algo te importa o te duele. El reto es no actuar en el pico.', s: [
    ['Detecta la señal', 'Calor, mandíbula apretada, voz alta: es el aviso para pausar.'],
    ['Pausa', 'Aléjate unos minutos. Di: «necesito un momento, ya vuelvo».'],
    ['Baja la activación', 'Respira lento, moja tu cara o camina. El pico dura pocos minutos.'],
    ['Pregúntate qué hay debajo', 'A veces es cansancio, miedo o sentirse poco valorado.'],
    ['Dilo sin atacar', '«Cuando pasa X, me siento Y, y necesito Z».']] },
  { id: 'soledad', e: '🤝', t: 'Sentirse solo', i: 'La soledad es una señal de que necesitamos conexión, igual que el hambre pide comida.', s: [
    ['Sin culpa', 'Sentirte solo no dice nada malo de ti. Le pasa a muchísima gente.'],
    ['Un contacto al día', 'Un saludo, un mensaje, una llamada corta. Lo pequeño cuenta.'],
    ['Lugares con gente', 'Biblioteca, parque, un curso, un grupo. Compartir espacio ya acompaña.'],
    ['Ayudar a otro', 'Hacer algo por alguien suele ser el camino más corto hacia sentirse conectado.'],
    ['Sé amable contigo', 'Trátate como tratarías a alguien que quieres.']] }
];

const READS = [
  { id: 'ansiedad', t: '¿Qué es la ansiedad y para qué sirve?', m: 3, src: 'OMS · APA', b: ['La ansiedad es el sistema de alarma del cuerpo: nos prepara para reaccionar ante un peligro. Corazón rápido, respiración corta, tensión y pensamientos de «¿y si…?» son parte de esa preparación.', 'El problema no es sentirla, sino cuando la alarma suena demasiado seguido, muy fuerte o sin un peligro real, y empieza a limitar lo que haces.', 'Dos cosas la mantienen: evitar lo que tememos y pelear contra las sensaciones. Dos cosas la reducen: acercarse poco a poco a lo temido y aprender a calmar el cuerpo.', 'La ansiedad intensa es muy frecuente y tiene tratamientos que funcionan. Si te limita, cuéntaselo a un profesional.'] },
  { id: 'depresion', t: 'Tristeza y depresión no son lo mismo', m: 3, src: 'OMS', b: ['La tristeza es una emoción normal que aparece ante pérdidas o decepciones y va cediendo con el tiempo.', 'Se habla de depresión cuando, durante al menos dos semanas y casi todos los días, hay ánimo bajo o pérdida de interés, junto con cambios en el sueño, el apetito, la energía, la concentración o la forma de verse a uno mismo.', 'La depresión no es flojera ni falta de carácter. Es una condición de salud frecuente y tratable.', 'Amire no puede decirte si tienes depresión: eso lo valora un profesional. Tus registros de ánimo pueden ayudarle a entender cómo has estado.'] },
  { id: 'estres', t: 'El estrés y el cuerpo', m: 2, src: 'OMS — «En tiempos de estrés, haz lo que importa»', b: ['El estrés es la respuesta del cuerpo ante exigencias. En dosis cortas ayuda; sostenido mucho tiempo desgasta: tensión, mal sueño, irritabilidad, dificultad para concentrarse.', 'Cuando estamos estresados, la mente se engancha en pensamientos y nos saca del presente. Volver a lo que ves, oyes y tocas —«anclarte»— corta ese enganche.', 'Pequeñas pausas repetidas durante el día funcionan mejor que un gran descanso de vez en cuando.'] },
  { id: 'pensamientos', t: 'Los pensamientos no son hechos', m: 3, src: 'Enfoque cognitivo-conductual', b: ['Lo que sentimos depende mucho de cómo interpretamos lo que pasa. Dos personas ante lo mismo pueden sentir cosas distintas.', 'Cuando el ánimo baja, la mente tiende a atajos: ver todo negro, adivinar el futuro, leer la mente de otros, exigirse perfección.', 'No se trata de «pensar positivo», sino de pensar más completo: ¿qué pruebas tengo?, ¿hay otra explicación?, ¿qué le diría a un amigo?', 'Escribir el pensamiento ayuda a mirarlo con distancia. Puedes usar el diario de Amire para eso.'] },
  { id: 'activacion', t: 'Actuar aunque no haya ganas', m: 2, src: 'Activación conductual', b: ['Con el ánimo bajo dejamos de hacer cosas, y al hacer menos nos sentimos peor. Es un círculo.', 'La salida es invertir el orden: primero la acción, pequeña y concreta; las ganas vienen después.', 'Elige actividades de tres tipos: algo que te dé placer, algo que te dé logro y algo que te conecte con otros. Empieza por 10 minutos.', 'Registra tu ánimo antes y después: con los días verás qué te ayuda de verdad.'] },
  { id: 'sueno', t: 'Por qué el sueño importa tanto', m: 2, src: 'OMS · APA', b: ['Dormir mal aumenta la irritabilidad, la ansiedad y el ánimo bajo; y sentirse mal dificulta dormir. Trabajar el sueño mejora ambas cosas.', 'Lo que más ayuda: horario estable para levantarse, luz natural en la mañana, menos pantallas en la noche y usar la cama solo para dormir.', 'Si llevas semanas durmiendo mal, coméntalo en consulta: tiene manejo.'] },
  { id: 'duelo', t: 'El duelo no tiene un reloj', m: 2, src: 'APA', b: ['El duelo es la respuesta natural a una pérdida. No avanza en etapas ordenadas: viene en oleadas.', 'Con el tiempo, el dolor no desaparece del todo pero cambia: deja más espacio para la vida.', 'Buscar apoyo es especialmente importante si pasan los meses y el dolor sigue impidiendo funcionar, o si aparecen ideas de no querer vivir.'] },
  { id: 'ayuda', t: 'Cuándo buscar ayuda profesional', m: 2, src: 'OMS', b: ['Vale la pena consultar cuando el malestar dura semanas, interfiere con el trabajo, el estudio o las relaciones, o cuando sientes que solo no puedes.', 'Es urgente cuando hay ideas de hacerte daño o de morir, o cuando no puedes cuidarte. En ese caso no esperes: usa la sección Ayuda.', 'Pedir ayuda no es fracasar: es una forma de cuidarte.'] },
  { id: 'terapia', t: 'Qué esperar de la terapia', m: 2, src: 'APA', b: ['La terapia es un trabajo en equipo: el psicólogo aporta su conocimiento y tú aportas el de tu vida.', 'Los cambios suelen notarse poco a poco. Lo que haces entre sesiones pesa tanto como la sesión.', 'Llevar tus registros de ánimo, tus hábitos y tus dudas ayuda a aprovechar mejor cada cita. Puedes compartir tu resumen desde la pestaña Ánimo.'] }
];

const PLANS = [
  { id: 'p7', t: 'Primeros pasos de calma', n: 7, g: 'Aprender tres herramientas para bajar la activación.', days: [
    ['Registra tu ánimo y haz 2 minutos de respiración «Relajar».', 'ex:resp:relajar'], ['Prueba el anclaje 5-4-3-2-1 en un momento tranquilo.', 'ex:ancla'],
    ['Camina 10 minutos sin el teléfono en la mano.'], ['Lee «El estrés y el cuerpo».', 'read:estres'],
    ['Haz la relajación muscular antes de dormir.', 'ex:pmr'], ['Escribe en el diario: ¿qué me ha ayudado esta semana?', 'ex:escribir'],
    ['Atención plena de 3 minutos y revisa tu semana en Ánimo.', 'ex:mind:3']] },
  { id: 'p14', t: 'Recuperar el ánimo', n: 14, g: 'Volver a hacer cosas que dan placer, logro y conexión.', days: [
    ['Lee «Actuar aunque no haya ganas».', 'read:activacion'], ['Haz una actividad agradable de 10 minutos.'], ['Escríbele a una persona de confianza.'],
    ['Ordena un espacio pequeño (un cajón, tu mesa).'], ['Sal a la luz natural 15 minutos.'], ['Respiración «Equilibrio», 3 minutos.', 'ex:resp:equilibrio'],
    ['Diario: una cosa que hice bien esta semana.', 'ex:escribir'], ['Mueve el cuerpo 15 minutos, como prefieras.'], ['Lee «Los pensamientos no son hechos».', 'read:pensamientos'],
    ['Cocina o come algo que te guste, sin pantallas.'], ['Queda con alguien o haz una llamada corta.'], ['Retoma un pasatiempo 15 minutos.'],
    ['Relajación muscular antes de dormir.', 'ex:pmr'], ['Revisa en Ánimo qué actividades te subieron el ánimo y elige tres para seguir.']] },
  { id: 'p30', t: 'Hábitos que me sostienen', n: 30, g: 'Construir una rutina de cuidado diaria y estable.', pool: [
    ['Registra tu ánimo y marca tus hábitos de hoy.'], ['Respira 3 minutos con «Relajar».', 'ex:resp:relajar'], ['Muévete 15 minutos.'],
    ['Acuéstate y levántate a tu hora.'], ['Contacta a alguien que te hace bien.'], ['Escribe tres cosas que agradeces.', 'ex:escribir'],
    ['Atención plena de 3 minutos.', 'ex:mind:3'], ['Un rato de luz natural y aire libre.'], ['Juega 5 minutos para activar la mente.', 'tab:prac'],
    ['Lee una lectura corta en Aprender.', 'tab:apr']] }
];
PLANS.push(
  { id: 't14', t: 'Estudio y calma (adolescentes)', n: 14, g: 'Organizarte, bajar los nervios y dormir mejor en época de colegio.', pool: [
    ['Anota todo lo pendiente y elige solo 3 cosas para hoy.'], ['Estudia 25 minutos sin celular y descansa 5.'], ['Respira con «En caja» antes de empezar a estudiar.', 'ex:resp:caja'],
    ['Juega 5 minutos para calentar la atención.', 'tab:prac'], ['Deja el celular fuera del cuarto 30 minutos antes de dormir.'], ['Cuéntale a alguien de confianza cómo va tu semana.'],
    ['Muévete 15 minutos: baila, camina o haz deporte.']] },
  { id: 'f7', t: 'Conectar con mi hijo/a (familias)', n: 7, g: 'Recuperar la confianza con pasos pequeños y diarios.', days: [
    ['Diez minutos a solas con tu hijo/a haciendo algo que él o ella elija. Sin celular ni sermones.'], ['Escucha sin corregir: repite con tus palabras lo que te contó y pregunta «¿te entendí bien?».'],
    ['Dile una cosa concreta que hizo bien hoy.'], ['Lee «El cerebro adolescente».', 'read:cerebro'],
    ['Acuerden juntos una sola regla de pantallas y cúmplela tú también.'], ['Pregúntale: «¿hay algo que te preocupe y en lo que te pueda ayudar?». Agradece la respuesta, sea cual sea.'],
    ['Cuídate tú: 15 minutos para ti. Un cuidador descansado acompaña mejor.', 'ex:autocomp']] });
PLANS.forEach(p => { if (p.pool) p.days = Array.from({ length: p.n }, (_, i) => p.pool[i % p.pool.length]); });

READS.push(
  { id: 'cerebro', t: 'El cerebro adolescente', m: 3, src: 'OMS · UNICEF', b: ['En la adolescencia el cerebro se reorganiza. La zona de las emociones y la recompensa madura antes que la del freno y la planificación, que termina de desarrollarse pasados los 20 años.', 'Por eso son esperables la intensidad emocional, la búsqueda de novedad, la importancia de los amigos y el sueño corrido hacia la noche.', 'No es esperable, y conviene consultar: tristeza o irritabilidad casi todos los días por semanas, dejar de hacer lo que gustaba, aislarse, cambios fuertes de sueño o de peso, bajón brusco en el colegio, autolesiones o hablar de morir.', 'Lo que más protege a un adolescente es sentir que tiene al menos un adulto que lo escucha sin juzgar.'] },
  { id: 'tdah', t: 'Atención y TDAH: lo básico', m: 3, src: 'APA · CDC', b: ['Distraerse es normal. Se piensa en TDAH cuando la inatención, la inquietud o la impulsividad son persistentes, empezaron en la infancia, aparecen en varios lugares (casa, colegio, trabajo) y afectan la vida diaria.', 'No es pereza ni mala crianza: es una diferencia del neurodesarrollo. El diagnóstico lo hace un profesional con entrevistas e información de varias fuentes; ningún test de internet lo confirma.', 'Ayuda mucho: rutinas visibles, tareas cortas con pausas, una sola instrucción a la vez, quitar distracciones del espacio, moverse, dormir bien y reconocer lo que sale bien.', 'El tratamiento puede incluir orientación a la familia, apoyo psicológico, ajustes escolares y, si un médico lo indica, medicación.'] },
  { id: 'autolesion', t: 'Autolesiones: qué son y cómo ayudar', m: 3, src: 'OMS · UNICEF', b: ['Hacerse daño (cortarse, golpearse, quemarse) suele ser una forma de manejar un dolor emocional muy intenso, no un intento de llamar la atención. No siempre significa querer morir, pero sí aumenta el riesgo y siempre merece atención profesional.', 'Si eres tú: no estás roto/a ni solo/a. El impulso sube y baja como una ola; retrasarlo 10 minutos con agua fría, movimiento o hablar con alguien ayuda. Cuéntaselo a un adulto de confianza o a un profesional.', 'Si es tu hijo/a: mantén la calma, no castigues ni amenaces, no exijas que prometa parar. Di: «gracias por contarme; estoy contigo y vamos a buscar ayuda». Guarda fuera de alcance objetos y medicamentos.', 'Pide cita con psicología pronto. Si hay heridas graves o ideas de morir, es una urgencia: 123 o Línea 106.'] },
  { id: 'memoria', t: 'Memoria y atención en el día a día', m: 3, src: 'OMS · APA', b: ['La memoria depende de la atención: no se recuerda lo que no se atendió. Hacer una sola cosa a la vez es el mejor entrenamiento.', 'El estrés, la ansiedad, el ánimo bajo y dormir poco producen olvidos y dificultad para concentrarse. A menudo, al mejorar el ánimo y el sueño mejora la memoria.', 'Hábitos que ayudan: dormir 7 a 9 horas, actividad física, aprender cosas nuevas, vida social, anotar y usar siempre el mismo lugar para llaves y documentos, repasar en voz alta.', 'Los juegos de Amire son práctica, no un tratamiento. Si los olvidos son cada vez más frecuentes, afectan tu autonomía o preocupan a tu familia, consulta a un médico.'] });

// ---------- Asistente: temas guiados (sin IA; se buscan por palabras clave en el teléfono) ----------
// w: a = adultos, t = adolescentes, f = familias. l: prácticas dentro de Amire. s: búsquedas sugeridas (yt | web).
// ---- Lecturas resumidas de fuentes oficiales (síntesis propia; la fuente se indica en cada una) ----
READS.push(
  { id: 'oms5', t: 'Cinco habilidades de la OMS para el estrés', m: 4, src: 'OMS/OPS, «En tiempos de estrés, haz lo que importa: una guía ilustrada» (versión para América Latina, 2022)', b: [
    'La Organización Mundial de la Salud publicó una guía ilustrada, con audios gratuitos, para cualquier persona que viva estrés. Propone practicar unos minutos al día cinco habilidades.',
    '1. Poner los pies en la tierra: cuando una tormenta de pensamientos y emociones te arrastra, nota lo que sientes, baja el ritmo, empuja los pies contra el suelo y presta atención a lo que ves, oyes y tocas.',
    '2. Desengancharte: date cuenta de que un pensamiento o sentimiento difícil te atrapó, ponle nombre («aquí está la preocupación») y vuelve a lo que estás haciendo.',
    '3. Actuar de acuerdo con tus valores: elige qué clase de persona quieres ser (amable, valiente, cuidadosa…) y haz hoy una acción pequeña en esa dirección, aunque el malestar siga ahí.',
    '4. Ser amable: contigo y con los demás. Háblate como le hablarías a un amigo que sufre.',
    '5. Dejar espacio: en vez de pelear con un sentimiento doloroso, obsérvalo con curiosidad, respira y deja que esté mientras sigues con lo que importa.',
    'La guía completa y sus audios se consiguen gratis en la página de la OPS. Búscala desde la Biblioteca oficial de Amire.'] },
  { id: 'nimh', t: 'Ocho cuidados básicos de la salud mental', m: 3, src: 'Instituto Nacional de Salud Mental de EE. UU. (NIMH), «El cuidado de su salud mental»', b: [
    'El NIMH explica que el autocuidado es dedicar tiempo a lo que te ayuda a vivir bien, y que acciones pequeñas de todos los días hacen diferencia. Sus recomendaciones:',
    '• Hacer ejercicio con regularidad: solo 30 minutos de caminata al día pueden mejorar el ánimo; si no puedes seguidos, suma ratos cortos.',
    '• Comer sano y a horas regulares, tomar agua y cuidar la cafeína y el alcohol.',
    '• Dar prioridad al sueño: horario fijo y menos pantallas antes de acostarte.',
    '• Practicar una actividad relajante con horario: respiración, relajación muscular, música, lectura, naturaleza.',
    '• Fijar metas y prioridades: decidir qué va primero, aprender a decir «no» y valorar lo logrado al final del día.',
    '• Practicar la gratitud a diario, siendo específico.',
    '• Enfocarte en lo positivo: identificar y cuestionar los pensamientos negativos que no ayudan.',
    '• Mantener el contacto con amigos o familiares que te apoyen.',
    'Cuándo buscar ayuda, según el NIMH: si llevas dos semanas o más con síntomas intensos como dificultad para dormir, cambios de apetito o de peso, no poder levantarte por el ánimo, falta de concentración, perder interés en lo que disfrutabas, no poder cumplir tus responsabilidades, o irritabilidad e inquietud.'] },
  { id: 'dinero', t: 'Dinero y salud mental', m: 3, src: 'Asociación Americana de Psicología (APA), centro de apoyo en español; NIMH', b: [
    'Las preocupaciones por el dinero son una de las fuentes de estrés más frecuentes. No hablan de tu valor como persona: son un problema que se puede ordenar por partes.',
    'La APA recomienda, primero, hacer una pausa sin entrar en pánico: las decisiones tomadas con miedo suelen empeorar las cosas.',
    'Segundo, identificar cómo manejas tú el estrés por dinero. Algunas personas lo calman con conductas que cuestan más (compras, alcohol, juego) o evitando mirar las cuentas. Notarlo es el primer paso para cambiarlo.',
    'Tercero, pedir apoyo profesional si la angustia persiste: un psicólogo ayuda con las emociones y hábitos ligados al dinero. Para las cuentas en sí, busca asesoría financiera de una entidad seria; Amire no da asesoría financiera.',
    'En lo práctico ayuda lo mismo que propone el NIMH para cualquier meta: decidir qué va primero, avanzar por pasos pequeños y reconocer cada avance. Puedes llevarlo en «Mis metas».'] },
  { id: 'movimiento', t: 'Cuánto moverse, según la OMS', m: 2, src: 'OMS, Directrices sobre actividad física y hábitos sedentarios (2020)', b: [
    'Moverse protege el ánimo además del cuerpo. La OMS recomienda:',
    '• Adultos: entre 150 y 300 minutos a la semana de actividad moderada (como caminar rápido), o entre 75 y 150 de actividad intensa, o una combinación.',
    '• Niños y adolescentes: en promedio 60 minutos al día de actividad moderada a intensa.',
    '• En ambos casos, incluir con regularidad ejercicios que fortalezcan los músculos.',
    'Cualquier cantidad es mejor que ninguna. Si hoy no haces nada, empieza con diez minutos y súbele poco a poco. Si tienes una condición médica, consulta antes con tu médico.'] }
);

// Ejercicio del día: [texto, acción opcional, fuente]. Rota según el día del año.
const DAILY = [
  ['Pon los pies en la tierra: empuja los pies contra el suelo, estira los brazos y nombra cinco cosas que ves.', 'ex:ancla', 'OMS/OPS'],
  ['Camina 30 minutos hoy, seguidos o en ratos cortos.', '', 'NIMH'],
  ['Escribe tres cosas concretas por las que hoy sientes gratitud.', 'form:grat', 'NIMH'],
  ['Desengánchate: cuando un pensamiento te atrape, dile «aquí está la preocupación» y vuelve a lo que hacías.', 'ex:mind:3', 'OMS/OPS'],
  ['Escríbele o llama a una persona que te hace bien.', '', 'NIMH'],
  ['Elige un valor (por ejemplo, ser amable) y haz una acción pequeña que lo muestre.', '', 'OMS/OPS'],
  ['Haz una actividad relajante durante diez minutos, a una hora fija.', 'ex:pmr', 'NIMH'],
  ['Háblate hoy como le hablarías a un amigo que la está pasando mal.', 'ex:autocomp', 'OMS/OPS'],
  ['Decide qué es lo más importante de hoy y di «no» a una cosa que puede esperar.', '', 'NIMH'],
  ['Deja espacio: si aparece una emoción difícil, obsérvala y respira sin pelear con ella durante dos minutos.', 'ex:resp:relajar', 'OMS/OPS'],
  ['Esta noche, pantallas fuera un rato antes de acostarte y la misma hora de siempre.', 'guide:sueno', 'NIMH'],
  ['Revisa un pensamiento negativo: ¿qué pruebas tiene a favor y en contra?', 'form:pens', 'NIMH'],
  ['Toma agua con cada comida y come a tus horas.', '', 'NIMH'],
  ['Antes de dormir, anota una cosa que lograste hoy, por pequeña que sea.', 'ex:escribir', 'NIMH'],
  ['Sal quince minutos a un lugar con árboles, cielo o agua, sin el celular en la mano.', '', 'NIMH'],
  ['Entrena tu atención cinco minutos con un juego.', 'tab:prac', 'Amire'],
  ['Avanza un paso pequeño en una de tus metas.', 'metas', 'NIMH'],
  ['Respira en caja durante dos minutos antes de una tarea difícil.', 'ex:resp:caja', 'Amire'],
  ['Haz diez minutos de ejercicio que fortalezca músculos: sentadillas, flexiones o subir escaleras.', '', 'OMS'],
  ['Pon nombre preciso a lo que sientes ahora y regístralo.', 'tab:hoy', 'OMS/OPS'],
  ['Haz algo amable por otra persona, sin esperar nada.', '', 'OMS/OPS']
];

// Biblioteca oficial: Amire no copia estos materiales; abre una búsqueda para llegar a la fuente original.
const LIBRARY = [
  ['Guías de instituciones oficiales', '🏛️', [
    ['En tiempos de estrés, haz lo que importa', 'OMS / OPS · guía ilustrada gratuita con audios', 'web:OPS En tiempos de estrés haz lo que importa guía ilustrada América Latina'],
    ['El cuidado de su salud mental', 'NIMH · Instituto Nacional de Salud Mental (EE. UU.)', 'web:NIMH El cuidado de su salud mental'],
    ['Necesito ayuda para mi salud mental', 'NIMH · cómo y cuándo pedir ayuda', 'web:NIMH Necesito ayuda para mi salud mental'],
    ['Consejos para hablar con su proveedor de salud', 'NIMH · preparar la primera cita', 'web:NIMH consejos para hablar con su proveedor de atención médica salud mental'],
    ['Centro de apoyo en español', 'APA · Asociación Americana de Psicología', 'web:APA centro de apoyo en español'],
    ['Salud mental del adolescente', 'OMS · datos y señales de alerta', 'web:OMS salud mental del adolescente'],
    ['Salud mental y crianza', 'UNICEF · guías para familias', 'web:UNICEF salud mental adolescentes guía para familias'],
    ['Actividad física', 'OMS · directrices 2020', 'web:OMS directrices actividad física y hábitos sedentarios'],
    ['Línea 106 · salud mental', 'Línea nacional gratuita de Colombia', 'web:salud mental línea 106 Colombia']]],
  ['Libros escritos por psicólogos y psiquiatras', '📚', [
    ['El hombre en busca de sentido', 'Viktor Frankl, psiquiatra · sentido y resiliencia', 'web:El hombre en busca de sentido Viktor Frankl libro'],
    ['Sentirse bien', 'David D. Burns, psiquiatra · terapia cognitiva para el ánimo', 'web:Sentirse bien David Burns libro'],
    ['La trampa de la felicidad', 'Russ Harris, médico y terapeuta · aceptación y compromiso', 'web:La trampa de la felicidad Russ Harris libro'],
    ['Sé amable contigo mismo', 'Kristin Neff, psicóloga · autocompasión', 'web:Sé amable contigo mismo Kristin Neff libro'],
    ['Inteligencia emocional', 'Daniel Goleman, psicólogo', 'web:Inteligencia emocional Daniel Goleman libro'],
    ['Agilidad emocional', 'Susan David, psicóloga', 'web:Agilidad emocional Susan David libro'],
    ['Comunicación no violenta', 'Marshall Rosenberg, psicólogo · relaciones y conflicto', 'web:Comunicación no violenta Marshall Rosenberg libro'],
    ['Mindset: la actitud del éxito', 'Carol Dweck, psicóloga · frustración y aprendizaje', 'web:Mindset la actitud del éxito Carol Dweck libro'],
    ['Vivir con plenitud las crisis', 'Jon Kabat-Zinn · atención plena para el estrés', 'web:Vivir con plenitud las crisis Jon Kabat-Zinn libro'],
    ['Tormenta cerebral', 'Daniel J. Siegel, psiquiatra · el cerebro adolescente', 'web:Tormenta cerebral Daniel Siegel libro'],
    ['El cerebro del niño', 'Daniel J. Siegel y Tina Payne Bryson · crianza', 'web:El cerebro del niño Siegel Bryson libro'],
    ['El cuerpo lleva la cuenta', 'Bessel van der Kolk, psiquiatra · trauma', 'web:El cuerpo lleva la cuenta Bessel van der Kolk libro']]],
  ['Charlas de especialistas', '🎤', [
    ['Primeros auxilios emocionales', 'Guy Winch, psicólogo · TED', 'yt:Guy Winch primeros auxilios emocionales TED subtítulos español'],
    ['Cómo convertir al estrés en tu amigo', 'Kelly McGonigal, psicóloga · TED', 'yt:Kelly McGonigal cómo convertir al estrés en tu amigo TED'],
    ['El don y el poder del coraje emocional', 'Susan David, psicóloga · TED', 'yt:Susan David coraje emocional TED subtítulos español'],
    ['Autoestima y autocompasión', 'Kristin Neff, psicóloga · TEDx', 'yt:Kristin Neff autocompasión TEDx subtítulos español'],
    ['Depresión, el secreto que compartimos', 'Andrew Solomon, escritor y profesor de psicología clínica · TED', 'yt:Andrew Solomon depresión el secreto que compartimos TED'],
    ['El cerebro adolescente', 'Sarah-Jayne Blakemore, neurocientífica · TED', 'yt:Sarah-Jayne Blakemore cerebro adolescente TED subtítulos español'],
    ['Qué hace buena una vida', 'Robert Waldinger, psiquiatra · TED', 'yt:Robert Waldinger qué resulta ser una buena vida TED'],
    ['El poder de la vulnerabilidad', 'Brené Brown, investigadora en trabajo social · TED', 'yt:Brené Brown el poder de la vulnerabilidad TED subtítulos español']]]
];

const TOPICS = [
  { id: 'ansiedad', e: '🌬️', t: 'Ansiedad y nervios', w: 'at', k: ['ansi', 'nervi', 'preocup', 'angusti', 'miedo', 'intranquil'], i: 'La ansiedad es una alarma del cuerpo: incómoda, pero no peligrosa, y siempre baja.', n: ['Exhala más largo de lo que inhalas durante dos minutos.', 'Nombra lo que sientes: «esto es ansiedad y va a pasar».', 'Vuelve al presente con el anclaje 5-4-3-2-1.', 'Haz una sola cosa pequeña; evitar todo la alimenta.'], l: [['Respirar ahora', 'ex:resp:relajar'], ['Anclaje 5-4-3-2-1', 'ex:ancla'], ['Caja de preocupaciones', 'form:preo'], ['Guía paso a paso', 'guide:ansiedad']], s: [['yt', 'Respiración diafragmática guiada'], ['yt', 'Relajación muscular progresiva guiada en español'], ['web', 'Ansiedad: recomendaciones de la OMS']], p: 'Consulta si la ansiedad aparece casi todos los días, te impide dormir, estudiar o trabajar, o te hace evitar lugares y personas.' },
  { id: 'panico', e: '💓', t: 'Ataque de pánico', w: 'at', k: ['panico', 'ataque', 'ahog', 'taquicard', 'me falta el aire', 'palpit', 'temblor'], i: 'Un ataque de pánico asusta mucho, pero no hace daño y pasa solo, casi siempre en menos de 20 minutos.', n: ['Recuerda: «es pánico, ya lo conozco, va a pasar».', 'No luches contra las sensaciones; déjalas subir y bajar como una ola.', 'Respira lento por la nariz y exhala como soplando una vela.', 'Mira alrededor y nombra cinco cosas que ves.'], l: [['Respiración en caja', 'ex:resp:caja'], ['Anclaje 5-4-3-2-1', 'ex:ancla'], ['Bajar una emoción intensa', 'ex:frio']], s: [['yt', 'Qué hacer en un ataque de pánico psicólogo'], ['web', 'Ataques de pánico síntomas y tratamiento']], p: 'Si es tu primer episodio con dolor en el pecho, consulta a un médico. Si se repiten o vives con miedo a que vuelvan, hay tratamiento psicológico muy eficaz.' },
  { id: 'tristeza', e: '🌧️', t: 'Tristeza, desánimo o depresión', w: 'at', k: ['trist', 'deprim', 'depres', 'llor', 'vaci', 'sin ganas', 'desanim', 'desmotiv', 'no disfruto', 'sin energia'], i: 'La tristeza es válida. Cuando dura semanas y apaga las ganas de todo, puede ser depresión, que es frecuente y tratable.', n: ['Lo básico primero: come algo, toma agua, dúchate.', 'Haz una actividad de 10 minutos aunque no tengas ganas: las ganas llegan después.', 'Sal a la luz natural y muévete un poco.', 'Escríbele a una persona de confianza.'], l: [['Guía: días de tristeza', 'guide:tristeza'], ['Lectura: actuar sin ganas', 'read:activacion'], ['Tres cosas buenas de hoy', 'form:grat'], ['Plan de 14 días', 'plan:p14']], s: [['yt', 'Activación conductual para la depresión explicada'], ['web', 'Depresión: información de la OMS']], p: 'Busca un profesional si el ánimo bajo o la falta de interés duran más de dos semanas casi todos los días, o si aparecen ideas de morir.' },
  { id: 'estres', e: '🧯', t: 'Estrés y agotamiento', w: 'at', k: ['estres', 'agot', 'burnout', 'presion', 'cansad', 'saturad', 'abrumad', 'colaps'], i: 'El estrés sostenido desgasta cuerpo y mente. Las pausas cortas y repetidas funcionan mejor que un gran descanso ocasional.', n: ['Haz una lista y separa lo urgente de lo que puede esperar.', 'Pausa de dos minutos cada hora: respira, estírate, toma agua.', 'Di que no a una cosa esta semana.', 'Protege tu sueño: es tu principal recuperación.'], l: [['Técnica STOP', 'ex:stop'], ['Relajación muscular', 'ex:pmr'], ['Lugar seguro: la orilla', 'ex:script:mar'], ['Lectura: el estrés y el cuerpo', 'read:estres']], s: [['web', 'OMS En tiempos de estrés haz lo que importa guía ilustrada'], ['yt', 'Meditación guiada para el estrés 10 minutos']], p: 'Consulta si llevas semanas con insomnio, irritabilidad, dolores o sensación de no poder más.' },
  { id: 'sueno', e: '🌙', t: 'No puedo dormir', w: 'at', k: ['dorm', 'insomn', 'sueno', 'pesadill', 'desvel', 'trasnoch'], i: 'El sueño se entrena con hábitos. Los cambios se notan en una o dos semanas.', n: ['Levántate a la misma hora todos los días.', 'Pantallas fuera 30 a 60 minutos antes de acostarte.', 'Si no duermes en 20 minutos, levántate y vuelve con sueño.', 'Anota tus pendientes antes de dormir.'], l: [['Guía: dormir mejor', 'guide:sueno'], ['Relajación muscular', 'ex:pmr'], ['Respiración Relajar', 'ex:resp:relajar'], ['Sonido de olas', 'sound']], s: [['yt', 'Relajación guiada para dormir'], ['web', 'Higiene del sueño recomendaciones']], p: 'Consulta si el insomnio dura más de un mes o afecta tu día: tiene tratamiento sin necesidad de depender de pastillas.' },
  { id: 'enojo', e: '🔥', t: 'Rabia y explosiones', w: 'at', k: ['rabia', 'enoj', 'ira', 'furi', 'explot', 'grit', 'agres', 'bravo', 'brava'], i: 'El enojo avisa que algo te importa o te duele. El reto es no actuar en el pico.', n: ['Aléjate unos minutos: «necesito un momento, ya vuelvo».', 'Agua fría en la cara o movimiento intenso un minuto.', 'Pregúntate qué hay debajo: ¿cansancio, miedo, sentirte poco valorado?', 'Dilo sin atacar: «cuando pasa X, me siento Y y necesito Z».'], l: [['Técnica STOP', 'ex:stop'], ['Bajar una emoción intensa', 'ex:frio'], ['Guía: manejar el enojo', 'guide:enojo']], s: [['yt', 'Cómo controlar la ira técnicas psicología'], ['web', 'Comunicación asertiva ejemplos']], p: 'Busca ayuda si el enojo te lleva a romper cosas, a lastimar o a perder relaciones.' },
  { id: 'soledad', e: '🤝', t: 'Me siento solo/a', w: 'at', k: ['solo', 'sola', 'soledad', 'aislad', 'nadie', 'sin amigos'], i: 'La soledad es una señal de que necesitas conexión, igual que el hambre pide comida.', n: ['Un contacto pequeño al día: un saludo, un mensaje.', 'Busca lugares con gente: un curso, un grupo, la biblioteca.', 'Hacer algo por otro conecta rápido.', 'Trátate con la amabilidad que le darías a un amigo.'], l: [['Guía: sentirse solo', 'guide:soledad'], ['Pausa de autocompasión', 'ex:autocomp']], s: [['web', 'Grupos y actividades comunitarias gratis cerca de mí'], ['web', 'Voluntariado cerca de mí']], p: 'Si la soledad viene con tristeza constante o ideas de no querer vivir, habla con un profesional.' },
  { id: 'duelo', e: '🕊️', t: 'Perdí a alguien (duelo)', w: 'at', k: ['duelo', 'murio', 'fallec', 'perdi a', 'muerte de', 'extran', 'falta mi'], i: 'El duelo es la respuesta natural a una pérdida. No tiene forma correcta ni plazo.', n: ['Permítete sentir lo que aparezca, sin juzgarlo.', 'Sostén lo básico: comer, dormir, moverte.', 'Habla de la persona; recordar acompaña.', 'Aplaza las decisiones grandes.'], l: [['Guía: atravesar un duelo', 'guide:duelo'], ['Lectura: el duelo no tiene reloj', 'read:duelo'], ['Escribir en mi diario', 'ex:escribir']], s: [['web', 'Grupos de apoyo en duelo cerca de mí'], ['yt', 'Cómo afrontar el duelo psicología']], p: 'Consulta si pasados varios meses el dolor no te deja funcionar, o si aparecen ideas de morir.' },
  { id: 'autoestima', e: '🌱', t: 'No me siento suficiente', w: 'at', k: ['autoestim', 'inutil', 'fracas', 'no sirvo', 'no valgo', 'odio mi', 'insegur', 'compar', 'feo', 'fea', 'tonto', 'tonta'], i: 'La voz crítica interna suena a verdad, pero es un hábito de pensamiento. Se puede cambiar.', n: ['Escribe el pensamiento duro y pregúntate: ¿se lo diría a un amigo?', 'Anota tres cosas que hiciste bien esta semana, aunque sean pequeñas.', 'Menos comparación: revisa a quién sigues en redes.', 'Haz algo en lo que te sientas capaz.'], l: [['Revisar un pensamiento', 'form:pens'], ['Pausa de autocompasión', 'ex:autocomp'], ['Lectura: pensamientos no son hechos', 'read:pensamientos']], s: [['yt', 'Autocompasión ejercicio guiado en español'], ['web', 'Cómo mejorar la autoestima psicología']], p: 'Si el desprecio hacia ti es constante o te lleva a hacerte daño, un psicólogo puede ayudarte mucho.' },
  { id: 'atencion', e: '🎯', t: 'Me cuesta concentrarme', w: 'at', k: ['concentr', 'atencion', 'distra', 'tdah', 'enfoc', 'procrastin', 'disperso', 'dispersa'], i: 'La atención se agota y se entrena. El estrés, el sueño corto y el celular cerca son sus mayores enemigos.', n: ['Una sola tarea y el celular en otro cuarto.', 'Bloques de 25 minutos con 5 de pausa.', 'Empieza por dos minutos: lo más difícil es arrancar.', 'Escribe el siguiente paso concreto, no la tarea entera.'], l: [['Juegos de atención', 'tab:prac'], ['Lectura: atención y TDAH', 'read:tdah'], ['Atención plena 3 min', 'ex:mind:3']], s: [['yt', 'Técnica Pomodoro explicada'], ['web', 'TDAH en adultos y adolescentes síntomas evaluación']], p: 'Si la falta de atención viene desde la infancia y afecta estudio, trabajo y relaciones, pide una evaluación profesional de TDAH.' },
  { id: 'memoria', e: '🧠', t: 'Se me olvidan las cosas', w: 'a', k: ['memoria', 'olvid', 'recordar', 'despist', 'se me va'], i: 'La mayoría de los olvidos vienen de la atención, el estrés, el ánimo o dormir poco, y mejoran con hábitos.', n: ['Una cosa a la vez: lo que no se atiende no se recuerda.', 'Mismo lugar siempre para llaves, gafas y documentos.', 'Anota y usa alarmas sin culpa.', 'Duerme, muévete y mantén vida social.'], l: [['Juegos de memoria', 'tab:prac'], ['Lectura: memoria en el día a día', 'read:memoria']], s: [['yt', 'Ejercicios de estimulación cognitiva para adultos'], ['web', 'Cuándo preocuparse por los olvidos']], p: 'Consulta a un médico si los olvidos aumentan, te desorientas en lugares conocidos o tu familia lo nota.' },
  { id: 'estudio', e: '📚', t: 'Colegio, exámenes y presión', w: 't', k: ['examen', 'estudi', 'colegio', 'notas', 'universidad', 'tarea', 'perder el ano', 'icfes', 'parcial'], i: 'Los nervios antes de un examen son normales. Organizarte y dormir valen más que estudiar toda la noche.', n: ['Divide en partes pequeñas y empieza por la más fácil.', 'Estudia 25 minutos sin celular y descansa 5.', 'Explica el tema en voz alta como si enseñaras.', 'La noche anterior: repaso corto y a dormir.'], l: [['Plan: estudio y calma', 'plan:t14'], ['Respiración en caja', 'ex:resp:caja'], ['Juegos de atención', 'tab:prac']], s: [['yt', 'Técnicas de estudio que funcionan'], ['yt', 'Cómo manejar la ansiedad antes de un examen']], p: 'Si los nervios te bloquean, te enferman o piensas en dejar de estudiar, habla con orientación escolar o un psicólogo.' },
  { id: 'bullying', e: '🛡️', t: 'Me molestan o me acosan', w: 't', k: ['bullying', 'acoso', 'burl', 'matoneo', 'molestan', 'me pegan', 'excluy', 'ciberacoso', 'chisme'], i: 'El acoso no es tu culpa y no tienes que aguantarlo solo/a. Contarlo es valiente, no es ser sapo.', n: ['Cuéntaselo hoy a un adulto de confianza: familia, profe, orientación.', 'Guarda pruebas: capturas, fechas, nombres.', 'En redes: no respondas, bloquea y reporta.', 'Busca a quienes te tratan bien y quédate cerca.'], l: [['Pausa de autocompasión', 'ex:autocomp'], ['Escribir lo que pasó', 'ex:escribir']], s: [['web', 'Qué hacer si sufro bullying UNICEF'], ['web', 'Ruta de atención convivencia escolar Colombia']], p: 'Si tienes miedo de ir al colegio, te sientes muy triste o piensas en hacerte daño, pide ayuda ya. La Línea 141 también te escucha.', risk: 1 },
  { id: 'pantallas', e: '📱', t: 'Celular, redes y videojuegos', w: 'at', k: ['celular', 'redes', 'pantalla', 'instagram', 'tiktok', 'videojueg', 'adic', 'jugar toda'], i: 'Las apps están diseñadas para atraparte. No es falta de voluntad; es cuestión de poner barreras.', n: ['Saca el celular del cuarto para dormir.', 'Quita notificaciones de todo menos de personas.', 'Pon límites de tiempo en las apps que más te atrapan.', 'Cambia el rato de pantalla por algo concreto: salir, música, deporte.'], l: [['Dormir mejor', 'guide:sueno'], ['Juegos cortos de atención', 'tab:prac']], s: [['yt', 'Cómo reducir el uso del celular'], ['web', 'Bienestar digital configurar límites de tiempo en Android']], p: 'Consulta si no logras parar aunque quieras, o si las pantallas ya afectan tu sueño, tus notas o tus relaciones.' },
  { id: 'ruptura', e: '💔', t: 'Ruptura o desamor', w: 'at', k: ['ruptura', 'termin', 'novio', 'novia', 'pareja', 'me dejo', 'infidel', 'desamor', 'ex '], i: 'Una ruptura duele como un duelo. Es normal extrañar, incluso cuando terminar era lo mejor.', n: ['Permítete estar triste sin castigarte.', 'Distancia: silencia sus redes por un tiempo.', 'Retoma rutinas, amigos y cosas tuyas.', 'No tomes decisiones grandes en caliente.'], l: [['Escribir lo que siento', 'ex:escribir'], ['Bajar una emoción intensa', 'ex:frio'], ['Pausa de autocompasión', 'ex:autocomp']], s: [['yt', 'Cómo superar una ruptura psicología']], p: 'Busca ayuda si hubo control, amenazas o violencia en la relación, o si el dolor te quita las ganas de vivir.' },
  { id: 'consumo', e: '🚭', t: 'Alcohol, vapeo u otras sustancias', w: 'at', k: ['alcohol', 'drog', 'marihuana', 'fumar', 'vape', 'beber', 'consumo', 'borrach', 'trago', 'cocaina', 'pastillas'], i: 'Muchas personas consumen para calmar algo que duele. Entender qué calma es el primer paso para cambiarlo.', n: ['Anota cuándo, cuánto y qué sentías antes de consumir.', 'Retrasa el impulso 15 minutos y haz otra cosa.', 'Evita por ahora los lugares y personas con los que consumes.', 'Cuéntaselo a alguien que no te juzgue.'], l: [['Bajar una emoción intensa', 'ex:frio'], ['Técnica STOP', 'ex:stop']], s: [['web', 'Centros de atención en consumo de sustancias cerca de mí'], ['web', 'Cómo dejar de vapear recomendaciones']], p: 'Pide ayuda profesional si has intentado parar y no puedes, si consumes para aguantar el día o si ya afecta tu salud, estudio o trabajo.' },
  { id: 'cuerpo', e: '🍃', t: 'Comida, peso e imagen corporal', w: 'at', k: ['comer', 'comida', 'peso', 'gord', 'flac', 'atracon', 'vomit', 'cuerpo', 'dieta', 'anorex', 'bulim'], i: 'La relación con la comida y el cuerpo puede volverse muy dolorosa. No es vanidad y tiene tratamiento.', n: ['Evita las dietas extremas y saltarte comidas.', 'Reduce cuentas que te hacen compararte.', 'Habla de tu cuerpo como hablarías del de alguien que quieres.', 'Cuéntaselo a un adulto o profesional de confianza.'], l: [['Revisar un pensamiento', 'form:pens'], ['Pausa de autocompasión', 'ex:autocomp']], s: [['web', 'Trastornos de la conducta alimentaria señales de alerta'], ['web', 'Psicólogo especialista en trastornos alimentarios cerca de mí']], p: 'Consulta pronto si restringes mucho, tienes atracones, vomitas o te ejercitas para compensar, o si la comida ocupa casi todos tus pensamientos.', risk: 1 },
  { id: 'casa', e: '🏠', t: 'Problemas en mi casa', w: 't', k: ['papas', 'padres', 'mama', 'papa', 'pelea', 'no me entienden', 'divorcio', 'separa', 'mi familia', 'me reganan'], i: 'Las peleas y los cambios en casa afectan mucho. Lo que sientes es válido y no es tu responsabilidad arreglar a los adultos.', n: ['Busca un momento tranquilo para hablar, no en plena pelea.', 'Usa «yo siento… cuando… y necesito…».', 'Ten un adulto de confianza fuera de casa: un profe, un familiar.', 'Si las peleas suben, sal del lugar y respira.'], l: [['Técnica STOP', 'ex:stop'], ['Escribir lo que siento', 'ex:escribir'], ['Lugar seguro: la orilla', 'ex:script:mar']], s: [['yt', 'Cómo hablar con mis papás de lo que siento']], p: 'Si en tu casa hay golpes, amenazas o abuso, no es normal ni es tu culpa: llama a la Línea 141 o al 123.', risk: 1 },
  { id: 'encajar', e: '🧩', t: 'Siento que no encajo', w: 't', k: ['encaj', 'diferent', 'identidad', 'rechaz', 'raro', 'rara', 'quien soy', 'orientacion'], i: 'Preguntarte quién eres y dónde encajas es parte de crecer. No hay afán ni una sola forma correcta de ser.', n: ['No tienes que definirlo todo ahora.', 'Busca espacios donde puedas ser tú sin miedo.', 'Habla con alguien que escuche sin juzgar.', 'Cuida lo que consumes en redes: no todo es real.'], l: [['Pausa de autocompasión', 'ex:autocomp'], ['Escribir en mi diario', 'ex:escribir']], s: [['web', 'UNICEF salud mental adolescentes'], ['web', 'Orientación psicológica para adolescentes cerca de mí']], p: 'Si te sientes rechazado/a en casa o en el colegio y eso te tiene muy mal, un psicólogo es un lugar seguro para hablarlo.' },
  { id: 'violencia', e: '🚨', t: 'Me hacen daño o tengo miedo', w: 'at', k: ['golpe', 'maltrat', 'abus', 'violencia', 'me pega', 'amenaz', 'violacion', 'me toca', 'acosa'], i: 'Nadie tiene derecho a hacerte daño. Lo que te pasa no es tu culpa y existe ayuda.', n: ['Si estás en peligro ahora, llama al 123.', 'Cuéntaselo a una persona de confianza hoy.', 'Si eres menor de edad, la Línea 141 del ICBF te protege, gratis y a cualquier hora.', 'Ten a mano un lugar seguro adonde ir y un teléfono.'], l: [['Apoyo en casos de violencia', 'vio'], ['Mis contactos y líneas', 'sos']], s: [['web', 'Rutas de atención a víctimas de violencia Colombia'], ['web', 'Comisaría de familia cerca de mí']], p: 'Además de la protección, el acompañamiento psicológico ayuda a recuperarse. No tienes que cargar esto solo/a.', risk: 1 },
  { id: 'riesgo', e: '🆘', t: 'Pienso en hacerme daño', w: 'at', k: [], i: 'Gracias por decirlo. Esos pensamientos aparecen cuando el dolor supera lo que uno puede cargar solo; se pueden tratar y pasan.', n: ['No te quedes solo/a ahora: llama o escríbele a alguien.', 'Aleja lo que podrías usar para hacerte daño.', 'Llama a la Línea 106: atienden gratis, 24 horas.', 'Si el peligro es inmediato, llama al 123.'], l: [['Líneas y contactos', 'sos'], ['Bajar una emoción intensa', 'ex:frio'], ['Lectura: autolesiones', 'read:autolesion']], s: [], p: 'Esto siempre merece atención profesional, lo antes posible. Pedir ayuda es lo más valiente que puedes hacer hoy.', risk: 1 },
  // ---- Crisis, inteligencia emocional, relación conmigo y con los demás ----
  { id: 'crisis', e: '🌊', t: 'Estoy en crisis ahora', w: 'at', k: ['crisis', 'desbord', 'colaps', 'no puedo con', 'descontrol', 'me supera', 'exploto', 'no se que hacer'], i: 'Una crisis emocional es una ola: sube mucho, llega a un pico y baja. Ahora no hay que resolver nada, solo atravesarla sin hacerte daño.', n: ['Detente y ponte a salvo: siéntate, apoya los pies, suelta lo que tengas en las manos.', 'Baja el cuerpo primero: agua fría en la cara o exhala largo diez veces.', 'Nombra lo que pasa: «estoy en crisis, es intenso y va a bajar».', 'No decidas nada importante ni escribas mensajes durante la próxima hora.', 'Busca a una persona: llama, escribe o acércate a alguien.'], l: [['Bajar una emoción intensa', 'ex:frio'], ['Respiración en caja', 'ex:resp:caja'], ['Anclaje 5-4-3-2-1', 'ex:ancla'], ['Líneas y contactos', 'sos']], s: [['yt', 'Técnicas TIPP para crisis emocional en español'], ['web', 'Primeros auxilios psicológicos OMS']], p: 'Si las crisis se repiten, duran horas o en ellas piensas en hacerte daño, pide atención psicológica pronto. Si hay peligro ahora, Línea 106 o 123.', risk: 1 },
  { id: 'emociones', e: '🎨', t: 'Entender mis emociones', w: 'at', k: ['emocion', 'inteligencia emocional', 'no se que siento', 'sentimient', 'sensible', 'me afecta todo', 'regular'], i: 'La inteligencia emocional se aprende: notar lo que sientes, ponerle nombre, entender qué te pide y elegir qué hacer con eso.', n: ['Nota el cuerpo: ¿dónde lo sientes? Pecho, garganta, estómago, manos.', 'Ponle un nombre preciso: no solo «mal», sino triste, frustrado, avergonzado, con miedo.', 'Pregúntate qué necesita esa emoción: descanso, límite, compañía, seguridad.', 'Separa sentir de actuar: toda emoción es válida; no toda reacción ayuda.', 'Regístrala en Amire: con los días verás qué la dispara.'], l: [['Registrar cómo me siento', 'tab:hoy'], ['Atención plena 3 min', 'ex:mind:3'], ['Escribir lo que siento', 'ex:escribir'], ['Lectura: pensamientos no son hechos', 'read:pensamientos']], s: [['yt', 'Inteligencia emocional explicada psicología'], ['web', 'Rueda de las emociones para identificar lo que siento']], p: 'Si sientes que las emociones te desbordan casi a diario o no logras identificar nada de lo que sientes, la terapia enseña estas habilidades paso a paso.' },
  { id: 'frustracion', e: '🧗', t: 'Frustración: nada me sale', w: 'at', k: ['frustr', 'no me sale', 'me rindo', 'impotenc', 'no avanzo', 'fracaso', 'no puedo lograr', 'perfeccion'], i: 'La frustración aparece cuando lo que quieres y lo que pasa no coinciden. Tolerarla es una habilidad que crece con práctica.', n: ['Para dos minutos y suelta el cuerpo: hombros, mandíbula, manos.', 'Separa lo que depende de ti de lo que no; actúa solo en lo primero.', 'Achica la meta: ¿cuál es el paso más pequeño posible?', 'Cambia «no puedo» por «todavía no me sale».', 'Reconoce el avance, no solo el resultado.'], l: [['Técnica STOP', 'ex:stop'], ['Revisar un pensamiento', 'form:pens'], ['Relajación muscular', 'ex:pmr'], ['Tres cosas buenas de hoy', 'form:grat']], s: [['yt', 'Tolerancia a la frustración cómo trabajarla'], ['web', 'Mentalidad de crecimiento ejemplos']], p: 'Consulta si la frustración te lleva a explotar, a abandonar todo lo que empiezas o a despreciarte.' },
  { id: 'autocritica', e: '🪞', t: 'Me critico demasiado', w: 'at', k: ['autocritic', 'me critico', 'me castigo', 'culpa', 'me exijo', 'exigen', 'nunca es suficiente', 'me odio', 'verguenza'], i: 'La autocrítica dura promete mejorarte, pero casi siempre paraliza. Lo que mejora el desempeño es la firmeza con amabilidad.', n: ['Escribe textual lo que te dices y léelo: ¿le hablarías así a alguien que quieres?', 'Cambia el juicio por un hecho: de «soy un desastre» a «hoy olvidé una entrega».', 'Pregunta útil: ¿qué puedo aprender y qué haré distinto?', 'Recuerda la humanidad compartida: equivocarse le pasa a todo el mundo.', 'Date una frase de apoyo: «esto es difícil y lo estoy intentando».'], l: [['Pausa de autocompasión', 'ex:autocomp'], ['Revisar un pensamiento', 'form:pens'], ['Tres cosas buenas de hoy', 'form:grat']], s: [['yt', 'Autocompasión ejercicio guiado en español'], ['web', 'Autocrítica y autocompasión psicología']], p: 'Busca un psicólogo si la culpa o la vergüenza son constantes, si te castigas o si nada de lo que haces te parece suficiente.' },
  { id: 'introspeccion', e: '🧭', t: 'Conocerme mejor', w: 'at', k: ['introspec', 'conocerme', 'quien soy', 'sentido', 'proposito', 'valores', 'que quiero', 'perdido', 'perdida', 'reflexion'], i: 'Conocerte es observarte con curiosidad, no juzgarte. Diez minutos de reflexión escrita a la semana cambian mucho.', n: ['Pregúntate «¿qué?» en vez de «¿por qué?»: ¿qué sentí?, ¿qué necesitaba?, ¿qué haría distinto?', 'Escribe tres valores que te importan y una acción pequeña para cada uno esta semana.', 'Revisa tu Evolución: qué actividades y personas te hacen bien.', 'Nota tus patrones: ¿qué situaciones se repiten?', 'Pide una mirada externa a alguien que te quiera bien.'], l: [['Escribir en mi diario', 'ex:escribir'], ['Ver mi evolución', 'tab:evo'], ['Atención plena 3 min', 'ex:mind:3'], ['Chequeo semanal', 'check']], s: [['web', 'Preguntas de autoconocimiento para escribir un diario'], ['yt', 'Cómo identificar mis valores personales']], p: 'La terapia también sirve para conocerte y crecer, no solo cuando hay un problema grave.' },
  { id: 'cuerpomente', e: '🫀', t: 'Cuidar mi cuerpo para cuidar mi mente', w: 'at', k: ['salud fisica', 'ejercicio', 'alimenta', 'cansancio', 'energia', 'sedentar', 'autocuidado', 'descuid', 'higiene', 'rutina'], i: 'Sueño, movimiento, comida y luz del día son la base del ánimo. Sin esa base, cualquier técnica rinde menos.', n: ['Sueño: misma hora para levantarte todos los días.', 'Movimiento: 10 a 30 minutos diarios; caminar cuenta.', 'Comida: tres comidas, agua, y menos cafeína después del mediodía.', 'Luz y aire: sal al menos 15 minutos de día.', 'Chequeo médico si llevas tiempo sin uno: tiroides, anemia y otras condiciones afectan el ánimo.'], l: [['Guía: dormir mejor', 'guide:sueno'], ['Lectura: el estrés y el cuerpo', 'read:estres'], ['Relajación muscular', 'ex:pmr'], ['Mis hábitos de hoy', 'tab:hoy']], s: [['web', 'OMS recomendaciones de actividad física'], ['yt', 'Rutina de ejercicio suave en casa para principiantes']], p: 'Consulta a un médico si el cansancio, los dolores o los cambios de peso o apetito duran semanas: cuerpo y mente se revisan juntos.' },
  { id: 'limites', e: '🚧', t: 'Poner límites y decir que no', w: 'at', k: ['limite', 'decir que no', 'se aprovechan', 'complac', 'me usan', 'no se negarme', 'asertiv', 'me manipul'], i: 'Un límite no es un castigo para el otro: es decir qué aceptas y qué no. Las relaciones sanas los resisten.', n: ['Identifica la señal: resentimiento o cansancio suelen avisar que falta un límite.', 'Dilo corto y claro: «no puedo», «eso no me sirve», «prefiero que no».', 'No te justifiques de más: una razón basta.', 'Espera incomodidad, tuya y del otro; no significa que esté mal.', 'Sostenlo: repetir con calma lo mismo es parte del límite.'], l: [['Técnica STOP', 'ex:stop'], ['Escribir lo que quiero decir', 'ex:escribir'], ['Pausa de autocompasión', 'ex:autocomp']], s: [['yt', 'Cómo poner límites sin culpa psicología'], ['web', 'Comunicación asertiva ejemplos']], p: 'Si al poner límites recibes amenazas, castigos o miedo, eso ya no es un problema de comunicación: mira «Apoyo en casos de violencia».' },
  { id: 'conflicto', e: '🕊️', t: 'Resolver un conflicto', w: 'at', k: ['conflict', 'discus', 'pelea', 'malentend', 'no nos entendemos', 'reconcili', 'perdon', 'comunic'], i: 'El objetivo de una conversación difícil no es ganar: es entenderse y cuidar el vínculo.', n: ['Elige el momento: nunca en caliente ni con prisa.', 'Empieza por ti: «cuando pasa X, yo siento Y y necesito Z».', 'Escucha para entender; repite con tus palabras lo que oíste.', 'Un tema a la vez, sin «siempre» ni «nunca».', 'Si sube la temperatura, pausa de 20 minutos y vuelvan.'], l: [['Técnica STOP', 'ex:stop'], ['Guía: manejar el enojo', 'guide:enojo'], ['Respiración en caja', 'ex:resp:caja']], s: [['yt', 'Comunicación no violenta explicada'], ['web', 'Escucha activa técnicas']], p: 'La terapia de pareja o familiar ayuda cuando las mismas peleas se repiten sin salida.' },
  { id: 'familia', e: '🏡', t: 'Relación con mi familia', w: 'a', k: ['mi familia', 'mis padres', 'mi mama', 'mi papa', 'herman', 'suegr', 'hijos', 'familiar', 'crianza'], i: 'La familia puede ser refugio y también herida. Se puede cuidar el vínculo y cuidarte tú a la vez.', n: ['Elige qué temas hablas y cuáles no con cada persona.', 'Pasa tiempo de uno a uno; los grupos avivan viejos papeles.', 'Acepta lo que no va a cambiar y decide cuánta cercanía quieres.', 'Agradece lo concreto: fortalece más que reclamar.', 'Si hay historia de daño, protegerte es válido.'], l: [['Poner límites', 'topic:limites'], ['Resolver un conflicto', 'topic:conflicto'], ['Escribir lo que siento', 'ex:escribir']], s: [['yt', 'Cómo sanar la relación con los padres psicología'], ['web', 'Terapia familiar cerca de mí']], p: 'Consulta si la relación familiar te genera angustia constante, culpa intensa o revive situaciones de maltrato.' },
  { id: 'amigos', e: '🫂', t: 'Amistades y vida social', w: 'at', k: ['amig', 'amistad', 'timid', 'verguenza social', 'no se hablar', 'me dejaron de hablar', 'grupo', 'socializ', 'ansiedad social'], i: 'Las amistades se construyen con encuentros repetidos e interés genuino, no con ser perfecto.', n: ['Frecuencia antes que intensidad: ve varias veces al mismo lugar o grupo.', 'Haz preguntas abiertas y recuerda lo que te cuentan.', 'Da el primer paso: una invitación sencilla y concreta.', 'Cuida las amistades que ya tienes: un mensaje hoy.', 'Aléjate de quien te humilla o solo te busca para pedir.'], l: [['Guía: sentirse solo', 'guide:soledad'], ['Respiración antes de salir', 'ex:resp:relajar'], ['Mi red de apoyo', 'topic:red']], s: [['yt', 'Cómo hacer amigos siendo adulto o tímido'], ['web', 'Ansiedad social síntomas y tratamiento']], p: 'Si el miedo a ser juzgado te hace evitar personas, clases o trabajo, puede ser ansiedad social, que tiene muy buen tratamiento.' },
  { id: 'red', e: '🕸️', t: 'Mi red de apoyo', w: 'at', k: ['red de apoyo', 'apoyo', 'a quien acudo', 'con quien hablar', 'no tengo a nadie', 'confiar', 'pedir ayuda'], i: 'Nadie se sostiene solo. Una red de apoyo no tiene que ser grande: bastan dos o tres personas y un par de lugares.', n: ['Haz tu mapa: quién escucha, quién ayuda en lo práctico, quién te hace reír, qué profesional.', 'Guarda sus teléfonos en «Contactos de confianza».', 'Pide concreto: «¿puedes acompañarme el jueves?» funciona mejor que «estoy mal».', 'Da también: la red se cuida en ambas direcciones.', 'Si hoy no hay nadie, empieza por una línea de ayuda, un grupo o un profesional.'], l: [['Guardar mis contactos', 'sos'], ['Buscar un profesional', 'pro'], ['Guía: sentirse solo', 'guide:soledad']], s: [['web', 'Grupos de apoyo emocional gratuitos cerca de mí'], ['web', 'Voluntariado cerca de mí']], p: 'Un psicólogo también es parte de tu red. Si sientes que no tienes a nadie, empezar por ahí es un buen primer paso.' },
  // ---- Violencia ----
  { id: 'v_pareja', e: '⛔', t: 'Violencia o control en la pareja', w: 'at', k: ['mi pareja me', 'mi novio me', 'mi novia me', 'mi esposo', 'mi esposa', 'celos', 'me controla', 'me revisa', 'me prohib', 'me insulta', 'me humilla', 'toxic'], i: 'Control, celos que prohíben, insultos, empujones, sexo sin querer o manejo de tu dinero son violencia, aunque después pida perdón. No es tu culpa.', n: ['Si hay peligro ahora, sal del lugar y llama al 123.', 'Cuéntaselo a una persona de confianza: el aislamiento es parte del control.', 'Guarda pruebas en un lugar seguro: mensajes, fotos, fechas.', 'Prepara un plan de salida: documentos, dinero, llaves y un lugar adonde ir.', 'Pide orientación: Línea 155 o una Comisaría de Familia.'], l: [['Apoyo en casos de violencia', 'vio'], ['Líneas y contactos', 'sos'], ['Poner límites', 'topic:limites']], s: [['web', 'Violentómetro señales de violencia en la pareja'], ['web', 'Comisaría de familia cerca de mí']], p: 'El acompañamiento psicológico ayuda a recuperar la confianza y a decidir con calma. Puedes pedirlo aunque aún no quieras denunciar.', risk: 1 },
  { id: 'v_sexual', e: '🧡', t: 'Violencia sexual', w: 'at', k: ['violacion', 'me violaron', 'abuso sexual', 'me tocaron', 'me toca', 'me obligo', 'acoso sexual', 'sin mi consentimiento', 'fotos intimas'], i: 'Cualquier acto sexual sin tu consentimiento es violencia, sin importar quién fue, qué llevabas o si antes dijiste que sí. La culpa es de quien lo hizo.', n: ['Busca un lugar seguro y una persona de confianza.', 'Ve a urgencias cuanto antes: la atención es gratuita y prioritaria, y en las primeras 72 horas hay tratamientos preventivos.', 'Si puedes, no te bañes ni cambies de ropa antes de ir: son pruebas. Si ya lo hiciste, igual te atienden.', 'Puedes denunciar en la Fiscalía (Línea 122); la atención en salud no depende de que denuncies.', 'Si eres menor de edad, la Línea 141 te protege.'], l: [['Apoyo en casos de violencia', 'vio'], ['Líneas y contactos', 'sos'], ['Anclaje 5-4-3-2-1', 'ex:ancla']], s: [['web', 'Ruta de atención a víctimas de violencia sexual Colombia'], ['web', 'Atención psicológica víctimas de violencia sexual cerca de mí']], p: 'El apoyo psicológico especializado en trauma ayuda mucho, haya pasado ayer o hace años. Nunca es tarde para pedirlo.', risk: 1 },
  { id: 'v_digital', e: '📵', t: 'Acoso, amenazas o chantaje en línea', w: 'at', k: ['chantaj', 'extors', 'sextors', 'difund', 'mis fotos', 'pack', 'amenazan por', 'grooming', 'me escribe un adulto', 'hackear'], i: 'Que difundan o amenacen con difundir algo tuyo es un delito de quien lo hace. No pagues ni cedas: casi nunca se detienen.', n: ['No respondas, no pagues y no envíes nada más.', 'Guarda pruebas: capturas con usuario, fecha y enlaces.', 'Bloquea y reporta en la plataforma.', 'Cuéntaselo a un adulto o persona de confianza hoy.', 'Denuncia: Línea 122 de la Fiscalía; si eres menor, Línea 141.'], l: [['Apoyo en casos de violencia', 'vio'], ['Líneas y contactos', 'sos']], s: [['web', 'Te Protejo Colombia reportar contenido'], ['web', 'CAI virtual Policía Colombia denunciar delito informático']], p: 'La vergüenza y el miedo que deja esto se trabajan en terapia. No tienes que cargarlo en silencio.', risk: 1 },
  { id: 'v_testigo', e: '🤲', t: 'Alguien cercano vive violencia', w: 'atf', k: ['mi amiga', 'mi amigo', 'mi vecina', 'mi hermana', 'le pegan', 'la maltratan', 'como ayudo', 'la golpea'], i: 'No tienes que resolverlo: creerle, no juzgar y estar disponible ya es una ayuda enorme.', n: ['Escucha sin presionar: «te creo, no es tu culpa, estoy aquí».', 'No le exijas que se vaya ya; salir es un proceso y decide ella o él.', 'Ofrece ayuda concreta: guardar documentos, un lugar donde quedarse, acompañar a pedir orientación.', 'Compártele las líneas 155 y 123.', 'Si hay niños en riesgo o peligro inmediato, llama tú al 123 o al 141.'], l: [['Apoyo en casos de violencia', 'vio'], ['Líneas y contactos', 'sos']], s: [['web', 'Cómo ayudar a una persona víctima de violencia de género']], p: 'Acompañar esto también te afecta a ti; puedes pedir orientación para saber cómo ayudar sin desgastarte.', risk: 1 },
  { id: 'v_yo', e: '✋', t: 'Temo hacerle daño a alguien', w: 'at', k: ['le pegue', 'le grite', 'pierdo el control', 'soy violento', 'soy agresiv', 'lastime a', 'me da miedo lo que hago', 'maltrato a'], i: 'Reconocerlo es el paso más difícil y el más importante. La violencia es una conducta aprendida y se puede cambiar con ayuda.', n: ['Aprende tus señales de aviso: calor, mandíbula tensa, voz que sube.', 'Sal del lugar antes del pico: «necesito salir, vuelvo en 20 minutos».', 'Baja el cuerpo: camina rápido, agua fría, exhala largo.', 'No consumas alcohol cuando hay tensión: quita el freno.', 'Hazte responsable sin excusas y busca ayuda profesional.'], l: [['Técnica STOP', 'ex:stop'], ['Bajar una emoción intensa', 'ex:frio'], ['Guía: manejar el enojo', 'guide:enojo'], ['Buscar un profesional', 'pro']], s: [['web', 'Programa de atención psicológica para manejo de la agresividad cerca de mí']], p: 'Esto necesita acompañamiento profesional. Pedirlo protege a quienes quieres y a ti.', risk: 1 },
  { id: 'f_violencia', e: '🚨', t: 'Creo que le hacen daño a mi hijo/a', w: 'f', k: ['abus', 'lo tocan', 'la tocan', 'maltrat', 'le pegan en', 'golpes', 'moretones', 'tiene miedo de', 'grooming', 'violencia'], i: 'Las señales pueden ser cambios bruscos de conducta, miedo a una persona o lugar, retrocesos, conductas sexuales que no corresponden a su edad o marcas en el cuerpo.', n: ['Si te lo cuenta: escucha con calma y di «te creo, no es tu culpa, hiciste bien en contarme».', 'No lo interrogues ni le pidas repetirlo muchas veces; eso lo harán profesionales.', 'Aléjalo de la persona señalada, sin confrontarla tú.', 'Llama a la Línea 141 del ICBF o ve a urgencias si fue reciente.', 'Denuncia en la Fiscalía (Línea 122) o en la Comisaría de Familia.'], l: [['Apoyo en casos de violencia', 'vio'], ['Líneas y contactos', 'sos'], ['Plan: conectar con mi hijo/a', 'plan:f7']], s: [['web', 'ICBF ruta de atención violencia sexual niños niñas adolescentes'], ['web', 'Señales de abuso sexual infantil UNICEF']], p: 'Tu hijo/a necesitará apoyo psicológico especializado, y tú también orientación para acompañarlo. Pídelo cuanto antes.', risk: 1 },
  // ---- Familias ----
  { id: 'f_ansiedad', e: '🌬️', t: 'Mi hijo/a vive con miedo o nervios', w: 'f', k: ['ansi', 'nervi', 'miedo', 'preocup', 'panico', 'no quiere ir'], i: 'La ansiedad en niños y adolescentes se ve como miedos, dolores de barriga o cabeza, irritabilidad y evitar el colegio o a la gente.', n: ['Valida primero: «veo que esto te asusta mucho».', 'No lo obligues de golpe ni le permitas evitar todo: avancen por pasos pequeños.', 'Respiren juntos; tu calma es su mejor regulador.', 'Evita decir «no es nada»: para él o ella sí lo es.'], l: [['Practicar respiración juntos', 'ex:resp:relajar'], ['Anclaje 5-4-3-2-1', 'ex:ancla'], ['Lectura: qué es la ansiedad', 'read:ansiedad']], s: [['yt', 'Ansiedad en niños y adolescentes guía para padres'], ['web', 'Psicólogo infantil y adolescente cerca de mí']], p: 'Consulta si lleva semanas evitando el colegio, a los amigos o actividades, o si los miedos no lo dejan dormir.' },
  { id: 'f_tristeza', e: '🌧️', t: 'Mi hijo/a está triste, apagado o irritable', w: 'f', k: ['trist', 'deprim', 'depres', 'llor', 'apagad', 'irritab', 'encerr', 'no sale', 'sin ganas'], i: 'En adolescentes la depresión suele verse como irritabilidad, encierro, cansancio, bajón escolar y perder interés por lo que le gustaba.', n: ['Acércate sin interrogar: «te he notado distinto y me importas».', 'Escucha más de lo que aconsejas. Evita «échale ganas».', 'Cuida rutinas de sueño, comida y movimiento, sin pelear.', 'Pregunta directo y con calma si ha pensado en hacerse daño: preguntar no da la idea, abre la puerta.'], l: [['Lectura: tristeza y depresión', 'read:depresion'], ['Lectura: el cerebro adolescente', 'read:cerebro'], ['Plan: conectar con mi hijo/a', 'plan:f7']], s: [['yt', 'Depresión en adolescentes señales para padres'], ['web', 'Depresión adolescente guía para familias UNICEF']], p: 'Pide cita con psicología si los cambios duran más de dos semanas. Si habla de morir o se hace daño, es urgente: Línea 106 o 123.' },
  { id: 'f_tdah', e: '🎯', t: 'Atención, inquietud y colegio (TDAH)', w: 'f', k: ['tdah', 'atencion', 'hiperactiv', 'inquiet', 'distra', 'no se concentra', 'colegio', 'notas', 'quejas'], i: 'Un niño que no logra quedarse quieto o atento no lo hace por fastidiar. Necesita estructura, no más regaños.', n: ['Una instrucción a la vez, corta y mirándolo a los ojos.', 'Rutinas visibles: horario y lista de pasos pegados en la pared.', 'Tareas en bloques de 15 minutos con pausas de movimiento.', 'Señala lo que hace bien en el momento; cinco elogios por cada corrección.'], l: [['Lectura: atención y TDAH', 'read:tdah'], ['Juegos de atención para hacer juntos', 'tab:prac']], s: [['yt', 'TDAH guía para padres estrategias en casa'], ['web', 'Evaluación de TDAH en niños neuropsicología cerca de mí'], ['web', 'Ajustes razonables en el colegio para TDAH Colombia']], p: 'Pide evaluación profesional si las dificultades aparecen en casa y en el colegio, vienen de tiempo atrás y afectan su aprendizaje o su autoestima.' },
  { id: 'f_riesgo', e: '🆘', t: 'Se hace daño o habla de morir', w: 'f', k: ['se corta', 'autolesi', 'morir', 'suicid', 'matarse', 'hacerse dano', 'no quiere vivir', 'cortes'], i: 'Tómalo siempre en serio. Tu calma y tu presencia son lo más protector que tiene ahora.', n: ['No lo dejes solo/a y escucha sin regañar ni entrar en pánico.', 'Di: «gracias por contarme; estoy contigo y vamos a buscar ayuda».', 'Pon bajo llave medicamentos, objetos cortantes y armas.', 'Llama a la Línea 106 para orientación, o al 123 si el peligro es inmediato.'], l: [['Líneas y contactos', 'sos'], ['Lectura: autolesiones', 'read:autolesion']], s: [['web', 'Urgencias de salud mental para adolescentes cerca de mí']], p: 'Esto requiere atención profesional hoy o esta misma semana. Puedes ir a urgencias: la salud mental también es una urgencia.', risk: 1 },
  { id: 'f_bullying', e: '🛡️', t: 'A mi hijo/a lo acosan (o acosa)', w: 'f', k: ['bullying', 'acoso', 'matoneo', 'burl', 'molestan', 'le pegan', 'ciberacoso'], i: 'El acoso deja huella en el ánimo y la autoestima. Que lo cuente y le crean es el primer alivio.', n: ['Créele y agradece que lo contó. No lo culpes ni le digas que se defienda a golpes.', 'Reúnan pruebas: mensajes, fechas, nombres.', 'Pide cita en el colegio y solicita activar la ruta de convivencia escolar.', 'Si tu hijo/a es quien acosa: límites firmes, sin humillar, y averigua qué le está pasando.'], l: [['Plan: conectar con mi hijo/a', 'plan:f7']], s: [['web', 'Ruta de atención integral para la convivencia escolar Colombia'], ['web', 'Qué hacer si mi hijo sufre bullying UNICEF']], p: 'Busca apoyo psicológico si no quiere ir al colegio, cambia su ánimo o su sueño, o aparecen ideas de hacerse daño.' },
  { id: 'f_pantallas', e: '📱', t: 'Pantallas, redes y videojuegos', w: 'f', k: ['celular', 'pantalla', 'videojueg', 'redes', 'tiktok', 'adic', 'no suelta'], i: 'Prohibir sin más suele terminar en guerra. Funcionan mejor los acuerdos claros y el ejemplo.', n: ['Acuerden reglas juntos: horarios, lugares sin pantalla (mesa, cama).', 'Los celulares duermen fuera de los cuartos, también el tuyo.', 'Interésate por lo que ve y juega antes de criticarlo.', 'Ofrece alternativas reales: deporte, amigos, tiempo contigo.'], l: [['Plan: conectar con mi hijo/a', 'plan:f7'], ['Lectura: el cerebro adolescente', 'read:cerebro']], s: [['web', 'Control parental Family Link cómo configurarlo'], ['yt', 'Adolescentes y pantallas guía para padres']], p: 'Consulta si deja de dormir, de estudiar o de ver a sus amigos por las pantallas, o si reacciona con violencia al limitarlas.' },
  { id: 'f_consumo', e: '🚭', t: 'Creo que consume alcohol o drogas', w: 'f', k: ['alcohol', 'drog', 'marihuana', 'vape', 'consum', 'borrach', 'fuma'], i: 'Enterarse asusta. Una conversación tranquila protege más que un castigo fuerte.', n: ['Habla cuando ambos estén calmados, nunca si está bajo efectos.', 'Pregunta con curiosidad qué le aporta consumir.', 'Deja claras tus reglas y tu preocupación por su salud.', 'Observa cambios de amigos, dinero, ánimo y colegio.'], l: [['Plan: conectar con mi hijo/a', 'plan:f7']], s: [['web', 'Cómo hablar con mi hijo sobre drogas guía para padres'], ['web', 'Atención a consumo de sustancias en adolescentes cerca de mí']], p: 'Pide ayuda profesional si el consumo se repite, si hay cambios marcados de conducta o si consume para manejar el ánimo.' },
  { id: 'f_hablar', e: '💬', t: 'No logro hablar con mi adolescente', w: 'f', k: ['hablar', 'comunic', 'no me cuenta', 'no me habla', 'pelea', 'grita', 'encierra', 'confianza'], i: 'Que se aleje es parte de crecer; que deje de confiar no tiene por qué serlo. La confianza se reconstruye con constancia.', n: ['Aprovecha momentos de lado a lado: el carro, cocinar, caminar.', 'Escucha sin resolver ni sermonear. Pregunta: «¿quieres consejo o solo que te escuche?».', 'Reconoce tus errores: «ayer te grité y lo siento».', 'Diez minutos diarios de atención completa valen más que una gran charla.'], l: [['Plan: conectar con mi hijo/a', 'plan:f7'], ['Lectura: el cerebro adolescente', 'read:cerebro'], ['Técnica STOP para mí', 'ex:stop']], s: [['yt', 'Cómo comunicarse con un hijo adolescente psicología'], ['web', 'Escuela de padres talleres crianza cerca de mí']], p: 'La orientación familiar ayuda cuando las peleas son diarias o ya no hay diálogo. Pedirla no es fracasar como madre o padre.' },
  { id: 'f_conducta', e: '🌋', t: 'Rabietas, desafío y límites', w: 'f', k: ['rabieta', 'berrinch', 'desaf', 'desobed', 'limite', 'agresiv', 'pega', 'grosero', 'grosera', 'no hace caso'], i: 'Detrás de la mala conducta casi siempre hay una emoción que el niño aún no sabe manejar.', n: ['Pocas reglas, claras y siempre las mismas.', 'En plena rabieta: calma y seguridad; se conversa después.', 'Consecuencias cortas, anunciadas y relacionadas con lo ocurrido; nunca golpes ni humillación.', 'Atención positiva diaria: nota y nombra lo que hace bien.'], l: [['Técnica STOP para mí', 'ex:stop'], ['Bajar una emoción intensa', 'ex:frio']], s: [['yt', 'Disciplina positiva límites sin gritos'], ['web', 'Crianza positiva guía UNICEF']], p: 'Consulta si hay agresiones frecuentes, crueldad, problemas serios en el colegio o si sientes que perdiste el control.' },
  { id: 'f_separacion', e: '🕊️', t: 'Separación, duelo o cambios en la familia', w: 'f', k: ['separa', 'divorc', 'duelo', 'murio', 'fallec', 'mudanza', 'cambio'], i: 'Los niños y adolescentes viven los cambios a su manera. Necesitan verdad a su medida, rutina y permiso para sentir.', n: ['Explica con palabras simples y honestas lo que pasa.', 'Repite que no es su culpa y que los seguirán cuidando.', 'Mantén rutinas; dan seguridad.', 'No lo uses de mensajero ni hables mal del otro padre o madre.'], l: [['Guía: cambios que descolocan', 'guide:cambios'], ['Guía: atravesar un duelo', 'guide:duelo']], s: [['yt', 'Cómo explicar la separación a los hijos'], ['web', 'Duelo en niños y adolescentes cómo acompañar']], p: 'Busca apoyo si meses después siguen el retroceso, la tristeza intensa o los problemas de conducta.' },
  { id: 'f_comida', e: '🍃', t: 'Me preocupa cómo come', w: 'f', k: ['comer', 'comida', 'peso', 'dieta', 'vomit', 'atracon', 'anorex', 'bulim', 'no come'], i: 'Los problemas de alimentación suelen esconderse. Detectarlos temprano cambia mucho el pronóstico.', n: ['Señales: saltarse comidas, ir al baño tras comer, ejercicio excesivo, ropa muy holgada, obsesión por calorías.', 'No comentes su cuerpo ni su peso; habla de cómo se siente.', 'Coman en familia sin pelear por la comida.', 'Pide valoración médica y psicológica.'], l: [['Plan: conectar con mi hijo/a', 'plan:f7']], s: [['web', 'Trastornos alimentarios en adolescentes señales de alerta para padres'], ['web', 'Especialista en trastornos de la conducta alimentaria cerca de mí']], p: 'Consulta pronto: estos problemas necesitan equipo profesional (médico, psicología, nutrición) y no se resuelven con fuerza de voluntad.', risk: 1 },
  { id: 'f_cuidador', e: '💗', t: 'Estoy agotado/a de cuidar', w: 'f', k: ['agot', 'cansad', 'no puedo mas', 'culpa', 'estres', 'solo', 'sola', 'desesper'], i: 'Acompañar a un hijo con dificultades desgasta. Cuidarte no es egoísmo: es lo que te permite seguir.', n: ['Suelta la culpa: nadie te enseñó esto y lo estás intentando.', 'Pide relevo concreto a alguien: «¿puedes quedarte el sábado dos horas?».', 'Un rato diario solo para ti, aunque sean 15 minutos.', 'Busca otros padres en tu situación: compartir alivia.'], l: [['Pausa de autocompasión', 'ex:autocomp'], ['Lugar seguro: la orilla', 'ex:script:mar'], ['Registrar mi ánimo', 'tab:hoy']], s: [['web', 'Grupos de apoyo para padres y cuidadores cerca de mí'], ['yt', 'Autocuidado para padres y cuidadores']], p: 'Tú también puedes necesitar un psicólogo. Si llevas semanas sin dormir, llorando o sin fuerzas, pide una cita para ti.' },
  { id: 'f_ayuda', e: '🏥', t: 'Cómo consigo ayuda para mi hijo/a', w: 'f', k: ['psicolog', 'ayuda', 'cita', 'eps', 'profesional', 'terapia', 'psiquiatr'], i: 'Buscar ayuda temprano es lo mejor que puedes hacer. No necesitas esperar a que sea grave.', n: ['Pide cita de medicina general o pediatría en tu EPS y solicita remisión a psicología.', 'Habla con orientación escolar: pueden apoyar y remitir.', 'Explícale a tu hijo/a que ir al psicólogo es como ir al médico: para sentirse mejor, no un castigo.', 'Lleva anotado qué has observado, desde cuándo y en qué lugares.'], l: [['Buscar un profesional', 'pro'], ['Registrar lo que observo', 'ex:escribir']], s: [['web', 'Psicólogo infantil y adolescente cerca de mí'], ['web', 'Consultorios psicológicos universitarios atención gratuita']], p: 'Si hay riesgo para su vida, no esperes la cita: acude a urgencias o llama al 123 o a la Línea 106.' }
];

// Registros guiados (se guardan en el diario privado).
const FORMS = {
  pens: { t: 'Revisar un pensamiento', d: 'Mirar un pensamiento con distancia baja su intensidad.', f: [['¿Qué pasó?', 'La situación, en una frase'], ['¿Qué pensé?', 'El pensamiento tal como llegó'], ['¿Qué sentí y qué tan fuerte (0-10)?', 'Ej.: miedo 8'], ['Pruebas a favor y en contra', '¿Qué hechos lo apoyan? ¿Cuáles no?'], ['Una forma más completa de verlo', '¿Qué le diría a un amigo?']] },
  preo: { t: 'Caja de preocupaciones', d: 'Saca la preocupación de la cabeza y decide qué hacer con ella.', f: [['¿Qué me preocupa?', 'Escríbelo tal cual'], ['¿Depende de mí?', 'Sí, no, o una parte'], ['Si depende de mí: mi siguiente paso pequeño', 'Qué, cuándo y dónde'], ['Si no depende de mí: ¿qué me ayuda a soltarla hoy?', 'Respirar, hablar, moverme…']] },
  grat: { t: 'Tres cosas buenas de hoy', d: 'Entrena a la mente a notar también lo que sale bien.', f: [['Una cosa buena', 'Por pequeña que sea'], ['Otra cosa buena', ''], ['Y una más', ''], ['¿Qué tuve que ver yo con alguna de ellas?', '']] }
};

// Chequeo de bienestar propio de Amire. No es un test clínico ni un diagnóstico.
const CHECK = ['Me he sentido triste, vacío/a o sin esperanza.', 'He perdido interés o gusto por las cosas.', 'Me he sentido nervioso/a, tenso/a o con preocupaciones difíciles de frenar.', 'He dormido mal (poco, demasiado o sin descansar).', 'Me he sentido sin energía.', 'Me ha costado concentrarme.', 'Lo que siento me ha dificultado estudiar, trabajar o relacionarme.', 'He pensado que estaría mejor muerto/a o en hacerme daño.'];
const CHECK_OPTS = ['Nunca', 'Algunos días', 'Más de la mitad', 'Casi todos los días'];

const WORDS = ['mar', 'pétalo', 'arena', 'faro', 'barco', 'luna', 'cereza', 'ola', 'puente', 'jardín', 'lluvia', 'ventana', 'camino', 'montaña', 'río', 'estrella', 'nube', 'flor', 'isla', 'viento', 'piedra', 'libro', 'taza', 'reloj', 'silla', 'llave', 'espejo', 'carta', 'guitarra', 'bosque', 'concha', 'velero', 'gaviota', 'coral', 'sol', 'hoja'];
const ODD = [['😀', '😃'], ['🌕', '🌝'], ['🍎', '🍅'], ['🐟', '🐠'], ['⭐', '🌟'], ['🌸', '🌺'], ['🔵', '🔷'], ['🐚', '🐌'], ['☁️', '🌥️'], ['🍊', '🍑']];

const PROFILES = { a: ['🧑', 'Para mí'], t: ['🎒', 'Soy adolescente'], f: ['👪', 'Soy madre, padre o cuidador'] };

// ---- v1.0: sueño, espacio personal y aromas (síntesis propia; la fuente se indica en cada pieza) ----
READS.push(
  { id: 'higiene', t: 'Higiene del sueño: hábitos que ayudan a dormir', m: 3, src: 'CDC (Centros para el Control y la Prevención de Enfermedades, EE. UU.), con las horas recomendadas por la Academia Americana de Medicina del Sueño', b: [
    'Se llama higiene del sueño al conjunto de hábitos que facilitan dormir bien. No es un tratamiento: es la base sobre la que funciona todo lo demás.',
    '• Horario fijo: acuéstate y levántate a la misma hora todos los días, también los fines de semana.',
    '• El cuarto: silencioso, oscuro y a una temperatura cómoda. Saca los aparatos electrónicos de la habitación.',
    '• Antes de acostarte evita las comidas grandes, la cafeína y el alcohol. El alcohol puede ayudar a dormirse, pero empeora la calidad del sueño.',
    '• Muévete durante el día: la actividad física ayuda a conciliar el sueño en la noche.',
    '• Rutina de calma: dedica el rato anterior a dormir a algo tranquilo, siempre igual, para que el cuerpo reconozca la señal.',
    'Cuánto dormir: los adultos, 7 horas o más por noche; los adolescentes de 13 a 18 años, entre 8 y 10 horas.',
    'Si llevas semanas durmiendo mal aunque cuides estos hábitos, cuéntaselo a tu médico o psicólogo: el insomnio tiene manejo.'] },
  { id: 'aromas', t: 'Plantas y aromas: lo que sí y lo que no', m: 4, src: 'NCCIH (Centro Nacional de Salud Complementaria e Integral, NIH, EE. UU.) e Instituto Nacional del Cáncer de EE. UU.', b: [
    'Amire no recomienda tomar, beber ni aplicarse nada. Aquí solo hablamos de olores y de ambiente: cosas que hacen tu espacio más agradable, no tratamientos.',
    'Qué dice la ciencia: según el NCCIH, no está claro que la aromaterapia con lavanda ayude con la ansiedad, el estrés o el sueño. Una revisión de 2021 encontró que la aromaterapia parecía mejorar la calidad del sueño, pero pidió estudios más grandes y rigurosos. Por eso úsalos como un gusto y una señal de calma, no como remedio.',
    'Ideas que no implican tomar nada:',
    '• Una bolsita de tela con flores secas de lavanda cerca de la almohada o en el cajón de la ropa.',
    '• Una ramita fresca de romero o de hierbabuena en un vaso con agua, en tu mesa.',
    '• Flores secas de manzanilla en un cuenco pequeño, en tu rincón de descanso.',
    '• Una planta viva en la ventana: regarla y verla crecer es una rutina sencilla de cuidado.',
    '• Usa siempre el mismo olor en tu momento de calma: con el tiempo, el olor mismo te ayuda a entrar en ese momento.',
    'Del romero no encontramos una ficha oficial sobre su aroma; tómalo solo como un olor agradable.',
    'Cuidados (NCCIH e Instituto Nacional del Cáncer):',
    '• Los aceites esenciales no se tragan.',
    '• En contacto prolongado con la piel pueden causar irritación o alergia; los de cítricos, sensibilidad al sol.',
    '• La lavanda inhalada puede dar dolor de cabeza o tos a algunas personas. Si te molesta, retírala.',
    '• La manzanilla puede dar alergia, sobre todo a quien es alérgico a la ambrosía, las margaritas o las caléndulas.',
    '• Menta y mentol: nunca cerca de la cara de bebés o niños pequeños, porque puede afectar su respiración.',
    '• En embarazo y lactancia hay poca información: consulta antes con tu médico. Lo mismo si tienes asma o alergias.',
    '• Si tienes mascotas, pregunta a tu veterinario antes de usar aceites o plantas en casa.',
    'Nada de esto reemplaza un tratamiento ni un medicamento indicado por un profesional.'] }
);
GUIDES.push({ id: 'espacio', e: '🪴', t: 'Ordenar mi espacio y mi cabeza', i: 'Un lugar despejado y una lista clara quitan ruido. No hace falta ordenar toda la casa: se empieza por un rincón y diez minutos.', s: [
  ['Vacía la cabeza en papel', 'Escribe todos los pendientes que te rondan. Luego marca solo uno a tres para hoy y deja el resto para después: decidir qué va primero y decir «no» a lo demás es una recomendación del NIMH.'],
  ['Una sola superficie', 'Elige tu mesa de noche o tu escritorio. Diez minutos con temporizador: lo que no es de ahí, sale. Mañana, otra superficie.'],
  ['Tu cuarto para dormir', 'Silencioso, oscuro y a temperatura cómoda, sin aparatos electrónicos, como recomienda el CDC. Deja el celular cargando lejos de la cama.'],
  ['Un rincón de calma', 'Una silla o un cojín, luz suave y algo que te guste mirar u oler. Úsalo para respirar, escribir o tus ejercicios de Amire, siempre en el mismo lugar.'],
  ['Luz y aire', 'Abre la ventana un rato cada mañana y deja entrar la luz del día.'],
  ['Cada cosa en su sitio', 'Un lugar fijo para llaves, papeles y cargadores evita buscarlos con afán.'],
  ['Si compartes la casa', 'Acuerda una o dos reglas sencillas, como una mesa despejada o silencio a cierta hora. Poco y cumplible.'],
  ['Cierre del día', 'Cinco minutos antes de tu rutina de sueño para dejar listo lo de mañana.']], ex: 'read:aromas' });
DAILY.push(
  ['Ordena una sola superficie durante diez minutos, con temporizador.', 'guide:espacio', 'Amire'],
  ['Anota cómo dormiste anoche.', 'sueno', 'Amire'],
  ['Esta noche deja el cuarto oscuro, en silencio y sin aparatos electrónicos.', 'read:higiene', 'CDC'],
  ['Acuéstate y levántate hoy a tu hora de siempre.', 'sueno', 'CDC']);
LIBRARY[0][2].push(
  ['Sueño y salud', 'CDC · hábitos y horas recomendadas', 'web:CDC sueño y salud hábitos para dormir mejor'],
  ['Conceptos básicos del cerebro: el sueño', 'NINDS (NIH) · etapas y ciclos del sueño', 'web:NINDS conceptos básicos sobre el cerebro comprender el sueño'],
  ['Lavanda: utilidad y seguridad', 'NCCIH (NIH) · qué se sabe de la aromaterapia', 'web:NCCIH lavanda utilidad y seguridad'],
  ['Trastornos del sueño y enfoques complementarios', 'NCCIH (NIH)', 'web:NCCIH trastornos del sueño enfoques complementarios']);

TOPICS.push({ id: 'espacio', e: '🪴', t: 'Mi cuarto, mi casa y mi cabeza en orden', w: 'atf', k: ['orden', 'desorden', 'mi cuarto', 'habitacion', 'mi casa', 'espacio', 'organizar', 'planta', 'aroma', 'lavanda', 'romero', 'manzanilla', 'aromaterapia', 'reguero', 'tiradero'], i: 'El lugar donde vives influye en cómo descansas y te concentras. Se mejora de a poco, sin gastar.', n: ['Escribe tus pendientes y elige solo uno a tres para hoy.', 'Ordena una sola superficie durante diez minutos.', 'Deja tu cuarto oscuro, silencioso y sin pantallas para dormir.', 'Arma un rincón de calma con luz suave y un olor que te guste.'], l: [['Guía: ordenar mi espacio', 'guide:espacio'], ['Plantas y aromas: lo que sí y lo que no', 'read:aromas'], ['Higiene del sueño', 'read:higiene'], ['Mi sueño', 'sueno']], s: [['yt', 'Cómo ordenar tu habitación paso a paso'], ['web', 'CDC consejos para dormir mejor']], p: 'Consulta si el desorden o la acumulación te superan, te da mucha angustia botar cosas o ya afecta tu vida diaria: tiene manejo con un profesional.' });
{ const t = TOPICS.find(x => x.id === 'sueno'); if (t) t.l.unshift(['Mi sueño: registro y ciclos', 'sueno'], ['Higiene del sueño', 'read:higiene']); }

// ---- Frases de acompañamiento: originales de Amire. Ni positivismo vacío ni dureza: ánimo realista. ----
const PHRASES = [
  'No tienes que poder con todo hoy. Solo con lo que sigue.',
  'Descansar también es avanzar.',
  'Lo que sientes es real, y también pasa.',
  'Hacerlo con miedo también cuenta.',
  'Un día difícil no borra lo que has avanzado.',
  'Pedir ayuda es una forma de cuidarte, no de rendirte.',
  'Hoy basta con un paso pequeño.',
  'No eres tus pensamientos más duros.',
  'Trátate como tratarías a alguien que quieres.',
  'Ya has salido de días que creíste que no ibas a superar.',
  'No necesitas tener ganas para empezar; a veces las ganas llegan después.',
  'Puedes ir despacio. Lo importante es no soltarte.',
  'Sentirte mal no significa que estés haciendo algo mal.',
  'Lo que hoy pesa, compartido pesa menos.',
  'No todo depende de ti. Lo que sí, hazlo con calma.',
  'Respira. Este momento también va a pasar.',
  'Mereces el mismo cuidado que les das a los demás.',
  'Equivocarte no te quita valor; te da información.',
  'Tu ritmo es válido, aunque no se parezca al de otros.',
  'Decir «no» a algo también es decirte «sí» a ti.',
  'No hace falta sentirse fuerte para seguir adelante.',
  'Cada vez que registras cómo estás, te estás escuchando.',
  'Hoy no tiene que ser perfecto; tiene que ser tuyo.',
  'Lo pequeño, repetido, cambia cosas grandes.',
  'Estar cansado no es fracasar. Es una señal para parar un momento.',
  'Hay cosas que todavía no sabes hacer. «Todavía» es la palabra importante.',
  'No empiezas de cero: empiezas desde lo que ya aprendiste.',
  'Lo que te dices importa. Háblate con respeto.',
  'Un mal rato no es una mala vida.',
  'En días duros, comer, tomar agua y dormir ya es hacer bastante.',
  'No tienes que contarle a todo el mundo cómo te sientes. Con alguien de confianza basta.',
  'Puedes sentir miedo y aun así elegir lo que te hace bien.',
  'Lo estás intentando, y eso ya dice mucho de ti.',
  'Mañana no tiene que resolverse hoy.',
  'Tu valor no depende de cuánto produces.',
  'A veces avanzar es solo no rendirse hoy.'
];
const MIRROR_PROMPTS = ['Algo que hice bien esta semana…', 'Algo que me gusta de cómo soy…', 'Algo difícil que ya superé…', 'Lo que le diría a un amigo que estuviera en mi lugar…', 'Algo de mi cuerpo que agradezco por lo que me permite hacer…', 'Una cualidad mía que otros valoran…', 'Algo que quiero recordar cuando me sienta mal…'];
Object.assign(ICONS, {
  luna: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  meta: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  espejo: '<ellipse cx="12" cy="9.5" rx="5.5" ry="6.5"/><path d="M12 16v4.5M8.5 20.5h7M9.5 8q.6-2 2.5-2.6"/>',
  brujula: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  chequeo: '<path d="M8 5H6v15h12V5h-2M9 3.5h6v3H9zM9 12l2 2 4-4.5M9 17h6"/>',
  diario: '<path d="M6 4h11a1 1 0 0 1 1 1v15H7a1 1 0 0 1-1-1zM6 4v16M10 8.5h5M10 12h5"/>',
  cita: '<path d="M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4M8.5 14.5h2.5"/>',
  cruz: '<path d="M4.5 9.5V20h15V9.5L12 4zM12 11v6M9 14h6"/>',
  contactos: '<circle cx="9" cy="8" r="3"/><path d="M3 20q0-6 6-6t6 6"/><path d="M15 4a3 3 0 0 1 0 6M17 14q4 0 4 6"/>',
  aire: '<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h8a2.5 2.5 0 1 1-2.5 2.5"/>',
  espacio: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'
});

// ---- v1.1: nombre y cumpleaños, festividades, rachas, sonidos y meditación ----
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const BDAY_MSGS = ['Un año más de ti: de lo que aprendiste, de lo que soltaste y de lo que sigues construyendo. Hoy se celebra que estás aquí.',
  'Llegaste hasta hoy con todo lo que este año trajo. Eso habla de tu fuerza. Regálate un rato solo para ti.',
  'Hoy no hay que demostrar nada: basta con recordar cuánto has caminado. Que el año que empieza te encuentre cuidándote.'];
// d: 'MM-DD' fijo, o n: [mes, díaSemana (0 = domingo), cuál] para fechas móviles (calendario de Colombia)
const FESTS = [
  { d: '01-01', art: 'fuegos', t: 'Feliz año nuevo', m: 'No hace falta cambiarlo todo hoy. Elige una sola cosa pequeña que quieras cuidar este año y empieza por ahí.' },
  { d: '03-08', art: 'flor', t: 'Día Internacional de la Mujer', m: 'Hoy se reconoce el camino de muchas mujeres, y también el tuyo o el de las que te han acompañado. Vale la pena agradecerlo.' },
  { n: [5, 0, 2], art: 'corazon', t: 'Día de la Madre', m: 'Hoy se celebra el cuidado. Agradece a quien te ha cuidado, de la forma que sea, y recuerda que cuidarte a ti también cuenta.' },
  { n: [6, 0, 3], art: 'sol', t: 'Día del Padre', m: 'Un día para agradecer a quienes han estado presentes en tu vida. Un mensaje corto o un recuerdo bonito ya es celebrar.' },
  { n: [9, 6, 3], art: 'corazon', t: 'Día del Amor y la Amistad', m: 'Escríbele a alguien que te hace bien y dile por qué. Y guarda un poco de ese cariño para ti.' },
  { d: '10-10', art: 'lazo', t: 'Día Mundial de la Salud Mental', m: 'Cuidar la mente es tan normal como cuidar el cuerpo. Que estés aquí, prestándote atención, ya es un paso real.' },
  { d: '12-07', art: 'velas', t: 'Noche de las Velitas', m: 'Enciende una luz por algo que agradeces de este año y otra por algo que deseas para ti.' },
  { d: '12-24', art: 'estrella', t: 'Feliz Nochebuena', m: 'Celebra a tu manera y a tu ritmo. Lo importante de esta noche es sentirte en paz, no cumplir con todo.' },
  { d: '12-25', art: 'estrella', t: 'Feliz Navidad', m: 'Hoy es un buen día para bajar el ritmo, agradecer lo que sí hay y tratarte con cariño.' },
  { d: '12-31', art: 'fuegos', t: 'Último día del año', m: 'Antes de pensar en lo que viene, mira lo que lograste sostener este año. Llegaste hasta aquí, y eso cuenta.' }];
const STREAKS = [[3, 'Tres días seguidos', 'Empezar es lo más difícil y ya lo hiciste. Tres días prestándote atención.'],
  [7, 'Una semana completa', 'Siete días seguidos mirando cómo estás. Eso ya es un hábito naciendo.'],
  [14, 'Dos semanas', 'Catorce días. Ya puedes ver en «Evolución» cosas de ti que antes pasaban sin que las notaras.'],
  [21, 'Tres semanas', 'Veintiún días de constancia. No es suerte: es una decisión que tomas cada día.'],
  [30, 'Un mes entero', 'Treinta días cuidándote. Tu cerezo está en flor, y lo hiciste tú, un día a la vez.'],
  [60, 'Dos meses', 'Sesenta días. Esto ya forma parte de cómo te cuidas.'],
  [100, 'Cien días', 'Cien días seguidos. Pocas personas se dedican tanta atención. Reconócetelo.'],
  [180, 'Medio año', 'Seis meses de constancia. Mira hacia atrás: hay mucho camino recorrido.'],
  [365, 'Un año', 'Un año entero acompañándote. Gracias por no soltarte.']];
const STREAK_BACK = 'Volver también cuenta. Lo que registraste antes sigue aquí; hoy simplemente continúas.';
READS.push(
  { id: 'calma', t: 'Sonidos, meditación y atención plena', m: 4, src: 'NCCIH (Centro Nacional de Salud Complementaria e Integral, NIH, EE. UU.): «Meditación y atención plena: eficacia y seguridad» y «Música y salud»', b: [
    'Qué son: la meditación reúne prácticas que buscan calmar la mente. Algunas mantienen la atención en una sensación: la respiración, un sonido, una imagen o una palabra que se repite. La atención plena (mindfulness) consiste en atender al momento presente sin juzgarlo.',
    'Qué dice la ciencia: según el NCCIH, estas prácticas pueden ayudar con el estrés, la ansiedad, el ánimo bajo y la calidad del sueño, pero buena parte de los estudios son preliminares y a veces se han interpretado con demasiado optimismo. Son un apoyo, no una cura.',
    'Música: escuchar música activa zonas del cerebro ligadas a la emoción, la memoria y el movimiento. Los estudios, aún preliminares, sugieren que puede ayudar con la ansiedad y el ánimo bajo.',
    'Para empezar, sin complicarte:',
    '• Elige un momento fijo y corto: dos o tres minutos bastan. En «Practicar» tienes respiración guiada y atención plena paso a paso.',
    '• Si la mente se va, no lo estás haciendo mal: notar que se fue y volver es justamente el ejercicio.',
    '• Con música: elige algo lento que a ti te resulte tranquilo. Lo que relaja a otra persona puede no relajarte a ti.',
    '• Sonidos que mucha gente usa para acompañar la calma: lluvia, olas, un río, viento entre árboles, cuencos o música instrumental suave. De estos sonidos no encontramos una ficha oficial: tómalos como un gusto, no como un tratamiento.',
    '• Una práctica sencilla: cierra los ojos un minuto y cuenta cuántos sonidos distintos alcanzas a oír a tu alrededor, sin calificarlos.',
    'Cuidados (NCCIH):',
    '• Volumen bajo: escuchar a volumen muy alto puede contribuir a la pérdida de audición.',
    '• Algunas canciones traen recuerdos o emociones fuertes. Si una te remueve, cámbiala.',
    '• Se considera que meditar tiene pocos riesgos, aunque pocos estudios han revisado sus posibles efectos negativos. Si al practicar te sientes peor, detente y coméntalo con un profesional.',
    '• Si vas a aprender con un instructor, pregunta por su formación y experiencia.',
    '• No uses la meditación para reemplazar la atención de salud ni para aplazar una consulta.'] });
ICONS.nota = '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>';

ICONS.contactos = '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14c2.4.1 4 1.6 4.5 4"/>';

// --- Contenido ampliado (meditaciones, emociones, nubes negras, hiperfoco) ---
STEPS.salir = { t: "Salir del hiperfoco", s: [ [ "🛑", "Para un segundo", "Separa las manos del teclado o suelta lo que tienes. Solo un momento." ], [ "⏰", "¿Qué hora es?", "Mira la hora y nota cuánto llevas en esto. Está bien que te sorprenda; no te regañes." ], [ "🫁", "Respira y mira lejos", "Tres respiraciones lentas. Levanta la vista y mira algo lejano 20 segundos." ], [ "🧍", "Ponte de pie", "Levántate, estira el cuerpo, suelta el cuello y los hombros." ], [ "💧", "Revisa tu cuerpo", "¿Tomaste agua? ¿Comiste? ¿Necesitas el baño? Atiende eso ahora." ], [ "🧭", "Decide con calma", "¿Sigo con un límite de tiempo o lo dejo por hoy? Decides tú, no el impulso." ] ] };
Object.assign(SCRIPTS, {
    cuerpo: { t: "Escaneo corporal", l: [ "Ponte cómodo, sentado o acostado. Deja que el cuerpo pese.", "Cierra los ojos si quieres y toma tres respiraciones lentas.", "Lleva la atención a tus pies. Nota lo que haya: calor, hormigueo, contacto.", "Sube a tus piernas. No cambies nada; solo observa.", "Lleva la atención a tu abdomen, que sube y baja al respirar.", "Nota tu pecho, tu espalda apoyada, tu corazón latiendo a su ritmo.", "Siente tus manos. Afloja los dedos.", "Relaja los hombros; déjalos caer lejos de las orejas.", "Suaviza el cuello, la mandíbula, la frente.", "Ahora siente todo el cuerpo a la vez, como un solo peso tranquilo.", "Si hay una zona tensa, respírale: imagina que el aire llega ahí.", "No hay nada que lograr. Solo habitar tu cuerpo un momento.", "Toma una respiración más honda y, cuando quieras, abre los ojos." ] },
    bondad: { t: "Bondad amorosa", l: [ "Acomódate y respira con calma unas cuantas veces.", "Trae a tu mente una imagen de ti, aquí, hoy.", "Repite para dentro, despacio: «Que esté en paz».", "«Que esté a salvo».", "«Que me trate con amabilidad».", "«Que viva con calma, aunque las cosas sean difíciles».", "Ahora piensa en alguien que quieres y deséale lo mismo:", "«Que estés en paz. Que estés a salvo. Que seas feliz».", "Piensa en alguien neutral, alguien que apenas conoces, y deséale bienestar.", "Y, si puedes, extiéndelo a todas las personas que, como tú, quieren estar bien.", "Vuelve a ti. Pon una mano en el pecho. Respira y abre los ojos." ] },
    montana: { t: "La montaña", l: [ "Siéntate con la espalda recta pero sin tensión. Eres estable como una montaña.", "Imagina una montaña firme: ancha en la base, serena en la cima.", "Pasan las estaciones: cae la nieve, llega el sol, vienen tormentas…", "La montaña no se mueve. Sigue siendo montaña.", "Tus emociones son como el clima: llegan, cambian y pasan.", "Tú, por debajo, puedes permanecer firme mientras pasan.", "Respira sintiendo esa base ancha y tranquila dentro de ti.", "Lleva contigo esta calma estable cuando abras los ojos." ] },
    sonidos: { t: "Meditación con sonidos", l: [ "Pon uno de los sonidos de Amire si quieres, o quédate con los de tu entorno.", "Cierra los ojos y solo escucha.", "No nombres los sonidos; deja que lleguen y se vayan.", "Un sonido cercano… uno lejano… el silencio entre ellos.", "Si tu mente se pone a pensar, vuelve a escuchar.", "Los sonidos aparecen solos. Tú solo los recibes.", "Nota que no hay nada que hacer: solo oír.", "Quédate un momento más con lo que suena.", "Toma aire y vuelve despacio." ] }
});
READS.push(
    { id: "emociones", t: "Para qué sirve cada emoción", m: 4, src: "Psicología de las emociones", b: [ "Las emociones no son buenas ni malas: son mensajeras. Cada una trae información y te empuja a hacer algo.", "El MIEDO avisa de un peligro y te prepara para protegerte. Pregúntate: ¿qué quiero cuidar?", "La TRISTEZA aparece ante una pérdida y te pide parar, recogerte y pedir compañía.", "El ENOJO salta cuando sientes que algo es injusto o que cruzaron un límite: señala lo que te importa.", "Miedo, tristeza y enojo son incómodos, pero te orientan. El problema no es sentirlos, sino quedarte atrapado o actuar en el pico.", "La ALEGRÍA dice «esto es bueno, acércate y repítelo». El ASCO te aleja de lo que te daña. La SORPRESA te hace prestar atención a algo nuevo.", "La CULPA sana invita a reparar algo concreto; la VERGÜENZA, cuando es excesiva, ataca a la persona entera y conviene mirarla con cuidado.", "Nombrar lo que sientes con precisión («no estoy mal: estoy decepcionado y cansado») ya baja la intensidad y te ayuda a saber qué necesitas." ] },
    { id: "ie", t: "¿Qué es la inteligencia emocional?", m: 3, src: "Inteligencia emocional", b: [ "Es la capacidad de notar lo que sientes, entenderlo y usarlo a tu favor, en vez de que te maneje a ti.", "Tiene varias partes: darte cuenta de lo que sientes, ponerle nombre, entender de dónde viene, calmarte cuando hace falta y decidir qué hacer con eso.", "También incluye leer lo que sienten los demás y cuidar tus relaciones.", "No es aguantar todo ni «pensar positivo» a la fuerza: es hacer espacio a lo que sientes sin que te arrastre.", "Se entrena como un músculo: registrando tu ánimo, nombrando emociones y practicando pausas. Amire está pensada justo para eso." ] },
    { id: "nubes", t: "Las nubes negras: de dónde salen", m: 4, src: "Psicoeducación", b: [ "A veces aparece una «nube negra»: un malestar denso que parece venir de la nada. Casi nunca viene de la nada; tiene un recorrido.", "Suele empezar con un DISPARADOR: algo que pasó (un comentario, un mensaje, un recuerdo, incluso tener hambre o sueño).", "Entre el disparador y la emoción hay una INTERPRETACIÓN: lo que tu mente se dijo sobre eso («no le importo», «no sirvo», «algo malo va a pasar»).", "Esa interpretación no es la verdad: es una lectura, muchas veces teñida por cosas que viviste antes. Heridas viejas pintan de negro cosas de hoy.", "Luego viene la EMOCIÓN, una sensación en el CUERPO y muchas veces una REACCIÓN (aislarte, estallar, evitar).", "Diseccionar la nube es seguir ese hilo hacia atrás: disparador → qué me dije → qué sentí → a qué se parece esto de antes → qué necesito de verdad.", "Cuando ves las partes, la nube deja de ser una masa que te aplasta y se vuelve algo que puedes entender y cuidar.", "En «El origen de mis emociones» puedes hacerlo paso a paso. Si la nube es muy intensa o constante, acompáñate también de un profesional." ] },
    { id: "hiperfoco", t: "Hiperfoco: cuando no puedes parar", m: 4, src: "Psicoeducación", b: [ "El hiperfoco es engancharte tanto en una actividad que pierdes la noción del tiempo y hasta de tu cuerpo: no comes, no te mueves, no escuchas cuando te hablan y te cuesta muchísimo parar.", "No es falta de voluntad ni vagancia: es muy común en personas con TDAH o autismo, y también le pasa a mucha gente con el teléfono, los videojuegos o el trabajo.", "Enfocarse es bueno. El problema aparece cuando el hiperfoco te hace saltarte comidas, dormir mal, abandonar otras cosas importantes o terminar agotado y culpándote.", "Señales de que te atrapó: llevas horas sin darte cuenta, ignoras el hambre, la sed o el cansancio, te irrita que te interrumpan y cuesta soltar aunque ya no lo disfrutes.", "Lo que ayuda: ponerte alarmas ANTES de empezar algo absorbente, dejar agua y comida a la vista, y tener una rutina para salir (parar, mirar la hora, pararte, revisar tu cuerpo, decidir).", "Sé amable contigo al salir: no te regañes por el tiempo que pasó. Solo vuelve a cuidarte.", "Si el hiperfoco te está costando el sueño, la comida, los estudios o tus relaciones, cuéntaselo a un profesional: hay formas de manejarlo y se puede mejorar." ] }
);
// ---- Referente de salud mental: reconocer y ayudar a quien lo necesita (contenido nacional) ----
READS.push(
  { id: 'senales', t: 'Señales de que alguien necesita ayuda', m: 3, src: 'OMS · NIMH', b: [
    'No hace falta un diagnóstico para darte cuenta de que alguien a tu alrededor no está bien. Casi siempre se nota como un cambio: una persona que deja de ser como era.',
    'Señales frecuentes: se aísla y deja de buscar a los demás; pierde el interés por lo que antes disfrutaba; está triste, apagado o irritable casi todos los días; duerme o come mucho más o mucho menos; descuida su aspecto o sus responsabilidades; se le ve sin energía o muy acelerado.',
    'Señales que piden actuar pronto: dice que nada tiene sentido, que es una carga o que querría desaparecer; regala sus cosas; aumenta el alcohol o las drogas; se arriesga sin cuidarse; o aparecen heridas que no sabe explicar.',
    'En niños y adolescentes también: bajón en el colegio, rebeldía o rabietas nuevas, dolores de barriga o cabeza sin causa clara, miedo a ir al colegio. En personas mayores: quejarse de dolores, olvidos, dejar de salir o decir que estorban.',
    'Una sola señal no significa enfermedad. Lo que importa es el cambio y que se sostenga en el tiempo. Ante la duda, pregunta con cariño: preguntar no empeora nada, abre la puerta.'] },
  { id: 'ayudar', t: 'Cómo acercarte y ayudar a alguien', m: 3, src: 'OMS — Primeros auxilios psicológicos', b: [
    'Ayudar no es resolver el problema del otro ni darle consejos. Es acompañar: estar, escuchar y ayudarle a dar el paso de buscar ayuda.',
    'Acércate en privado y con calma: «te he notado distinto y me importas; ¿cómo estás de verdad?». Elige un momento tranquilo, no en medio de una pelea.',
    'Escucha sin juzgar ni minimizar. Evita «échale ganas» o «hay gente peor». Repite con tus palabras lo que te dijo para que se sienta entendido.',
    'Pregunta directo y con calma si ha pensado en hacerse daño. Preguntar no le mete la idea: le da permiso para hablarlo y puede salvar su vida.',
    'No prometas guardar el secreto si hay riesgo de que se haga daño. Dile: «no voy a dejarte solo/a con esto; vamos a buscar ayuda juntos».',
    'Ofrece algo concreto: acompañarlo a pedir la cita, buscar una línea, quedarte con él o ella. Comparte la Línea 106 o las líneas de tu municipio.',
    'Cuídate tú también: acompañar cansa. Pon límites, pide apoyo y no cargues solo con todo. Si hay peligro inmediato, llama al 123.'] },
  { id: 'mayores', t: 'Ánimo bajo y ansiedad en personas mayores', m: 3, src: 'OMS · NIMH', b: [
    'La tristeza y la ansiedad no son parte normal de envejecer: se tratan a cualquier edad. En las personas mayores muchas veces se confunden con «cosas de viejos» y pasan desapercibidas.',
    'En la vejez el malestar suele mostrarse distinto: más quejas de dolores, cansancio, mal sueño, olvidos o irritabilidad, y menos «me siento triste». Perder a la pareja, jubilarse, enfermar o quedarse solo pesan mucho.',
    'Lo que ayuda: mantener rutinas y contacto con otros, algo de movimiento y luz del día, revisar la vista, el oído y la medicación con el médico, y tareas con sentido (cuidar una planta, una mascota, ayudar a alguien).',
    'Si acompañas a una persona mayor: visítala seguido aunque sea un rato corto, escúchala sin apurarla, ayúdala a salir y a ver gente, y acompáñala al médico. Pregúntale con calma cómo se siente de ánimo.',
    'Consulta pronto si el ánimo bajo, la angustia o el encierro duran semanas, si deja de comer o de cuidarse, o si dice que estorba o que no quiere seguir. La Línea 106 y el médico de su EPS pueden ayudar.'] }
);
TOPICS.push(
  { id: 'ayudar', e: '🤝', t: 'Alguien que quiero está mal', w: 'atf', k: ['ayudar a', 'como ayudo', 'ayudar a alguien', 'mi amigo esta', 'mi amiga esta', 'alguien que quiero', 'esta deprimid', 'esta muy mal', 'lo noto', 'la noto', 'no se que decirle', 'me preocupa', 'identificar', 'senales', 'referente'], i: 'Darte cuenta y acercarte ya es ayudar. No tienes que resolverlo: escuchar y acompañar a buscar ayuda cambia mucho.', n: ['Acércate en privado: «te noto distinto y me importas».', 'Escucha sin juzgar ni decir «échale ganas».', 'Pregunta directo y con calma si ha pensado en hacerse daño.', 'Ofrece algo concreto y comparte una línea de ayuda.'], l: [['Señales de alerta', 'read:senales'], ['Cómo acercarme y qué decir', 'read:ayudar'], ['Si habla de hacerse daño', 'read:autolesion'], ['Líneas de mi municipio', 'region']], s: [['web', 'Primeros auxilios psicológicos OMS cómo ayudar'], ['yt', 'Cómo ayudar a alguien con depresión qué decir']], p: 'Si la persona está en peligro o habla de morir, no la dejes sola: llama al 123 o a la Línea 106. Acompañar también desgasta: cuídate y pide apoyo.', risk: 1 },
  { id: 'mayores', e: '🧓', t: 'Una persona mayor que quiero', w: 'atf', k: ['mayor', 'abuelo', 'abuela', 'anciano', 'anciana', 'vejez', 'tercera edad', 'adulto mayor', 'mi mama ya', 'mi papa ya', 'jubil', 'viejo', 'vieja', 'envejec'], i: 'La tristeza y la ansiedad en la vejez no son normales ni «cosas de viejos»: se tratan. Suelen verse como dolores, olvidos, encierro o irritabilidad.', n: ['Visítala seguido, aunque sea un rato corto.', 'Escúchala sin apurarla y ayúdala a salir y ver gente.', 'Cuida su sueño y su comida, y revisa su medicación con el médico.', 'Pregúntale con calma cómo se siente de ánimo.'], l: [['Ánimo y ansiedad en personas mayores', 'read:mayores'], ['Cómo acercarme y qué decir', 'read:ayudar'], ['Señales de alerta', 'read:senales'], ['Líneas de mi municipio', 'region']], s: [['web', 'Depresión en el adulto mayor señales y qué hacer'], ['yt', 'Cómo acompañar a una persona mayor con depresión']], p: 'Consulta pronto si el ánimo bajo o el encierro duran semanas, si deja de comer o cuidarse, o si dice que estorba o no quiere seguir. La Línea 106 orienta.', risk: 1 }
);

FORMS.nubes = { t: "El origen de mis emociones", d: "Sigue el hilo de una «nube negra» hacia atrás para entenderla y cuidarla.", f: [ [ "¿Qué nube estás sintiendo?", "Nómbrala: ansiedad, tristeza, rabia, vacío…" ], [ "¿Qué tan oscura, de 0 a 10?", "Ej.: 7" ], [ "¿Qué pasó justo antes? (el disparador)", "Algo que viste, oíste, pensaste o recordaste" ], [ "¿Qué me dije por dentro? (la interpretación)", "El pensamiento tal como sonó: «no le importo»…" ], [ "¿Dónde lo siento en el cuerpo?", "Pecho, estómago, garganta, hombros…" ], [ "¿A qué se parece? ¿Cuándo sentí algo así por primera vez?", "La raíz: con quién, en qué época" ], [ "¿Qué necesita de verdad esta parte de mí?", "Calma, descanso, que me escuchen, poner un límite…" ], [ "Una frase amable para mí y un paso pequeño", "Lo que le diría a alguien que quiero, y una acción sencilla" ] ] };

// ---- Aviso legal, tratamiento de datos y fuentes (para respaldo institucional) ----
// Marco colombiano: derecho a la salud mental (Ley 1616 de 2013 y normas que la desarrollan) y
// principios de protección de datos personales (Ley 1581 de 2012). Revisar con asesoría jurídica
// y con la Secretaría de Salud antes de publicar. Actualizar la fecha al revisar el contenido.
const LEGAL_REV = 'diciembre de 2026';
const LEGAL = {
  natur: [
    'Amire es una herramienta gratuita de apoyo emocional y psicoeducación. Ofrece información general, ejercicios de autocuidado y rutas para llegar a la atención formal.',
    'Amire NO es un dispositivo médico, NO realiza diagnósticos, NO prescribe tratamientos ni medicamentos y NO reemplaza la valoración ni el tratamiento de un profesional de la salud.',
    'Amire NO es un servicio de urgencias ni de atención en crisis. Ante una emergencia o riesgo para la vida, llama al 123 o a la Línea Nacional de Salud Mental 106.',
    'La información se apoya en fuentes públicas de instituciones de salud (ver «Fuentes y referencias») y se revisa periódicamente, pero puede no aplicar a tu caso. Las decisiones sobre tu salud tómalas con un profesional.'
  ],
  datos: [
    'Amire se diseñó con privacidad desde el origen y minimización de datos, en línea con la Ley 1581 de 2012 de protección de datos personales de Colombia.',
    'Todo lo que registras (ánimo, diario, hábitos, contactos) se guarda CIFRADO y solo en tu dispositivo. No se envía, no se sube a ningún servidor y el desarrollador no tiene acceso a ello.',
    'Amire no pide registro ni cuenta, no usa inteligencia artificial, no muestra publicidad y no incluye rastreadores de terceros.',
    'Amire usa internet únicamente para descargar sus propias actualizaciones. Los enlaces de búsqueda se abren en tu navegador y solo llevan las palabras que ves en pantalla, nunca tus datos.',
    'Como la información vive en tu dispositivo, protégelo: Amire permite ponerle un PIN. Si desinstalas la app, tus datos se borran, salvo que guardes una copia de seguridad.',
    'Eres responsable de la información que guardas en tu dispositivo. Para dudas sobre el tratamiento de datos puedes contactar a DREAMHELL Software por su canal oficial.'
  ],
  marco: [
    'Amire se enmarca en el derecho a la salud mental reconocido por la Ley 1616 de 2013 y sus normas complementarias, y en las orientaciones nacionales de salud mental vigentes en Colombia.',
    'Su propósito es promover el bienestar, la detección temprana y el acceso a la atención formal; no sustituye los servicios del Sistema General de Seguridad Social en Salud ni la Ruta de Atención Integral en Salud Mental.',
    'Amire es una herramienta de apoyo comunitario de DREAMHELL Software. No representa a ninguna entidad pública, salvo acuerdo expreso con ella.'
  ]
};
const FUENTES = {
  nota: 'Amire no copia estos materiales: los sintetiza con lenguaje propio y, en la Biblioteca oficial, te remite a la fuente original. Cada lectura indica en qué se basa.',
  inst: [
    ['Organización Mundial de la Salud (OMS) y OPS', 'Salud mental, estrés, actividad física y salud del adolescente.', 'web:OMS salud mental'],
    ['Entidades oficiales de salud de Colombia', 'Línea 106, política de salud mental y directorio de líneas territoriales.', 'web:salud mental línea 106 Colombia'],
    ['Instituto Nacional de Salud Mental de EE. UU. (NIMH)', 'Autocuidado y cuándo y cómo buscar ayuda.', 'web:NIMH el cuidado de su salud mental'],
    ['Asociación Americana de Psicología (APA)', 'Terapia, pensamientos, duelo y estrés.', 'web:APA centro de apoyo en español'],
    ['UNICEF', 'Salud mental de adolescentes y guías para familias.', 'web:UNICEF salud mental adolescentes'],
    ['CDC (EE. UU.)', 'Higiene y horas de sueño.', 'web:CDC sueño y salud'],
    ['NCCIH y NINDS (NIH, EE. UU.)', 'Meditación, atención plena, música y sueño.', 'web:NCCIH meditación y atención plena']
  ],
  lineas: [
    ['Directorio nacional de líneas de salud mental', 'Línea Psicosocial de Córdoba y CRUE departamental.'],
    ['Gobernación de Córdoba', 'Líneas de apoyo psicosocial del departamento, 24/7.'],
    ['E.S.E. Hospital San Juan de Sahagún', 'Datos de urgencias y psicología del municipio.'],
    ['Líneas nacionales gratuitas', '123 emergencias, 106 salud mental, 141 ICBF, 155 mujeres, 122 Fiscalía.']
  ]
};
