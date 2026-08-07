const fs = require('fs');
const code = fs.readFileSync('c:/dhn/WebPorto/portofoliorulians/components/plasmic/porto/PlasmicHomepage.tsx', 'utf8');

const regex = /className=\{classNames\("all", "__wab_text", sty\.(text__[^\}]+)\)\}>\s*\{"([^"]+)"\}/g;
let match;
while ((match = regex.exec(code)) !== null) {
  console.log(`${match[1]}: ${match[2]}`);
}
