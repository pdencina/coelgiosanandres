// Ilustración "marca de altura": cinco estudiantes que crecen de kínder a 4° medio.
const C = { am: '#FFC21A', amC: '#FFD65C', amS: '#F2AC00', az: '#1F1C57', azS: '#15123F', ce: '#2C8DE6', ceS: '#1F78CB', ro: '#E3237F', bl: '#FFFFFF' };

const PELO = {
  colitas: (r, c) => `<circle cx="${-r * 1.12}" cy="${r * .1}" r="${r * .42}" fill="${c}"/><circle cx="${r * 1.12}" cy="${r * .1}" r="${r * .42}" fill="${c}"/>`,
  largo: (r, c) => `<path d="M${-r * 1.1} ${-r * .1}C${-r * 1.2} ${r * 1.1} ${-r * 1.15} ${r * 1.6} ${-r * .8} ${r * 1.8}H${r * .8}C${r * 1.15} ${r * 1.6} ${r * 1.2} ${r * 1.1} ${r * 1.1} ${-r * .1}Z" fill="${c}"/>`,
  mono: (r, c) => `<circle cx="${r * .15}" cy="${-r * 1.28}" r="${r * .42}" fill="${c}"/>`,
  corto: () => '', rizos: (r, c) => [-.95, -.5, 0, .5, .95].map(k => `<circle cx="${k * r}" cy="${-r * (1.02 - Math.abs(k) * .5)}" r="${r * .42}" fill="${c}"/>`).join('')
};

function persona(p) {
  const { id, x, h, r, w, piernas, piel, pelo, estilo, top, bajo, extra = '', atras = '', falda, brazos } = p;
  const cy = -(h - r), hombro = cy + r * 1.12, cadera = -piernas, m = w / 2;
  const torso = `M${-m} ${cadera}V${hombro + 22}Q${-m} ${hombro} ${-m + 24} ${hombro}H${m - 24}Q${m} ${hombro} ${m} ${hombro + 22}V${cadera}Z`;
  const pierna = w * .3, px = w * .23;
  return `<g class="fig" data-n="${id}" transform="translate(${x} 0)">
  <ellipse cx="26" cy="2" rx="${w * .95}" ry="9" fill="${C.azS}" opacity=".22"/>
  ${atras}<g transform="translate(0 ${cy})">${PELO[estilo](r, pelo)}</g>
  <path d="M${-px} ${cadera - 6}V-12M${px} ${cadera - 6}V-12" stroke="${falda ? piel : bajo}" stroke-width="${pierna}" fill="none"/>
  ${falda ? `<path d="M${-px} -34V-12M${px} -34V-12" stroke="${C.bl}" stroke-width="${pierna}"/><path d="M${-m} ${cadera - 8}H${m}L${m + 9} ${cadera + 34}H${-m - 9}Z" fill="${bajo}"/>` : ''}
  <path d="M${-px - pierna * .55} 0v-9q0-9 9-9h${pierna * .8}v18zM${px - pierna * .55} 0v-9q0-9 9-9h${pierna * .8}v18z" fill="${C.azS}"/>
  <rect x="${-r * .3}" y="${cy + r * .7}" width="${r * .6}" height="${r * .7}" fill="${piel}"/>
  <path d="${torso}" fill="${top}"/><path d="M${m * .25} ${hombro}H${m - 24}Q${m} ${hombro} ${m} ${hombro + 22}V${cadera}H${m * .45}Z" fill="${C.azS}" opacity=".16"/>
  ${extra}
  <path d="${brazos}" stroke="${top}" stroke-width="${w * .24}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  ${p.manos.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${w * .125}" fill="${piel}"/>`).join('')}
  ${p.frente || ''}
  <g transform="translate(0 ${cy})"><circle r="${r}" fill="${piel}"/><path d="M${r * .35} ${-r * .93}A${r} ${r} 0 0 1 ${r * .35} ${r * .93}A${r * 1.25} ${r * 1.25} 0 0 0 ${r * .35} ${-r * .93}" fill="#8A3B12" opacity=".14"/>
  <path d="M${-r * 1.04} ${r * .05}A${r * 1.05} ${r * 1.05} 0 0 1 ${r * 1.04} ${r * .05}Q${r * .85} ${-r * .42} ${r * .25} ${-r * .46}Q${-r * .5} ${-r * .42} ${-r * 1.04} ${r * .05}Z" fill="${pelo}"/>
  <circle cx="${-r * .36}" cy="${r * .14}" r="${r * .095}" fill="${C.azS}"/><circle cx="${r * .36}" cy="${r * .14}" r="${r * .095}" fill="${C.azS}"/>
  <path d="M${-r * .28} ${r * .42}Q0 ${r * .74} ${r * .28} ${r * .42}Z" fill="#fff" stroke="${C.azS}" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="${-r * .62}" cy="${r * .4}" r="${r * .15}" fill="${C.ro}" opacity=".3"/><circle cx="${r * .62}" cy="${r * .4}" r="${r * .15}" fill="${C.ro}" opacity=".3"/>${p.cara || ''}</g></g>`;
}

const cuello = (y, k = 1) => `<path d="M${-13 * k} ${y}L0 ${y + 24 * k}L${13 * k} ${y}Z" fill="#fff"/><path d="M${-4 * k} ${y + 12 * k}h${8 * k}l${3 * k} ${32 * k}l${-7 * k} ${9 * k}l${-7 * k} ${-9 * k}z" fill="${C.am}"/>`;

const GENTE = [
  { id: 'kinder', rot: 'Kínder', x: 105, h: 188, r: 38, w: 74, piernas: 48, piel: '#F3BE94', pelo: '#4A2714', estilo: 'colitas', top: C.ce, bajo: C.az,
    brazos: 'M-34 -92L-58 -124M34 -92L54 -66', manos: [[-60, -128], [55, -62]],
    extra: `<path d="M-37 -78H37V-46H-37Z" fill="#fff" opacity=".9"/><path d="M-22 -78v32M-6 -78v32M10 -78v32M26 -78v32M-37 -62H37" stroke="${C.ce}" stroke-width="3"/>` },
  { id: 'basica', rot: 'Básica', x: 248, h: 250, r: 36, w: 80, piernas: 82, piel: '#D99A6C', pelo: '#1C1512', estilo: 'corto', top: C.az, bajo: '#5A6072',
    atras: `<rect x="-52" y="-172" width="104" height="92" rx="24" fill="${C.ro}"/>`,
    extra: `${cuello(-174, .9)}<path d="M-29 -174V-86M29 -174V-86" stroke="${C.ro}" stroke-width="9"/>`,
    brazos: 'M-37 -152L-52 -112L-34 -100M37 -152L52 -112L34 -100', manos: [[-32, -100], [32, -100]] },
  { id: 'media', rot: 'Media', x: 396, h: 326, r: 35, w: 84, piernas: 128, falda: true, piel: '#F0B98F', pelo: '#6B3518', estilo: 'largo', top: C.az, bajo: '#2F3B78',
    extra: cuello(-248), brazos: 'M-38 -226L-50 -176L-14 -164M38 -226L56 -180L16 -160', manos: [[18, -160]],
    frente: `<g transform="rotate(-8 -4 -178)"><rect x="-30" y="-212" width="52" height="66" rx="4" fill="${C.ro}"/><path d="M-22 -212v66" stroke="#fff" stroke-width="3"/></g>` },
  { id: 'dibujo', rot: 'Dibujo', x: 546, h: 362, r: 35, w: 92, piernas: 150, piel: '#B97948', pelo: '#17110F', estilo: 'rizos', top: C.az, bajo: '#5A6072',
    extra: cuello(-284), brazos: 'M42 -262L56 -206L54 -164M-42 -262L-62 -214L-52 -262', manos: [[54, -160], [-52, -268]],
    atras: `<g transform="rotate(-12 -60 -270)"><rect x="-74" y="-350" width="26" height="172" rx="5" fill="${C.ce}"/><path d="M-56 -350h8v172h-8z" fill="${C.ceS}"/><path d="M-74 -306h26M-74 -224h26" stroke="#fff" stroke-width="5"/><ellipse cx="-61" cy="-350" rx="13" ry="6" fill="#BFE0FF"/></g>` },
  { id: 'quimica', rot: 'Química', x: 696, h: 376, r: 35, w: 92, piernas: 150, piel: '#F3C39C', pelo: '#2A1A12', estilo: 'mono', top: '#FFFFFF', bajo: C.az,
    extra: `<path d="M-46 -160H46V-104H-46Z" fill="#fff"/><path d="M12 -160H46V-104H20Z" fill="${C.azS}" opacity=".16"/><path d="M-14 -300L0 -262L14 -300Z" fill="${C.az}"/><path d="M0 -262V-104" stroke="#C9D3E6" stroke-width="3"/><path d="M-34 -196h20v22h-20z" fill="none" stroke="#C9D3E6" stroke-width="3"/>`,
    brazos: 'M-42 -276L-62 -232L-48 -284M42 -276L58 -222L56 -176', manos: [[-48, -290], [56, -170]],
    frente: `<g transform="translate(-52 -302)"><path d="M-8 -50V-26L-28 6Q-32 16 -22 16H22Q32 16 28 6L8 -26V-50Z" fill="#fff" opacity=".92"/><path d="M-19 -8L-28 6Q-32 16 -22 16H22Q32 16 28 6L19 -8Z" fill="${C.ro}"/><path d="M-12 -51H12" stroke="${C.az}" stroke-width="6" stroke-linecap="round"/><circle cx="-6" cy="2" r="4" fill="#fff" opacity=".7"/><circle cx="8" cy="7" r="3" fill="#fff" opacity=".7"/></g>`,
    cara: `<path d="M-36 -4H36" stroke="${C.az}" stroke-width="4"/><rect x="-25" y="-6" width="22" height="19" rx="8" fill="#BFE0FF" opacity=".55" stroke="${C.az}" stroke-width="3"/><rect x="3" y="-6" width="22" height="19" rx="8" fill="#BFE0FF" opacity=".55" stroke="${C.az}" stroke-width="3"/>` }
];

function escena({ rotulos = true, cls = '' } = {}) {
  const suelo = 520, reglas = [];
  for (let i = 0; i <= 42; i++) { const y = suelo - i * 11; reglas.push(`<path d="M0 ${y}h${i % 5 ? 13 : 26}"/>`); }
  return `<svg class="${cls}" overflow="visible" viewBox="0 0 790 580" role="img" aria-label="Cinco estudiantes de menor a mayor junto a una regla de altura: kínder, básica, media, dibujo técnico y laboratorio químico">
  <defs><linearGradient id="nv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE48F"/><stop offset="1" stop-color="${C.am}"/></linearGradient></defs>
  <path d="M0 330L92 214L150 268L262 128L338 214L402 160L506 262L590 172L700 286L820 190L930 292L1060 176L1220 300L1380 210L1600 330V530H0Z" fill="url(#nv)"/>
  <path d="M262 128L338 214L306 226L282 200L256 224L236 196L214 188ZM402 160L450 207L424 222L402 202L380 216L364 192ZM590 172L640 224L612 232L590 210L566 226L552 210ZM92 214L128 247L104 256L88 240L68 244Z" fill="#fff"/>
  <path d="M262 128L338 214L306 226L290 206ZM402 160L450 207L424 222L412 206ZM590 172L640 224L612 232L598 212Z" fill="${C.amC}" opacity=".7"/>
  <path d="M0 420Q190 350 400 408T790 380T1600 400V530H0Z" fill="${C.amS}" opacity=".55"/>
  <path d="M0 ${suelo - 18}H1600V580H0Z" fill="${C.ce}"/><path d="M0 ${suelo + 30}H1600M330 ${suelo - 18}L250 580" stroke="#fff" stroke-width="5" opacity=".85" fill="none"/>
  <g><rect x="0" y="50" width="34" height="${suelo - 50}" fill="#fff"/><path d="M34 50h7v${suelo - 50}h-7z" fill="${C.amS}"/><g stroke="${C.az}" stroke-width="3">${reglas.join('')}</g></g>
  <g transform="translate(0 ${suelo})">${GENTE.map(g => persona(g)).join('')}
  ${rotulos ? GENTE.map(g => { const y = -(g.h + (g.id === 'quimica' || g.id === 'colitas' ? 36 : 20)); return `<g class="rot" data-n="${g.id}"><path d="M${g.x - 46} ${y}H${g.x + 46}" stroke="${C.ro}" stroke-width="5" stroke-linecap="round"/><text x="${g.x}" y="${y - 13}" text-anchor="middle" font-family="Gabarito,Trebuchet MS,sans-serif" font-weight="700" font-size="29" fill="${C.az}">${g.rot}</text></g>`; }).join('') : ''}</g></svg>`;
}
module.exports = { escena, C };
