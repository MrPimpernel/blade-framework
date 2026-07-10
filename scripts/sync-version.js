const fs = require('fs');
const path = require('path');

const pkg = require('../package.json');
const version = pkg.version;

const indexPath = path.join(__dirname, '../src/index.ts');
let content = fs.readFileSync(indexPath, 'utf-8');

content = content.replace(
    /export const VERSION = '.*'/,
    `export const VERSION = '${version}'`
)

fs.writeFileSync(indexPath, content);
console.log(`VERSION 已同步为 ${version}`);