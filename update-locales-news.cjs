const fs = require('fs');
const path = require('path');

const locales = ['en', 'es', 'pt', 'fr', 'ru', 'ar'];

const translations = {
  en: { news: "News", videoNews: "Video News", industryNews: "Industry News" },
  es: { news: "Noticias", videoNews: "Noticias en Video", industryNews: "Noticias de la Industria" },
  pt: { news: "Notícias", videoNews: "Notícias em Vídeo", industryNews: "Notícias da Indústria" },
  fr: { news: "Actualités", videoNews: "Actualités Vidéo", industryNews: "Actualités de l'Industrie" },
  ru: { news: "Новости", videoNews: "Видео Новости", industryNews: "Новости Отрасли" },
  ar: { news: "أخبار", videoNews: "أخبار الفيديو", industryNews: "أخبار الصناعة" }
};

for (const lang of locales) {
  const filePath = path.join(__dirname, 'src/locales', `${lang}.ts`);
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find where header block ends or just replace cases to add news
  if (content.includes('cases:')) {
    const replacement = `cases: "${content.match(/cases:\s*"(.*?)"/)[1]}",\n    news: "${translations[lang].news}",\n    videoNews: "${translations[lang].videoNews}",\n    industryNews: "${translations[lang].industryNews}"`;
    content = content.replace(/cases:\s*".*?"/, replacement);
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${lang}.ts`);
}
