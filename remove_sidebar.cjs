const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = ['NangLoeng.tsx', 'BanChangMai.tsx', 'KhlongLatMayom.tsx', 'TalatNoi.tsx', 'KudiChin.tsx'];

files.forEach(file => {
    const filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // Regex to match the aside tag and its content across multiple lines
    const regex = /[ \t]*<aside className="community-sidebar">[\s\S]*?<\/aside>/;
    
    content = content.replace(regex, '');
    
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
});
