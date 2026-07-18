/* ===================================================================
   CARTA PARA CASSANDRA - LÓGICA PRINCIPAL
   Organizado por secciones: configuración, utilidades, efectos de
   fondo, flujo de pantallas, máquina de escribir y gran final.
   =================================================================== */

/* ===================================================================
   1. REFERENCIAS AL DOM
   =================================================================== */
const starsLayer = document.getElementById('starsLayer');
const sparklesLayer = document.getElementById('sparklesLayer');
const shootingStarsLayer = document.getElementById('shootingStarsLayer');
const floatingContainer = document.getElementById('floatingContainer');

const introScreen = document.getElementById('introScreen');
const openBtn = document.getElementById('openBtn');

const envelopeScreen = document.getElementById('envelopeScreen');
const envelope = document.getElementById('envelope');
const envelopeHint = document.getElementById('envelopeHint');

const letterScreen = document.getElementById('letterScreen');
const counterNumber = document.getElementById('counterNumber');
const counterTotal = document.getElementById('counterTotal');
const typewriterText = document.getElementById('typewriterText');

const giantHeart = document.getElementById('giantHeart');
const constellationSvg = document.getElementById('constellationSvg');

const finalMessageOverlay = document.getElementById('finalMessageOverlay');
const finalMessageText = document.getElementById('finalMessageText');
const closeFinalBtn = document.getElementById('closeFinalBtn');

const bgMusic = document.getElementById('bgMusic');

/* ===================================================================
   2. CONFIGURACIÓN GENERAL
   =================================================================== */
const CONFIG = {
  totalEstrellas: 110,
  intervaloDestello: 450,        // ms entre destellos
  probabilidadEstrellaFugaz: 0.35,
  intervaloEstrellaFugaz: 2800,  // ms entre intentos de estrella fugaz
  intervaloCorazonFlotante: 700, // ms entre corazones (fase normal)
  intervaloCorazonLluvia: 90,    // ms entre corazones (fase final)
  intervaloPetalo: 900,          // ms entre pétalos
  velocidadEscritura: 45,        // ms por letra
  pausaEntreFrases: 550,         // ms entre una frase y la siguiente
  puntosConstelacion: 34         // cantidad de "estrellas" del corazón
};

/* Mensaje final que se muestra al terminar todos los mensajes */
const MENSAJE_FINAL = "Gracias por permitirme conocerte. Me encanta descubrir cada parte de ti, poco a poco, con calma y sin prisas. Cada momento contigo es especial, y quiero seguir creando recuerdos bonitos a tu lado. Gracias por existir. 🌙";

/* ===================================================================
   3. MENSAJES PARA CASSANDRA
   No son declaraciones grandes, son pequeños "gracias" y detalles de
   aprecio — pensados para la etapa de conocerse con calma en la que
   están. Cada uno es distinto. Edítalos con total libertad.
   =================================================================== */
const mensajesParaCassandra = [
  "Gracias por permitirme conocerte.",
  "Me encanta descubrir cada parte de ti, poco a poco.",
  "Cada momento contigo es especial.",
  "Quiero seguir creando recuerdos bonitos contigo.",
  "Gracias por dejarme conocerte con calma.",
  "Me encanta cada conversación que tenemos.",
  "Valoro mucho tu confianza.",
  "Cada mensaje tuyo me alegra el día.",
  "Gracias por tu paciencia conmigo.",
  "Me gusta descubrir algo nuevo de ti cada vez que hablamos.",
  "Aprecio la calma con la que estamos construyendo esto.",
  "Gracias por ser tan sincera conmigo.",
  "Me encanta tu forma de ver la vida.",
  "Valoro cada momento que compartimos.",
  "Gracias por darme la oportunidad de conocerte.",
  "Me alegra mucho que estés en mi vida.",
  "Aprecio tu forma de escuchar.",
  "Gracias por tu apoyo.",
  "Me encanta tu sentido del humor.",
  "Valoro tu honestidad.",
  "Gracias por compartir tus pensamientos conmigo.",
  "Me gusta mucho la persona que eres.",
  "Aprecio tu paciencia y tu calma.",
  "Gracias por hacerme sentir en confianza.",
  "Me encanta cómo te expresas.",
  "Valoro tu manera de ser tan auténtica.",
  "Gracias por tu tiempo.",
  "Me alegra conocerte cada día un poco más.",
  "Aprecio que quieras ir con calma; eso también me gusta de ti.",
  "Gracias por tu confianza.",
  "Me encanta tu curiosidad por las cosas.",
  "Valoro que seas tan tú misma.",
  "Gracias por las risas que compartimos.",
  "Me gusta tu forma de contar las cosas.",
  "Aprecio los momentos simples contigo.",
  "Gracias por ser parte de mis días.",
  "Me encanta que sigamos conociéndonos.",
  "Valoro cada detalle que compartes de ti.",
  "Gracias por tu sinceridad.",
  "Me alegra mucho hablar contigo.",
  "Aprecio tu manera tranquila de ser.",
  "Gracias por darme espacio para conocerte bien.",
  "Me encanta lo que vamos construyendo poco a poco.",
  "Valoro la confianza que hemos creado.",
  "Gracias por ser tan especial.",
  "Me gusta pensar en las conversaciones que aún nos faltan.",
  "Aprecio tu calma y tu forma de pensar las cosas.",
  "Gracias por permitirme acercarme a ti con respeto.",
  "Me encanta la ilusión de seguir conociéndote.",
  "Valoro mucho este proceso, sin prisas.",
  "Gracias por hacerme sentir tranquilo hablando contigo.",
  "Me alegra que también quieras seguir conociéndome.",
  "Aprecio cada pequeño gesto tuyo.",
  "Gracias por ser tan real conmigo.",
  "Me encanta la persona en la que te has convertido.",
  "Valoro profundamente tu forma de ser.",
  "Gracias por estar presente en mis días.",
  "Me gusta mucho la conexión que hemos creado.",
  "Aprecio que construyamos esto con calma y cariño.",
  "Gracias, simplemente, por ser tú."
];

/* ===================================================================
   4. UTILIDADES
   =================================================================== */

/**
 * Devuelve un número aleatorio entre min y max (incluidos).
 */
function numeroAleatorio(min, max){
  return Math.random() * (max - min) + min;
}

/**
 * Pausa asíncrona de "ms" milisegundos. Útil dentro de funciones async.
 */
function esperar(ms){
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* ===================================================================
   5. EFECTOS DE FONDO: estrellas, destellos, estrellas fugaces
   =================================================================== */

/**
 * Genera las estrellas fijas del cielo una sola vez al cargar la página.
 */
function crearEstrellas(){
  for(let i = 0; i < CONFIG.totalEstrellas; i++){
    const estrella = document.createElement('div');
    estrella.className = 'star';

    const tamano = numeroAleatorio(0.6, 2.6);
    estrella.style.width = tamano + 'px';
    estrella.style.height = tamano + 'px';
    estrella.style.left = numeroAleatorio(0, 100) + '%';
    estrella.style.top = numeroAleatorio(0, 85) + '%';
    estrella.style.animationDuration = numeroAleatorio(2, 5) + 's';
    estrella.style.animationDelay = numeroAleatorio(0, 4) + 's';

    starsLayer.appendChild(estrella);
  }
}

/**
 * Crea un único destello en una posición aleatoria y lo elimina
 * automáticamente cuando su animación termina.
 */
function crearDestello(){
  const destello = document.createElement('div');
  destello.className = 'sparkle';
  destello.style.left = numeroAleatorio(0, 100) + '%';
  destello.style.top = numeroAleatorio(0, 90) + '%';

  sparklesLayer.appendChild(destello);
  setTimeout(() => destello.remove(), 1900);
}

/**
 * Lanza una estrella fugaz que cruza el cielo en diagonal.
 */
function crearEstrellaFugaz(){
  const fugaz = document.createElement('div');
  fugaz.className = 'shooting-star';
  fugaz.style.top = numeroAleatorio(4, 35) + '%';
  fugaz.style.left = numeroAleatorio(55, 95) + '%';

  shootingStarsLayer.appendChild(fugaz);
  setTimeout(() => fugaz.remove(), 1500);
}

/* Intervalos de fondo: se inician una sola vez y corren toda la sesión */
function iniciarEfectosDeFondoPermanentes(){
  setInterval(crearDestello, CONFIG.intervaloDestello);
  setInterval(() => {
    if(Math.random() < CONFIG.probabilidadEstrellaFugaz){
      crearEstrellaFugaz();
    }
  }, CONFIG.intervaloEstrellaFugaz);
}

/* ===================================================================
   6. EFECTOS FLOTANTES: corazones y pétalos
   =================================================================== */

let corazonesIntervalId = null;
let petalosIntervalId = null;

/**
 * Crea un corazón flotante que sube desde la parte inferior de la pantalla.
 */
function crearCorazonFlotante(){
  const corazon = document.createElement('div');
  corazon.className = 'floating-heart';
  corazon.textContent = '❤';
  corazon.style.left = numeroAleatorio(0, 100) + '%';
  corazon.style.setProperty('--drift', numeroAleatorio(-60, 60) + 'px');
  corazon.style.animationDuration = numeroAleatorio(6, 10) + 's';
  corazon.style.fontSize = numeroAleatorio(14, 24) + 'px';

  floatingContainer.appendChild(corazon);
  setTimeout(() => corazon.remove(), 11000);
}

/**
 * Crea un pétalo que cae desde la parte superior de la pantalla.
 */
function crearPetaloCayendo(){
  const petalo = document.createElement('div');
  petalo.className = 'falling-petal';
  petalo.style.left = numeroAleatorio(0, 100) + '%';
  petalo.style.setProperty('--drift', numeroAleatorio(-80, 80) + 'px');
  petalo.style.animationDuration = numeroAleatorio(7, 12) + 's';

  floatingContainer.appendChild(petalo);
  setTimeout(() => petalo.remove(), 13000);
}

/**
 * Inicia la lluvia suave de corazones y pétalos mientras se escribe la carta.
 */
function iniciarEfectosDeEscritura(){
  corazonesIntervalId = setInterval(crearCorazonFlotante, CONFIG.intervaloCorazonFlotante);
  petalosIntervalId = setInterval(crearPetaloCayendo, CONFIG.intervaloPetalo);
}

/**
 * Aumenta la frecuencia de corazones para simular una "lluvia" en el final.
 */
function iniciarLluviaDeCorazonesFinal(){
  if(corazonesIntervalId) clearInterval(corazonesIntervalId);
  corazonesIntervalId = setInterval(crearCorazonFlotante, CONFIG.intervaloCorazonLluvia);
}

/* ===================================================================
   7. FLUJO: PANTALLA INICIAL -> SOBRE
   =================================================================== */

/**
 * Intenta reproducir la música de fondo. Si el navegador bloquea el
 * autoplay, el evento de clic del usuario debería permitirlo igualmente.
 */
function reproducirMusica(){
  bgMusic.volume = 0.7;
  bgMusic.play().catch(() => {
    console.warn('No se pudo reproducir la música automáticamente. Verifica que exista music/heaven-can-wait.mp3');
  });
}

function manejarClicAbrir(){
  reproducirMusica();
  introScreen.classList.add('hidden');
  envelopeScreen.classList.remove('hidden');
}

/* ===================================================================
   8. FLUJO: SOBRE -> CARTA
   =================================================================== */

let sobreAbierto = false;

function manejarClicSobre(){
  if(sobreAbierto) return;
  sobreAbierto = true;

  envelope.classList.add('open');
  envelopeHint.classList.add('hidden');

  // Tras la animación de apertura, pasamos a la pantalla de la carta
  setTimeout(() => {
    envelopeScreen.classList.add('hidden');
    letterScreen.classList.remove('hidden');
    iniciarEfectosDeEscritura();
    iniciarSecuenciaDeCarta();
  }, 1600);
}

/* ===================================================================
   9. MÁQUINA DE ESCRIBIR: escribe cada "te quiero" letra por letra
   =================================================================== */

/**
 * Escribe un texto completo dentro del elemento de la carta,
 * letra por letra, con la velocidad definida en CONFIG.
 */
async function escribirTexto(texto){
  typewriterText.textContent = '';
  for(let i = 0; i < texto.length; i++){
    typewriterText.textContent += texto[i];
    await esperar(CONFIG.velocidadEscritura);
  }
}

/**
 * Borra el texto actual de la carta letra por letra (efecto inverso).
 */
async function borrarTexto(){
  const contenidoActual = typewriterText.textContent;
  for(let i = contenidoActual.length; i >= 0; i--){
    typewriterText.textContent = contenidoActual.slice(0, i);
    await esperar(CONFIG.velocidadEscritura / 2);
  }
}

/**
 * Recorre la lista completa de mensajes, escribiendo uno a uno
 * y actualizando el contador. Al terminar, dispara el gran final.
 */
async function iniciarSecuenciaDeCarta(){
  counterTotal.textContent = mensajesParaCassandra.length;

  for(let i = 0; i < mensajesParaCassandra.length; i++){
    await escribirTexto(mensajesParaCassandra[i]);
    counterNumber.textContent = i + 1;
    await esperar(CONFIG.pausaEntreFrases);
    await borrarTexto();
  }

  dispararGranFinal();
}

/* ===================================================================
   10. GRAN FINAL: corazón gigante, lluvia de corazones, constelación
       y mensaje final
   =================================================================== */

/**
 * Calcula los puntos de una curva paramétrica en forma de corazón.
 * Devuelve un arreglo de coordenadas {x, y} ya centradas en el viewBox.
 */
function calcularPuntosCorazon(cantidad){
  const puntos = [];
  const escala = 9;
  const centroX = 200;
  const centroY = 190;

  for(let i = 0; i < cantidad; i++){
    const t = (i / cantidad) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

    puntos.push({
      x: centroX + x * escala,
      y: centroY + y * escala
    });
  }

  return puntos;
}

/**
 * Construye la constelación dentro del SVG: primero las "estrellas"
 * (círculos) y luego las líneas que las conectan, ambas reveladas
 * de forma progresiva para simular que el corazón se va formando.
 */
async function construirConstelacion(){
  constellationSvg.innerHTML = '';
  constellationSvg.classList.remove('hidden');

  const puntos = calcularPuntosCorazon(CONFIG.puntosConstelacion);
  const svgNS = 'http://www.w3.org/2000/svg';

  // Crear las líneas primero (invisibles) para que queden detrás de las estrellas
  const lineas = [];
  for(let i = 0; i < puntos.length; i++){
    const puntoActual = puntos[i];
    const puntoSiguiente = puntos[(i + 1) % puntos.length];

    const linea = document.createElementNS(svgNS, 'line');
    linea.setAttribute('x1', puntoActual.x);
    linea.setAttribute('y1', puntoActual.y);
    linea.setAttribute('x2', puntoSiguiente.x);
    linea.setAttribute('y2', puntoSiguiente.y);
    linea.classList.add('constellation-line');

    constellationSvg.appendChild(linea);
    lineas.push(linea);
  }

  // Crear las estrellas (círculos) por encima de las líneas
  const estrellas = [];
  puntos.forEach((punto) => {
    const circulo = document.createElementNS(svgNS, 'circle');
    circulo.setAttribute('cx', punto.x);
    circulo.setAttribute('cy', punto.y);
    circulo.setAttribute('r', numeroAleatorio(1.5, 2.6));
    circulo.classList.add('constellation-star');

    constellationSvg.appendChild(circulo);
    estrellas.push(circulo);
  });

  // Revelar las estrellas una por una
  for(let i = 0; i < estrellas.length; i++){
    estrellas[i].classList.add('visible');
    await esperar(70);
  }

  await esperar(300);

  // Revelar las líneas una por una para "dibujar" el contorno del corazón
  for(let i = 0; i < lineas.length; i++){
    lineas[i].classList.add('visible');
    await esperar(50);
  }
}

/**
 * Muestra el mensaje final dentro de su tarjeta.
 */
function mostrarMensajeFinal(){
  finalMessageText.textContent = MENSAJE_FINAL;
  finalMessageOverlay.classList.remove('hidden');
  requestAnimationFrame(() => {
    finalMessageOverlay.classList.add('show');
  });
}

/**
 * Cierra el mensaje final.
 */
function cerrarMensajeFinal(){
  finalMessageOverlay.classList.remove('show');
  setTimeout(() => finalMessageOverlay.classList.add('hidden'), 800);
}

/**
 * Orquesta la secuencia completa del gran final, en orden:
 * corazón gigante -> lluvia de corazones -> constelación -> mensaje.
 */
async function dispararGranFinal(){
  // 1. Corazón gigante latiendo
  giantHeart.classList.remove('hidden');
  requestAnimationFrame(() => giantHeart.classList.add('show'));

  // 2. Lluvia de corazones más intensa
  iniciarLluviaDeCorazonesFinal();

  await esperar(1200);

  // 3. La constelación en forma de corazón se va formando en el cielo
  await construirConstelacion();

  await esperar(800);

  // 4. Mensaje final para Cassandra
  mostrarMensajeFinal();
}

/* ===================================================================
   11. INICIALIZACIÓN Y EVENTOS
   =================================================================== */

function inicializar(){
  crearEstrellas();
  iniciarEfectosDeFondoPermanentes();

  openBtn.addEventListener('click', manejarClicAbrir);
  envelope.addEventListener('click', manejarClicSobre);
  closeFinalBtn.addEventListener('click', cerrarMensajeFinal);
}

document.addEventListener('DOMContentLoaded', inicializar);
