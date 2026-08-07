const fs = require('fs');

const cards = [
  { name: 'nextjs', box: '.rectangle26', title: '.text___4LJdt', sub: '.text__fFibu', icon: '.nextjsProductLogo1' },
  { name: 'laravel', box: '.rectangle27', title: '.text__mm4KJ', sub: '.text__jHk0', icon: '.laravelLogo1' }, // Wait, Flutter is jHk0! Laravel has no sub? 
  // Let's just group them based on their exact CSS classes.
];

// Actually, I can just use a simple regex on PlasmicHomepage.tsx to find all elements that have transition-transform duration-300 hover:-translate-y-2
// I added that to the icons in TSX!
