const fs = require('fs');
const path = require('path');

const intros = {
  en: "China Ousun Corporation (brand: OUSUN) is an API-certified manufacturer of mud pumps and drilling equipment, serving as a primary OEM supplier for SINOPEC and Honghua. Operating our own dedicated manufacturing facility from the Guanghan Petroleum Equipment Base in Sichuan — China's largest petroleum equipment cluster — we provide international clients with seamless factory-direct access, customized export solutions, and comprehensive after-sales support.",
  es: "China Ousun Corporation (marca: OUSUN) es un fabricante de bombas de lodo y equipos de perforación con certificación API, que actúa como proveedor OEM principal para SINOPEC y Honghua. Operando nuestra propia instalación de fabricación dedicada desde la Base de Equipos Petroleros de Guanghan en Sichuan (el grupo de equipos petroleros más grande de China), brindamos a los clientes internacionales acceso directo de fábrica sin interrupciones, soluciones de exportación personalizadas y soporte posventa integral.",
  pt: "A China Ousun Corporation (marca: OUSUN) é um fabricante de bombas de lama e equipamentos de perfuração com certificação API, atuando como um fornecedor OEM primário para a SINOPEC e a Honghua. Operando nossa própria instalação de fabricação dedicada a partir da Base de Equipamentos de Petróleo de Guanghan em Sichuan — o maior polo de equipamentos de petróleo da China — fornecemos aos clientes internacionais acesso direto à fábrica, soluções de exportação personalizadas e suporte pós-venda abrangente.",
  ru: "China Ousun Corporation (бренд: OUSUN) является производителем буровых насосов и бурового оборудования с сертификацией API, выступая в качестве основного OEM-поставщика для SINOPEC и Honghua. Управляя собственным специализированным производственным предприятием на базе нефтяного оборудования Гуанхань в провинции Сычуань (крупнейшем кластере нефтяного оборудования в Китае), мы предоставляем международным клиентам беспрепятственный прямой доступ к заводу, индивидуальные экспортные решения и комплексную послепродажную поддержку.",
  fr: "China Ousun Corporation (marque : OUSUN) est un fabricant de pompes à boue et d'équipements de forage certifié API, servant de principal fournisseur OEM pour SINOPEC et Honghua. Exploitant notre propre usine de fabrication dédiée à partir de la base d'équipements pétroliers de Guanghan dans le Sichuan - le plus grand pôle d'équipements pétroliers de Chine - nous fournissons aux clients internationaux un accès direct à l'usine, des solutions d'exportation sur mesure et un support après-vente complet.",
  ar: "شركة China Ousun Corporation (العلامة التجارية: OUSUN) هي شركة تصنيع مضخات الطين ومعدات الحفر المعتمدة من معهد البترول الأمريكي (API)، وتعمل كمورد رئيسي للمعدات الأصلية لشركتي SINOPEC وHonghua. من خلال تشغيل منشأة التصنيع المخصصة الخاصة بنا من قاعدة قوانغهان لمعدات البترول في سيتشوان - أكبر تجمع لمعدات البترول في الصين - نوفر للعملاء الدوليين وصولاً سلسًا ومباشرًا إلى المصنع، وحلول تصدير مخصصة، ودعمًا شاملاً لما بعد البيع."
};

for (const lang of Object.keys(intros)) {
  const filePath = path.join(__dirname, 'src/locales', `${lang}.ts`);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/(about:\s*\{[\s\S]*?intro:\s*")[^"]+(")/, `$1${intros[lang]}$2`);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated about.intro in ${lang}.ts`);
}

