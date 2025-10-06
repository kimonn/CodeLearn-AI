const fs = require('fs');
const path = require('path');

// List of files/directories to keep (essential for development)
const essentialPaths = [
  '.gitignore',
  'components',
  'deployment',
  'deploy-package.js',
  'cleanup.js',
  'lib',
  'next.config.mjs',
  'package.json',
  'package-lock.json',
  'pages',
  'public',
  'README.md',
  'run-app.bat',
  'SETUP-GUIDE.txt',
  'styles',
  'turbopack-shim.js',
  'VIDEO-SCRIPT.md'
];

// Get all files and directories in the root
const allItems = fs.readdirSync(__dirname);

console.log('Cleaning up unnecessary files...');

// Remove items not in the essential list
allItems.forEach(item => {
  if (!essentialPaths.includes(item)) {
    const fullPath = path.join(__dirname, item);
    try {
      if (fs.lstatSync(fullPath).isDirectory()) {
        // Skip directories for safety, we'll only remove files
        console.log(`Skipping directory: ${item} (directories are not automatically removed for safety)`);
      } else {
        fs.unlinkSync(fullPath);
        console.log(`Removed file: ${item}`);
      }
    } catch (error) {
      console.log(`Error removing ${item}: ${error.message}`);
    }
  }
});

console.log('Cleanup completed!');