const fs = require('fs');
const content = fs.readFileSync('src/pages/Production.tsx', 'utf8');

let newContent = content.replace(
  "{((t('production.machiningList', { returnObjects: true }) as any[]) || []).map((item, i) => (",
  "{(Array.isArray(t('production.machiningList', { returnObjects: true })) ? t('production.machiningList', { returnObjects: true }) as any[] : []).map((item, i) => ("
);

newContent = newContent.replace(
  "{((t('production.qcSteps', { returnObjects: true }) as string[]) || []).map((step, i) => (",
  "{(Array.isArray(t('production.qcSteps', { returnObjects: true })) ? t('production.qcSteps', { returnObjects: true }) as string[] : []).map((step, i) => ("
);

// also for testingItems
newContent = newContent.replace(
  "const testingItems = (t('production.testingItems', { returnObjects: true }) as string[]) || [];",
  "const testingItemsRaw = t('production.testingItems', { returnObjects: true });\n  const testingItems = Array.isArray(testingItemsRaw) ? testingItemsRaw : [];"
);

fs.writeFileSync('src/pages/Production.tsx', newContent);
