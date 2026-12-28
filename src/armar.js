// Une la plantilla, la ilustración y las fotos en public/index.html. Uso: npm run build
const fs = require('fs'), path = require('path');
const { escena } = require('./ilustracion.js');
const { escudo, icono } = require('./escudo.js');

const img = f => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,${fs.readFileSync(path.join(__dirname, 'img', f)).toString('base64')}`;
const wa = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z"/><path d="M8.8 8.6c0 3.6 3 6.6 6.6 6.6l1-1.7-2.1-1.1-1 .9c-1-.4-2.2-1.6-2.6-2.6l.9-1-1.1-2.1z" fill="currentColor" stroke="none"/></svg>';
const hoy = new Date();
const datos = {
  lab: img('lab.jpg'), cueca: img('cueca.jpg'), directora: img('directora.jpg'),
  wa, escena: escena(), escudo: escudo(), escudoAnimado: escudo({ animado: true }), icono,
  anios: hoy.getFullYear() - 1989 - (hoy.getMonth() < 2 ? 1 : 0)
};

const html = fs.readFileSync(path.join(__dirname, 'sitio.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => {
  if (!(k in datos)) throw new Error('Falta el dato: ' + k);
  return datos[k];
});
const salida = path.join(__dirname, '..', 'public');
fs.mkdirSync(salida, { recursive: true });
fs.writeFileSync(path.join(salida, 'index.html'), html);
console.log('public/index.html', Math.round(html.length / 1024) + ' KB');
