const fs = require('fs');
const path = require('path');

const menuData = JSON.parse(fs.readFileSync('menuData.json', 'utf8'));

menuData.forEach(cat => {
  cat.items.forEach(item => {
    item.image = 'https://almeezancaterers.netlify.app/' + item.image;
  });
});

const tsContent = 'export const menuCategories = ' + JSON.stringify(menuData, null, 2) + ';';

const dir = path.join(__dirname, 'client', 'src', 'data');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}
fs.writeFileSync(path.join(dir, 'menuData.ts'), tsContent);
console.log('menuData.ts generated');
