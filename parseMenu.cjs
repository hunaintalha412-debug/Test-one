const fs = require('fs');

const html = fs.readFileSync('menu.html', 'utf8');

const result = [];
const categoryRegex = /<div class="section-title"[^>]*id="([^"]+)">\s*<p class="item-main-heading">([^<]+)<\/p>[\s\S]*?<div class="menu-items">([\s\S]*?)(?=<\/?div class="section-title"|<\/body)/g;

let match;
while ((match = categoryRegex.exec(html)) !== null) {
  const id = match[1];
  const title = match[2];
  const itemsHtml = match[3];

  const items = [];
  const itemRegex = /<div class="item">[\s\S]*?<img src="([^"]+)"[\s\S]*?<p class="item-heading">([^<]+)<\/p>[\s\S]*?<div class="item-description">\s*<p>\s*([\s\S]*?)\s*<\/p>/g;
  
  let itemMatch;
  while ((itemMatch = itemRegex.exec(itemsHtml)) !== null) {
    items.push({
      image: itemMatch[1],
      name: itemMatch[2].trim(),
      desc: itemMatch[3].trim()
    });
  }

  result.push({
    id,
    title,
    items
  });
}

fs.writeFileSync('menuData.json', JSON.stringify(result, null, 2));
console.log('Parsed', result.length, 'categories');
