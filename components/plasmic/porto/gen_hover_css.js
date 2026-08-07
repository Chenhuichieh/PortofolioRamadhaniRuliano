const fs = require('fs');

const cards = [
  { box: 'rectangle26', t1: 'text___4LJdt', t2: 'text__fFibu', img: 'nextjsProductLogo1' },
  { box: 'rectangle30', t1: 'text___2DfzE', t2: 'text__a2PaQ', img: '_4261961' },
  { box: 'rectangle36', t1: 'text__hvEpa', t2: 'text__uEp', img: 'figmaLogo1' },
  { box: 'rectangle38', t1: 'text__i8O', t2: 'text__rq96F', img: 'mikrotikLogo1' },
  { box: 'rectangle39', t1: 'text__iPg2I', t2: 'text__tyH87', img: 'images81' },
  { box: 'rectangle40', t1: 'text__vCJey', t2: 'text__oRf8I', img: 'esp32S3Fh4R2Spl1' },
  { box: 'rectangle32', t1: 'text__u05Eh', t2: 'text__rGecW', img: 'kritaLogoPngSeeklogo5102581' },
  { box: 'rectangle35', t1: 'text__u0H65', t2: 'text___2PrV', img: 'channels4Profile1' },
  { box: 'rectangle31', t1: 'text__vWVro', t2: 'text__uY3L', img: 'asepriteLogo1' },
  { box: 'rectangle27', t1: 'text__mm4KJ', t2: 'text__hNyG', img: 'laravelLogo1' },
  { box: 'rectangle37', t1: 'text__jHk0', t2: 'text__vNry', img: 'unnamed1' }
];

let css = '\n/* Auto-generated tech stack hover animations */\n';
css += `div[data-plasmic-name="desktop1"] * {\n  transition: transform 0.3s ease !important;\n}\n\n`;

for (const card of cards) {
  const elements = [card.box, card.t1, card.t2, card.img];
  const selectors = [];
  
  for (const hoverEl of elements) {
    for (const targetEl of elements) {
      selectors.push(`div[data-plasmic-name="desktop1"]:has([class*="${hoverEl}"]:hover) [class*="${targetEl}"]`);
    }
  }
  
  css += selectors.join(',\n') + ' {\n  transform: translateY(-10px) !important;\n}\n\n';
}

fs.appendFileSync('c:/dhn/WebPorto/portofoliorulians/app/globals.css', css);
console.log('CSS generated and appended.');
