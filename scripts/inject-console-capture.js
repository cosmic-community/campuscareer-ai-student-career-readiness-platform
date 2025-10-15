const fs = require('fs');
const path = require('path');

const buildDir = path.join(process.cwd(), '.next', 'server', 'app');
const scriptTag = '<script src="/dashboard-console-capture.js"></script>';

function injectScript(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('dashboard-console-capture.js')) {
      return;
    }
    
    const headMatch = content.match(/<head[^>]*>/i);
    if (headMatch) {
      const insertPosition = headMatch.index + headMatch[0].length;
      content = content.slice(0, insertPosition) + scriptTag + content.slice(insertPosition);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Injected console capture script into: ${filePath}`);
    }
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
  }
}

function walkDirectory(dir) {
  try {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        walkDirectory(filePath);
      } else if (file.endsWith('.html')) {
        injectScript(filePath);
      }
    });
  } catch (error) {
    console.error(`Error walking directory ${dir}:`, error.message);
  }
}

console.log('Starting console capture script injection...');

if (fs.existsSync(buildDir)) {
  walkDirectory(buildDir);
  console.log('Console capture script injection complete!');
} else {
  console.log('Build directory not found. Run this script after building the application.');
}