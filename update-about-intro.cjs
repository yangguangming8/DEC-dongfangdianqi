const fs = require('fs');
const path = require('path');

const intros = {
  en: "China Ousun Corporation is the exclusive international export and global service division for our manufacturing base, Sichuan Shiye Machinery Co., Ltd. While Shiye focuses on engineering, production, and domestic supply (as a primary OEM for SINOPEC and Honghua), OUSUN is dedicated to bringing our API-certified mud pumps and drilling equipment to the global market. Operating from the Guanghan Petroleum Equipment Base in Sichuan — China's largest petroleum equipment cluster — we provide international clients with seamless factory-direct access, customized export solutions, and comprehensive after-sales support.",
  es: "China Ousun Corporation es la división exclusiva de exportación internacional y servicio global de nuestra base de fabricación, Sichuan Shiye Machinery Co., Ltd. Mientras Shiye se centra en la ingeniería, producción y suministro nacional (como OEM principal para SINOPEC y Honghua), OUSUN se dedica a llevar nuestras bombas de lodo y equipos de perforación con certificación API al mercado global. Operando desde la Base de Equipos Petroleros de Guanghan en Sichuan (el grupo de equipos petroleros más grande de China), brindamos a los clientes internacionales acceso directo de fábrica sin interrupciones, soluciones de exportación personalizadas y soporte posventa integral.",
  pt: "A China Ousun Corporation é a divisão exclusiva de exportação internacional e serviço global de nossa base de fabricação, a Sichuan Shiye Machinery Co., Ltd. Enquanto a Shiye foca em engenharia, produção e fornecimento nacional (como um OEM primário para a SINOPEC e a Honghua), a OUSUN dedica-se a levar nossas bombas de lama e equipamentos de perfuração com certificação API para o mercado global. Operando a partir da Base de Equipamentos de Petróleo de Guanghan em Sichuan — o maior polo de equipamentos de petróleo da China — fornecemos aos clientes internacionais acesso direto à fábrica, soluções de exportação personalizadas e suporte pós-venda abrangente.",
  ru: "China Ousun Corporation является эксклюзивным подразделением по международному экспорту и глобальному обслуживанию нашей производственной базы, Sichuan Shiye Machinery Co., Ltd. В то время как Shiye специализируется на проектировании, производстве и внутренних поставках (являясь основным OEM-поставщиком для SINOPEC и Honghua), OUSUN занимается продвижением наших буровых насосов и бурового оборудования с сертификацией API на мировой рынок. Работая на базе нефтяного оборудования Гуанхань в провинции Сычуань (крупнейшем кластере нефтяного оборудования в Китае), мы предоставляем международным клиентам беспрепятственный прямой доступ к заводу, индивидуальные экспортные решения и комплексную послепродажную поддержку.",
  fr: "China Ousun Corporation est la division exclusive d'exportation internationale et de service mondial de notre base de fabrication, Sichuan Shiye Machinery Co., Ltd. Alors que Shiye se concentre sur l'ingénierie, la production et l'approvisionnement national (en tant que principal fournisseur OEM pour SINOPEC et Honghua), OUSUN se consacre à l'introduction de nos pompes à boue et équipements de forage certifiés API sur le marché mondial. Opérant à partir de la base d'équipements pétroliers de Guanghan dans le Sichuan - le plus grand pôle d'équipements pétroliers de Chine - nous fournissons aux clients internationaux un accès direct à l'usine, des solutions d'exportation sur mesure et un support après-vente complet.",
  ar: "شركة China Ousun Corporation هي القسم الحصري للتصدير الدولي والخدمات العالمية لقاعدة التصنيع الخاصة بنا، شركة Sichuan Shiye Machinery Co., Ltd. بينما تركز شركة Shiye على الهندسة والإنتاج والتوريد المحلي (كمورد رئيسي للمعدات الأصلية لشركتي SINOPEC وHonghua)، فإن شركة OUSUN مكرسة لتقديم مضخات الطين ومعدات الحفر المعتمدة من معهد البترول الأمريكي (API) إلى السوق العالمية. من خلال العمل من قاعدة قوانغهان لمعدات البترول في سيتشوان - أكبر تجمع لمعدات البترول في الصين - نوفر للعملاء الدوليين وصولاً سلسًا ومباشرًا إلى المصنع، وحلول تصدير مخصصة، ودعمًا شاملاً لما بعد البيع."
};

for (const lang of Object.keys(intros)) {
  const filePath = path.join(__dirname, 'src/locales', `${lang}.ts`);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // match about: { ... intro: "..."
  // It's safer to just replace the intro string inside about object.
  // We can regex it carefully.
  content = content.replace(/(about:\s*\{[\s\S]*?intro:\s*")[^"]+(")/, `$1${intros[lang]}$2`);

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated about.intro in ${lang}.ts`);
}

