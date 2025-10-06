const fs = require('fs');
const path = require('path');

// Function to copy files recursively
function copyFileSync(source, target) {
  let targetFile = target;
  
  // If target is a directory, a new file with the same name will be created
  if (fs.existsSync(target)) {
    if (fs.lstatSync(target).isDirectory()) {
      targetFile = path.join(target, path.basename(source));
    }
  }
  
  fs.writeFileSync(targetFile, fs.readFileSync(source));
}

function copyFolderRecursiveSync(source, target) {
  let files = [];
  
  // Check if folder needs to be created or integrated
  const targetFolder = path.join(target, path.basename(source));
  if (!fs.existsSync(targetFolder)) {
    fs.mkdirSync(targetFolder);
  }
  
  // Copy
  if (fs.lstatSync(source).isDirectory()) {
    files = fs.readdirSync(source);
    files.forEach(function (file) {
      const curSource = path.join(source, file);
      if (fs.lstatSync(curSource).isDirectory()) {
        copyFolderRecursiveSync(curSource, targetFolder);
      } else {
        copyFileSync(curSource, targetFolder);
      }
    });
  }
}

// Create deployment directory
const deployDir = path.join(__dirname, 'deployment');
if (!fs.existsSync(deployDir)) {
  fs.mkdirSync(deployDir);
}

// List of essential files and directories to include in deployment
const essentialPaths = [
  'components',
  'lib',
  'pages',
  'public',
  'styles',
  '.gitignore',
  'next.config.mjs',
  'package.json',
  'README.md',
  'run-app.bat',
  'turbopack-shim.js'
];

console.log('Creating deployment package...');
console.log('Deployment directory:', deployDir);

// Copy essential files and directories
essentialPaths.forEach(item => {
  const sourcePath = path.join(__dirname, item);
  if (fs.existsSync(sourcePath)) {
    if (fs.lstatSync(sourcePath).isDirectory()) {
      console.log(`Copying directory: ${item}`);
      copyFolderRecursiveSync(sourcePath, deployDir);
    } else {
      console.log(`Copying file: ${item}`);
      copyFileSync(sourcePath, deployDir);
    }
  } else {
    console.log(`Warning: ${item} not found, skipping...`);
  }
});

// Create a deployment README
const deployReadme = `
# Coding Tutorial App - Deployment Package

This package contains only the essential files needed to run the Coding Tutorial App.

## Deployment Instructions

1. Install Node.js (version 18 or higher)
2. Extract this package to your desired location
3. Open a terminal in the extracted directory
4. Run the following commands:

\`\`\`
npm install
npm run build
npm start
\`\`\`

The application will be available at http://localhost:3000

## Development Mode

To run in development mode:

\`\`\`
npm run dev
\`\`\`

The application will be available at http://localhost:3000
`;

fs.writeFileSync(path.join(deployDir, 'DEPLOYMENT-README.md'), deployReadme);

console.log('Deployment package created successfully!');
console.log('Location:', deployDir);