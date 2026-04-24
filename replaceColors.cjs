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

const targetColors = [
  '#1f5c35', '#0f4f27', '#074a20', '#184f2c', '#001709', '#033916', '#1f3d2b'
];

const files = getAllFiles(directory);
let count = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  targetColors.forEach(color => {
    // Replace case insensitive
    const regex = new RegExp(color, 'gi');
    if (regex.test(content)) {
      content = content.replace(regex, '#000000');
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
