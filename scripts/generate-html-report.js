const fs = require('fs');
const xmlFile = 'cypress/results/junit-results.xml';
const htmlFile = 'cypress/results/report.html';

if (!fs.existsSync(xmlFile)) {
  console.log('Run tests first: npm run test:e2e');
  process.exit(1);
}

const xml = fs.readFileSync(xmlFile, 'utf-8');
var testCases = [];
var regex = /<testcase name="([^"]+)" time="([^"]+)"/g;
var m;
while ((m = regex.exec(xml))) {
  testCases.push({name: m[1], time: m[2]});
}

var failMatch = xml.match(/failures="(\d+)"/);
var testsMatch = xml.match(/tests="(\d+)"/);
var timeMatch = xml.match(/time="([^"]+)"/);

var failures = failMatch ? failMatch[1] : '0';
var tests = testsMatch ? testsMatch[1] : '0';
var time = timeMatch ? timeMatch[1] : '0';

var rows = '';
testCases.forEach(function(tc) {
  rows = rows + '<tr><td>' + tc.name + '</td><td>' + tc.time + '</td></tr>';
});

var html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Relatorio</title><style>body{font-family:Arial;margin:20px;background:#f5f5f5}h1{color:#333}.summary{background:#fff;padding:20px;border-radius:8px;margin-bottom:20px}.passed{color:green;font-weight:bold}.failed{color:red;font-weight:bold}table{width:100%;border-collapse:collapse}th,td{padding:12px;border-bottom:1px solid #ddd}th{background:#333;color:#fff}</style></head><body><h1>Relatorio E2E</h1><div class="summary"><p>Total: ' + tests + '</p><p class="passed">Passando: ' + (tests - failures) + '</p><p class="failed">Falhas: ' + failures + '</p><p>Duracao: ' + time + 's</p></div><table><thead><tr><th>Teste</th><th>Tempo</th></tr></thead><tbody>' + rows + '</tbody></table></body></html>';

fs.writeFileSync(htmlFile, html);
console.log('Report: ' + htmlFile);