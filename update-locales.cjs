const fs = require('fs');
const path = require('path');

const locales = {
  en: {
    production: {
      machiningList: [
        { title: "CNC Lathes", desc: "For large-scale precision machining of heavy components." },
        { title: "CNC Machining Centers", desc: "Dedicated precision milling for fluid end modules." },
        { title: "Boring & Milling Machines", desc: "For complex pump housings and crankcases." },
        { title: "Heat Treatment Furnaces", desc: "In-house controlled atmosphere heat treatment." },
        { title: "CMM Inspection", desc: "Coordinate measuring machines for precision verification." }
      ],
      qcSteps: ["Raw Material Receipt", "Machining", "Heat Treatment", "Assembly", "Final Testing"],
      testingItems: [
        "Hydrostatic Test Benches",
        "Magnetic Particle Inspection (MPI)",
        "Ultrasonic Testing (UT)",
        "Chemical Analysis Laboratory"
      ]
    },
    cases: {
      list: [
        { title: "Honghua Group OEM Partnership", role: "Core OEM Supplier", product: "Mud Pumps & Rig Components", period: "Ongoing Long-term", highlight: "Supply chain synergy within 3km radius, delivering fully integrated components for global rigs." },
        { title: "SINOPEC Rig Supply", role: "OEM Supplier", product: "Drilling Equipment & Spare Parts", period: "Ongoing", highlight: "Meeting strict domestic state-owned enterprise standards for deep-well drilling." },
        { title: "Russian Drawworks Project", client: "MT-Group (St. Petersburg)", product: "JC50DB-C Drawworks", highlight: "Successful export to Russia with RMB settlement, customized for arctic temperatures." },
        { title: "CIS Mud Pump Export", market: "Russia, Kazakhstan, Uzbekistan", product: "F-Series Mud Pumps", highlight: "Delivered robust pumps capable of continuous operation in harsh climates." },
        { title: "African Market Expansion", market: "Nigeria, Angola", product: "Mud Pumps & Spare Parts Subscriptions", highlight: "Established reliable spare parts supply lines, reducing downtime for local contractors." }
      ],
      labels: { role: "Role", client: "Client", market: "Market", product: "Products", period: "Period", highlight: "Highlight" }
    }
  },
  es: {
    production: {
      machiningList: [
        { title: "Tornos CNC", desc: "Para el mecanizado de precisión a gran escala de componentes pesados." },
        { title: "Centros de Mecanizado CNC", desc: "Fresado de precisión dedicado para módulos de extremo de fluido." },
        { title: "Mandrinadoras y Fresadoras", desc: "Para carcasas de bombas y cárteres complejos." },
        { title: "Hornos de Tratamiento Térmico", desc: "Tratamiento térmico en atmósfera controlada internamente." },
        { title: "Inspección CMM", desc: "Máquinas de medición de coordenadas para la verificación de precisión." }
      ],
      qcSteps: ["Recepción de Materia Prima", "Mecanizado", "Tratamiento Térmico", "Montaje", "Pruebas Finales"],
      testingItems: [
        "Bancos de Prueba Hidrostática",
        "Inspección por Partículas Magnéticas (MPI)",
        "Pruebas Ultrasónicas (UT)",
        "Laboratorio de Análisis Químico"
      ]
    },
    cases: {
      list: [
        { title: "Asociación OEM del Grupo Honghua", role: "Proveedor OEM Principal", product: "Bombas de lodo y componentes de equipos", period: "A largo plazo", highlight: "Sinergia en la cadena de suministro dentro de un radio de 3 km, entregando componentes totalmente integrados para equipos globales." },
        { title: "Suministro de equipos SINOPEC", role: "Proveedor OEM", product: "Equipos de perforación y repuestos", period: "Continuo", highlight: "Cumplimiento de los estrictos estándares de las empresas estatales nacionales para la perforación de pozos profundos." },
        { title: "Proyecto de Malacate en Rusia", client: "Grupo MT (San Petersburgo)", product: "Malacate JC50DB-C", highlight: "Exportación exitosa a Rusia con liquidación en RMB, adaptada a temperaturas árticas." },
        { title: "Exportación de Bombas de Lodo a la CEI", market: "Rusia, Kazajistán, Uzbekistán", product: "Bombas de Lodo Serie F", highlight: "Entrega de bombas robustas capaces de operar continuamente en climas duros." },
        { title: "Expansión en el Mercado Africano", market: "Nigeria, Angola", product: "Suscripciones de Repuestos y Bombas", highlight: "Establecimiento de líneas de suministro de repuestos confiables, reduciendo el tiempo de inactividad de contratistas locales." }
      ],
      labels: { role: "Rol", client: "Cliente", market: "Mercado", product: "Productos", period: "Período", highlight: "Destacado" }
    }
  },
  pt: {
    production: {
      machiningList: [
        { title: "Tornos CNC", desc: "Para usinagem de precisão em larga escala de componentes pesados." },
        { title: "Centros de Usinagem CNC", desc: "Fresamento de precisão dedicado para módulos de extremidade de fluido." },
        { title: "Mandrilhadoras e Fresadoras", desc: "Para carcaças de bombas e cárteres complexos." },
        { title: "Fornos de Tratamento Térmico", desc: "Tratamento térmico de atmosfera controlada internamente." },
        { title: "Inspeção CMM", desc: "Máquinas de medição por coordenadas para verificação de precisão." }
      ],
      qcSteps: ["Recebimento de Matéria-Prima", "Usinagem", "Tratamento Térmico", "Montagem", "Testes Finais"],
      testingItems: [
        "Bancadas de Teste Hidrostático",
        "Inspeção por Partículas Magnéticas (MPI)",
        "Testes Ultrassônicos (UT)",
        "Laboratório de Análise Química"
      ]
    },
    cases: {
      list: [
        { title: "Parceria OEM do Grupo Honghua", role: "Principal Fornecedor OEM", product: "Bombas de Lama e Componentes", period: "Longo prazo", highlight: "Sinergia na cadeia de suprimentos em um raio de 3 km, entregando componentes totalmente integrados." },
        { title: "Fornecimento de Sondas SINOPEC", role: "Fornecedor OEM", product: "Equipamentos de Perfuração e Peças", period: "Contínuo", highlight: "Atendimento aos rigorosos padrões das empresas estatais para perfuração em poços profundos." },
        { title: "Projeto de Guincho na Rússia", client: "MT-Group (São Petersburgo)", product: "Guincho JC50DB-C", highlight: "Exportação bem-sucedida para a Rússia com liquidação em RMB, adaptada a temperaturas árticas." },
        { title: "Exportação de Bombas de Lama para a CEI", market: "Rússia, Cazaquistão, Uzbequistão", product: "Bombas de Lama Série F", highlight: "Entrega de bombas robustas capazes de operar continuamente em climas severos." },
        { title: "Expansão no Mercado Africano", market: "Nigéria, Angola", product: "Assinaturas de Peças e Bombas", highlight: "Estabelecimento de linhas confiáveis de fornecimento de peças de reposição, reduzindo o tempo de inatividade." }
      ],
      labels: { role: "Papel", client: "Cliente", market: "Mercado", product: "Produtos", period: "Período", highlight: "Destaque" }
    }
  },
  ru: {
    production: {
      machiningList: [
        { title: "Токарные станки с ЧПУ", desc: "Для крупномасштабной прецизионной обработки тяжелых компонентов." },
        { title: "Обрабатывающие центры с ЧПУ", desc: "Прецизионное фрезерование гидравлических модулей." },
        { title: "Расточные и фрезерные станки", desc: "Для сложных корпусов насосов и картеров." },
        { title: "Термические печи", desc: "Собственная термообработка в контролируемой атмосфере." },
        { title: "Контроль КИМ", desc: "Координатно-измерительные машины для проверки точности." }
      ],
      qcSteps: ["Приемка сырья", "Механическая обработка", "Термообработка", "Сборка", "Финальные испытания"],
      testingItems: [
        "Стенды для гидростатических испытаний",
        "Магнитопорошковая дефектоскопия (МПД)",
        "Ультразвуковой контроль (УЗК)",
        "Лаборатория химического анализа"
      ]
    },
    cases: {
      list: [
        { title: "OEM партнерство с Honghua Group", role: "Основной OEM-поставщик", product: "Буровые насосы и компоненты", period: "Долгосрочное", highlight: "Синергия цепочки поставок в радиусе 3 км, поставка полностью интегрированных компонентов для глобальных буровых установок." },
        { title: "Поставка буровых установок SINOPEC", role: "OEM-поставщик", product: "Буровое оборудование и запчасти", period: "Постоянное", highlight: "Соответствие строгим стандартам отечественных государственных предприятий для глубокого бурения." },
        { title: "Проект буровой лебедки в России", client: "МТ-Групп (Санкт-Петербург)", product: "Буровая лебедка JC50DB-C", highlight: "Успешный экспорт в Россию с расчетами в юанях, адаптация к арктическим температурам." },
        { title: "Экспорт буровых насосов в СНГ", market: "Россия, Казахстан, Узбекистан", product: "Буровые насосы серии F", highlight: "Поставка надежных насосов, способных к непрерывной работе в суровых климатических условиях." },
        { title: "Экспансия на африканский рынок", market: "Нигерия, Ангола", product: "Буровые насосы и подписка на запчасти", highlight: "Создание надежных линий поставки запасных частей, сокращение простоев для местных подрядчиков." }
      ],
      labels: { role: "Роль", client: "Клиент", market: "Рынок", product: "Продукты", period: "Период", highlight: "Главное" }
    }
  },
  fr: {
    production: {
      machiningList: [
        { title: "Tours CNC", desc: "Pour l'usinage de précision à grande échelle de composants lourds." },
        { title: "Centres d'Usinage CNC", desc: "Fraisage de précision pour les modules d'extrémité fluide." },
        { title: "Aléseuses et Fraiseuses", desc: "Pour les corps de pompe et carters complexes." },
        { title: "Fours de Traitement Thermique", desc: "Traitement thermique en atmosphère contrôlée en interne." },
        { title: "Inspection CMM", desc: "Machines à mesurer tridimensionnelles pour la vérification de précision." }
      ],
      qcSteps: ["Réception des Matières", "Usinage", "Traitement Thermique", "Assemblage", "Tests Finaux"],
      testingItems: [
        "Bancs d'Essai Hydrostatique",
        "Magnétoscopie (MPI)",
        "Contrôle par Ultrasons (UT)",
        "Laboratoire d'Analyse Chimique"
      ]
    },
    cases: {
      list: [
        { title: "Partenariat OEM Groupe Honghua", role: "Fournisseur OEM Principal", product: "Pompes à boue & Composants", period: "À long terme", highlight: "Synergie de la chaîne d'approvisionnement dans un rayon de 3 km, fournissant des composants entièrement intégrés." },
        { title: "Fourniture de Rigs SINOPEC", role: "Fournisseur OEM", product: "Équipement de Forage et Pièces", period: "Continu", highlight: "Respect des normes strictes des entreprises publiques pour le forage de puits profonds." },
        { title: "Projet de Treuil en Russie", client: "MT-Group (St. Pétersbourg)", product: "Treuil JC50DB-C", highlight: "Exportation réussie vers la Russie avec règlement en RMB, conçu pour les températures arctiques." },
        { title: "Exportation de Pompes à Boue vers la CEI", market: "Russie, Kazakhstan, Ouzbékistan", product: "Pompes à Boue Série F", highlight: "Livraison de pompes robustes capables de fonctionner en continu dans des climats rudes." },
        { title: "Expansion sur le Marché Africain", market: "Nigéria, Angola", product: "Abonnements de Pompes et Pièces", highlight: "Mise en place de lignes d'approvisionnement fiables, réduisant les temps d'arrêt des sous-traitants locaux." }
      ],
      labels: { role: "Rôle", client: "Client", market: "Marché", product: "Produits", period: "Période", highlight: "Fait marquant" }
    }
  },
  ar: {
    production: {
      machiningList: [
        { title: "مخارط CNC", desc: "للآلات الدقيقة واسعة النطاق للمكونات الثقيلة." },
        { title: "مراكز تصنيع CNC", desc: "تفريز دقيق مخصص لوحدات الطرف السائل." },
        { title: "آلات الثقب والتفريز", desc: "لأغلفة المضخات المعقدة وعلب المرفق." },
        { title: "أفران المعالجة الحرارية", desc: "معالجة حرارية داخلية في جو متحكم به." },
        { title: "فحص CMM", desc: "آلات قياس الإحداثيات للتحقق من الدقة." }
      ],
      qcSteps: ["استلام المواد الخام", "التشغيل الآلي", "المعالجة الحرارية", "التجميع", "الاختبار النهائي"],
      testingItems: [
        "منصات الاختبار الهيدروستاتيكي",
        "فحص الجسيمات المغناطيسية (MPI)",
        "الاختبار بالموجات فوق الصوتية (UT)",
        "مختبر التحليل الكيميائي"
      ]
    },
    cases: {
      list: [
        { title: "شراكة OEM مع مجموعة هونغهوا", role: "مورد OEM الأساسي", product: "مضخات الطين ومكونات الحفارات", period: "مستمر طويل الأمد", highlight: "تآزر سلسلة التوريد ضمن دائرة نصف قطرها 3 كيلومترات، مما يوفر مكونات متكاملة بالكامل." },
        { title: "توريد حفارات SINOPEC", role: "مورد OEM", product: "معدات الحفر وقطع الغيار", period: "مستمر", highlight: "تلبية المعايير الصارمة للمؤسسات المملوكة للدولة المحلية لحفر الآبار العميقة." },
        { title: "مشروع الروافع الروسي", client: "مجموعة MT (سانت بطرسبرغ)", product: "روافع JC50DB-C", highlight: "تصدير ناجح إلى روسيا بتسوية باليوان الصيني، ومخصص لدرجات حرارة القطب الشمالي." },
        { title: "تصدير مضخات الطين إلى رابطة الدول المستقلة", market: "روسيا، كازاخستان، أوزبكستان", product: "مضخات الطين سلسلة F", highlight: "تسليم مضخات قوية قادرة على التشغيل المستمر في المناخات القاسية." },
        { title: "توسيع السوق الأفريقية", market: "نيجيريا، أنغولا", product: "مضخات الطين واشتراكات قطع الغيار", highlight: "إنشاء خطوط توريد موثوقة لقطع الغيار، مما يقلل من وقت التوقف عن العمل للمقاولين المحليين." }
      ],
      labels: { role: "الدور", client: "العميل", market: "السوق", product: "المنتجات", period: "الفترة", highlight: "أبرز النقاط" }
    }
  }
};

for (const lang of Object.keys(locales)) {
  const filePath = path.join(__dirname, 'src/locales', `${lang}.ts`);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find "production: {"
  const prodMatch = content.match(/production:\s*\{([\s\S]*?)cases:\s*\{/);
  if (prodMatch) {
    const originalProd = prodMatch[1];
    let newProd = originalProd;
    // Remove trailing comma or brackets if needed
    // Add machiningList, qcSteps, testingItems
    const data = locales[lang].production;
    const appendStr = `    machiningList: ${JSON.stringify(data.machiningList, null, 2).replace(/\n/g, '\n    ')},\n    qcSteps: ${JSON.stringify(data.qcSteps)},\n    testingItems: ${JSON.stringify(data.testingItems)}\n  },\n  `;
    content = content.replace(/production:\s*\{[\s\S]*?cases:\s*\{/, `production: {${newProd.trim().replace(/,$/, '')},\n${appendStr}cases: {`);
  }

  const casesMatch = content.match(/cases:\s*\{([\s\S]*?)contact:\s*\{/);
  if (casesMatch) {
    const originalCases = casesMatch[1];
    let newCases = originalCases;
    const data = locales[lang].cases;
    const appendStr = `    list: ${JSON.stringify(data.list, null, 2).replace(/\n/g, '\n    ')},\n    labels: ${JSON.stringify(data.labels)}\n  },\n  `;
    content = content.replace(/cases:\s*\{[\s\S]*?contact:\s*\{/, `cases: {${newCases.trim().replace(/,$/, '')},\n${appendStr}contact: {`);
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${lang}.ts`);
}

