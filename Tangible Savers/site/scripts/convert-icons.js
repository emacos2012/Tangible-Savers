const sharp = require('sharp');
const path = require('path');

const icons = [
  {src:'assets/icon-192.svg', dst:'assets/icon-192.png', size:192},
  {src:'assets/icon-512.svg', dst:'assets/icon-512.png', size:512},
  {src:'assets/tangiblesavers-badge.svg', dst:'assets/tangiblesavers-badge-512.png', size:512},
  {src:'assets/tangiblesavers-logo.svg', dst:'assets/tangiblesavers-logo-240.png', size:240}
];

async function run(){
  for(const i of icons){
    const src = path.join(__dirname,'..', i.src);
    const dst = path.join(__dirname,'..', i.dst);
    try{
      await sharp(src).resize(i.size,i.size,{fit:'contain',background:'#ffffff'}).png({quality:90}).toFile(dst);
      console.log('Wrote', dst);
    }catch(err){
      console.error('Failed to convert', src, err.message);
    }
  }
}

run();