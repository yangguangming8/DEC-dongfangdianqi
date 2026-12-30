const fs = require('fs');
const path = require('path');

const replacements = {
  en: {
    cta: 'Ready to Source Your Drilling Equipment?',
    contactIntro: 'Ready to source your drilling equipment? Get factory-direct pricing in 24 hours. Our engineers will help you select the right equipment for your project.'
  },
  es: {
    cta: '¿Listo para comprar su equipo de perforación?',
    contactIntro: '¿Listo para obtener su equipo de perforación? Obtenga precios directos de fábrica en 24 horas. Nuestros ingenieros lo ayudarán a seleccionar el equipo adecuado para su proyecto.'
  },
  pt: {
    cta: 'Pronto para adquirir seu equipamento de perfuração?',
    contactIntro: 'Pronto para adquirir seu equipamento de perfuração? Obtenha preços diretos de fábrica em 24 horas. Nossos engenheiros ajudarão você a selecionar o equipamento certo para o seu projeto.'
  },
  ru: {
    cta: 'Готовы заказать буровое оборудование?',
    contactIntro: 'Готовы заказать буровое оборудование? Получите заводские цены в течение 24 часов. Наши инженеры помогут вам подобрать подходящее оборудование для вашего проекта.'
  },
  fr: {
    cta: 'Prêt à vous procurer votre équipement de forage ?',
    contactIntro: 'Prêt à vous procurer votre équipement de forage ? Obtenez des prix directs usine en 24 heures. Nos ingénieurs vous aideront à sélectionner le bon équipement pour votre projet.'
  },
  ar: {
    cta: 'هل أنت مستعد للحصول على معدات الحفر الخاصة بك؟',
    contactIntro: 'هل أنت مستعد للحصول على معدات الحفر الخاصة بك؟ احصل على أسعار المصنع مباشرة خلال 24 ساعة. سيساعدك مهندسونا في اختيار المعدات المناسبة لمشروعك.'
  }
};

for (const lang of Object.keys(replacements)) {
  const filePath = path.join(__dirname, 'src/locales', `${lang}.ts`);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace ctaTitle
  content = content.replace(/ctaTitle:\s*".*?"/, `ctaTitle: "${replacements[lang].cta}"`);
  
  // Replace contact intro
  content = content.replace(/contact:\s*\{\s*title:\s*".*?",\s*intro:\s*".*?"/, `contact: {\n    title: "${lang === 'en' ? 'Contact Us' : (lang === 'es' ? 'Contáctenos' : (lang === 'pt' ? 'Contate-Nos' : (lang === 'ru' ? 'Свяжитесь с нами' : (lang === 'fr' ? 'Contactez-nous' : 'اتصل بنا'))))}",\n    intro: "${replacements[lang].contactIntro}"`);
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated texts in ${lang}.ts`);
}

