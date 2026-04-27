const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const RESULTS_DIR = 'cypress/results';
const REPORTS_DIR = 'cypress/reports/html';
const SCREENSHOTS_DIR = 'cypress/screenshots';
const VIDEOS_DIR = 'cypress/videos';

async function runTests() {
  if (!fs.existsSync(RESULTS_DIR)) {
    fs.mkdirSync(RESULTS_DIR, { recursive: true });
  }

  const files = fs.readdirSync(RESULTS_DIR);
  files.forEach(f => fs.unlinkSync(path.join(RESULTS_DIR, f)));

  console.log('Running tests in sequential mode...');

  const cmd = process.platform === 'win32' 
    ? 'npx cypress run --spec "cypress/e2e/frontend/**/*.cy.js" --reporter cypress-mochawesome-reporter'
    : 'npx cypress run --spec "cypress/e2e/frontend/**/*.cy.js" --reporter cypress-mochawesome-reporter';

  exec(cmd, { cwd: process.cwd() }, (err, stdout, stderr) => {
    console.log(stdout);
    if (err) console.error(stderr);

    if (fs.existsSync(SCREENSHOTS_DIR)) {
      const dest = path.join(REPORTS_DIR, 'screenshots');
      if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
      copyFolderRecursiveSync(SCREENSHOTS_DIR, dest);
    }

    if (fs.existsSync(VIDEOS_DIR)) {
      const dest = path.join(REPORTS_DIR, 'videos');
      if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
      copyFolderRecursiveSync(VIDEOS_DIR, dest);
    }

    console.log('Report generated in cypress/reports/html');
    process.exit(err ? 1 : 0);
  });
}

function copyFolderRecursiveSync(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyFolderRecursiveSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

runTests();