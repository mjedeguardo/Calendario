const columns = ['Día', 'Fecha', 'Día semana', 'Promoción', 'Canales de venta', 'Mecánica promocional', 'Botón', 'ComID', 'Codigo DCTO', 'Link promo'];
const all = 'App; web; teléfono; tiendas presenciales';
const stores = 'Tiendas presenciales';
const cinnamon = 'Porción de 6 Palitos de Canela gratis por compras sobre $15.000. Máx. 1 por pedido.';
const rolls = 'Rolls Jamón, Pepperoni o Pesto a $1.000 (precio full $5.990) por compras sobre $15.000. Máx. 1 por pedido. No incluye combos ni promociones.';
const drink = 'Bebidas Coca-Cola variedades 1,5 L a $1.000 (precio full $3.490) por compras sobre $15.000. Máx. 1 por pedido.';
const varieties = 'Boom de jamón, Napolitana, Napolitana Cherry, Napolitana Caprese, Super Pepperoni y Vegetariana.';
const epic = '50% dcto. en pizzas XL masa maestra: especialidades indicadas ' + varieties + ' Precio full desde $17.900. Máx. 1 XL por pedido.';
const family = 'Compra una Familiar a precio full y obtén segunda Familiar gratis en masa ATC. Especialidades: ' + varieties + ' Máx. 1 segunda Familiar por pedido.';
const chomps = 'Chomps de regalo por compras sobre $15.000. Máx. 1 unidad por pedido.';
const coupon = code => '40% dcto. en toda la carta con código ' + code + '. Compras desde $20.000 antes del descuento. No aplica a combos ni promociones ni otros descuentos. Máx. 1 aplicación por pedido.';
const rows = [
  ['martes', '350 Box gratis*', stores, 'Box Navidad de regalo por compras desde $15.000. Máximo 1 por persona.', 'Adviento 1 (1415)', '1214', 'N/A', 'N/A'],
  ['miércoles', 'Especial Epic XL – 50% dcto', all, '50% dcto. en pizzas XL masa maestra: ' + varieties + ' Precio full desde $17.900. Máx. 1 XL por pedido.', 'Adviento 2 (1416)', '1215', 'N/A', 'https://www.pa'],
  ['jueves', 'Borde de queso + Papa Puntos', 'App; web', 'Borde de queso gratis al comprar pizza Familiar a precio full (excluye combos y promociones), máx. 1 por pedido. Además, 50% menos puntos para canjes del catálogo Papa Puntos, para inscritos.', 'N/A', '1216', '3DICIEMBRE', 'https://www.pa'],
  ['viernes', 'Palitos de canela gratis*', all, cinnamon, '', '1217', '4DICIEMBRE', 'N/A'],
  ['sábado', 'Rolls a luca', all, rolls, '', '', '5DICIEMBRE', 'N/A'],
  ['domingo', 'Bebida 1,5 L a luca', all, drink, '', '', '6DICIEMBRE', 'N/A'],
  ['lunes', '2.ª Familiar al 50%', all, 'Compra una Familiar a precio full y obtén una segunda Familiar en masa ATC con 50% dcto. Especialidades: ' + varieties + ' Máx. 1 segunda Familiar por pedido.', '', '', 'N/A'],
  ['martes', 'Bebida 2,5 L a luca', all, 'Bebida 2,5 L a $1.000 (precio full $4.490) por compras sobre $15.000. Máx. 1 por pedido.', '', '', '8DICIEMBRE'],
  ['miércoles', 'Especial Epic XL – 50% dcto.', all, epic, '', '', 'N/A'],
  ['jueves', '2.ª Familiar gratis', all, family, '', '', 'N/A'],
  ['viernes', 'Palitos de canela gratis*', all, cinnamon, '', '', '11DICIEMBRE'],
  ['sábado', 'Chomps de regalo*', stores, chomps, '', '', '12DICIEMBRE'],
  ['domingo', '2.ª Familiar gratis', all, family, '', '', 'N/A'],
  ['lunes', 'Rolls a luca', all, rolls, '', '', '14DICIEMBRE'],
  ['martes', 'Box Navidad + Trencito gratis*', stores, 'Chocolate Trencito de 80 g gratis por compra del Box Navidad a $8.990. Box: 4 Boom de Trencito, 4 Cheesyqueños, 6 Chicken Popper y 2 salsas (BBQ y pizza). Máx. 1 Trencito por pedido.', '', '', 'N/A'],
  ['miércoles', 'Palitos de ajo gratis*', all, 'Palitos de Ajo gratis (precio full $5.990) por compras sobre $10.000. Máx. 1 porción por pedido.', '', '', '16DICIEMBRE'],
  ['jueves', 'Cupón 40% OFF', all + ' (por', coupon('XMAS40'), '', '', 'XMAS40'],
  ['viernes', 'Chomps de regalo*', stores, chomps, '', '', '18DICIEMBRE'],
  ['sábado', 'Palitos de canela gratis*', all, cinnamon, '', '', '19DICIEMBRE'],
  ['domingo', 'Bebida 1,5 L a luca', all, drink, '', '', '20DICIEMBRE'],
  ['lunes', 'Especial Epic XL – 50% dcto.', all, epic, '', '', 'N/A'],
  ['martes', 'Juego de cartas + doble Papa Puntos', 'App; web con retiro en tienda; tiendas presenciale', 'Por compras sobre $15.000, juego “El Último Slide” de regalo (máx. 1 por persona). Además, doble Papa Puntos para clientes inscritos, en compras sobre $15.000.', '', '', 'N/A'],
  ['miércoles', 'Cupón 40% OFF', all + ' (por', coupon('XMAS402'), '', '', 'XMAS402'],
  ['jueves', '350 Box gratis*', stores, 'Box Navidad de regalo por compras sobre $15.000. Máx. 1 por persona.', '', '', 'N/A']
];

const grid = document.querySelector('#dias');
const dialog = document.querySelector('#detalle');
const fields = document.querySelector('#campos');

function showDay(day, row) {
  const date = String(day).padStart(2, '0') + '/12/2026';
  document.querySelector('#fecha').textContent = 'Día ' + day + ' · ' + date;
  document.querySelector('#promo').textContent = row[1];
  const values = [day, date, ...row];
  fields.replaceChildren(...columns.map((column, index) => {
    const field = document.createElement('div');
    const label = document.createElement('dt');
    const value = document.createElement('dd');
    label.textContent = column;
    value.textContent = values[index] ?? '';
    field.append(label, value);
    return field;
  }));
  document.querySelector('#nota').hidden = ![2, 3, 17, 22, 23].includes(day);
  dialog.showModal();
}

rows.forEach((row, index) => {
  const day = index + 1;
  const button = document.createElement('button');
  const number = document.createElement('span');
  const icon = document.createElement('span');
  button.type = 'button';
  button.className = 'door';
  button.setAttribute('aria-label', 'Ver promoción del ' + day + ' de diciembre');
  number.textContent = String(day).padStart(2, '0');
  icon.textContent = ['✦', '✶', '❋'][index % 3];
  icon.setAttribute('aria-hidden', 'true');
  button.append(number, icon);
  button.addEventListener('click', () => showDay(day, row));
  grid.append(button);
});

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

// These public-domain melodies are synthesized in the browser.
const carols = [
  {
    title: 'Jingle Bells',
    beat: 0.34,
    notes: 'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4 D4 E4:4 F4 F4 F4 F4 F4 E4 E4 E4 E4 D4 D4 E4 D4:2 G4:2 E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4 D4 E4:4 F4 F4 F4 F4 F4 E4 E4 E4 G4 G4 F4 D4 C4:4'
  },
  {
    title: 'Noche de paz',
    beat: 0.34,
    notes: 'G4:3 A4 G4:2 E4:6 G4:3 A4 G4:2 E4:6 D5:4 D5:2 B4:6 C5:4 C5:2 G4:6 A4:4 A4:2 C5:3 B4 A4:2 G4:3 A4 G4:2 E4:6 A4:4 A4:2 C5:3 B4 A4:2 G4:3 A4 G4:2 E4:6 D5:4 D5:2 F5:3 D5 B4:2 C5:6 E5:6 C5:2 G4:2 E4:2 G4:3 F4 D4:2 C4:8'
  },
  {
    title: 'We Wish You a Merry Christmas',
    beat: 0.32,
    notes: 'G4 C5 C5 D5 C5 B4 A4:2 A4 A4 D5 D5 E5 D5 C5 B4:2 G4 G4 E5 E5 F5 E5 D5 C5:2 A4 G4 G4 A4:2 D5:2 B4:2 C5:3 G4 C5:2 C5 C5:2 B4:2 B4 C5:2 B4 A4 G4:2 D5:2 E5 D5 C5 G5 G4 G4 G4 A4:2 D5:2 B4:2 C5:4'
  }
];

const music = document.querySelector('.music');
const musicToggle = document.querySelector('#music-toggle');
const musicVolume = document.querySelector('#music-volume');
const musicStatus = document.querySelector('#music-status');
const AudioEngine = window.AudioContext || window.webkitAudioContext;
const pitches = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
let audioContext;
let volumeControl;
let currentTrack = -1;
let playing = false;
let changingPlayback = false;
let nextTrackTimer;
let trackEndsAt;

function noteFrequency(note) {
  const midi = (Number(note[1]) + 1) * 12 + pitches[note[0]];
  return 440 * 2 ** ((midi - 69) / 12);
}

function scheduleBell(note, time, duration) {
  const bell = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  bell.type = 'triangle';
  bell.frequency.value = noteFrequency(note);
  envelope.gain.setValueAtTime(0.001, time);
  envelope.gain.exponentialRampToValueAtTime(0.23, time + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.001, time + duration);
  bell.connect(envelope).connect(volumeControl);
  bell.start(time);
  bell.stop(time + duration);
}

function scheduleNextTrack() {
  clearTimeout(nextTrackTimer);
  nextTrackTimer = setTimeout(() => {
    if (!playing) return;
    if (audioContext.currentTime >= trackEndsAt) playRandomTrack();
    else scheduleNextTrack();
  }, Math.max(100, (trackEndsAt - audioContext.currentTime) * 1000));
}

function playRandomTrack() {
  const choices = carols.filter((_, index) => index !== currentTrack);
  const track = choices[Math.floor(Math.random() * choices.length)];
  currentTrack = carols.indexOf(track);
  musicStatus.textContent = track.title;
  let time = audioContext.currentTime + 0.06;
  for (const token of track.notes.split(' ')) {
    const [note, beats = '1'] = token.split(':');
    const duration = Number(beats) * track.beat;
    scheduleBell(note, time, Math.max(0.12, duration * 0.95));
    time += duration;
  }
  trackEndsAt = time + 0.8;
  scheduleNextTrack();
}

function updateVolume() {
  volumeControl?.gain.setTargetAtTime(Number(musicVolume.value) / 100, audioContext.currentTime, 0.015);
}

function initAudio() {
  audioContext = new AudioEngine();
  volumeControl = audioContext.createGain();
  volumeControl.gain.value = Number(musicVolume.value) / 100;
  volumeControl.connect(audioContext.destination);
}

function startPlayback() {
  playing = true;
  document.removeEventListener('click', startOnFirstClick);
  if (currentTrack === -1) playRandomTrack();
  else scheduleNextTrack();
  updateMusicButton();
}

function updateMusicButton() {
  musicToggle.textContent = playing ? 'Pausar' : '♫ Música';
  musicToggle.setAttribute('aria-label', playing ? 'Pausar música navideña' : 'Reproducir música navideña');
}

function startOnFirstClick(event) {
  if (!musicToggle.contains(event.target)) changePlayback();
}

async function changePlayback() {
  if (changingPlayback) return;
  changingPlayback = true;
  try {
    if (playing) {
      await audioContext.suspend();
      playing = false;
      clearTimeout(nextTrackTimer);
      updateMusicButton();
    } else {
      if (!audioContext) initAudio();
      await audioContext.resume();
      startPlayback();
    }
  } catch {
    musicStatus.textContent = 'El navegador no pudo reproducir la música.';
  } finally {
    changingPlayback = false;
  }
}

if (AudioEngine) {
  music.hidden = false;
  musicVolume.addEventListener('input', updateVolume);
  musicToggle.addEventListener('click', changePlayback);
  try {
    initAudio();
    if (audioContext.state === 'running') startPlayback();
  } catch {
    audioContext = undefined;
  }
  if (!playing) {
    musicStatus.textContent = 'La música comienza al interactuar con la página.';
    document.addEventListener('click', startOnFirstClick);
  }
}
