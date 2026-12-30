const fs = require('fs');
const content = fs.readFileSync('src/pages/Cases.tsx', 'utf8');
const newContent = content.replace(
  "const cases = (t('cases.list', { returnObjects: true }) as any[]) || [];",
  "const casesRaw = t('cases.list', { returnObjects: true });\n  const cases = Array.isArray(casesRaw) ? casesRaw : [];"
);
fs.writeFileSync('src/pages/Cases.tsx', newContent);
