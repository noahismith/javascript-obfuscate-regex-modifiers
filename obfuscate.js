const fs = require('fs');
const JavaScriptObfuscator = require('javascript-obfuscator');

const code = fs.readFileSync('index.js', 'utf8');

JavaScriptObfuscator.obfuscate(code);