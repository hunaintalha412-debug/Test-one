const fs = require('fs');
const path = require('path');

const directory = path.join(__dirname, 'client', 'src');

function getAllFiles(dirPath, arrayOfFiles) {
  let files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];
  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.css') || file.endsWith('.ts')) {
         arrayOfFiles.push(path.join(dirPath, "/", file));
      }
    }
  });
  return arrayOfFiles;
}

const replacements = [
  { search: /Al Meezan Caterers/gi, replace: 'Madinah Food Factory' },
  { search: /Al Meezan/gi, replace: 'Madinah' },
  { search: /almeezancaterers/gi, replace: 'madinahfoodfactory' }
];

const files = getAllFiles(directory);
let count = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  replacements.forEach(r => {
    if (r.search.test(content)) {
      content = content.replace(r.search, r.replace);
      changed = true;
    }
  });
  
  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
    count++;
  }
});

console.log(`Completed. Updated ${count} files.`);
