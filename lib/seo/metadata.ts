import type { Metadata } from 'next';
import { AnySlug, SITE_CONFIG, TOOLS_REGISTRY, ToolSlug } from '@/lib/config/site';
import {
  LANGUAGE_META,
  Language,
  SUPPORTED_LANGUAGES,
  buildLanguageAlternates,
  getLocalizedHref,
} from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { getToolContent } from '@/lib/i18n/toolContent';

type StaticSlug = Exclude<AnySlug, ToolSlug>;

const STATIC_META_BY_LANG: Partial<
  Record<
    Language,
    Record<StaticSlug, { title: string; description: string; keywords?: string[] }>
  >
> = {
  en: {
    about: {
      title: 'About CardTara – 27 Free Copy-Paste & Creative Browser Tools',
      description:
        'Discover CardTara by PDFTara: 27 free browser-based emoji, symbol, font, nickname, greeting card, coloring studio, worksheet maker, speaker cleaner, and text utilities with zero sign-up.',
      keywords: ['about cardtara', 'pdftara', 'free online copy paste tools', 'unicode text tools'],
    },
    contact: {
      title: 'Contact CardTara – Feedback, Support & Bug Reports',
      description:
        'Send feedback, symbol requests, bug reports, or business and privacy inquiries to the CardTara team anytime.',
      keywords: ['contact cardtara', 'cardtara support', 'symbol request'],
    },
    'privacy-policy': {
      title: 'Privacy Policy – CardTara Browser Privacy & Ad Disclosures',
      description:
        'Learn how CardTara protects your privacy with 100% local browser processing, LocalStorage history, GDPR/CCPA rights, and transparent Google AdSense cookie disclosures.',
      keywords: ['cardtara privacy policy', 'localstorage privacy', 'browser tool privacy'],
    },
    terms: {
      title: 'Terms of Use – CardTara Free Online Tools',
      description:
        'Review acceptable use, intellectual property, printable resource rights, and platform guidelines for CardTara utilities.',
      keywords: ['cardtara terms of use', 'free online utility terms'],
    },
    disclaimer: {
      title: 'Disclaimer – Unicode, Gaming Names, Worksheets & Simulator Limits',
      description:
        'Read CardTara disclaimers covering device font rendering, game username availability, worksheet verification, speaker audio, and our virtual speed simulator.',
      keywords: ['cardtara disclaimer', 'unicode compatibility disclaimer'],
    },
    accessibility: {
      title: 'Accessibility Statement – CardTara Inclusive Design',
      description:
        'Explore CardTara accessibility features including keyboard navigation, high-contrast dark mode, and screen-reader labels.',
      keywords: ['cardtara accessibility', 'wcag keyboard navigation', 'dark mode tools'],
    },
    favorites: {
      title: 'Saved Favorites – CardTara',
      description: 'Access your locally saved emojis, symbols, kaomoji, and generated names.',
    },
    'recently-used': {
      title: 'Recently Used Items – CardTara',
      description: 'Quickly re-copy emojis, symbols, and text you copied recently in your browser.',
    },
    tools: {
      title: 'All 27 Free Tools – CardTara Symbols, Text & Creative Studios',
      description:
        'Browse all 27 free CardTara tools: Emojis, Speaker Cleaner, Greeting Card Maker, Digital Coloring Studio, Worksheet Maker, Word Puzzles, Case Converter, Fancy Text & Bio Maker.',
      keywords: [
        'all cardtara tools',
        'free online text tools',
        'copy paste symbols list',
        'unicode tools directory',
      ],
    },
    search: {
      title: 'Search CardTara – Emojis, Symbols, Kaomoji & Tools',
      description: 'Search thousands of emojis, symbols, Unicode characters, kaomoji, and tools on CardTara.',
    },
    faq: {
      title: 'Frequently Asked Questions (FAQ) – CardTara Support & Help',
      description:
        'Find answers to all questions about CardTara: 100% zero-server upload privacy, Unicode fonts, 165Hz speaker water eject, local storage, and 27 free online tools.',
      keywords: ['cardtara faq', 'frequently asked questions', 'text tools help', 'zero server upload privacy', 'speaker cleaner faq'],
    },
    'cookies-policy': {
      title: 'Cookies & Local Storage Policy – CardTara Privacy',
      description:
        'Learn how CardTara uses client-side LocalStorage, IndexedDB, and third-party ad cookie opt-outs. Inspect and purge your saved local data anytime.',
      keywords: ['cardtara cookies policy', 'localstorage privacy', 'browser storage policy', 'google adsense cookie opt out'],
    },
  },
  hi: {
    about: {
      title: 'CardTara के बारे में – 27 मुफ्त ऑनलाइन कॉपी-पेस्ट टूल्स',
      description: 'CardTara और PDFTara के 27 मुफ्त इमोजी, सिंबल, स्पीकर क्लीनर, ग्रीटिंग कार्ड, फैंसी टेक्स्ट, केस कन्वर्टर और बायो टूल्स के बारे में जानें।',
      keywords: ['CardTara के बारे में', 'मुफ्त कॉपी पेस्ट टूल्स', 'यूनिकोड टूल्स हिंदी'],
    },
    contact: {
      title: 'संपर्क करें – CardTara सहायता और सुझाव',
      description: 'CardTara टीम को सुझाव, बग रिपोर्ट या सहायता के लिए संपर्क करें।',
      keywords: ['CardTara संपर्क', 'सहायता और सुझाव'],
    },
    'privacy-policy': {
      title: 'गोपनीयता नीति – CardTara',
      description: 'जानें कि CardTara आपके ब्राउज़र डेटा, LocalStorage और विज्ञापन गोपनीयता की सुरक्षा कैसे करता है।',
      keywords: ['CardTara गोपनीयता नीति', 'ब्राउज़र डेटा सुरक्षा'],
    },
    terms: {
      title: 'उपयोग की शर्तें – CardTara',
      description: 'CardTara टूल्स के उपयोग के नियम और शर्तें पढ़ें।',
      keywords: ['CardTara उपयोग की शर्तें', 'ऑनलाइन टूल्स नियम'],
    },
    disclaimer: {
      title: 'अस्वीकरण – CardTara',
      description: 'यूनिकोड रेंडरिंग, गेमिंग नाम उपलब्धता और वर्चुअल स्पीड सिम्युलेटर से जुड़े महत्वपूर्ण नोट्स पढ़ें।',
      keywords: ['CardTara अस्वीकरण', 'यूनिकोड जानकारी'],
    },
    accessibility: {
      title: 'एक्सेसिबिलिटी विवरण – CardTara',
      description: 'कीबोर्ड नेविगेशन, डार्क मोड और स्क्रीन रीडर सपोर्ट के बारे में जानें।',
      keywords: ['CardTara एक्सेसिबिलिटी', 'डार्क मोड कीबोर्ड सपोर्ट'],
    },
    favorites: {
      title: 'सहेजे गए पसंदीदा – CardTara',
      description: 'अपने सहेजे गए इमोजी, सिंबल और टेक्स्ट देखें।',
    },
    'recently-used': {
      title: 'हाल ही में उपयोग किए गए – CardTara',
      description: 'हाल ही में कॉपी किए गए सिंबल और टेक्स्ट दोबारा कॉपी करें।',
    },
    tools: {
      title: 'सभी 27 मुफ्त टूल्स – CardTara इमोजी, सिंबल और कार्ड मेकर',
      description: 'CardTara के सभी 27 मुफ्त टूल्स देखें: इमोजी, स्पीकर क्लीनर, ग्रीटिंग कार्ड मेकर, हार्ट सिंबल, एम डैश, केस कन्वर्टर, फैंसी टेक्स्ट और निकनेम जेनरेटर।',
      keywords: [
        'सभी मुफ्त ऑनलाइन टूल्स',
        'इमोजी कॉपी पेस्ट टूल्स',
        'फैंसी टेक्स्ट और सिंबल लिस्ट',
        'हिंदी टेक्स्ट टूल्स',
      ],
    },
    search: {
      title: 'CardTara पर खोजें – इमोजी, सिंबल और टूल्स',
      description: 'हजारों इमोजी, सिंबल और टूल्स तुरंत खोजें।',
    },
    faq: {
      title: 'अक्सर पूछे जाने वाले सवाल (FAQ) – CardTara सहायता',
      description: 'CardTara के बारे में सामान्य प्रश्नों के उत्तर: ज़ीरो-सर्वर अपलोड प्राइवेसी, यूनिकोड फॉन्ट्स, स्पीकर क्लीनर और 27 मुफ्त टूल्स।',
      keywords: ['CardTara FAQ', 'अक्सर पूछे जाने वाले सवाल', 'टूल्स सहायता', 'यूनिकोड फॉन्ट्स सवाल'],
    },
    'cookies-policy': {
      title: 'कुकीज़ और लोकल स्टोरेज नीति – CardTara',
      description: 'जानें कि CardTara आवश्यक ब्राउज़र LocalStorage का उपयोग कैसे करता है और अपने ब्राउज़र डेटा को कभी भी कैसे साफ़ करें।',
      keywords: ['CardTara कुकीज़ नीति', 'लोकल स्टोरेज प्राइवेसी', 'ब्राउज़र डेटा सुरक्षा'],
    },
  },
  es: {
    about: {
      title: 'Sobre CardTara – 27 Herramientas Gratis de Texto y Tarjetas',
      description: 'Conoce CardTara de PDFTara: 27 utilidades gratuitas de emojis, símbolos, fuentes, tarjetas digitales, apodos y texto sin registro.',
      keywords: ['sobre cardtara', 'herramientas gratis copiar y pegar', 'utilidades unicode'],
    },
    contact: {
      title: 'Contacto CardTara – Soporte y Sugerencias',
      description: 'Envía sugerencias, reportes de errores o consultas al equipo de CardTara.',
      keywords: ['contacto cardtara', 'soporte cardtara'],
    },
    'privacy-policy': {
      title: 'Política de Privacidad – CardTara',
      description: 'Descubre cómo CardTara protege tu privacidad con procesamiento local y LocalStorage.',
      keywords: ['politica de privacidad cardtara', 'privacidad navegador'],
    },
    terms: {
      title: 'Términos de Uso – CardTara',
      description: 'Consulta las condiciones de uso y pautas de las herramientas gratuitas de CardTara.',
      keywords: ['terminos de uso cardtara', 'condiciones herramientas gratis'],
    },
    disclaimer: {
      title: 'Aviso Legal – CardTara',
      description: 'Notas importantes sobre compatibilidad Unicode, nombres en juegos y simulador virtual.',
      keywords: ['aviso legal cardtara', 'compatibilidad unicode'],
    },
    accessibility: {
      title: 'Accesibilidad – CardTara',
      description: 'Cómo CardTara ofrece navegación por teclado, modo oscuro y alto contraste.',
      keywords: ['accesibilidad cardtara', 'modo oscuro'],
    },
    favorites: {
      title: 'Favoritos Guardados – CardTara',
      description: 'Accede a tus emojis, símbolos y nombres guardados localmente.',
    },
    'recently-used': {
      title: 'Usados Recientemente – CardTara',
      description: 'Vuelve a copiar rápidamente los últimos elementos utilizados.',
    },
    tools: {
      title: 'Las 27 Herramientas Gratis – CardTara Símbolos y Tarjetas',
      description: 'Explora las 27 herramientas gratuitas de CardTara: emojis, limpiador de altavoces, creador de tarjetas, corazones, raya y grado, conversor de texto, fuentes y bios.',
      keywords: [
        'herramientas gratis copiar y pegar',
        'lista de simbolos y emojis',
        'generador de fuentes y apodos',
        'conversor de texto online',
      ],
    },
    search: {
      title: 'Buscar en CardTara – Emojis, Símbolos y Herramientas',
      description: 'Busca emojis, símbolos, kaomoji y herramientas al instante.',
    },
    faq: {
      title: 'Preguntas Frecuentes (FAQ) – Ayuda y Soporte CardTara',
      description: 'Respuestas a todas tus dudas sobre CardTara: privacidad sin carga al servidor, fuentes Unicode, limpiador de altavoces 165Hz y 27 herramientas gratis.',
      keywords: ['cardtara faq', 'preguntas frecuentes', 'privacidad sin servidor'],
    },
    'cookies-policy': {
      title: 'Política de Cookies y Almacenamiento Local – CardTara',
      description: 'Descubre cómo CardTara usa LocalStorage sin cookies de rastreo. Inspecciona y borra tus datos locales en cualquier momento.',
      keywords: ['politica de cookies cardtara', 'privacidad localstorage'],
    },
  },
  pt: {
    about: {
      title: 'Sobre a CardTara – 27 Ferramentas Grátis de Texto e Cartões',
      description: 'Conheça a CardTara da PDFTara: 27 utilitários gratuitos de emojis, símbolos, fontes, cartões digitais, nicks e texto sem cadastro.',
      keywords: ['sobre cardtara', 'ferramentas gratis copiar e colar', 'utilitarios unicode'],
    },
    contact: {
      title: 'Contato CardTara – Sugestões e Suporte',
      description: 'Entre em contato com a equipe CardTara para feedback, relatos de erros ou dúvidas.',
      keywords: ['contato cardtara', 'suporte cardtara'],
    },
    'privacy-policy': {
      title: 'Política de Privacidade – CardTara',
      description: 'Saiba como a CardTara protege sua privacidade com processamento local no navegador.',
      keywords: ['politica de privacidade cardtara', 'privacidade localstorage'],
    },
    terms: {
      title: 'Termos de Uso – CardTara',
      description: 'Leia os termos de uso das ferramentas online gratuitas da CardTara.',
      keywords: ['termos de uso cardtara', 'regras ferramentas online'],
    },
    disclaimer: {
      title: 'Aviso Legal – CardTara',
      description: 'Informações sobre renderização Unicode, disponibilidade de nomes e simulador virtual.',
      keywords: ['aviso legal cardtara', 'compatibilidade unicode'],
    },
    accessibility: {
      title: 'Acessibilidade – CardTara',
      description: 'Recursos de acessibilidade, navegação por teclado e modo escuro da CardTara.',
      keywords: ['acessibilidade cardtara', 'modo escuro'],
    },
    favorites: {
      title: 'Favoritos Salvos – CardTara',
      description: 'Acesse seus emojis, símbolos e nomes salvos no navegador.',
    },
    'recently-used': {
      title: 'Usados Recentemente – CardTara',
      description: 'Copie novamente seus itens recentes com um clique.',
    },
    tools: {
      title: 'Todas as 27 Ferramentas Grátis – CardTara',
      description: 'Explore as 27 ferramentas gratuitas da CardTara: emojis, limpador de alto-falante, criador de cartões, corações, travessão e grau, conversor de texto, fontes e bios.',
      keywords: [
        'ferramentas gratis copiar e colar',
        'lista de simbolos e emojis',
        'gerador de fontes e nicks',
        'conversor de maiusculas online',
      ],
    },
    search: {
      title: 'Buscar na CardTara – Emojis, Símbolos e Ferramentas',
      description: 'Pesquise emojis, símbolos, kaomoji e ferramentas na CardTara.',
    },
    faq: {
      title: 'Perguntas Frequentes (FAQ) – Ajuda e Suporte CardTara',
      description: 'Respostas sobre a CardTara: privacidade sem envio ao servidor, fontes Unicode, ejetor de água 165Hz e 27 ferramentas gratuitas.',
      keywords: ['cardtara faq', 'perguntas frequentes', 'privacidade local'],
    },
    'cookies-policy': {
      title: 'Política de Cookies e Armazenamento Local – CardTara',
      description: 'Saiba como a CardTara usa LocalStorage no navegador sem cookies invasivos. Gerencie e limpe seus dados a qualquer momento.',
      keywords: ['politica de cookies cardtara', 'privacidade localstorage'],
    },
  },
  id: {
    about: {
      title: 'Tentang CardTara – 27 Alat Teks, Simbol & Kartu Gratis',
      description: 'Kenali CardTara dari PDFTara: 27 alat gratis untuk emoji, simbol, pembersih speaker, kartu ucapan, font keren, nickname game, dan pengubah huruf tanpa daftar.',
      keywords: ['tentang cardtara', 'alat salin tempel gratis', 'utilitas unicode'],
    },
    contact: {
      title: 'Kontak CardTara – Masukan & Bantuan',
      description: 'Hubungi tim CardTara untuk saran fitur, laporan bug, atau pertanyaan umum.',
      keywords: ['kontak cardtara', 'bantuan cardtara'],
    },
    'privacy-policy': {
      title: 'Kebijakan Privasi – CardTara',
      description: 'Pelajari bagaimana CardTara menjaga privasi dengan pemrosesan browser lokal dan LocalStorage.',
      keywords: ['kebijakan privasi cardtara', 'privasi browser lokal'],
    },
    terms: {
      title: 'Ketentuan Penggunaan – CardTara',
      description: 'Tinjau ketentuan penggunaan dan panduan alat online gratis CardTara.',
      keywords: ['ketentuan penggunaan cardtara', 'aturan alat gratis'],
    },
    disclaimer: {
      title: 'Penafian – CardTara',
      description: 'Catatan penting mengenai tampilan Unicode, ketersediaan username game, dan simulator virtual.',
      keywords: ['penafian cardtara', 'kompatibilitas unicode'],
    },
    accessibility: {
      title: 'Pernyataan Aksesibilitas – CardTara',
      description: 'Dukungan navigasi keyboard, mode gelap kontras tinggi, dan aksesibilitas di CardTara.',
      keywords: ['aksesibilitas cardtara', 'mode gelap'],
    },
    favorites: {
      title: 'Favorit Tersimpan – CardTara',
      description: 'Akses emoji, simbol, dan teks favorit yang tersimpan di browser Anda.',
    },
    'recently-used': {
      title: 'Baru Saja Digunakan – CardTara',
      description: 'Salin ulang item terbaru Anda dengan cepat.',
    },
    tools: {
      title: 'Semua 27 Alat Gratis – CardTara Simbol, Emoji & Kartu',
      description: 'Jelajahi 27 alat gratis CardTara: emoji, pembersih speaker, pembuat kartu ucapan, simbol hati, em dash & derajat, pengubah huruf, teks keren, dan bio.',
      keywords: [
        'alat salin tempel gratis',
        'daftar simbol dan emoji',
        'generator font dan nickname',
        'pengubah huruf online',
      ],
    },
    search: {
      title: 'Cari di CardTara – Emoji, Simbol & Alat',
      description: 'Temukan ribuan emoji, simbol, kaomoji, dan alat di CardTara.',
    },
    faq: {
      title: 'Tanya Jawab (FAQ) – Bantuan & Dukungan CardTara',
      description: 'Jawaban lengkap seputar CardTara: privasi tanpa unggah server, font Unicode, pembersih speaker 165Hz, dan 27 alat gratis.',
      keywords: ['cardtara faq', 'pertanyaan umum', 'privasi tanpa server'],
    },
    'cookies-policy': {
      title: 'Kebijakan Cookie & Penyimpanan Lokal – CardTara',
      description: 'Pelajari cara CardTara menggunakan LocalStorage browser tanpa cookie pelacakan. Hapus data lokal Anda kapan saja.',
      keywords: ['kebijakan cookie cardtara', 'privasi localstorage'],
    },
  },
  ja: {
    about: {
      title: 'CardTaraについて – 27の無料テキスト・記号・カードツール',
      description: 'PDFTaraがお届けするCardTara：絵文字、記号、スピーカー水抜き、ファンシーフォント、ゲームネーム、デジタルカード作成など27の無料ブラウザツール。',
      keywords: ['CardTaraについて', '無料コピペツール', 'Unicode記号ツール'],
    },
    contact: {
      title: 'お問い合わせ – CardTara',
      description: '機能のリクエスト、バグ報告、フィードバックをお待ちしております。',
      keywords: ['CardTaraお問い合わせ', 'サポート'],
    },
    'privacy-policy': {
      title: 'プライバシーポリシー – CardTara',
      description: 'CardTaraがブラウザ内処理とLocalStorageでプライバシーをどのように保護しているかをご覧ください。',
      keywords: ['プライバシーポリシー', 'ブラウザセキュリティ'],
    },
    terms: {
      title: '利用規約 – CardTara',
      description: 'CardTaraの無料オンラインツールの利用規約とガイドライン。',
      keywords: ['利用規約'],
    },
    disclaimer: {
      title: '免責事項 – CardTara',
      description: 'Unicode互換性、ゲームネームの空き状況、シミュレーターに関する注意事項。',
      keywords: ['免責事項'],
    },
    accessibility: {
      title: 'アクセシビリティ方針 – CardTara',
      description: 'キーボードナビゲーション、ハイコントラストダークモードなど、すべての人に向けたアクセシビリティ機能。',
      keywords: ['アクセシビリティ'],
    },
    favorites: {
      title: '保存したお気に入り – CardTara',
      description: 'ブラウザにローカル保存された絵文字や記号にすばやくアクセス。',
    },
    'recently-used': {
      title: '最近使用した項目 – CardTara',
      description: '最近コピーした記号や文字をすばやく再利用。',
    },
    tools: {
      title: 'すべての27ツール一覧 – CardTara 絵文字・記号・カード',
      description: '絵文字、スピーカー水抜き、ハート記号、エムダッシュ、度数記号、テキスト変換、カード作成など27の無料ツール一覧。',
      keywords: ['無料ツール一覧', '記号まとめ', 'フォント変換'],
    },
    search: {
      title: 'CardTaraで検索 – 絵文字・記号・ツール',
      description: '何千もの絵文字、記号、顔文字、ツールを瞬時に検索。',
    },
    faq: {
      title: 'よくある質問（FAQ）– CardTara ヘルプ＆サポート',
      description: 'CardTaraに関するよくある質問：サーバー送信なしの完全プライバシー、Unicodeフォント、165Hzスピーカー水抜き、27の無料ツール。',
      keywords: ['CardTara FAQ', 'よくある質問', 'ブラウザ完結プライバシー'],
    },
    'cookies-policy': {
      title: 'クッキーとローカルストレージポリシー – CardTara',
      description: 'CardTaraのLocalStorage利用とトラッキングクッキー不使用の方針について。保存データはいつでも消去可能です。',
      keywords: ['クッキーポリシー', 'LocalStorageプライバシー'],
    },
  },
  zh: {
    about: {
      title: '关于 CardTara – 27 款免费文本、符号与贺卡工具',
      description: '了解 PDFTara 旗下的 CardTara：包含表情符号、扬声器清理、特殊符号、花体字、游戏昵称、数字贺卡等 27 款免注册浏览器工具。',
      keywords: ['关于CardTara', '免费复制粘贴工具', 'Unicode工具'],
    },
    contact: {
      title: '联系 CardTara – 反馈与支持',
      description: '随时向 CardTara 团队发送反馈、符号请求或错误报告。',
      keywords: ['联系CardTara', '技术支持'],
    },
    'privacy-policy': {
      title: '隐私政策 – CardTara',
      description: '了解 CardTara 如何通过本地浏览器处理和 LocalStorage 保护您的隐私。',
      keywords: ['隐私政策', '本地存储隐私'],
    },
    terms: {
      title: '使用条款 – CardTara',
      description: '查看 CardTara 免费在线工具的使用条款与指南。',
      keywords: ['使用条款'],
    },
    disclaimer: {
      title: '免责声明 – CardTara',
      description: '关于 Unicode 兼容性、游戏名称可用性以及速度模拟器的免责声明。',
      keywords: ['免责声明'],
    },
    accessibility: {
      title: '无障碍声明 – CardTara',
      description: '探索 CardTara 的无障碍功能，包括键盘导航、高对比度深色模式与屏幕阅读器标签。',
      keywords: ['无障碍'],
    },
    favorites: {
      title: '我的收藏 – CardTara',
      description: '访问您保存在本地浏览器中的表情符号、特殊符号和花体字。',
    },
    'recently-used': {
      title: '最近使用 – CardTara',
      description: '快速重新复制您最近使用过的字符和文本。',
    },
    tools: {
      title: '全部 27 款免费工具 – CardTara 符号、表情与贺卡',
      description: '浏览 CardTara 的 27 款免费实用工具：表情符号、扬声器清理、爱心符号、破折号与度数、大小写转换、花体字及贺卡制作。',
      keywords: ['免费工具大全', '符号列表', '花体字生成器'],
    },
    search: {
      title: '在 CardTara 中搜索 – 表情、符号与工具',
      description: '在 CardTara 中即时搜索成千上万的表情符号、符号、颜文字与工具。',
    },
    faq: {
      title: '常见问题解答（FAQ）– CardTara 帮助中心',
      description: '关于 CardTara 的常见问题解答：零服务器上传隐私架构、Unicode 字体、165Hz 扬声器排水与 27 款免费工具。',
      keywords: ['CardTara FAQ', '常见问题', '零服务器上传隐私'],
    },
    'cookies-policy': {
      title: 'Cookie 与本地存储政策 – CardTara',
      description: '了解 CardTara 如何使用浏览器 LocalStorage 并坚持零追踪 Cookie 原则，可随时清理本地数据。',
      keywords: ['Cookie政策', '本地存储隐私'],
    },
  },
  fr: {
    about: {
      title: 'À propos de CardTara – 27 Outils Gratuits de Texte & Symboles',
      description: 'Découvrez CardTara par PDFTara : 27 outils gratuits en ligne pour émojis, symboles, textes stylés, cartes et nettoyage de haut-parleur sans inscription.',
      keywords: ['à propos cardtara', 'outils copier coller gratuits', 'symboles unicode'],
    },
    contact: {
      title: 'Contact CardTara – Support & Suggestions',
      description: 'Envoyez vos commentaires, demandes de symboles ou signalements à l’équipe CardTara.',
      keywords: ['contact cardtara', 'support cardtara'],
    },
    'privacy-policy': {
      title: 'Politique de Confidentialité – CardTara',
      description: 'Découvrez comment CardTara protège votre vie privée avec un traitement local et LocalStorage.',
      keywords: ['politique confidentialite cardtara'],
    },
    terms: {
      title: "Conditions d'Utilisation – CardTara",
      description: 'Consultez les conditions d’utilisation des outils gratuits CardTara.',
      keywords: ['conditions utilisation cardtara'],
    },
    disclaimer: {
      title: 'Avertissement – CardTara',
      description: 'Informations sur la compatibilité Unicode, les pseudos et le simulateur virtuel.',
      keywords: ['avertissement cardtara'],
    },
    accessibility: {
      title: 'Accessibilité – CardTara',
      description: 'Navigation au clavier, mode sombre et contraste élevé sur CardTara.',
      keywords: ['accessibilite cardtara'],
    },
    favorites: {
      title: 'Favoris Enregistrés – CardTara',
      description: 'Accédez à vos émojis et symboles enregistrés localement.',
    },
    'recently-used': {
      title: 'Récemment Utilisés – CardTara',
      description: 'Recopiez rapidement vos derniers éléments utilisés.',
    },
    tools: {
      title: 'Tous les 27 Outils Gratuits – CardTara',
      description: 'Explorez les 27 outils gratuits CardTara : émojis, nettoyeur haut-parleur, cœurs, tiret cadratin, convertisseur de casse, polices et cartes.',
      keywords: ['tous les outils cardtara', 'symboles copier coller', 'generateur texte'],
    },
    search: {
      title: 'Rechercher sur CardTara – Émojis, Symboles & Outils',
      description: 'Recherchez des milliers d’émojis, symboles, kaomojis et outils instantanément.',
    },
    faq: {
      title: 'Foire Aux Questions (FAQ) – Aide CardTara',
      description: 'Toutes les réponses sur CardTara : confidentialité sans envoi serveur, polices Unicode, nettoyeur haut-parleur 165Hz et 27 outils gratuits.',
      keywords: ['cardtara faq', 'foire aux questions', 'confidentialite locale'],
    },
    'cookies-policy': {
      title: 'Politique des Cookies & Stockage Local – CardTara',
      description: 'Découvrez comment CardTara utilise LocalStorage sans cookies de suivi. Gérez et effacez vos données locales à tout moment.',
      keywords: ['politique cookies cardtara', 'confidentialite localstorage'],
    },
  },
  de: {
    about: {
      title: 'Über CardTara – 27 Kostenlose Kopier- & Text-Tools',
      description: 'Entdecken Sie CardTara von PDFTara: 27 kostenlose Browser-Tools für Emojis, Symbole, Schriften, Grußkarten und Lautsprecher-Reinigung ohne Anmeldung.',
      keywords: ['über cardtara', 'kostenlose kopier tools', 'unicode werkzeuge'],
    },
    contact: {
      title: 'Kontakt CardTara – Support & Feedback',
      description: 'Senden Sie Feedback, Symbolwünsche oder Fehlerberichte an das CardTara-Team.',
      keywords: ['kontakt cardtara', 'support cardtara'],
    },
    'privacy-policy': {
      title: 'Datenschutzerklärung – CardTara',
      description: 'Erfahren Sie, wie CardTara Ihre Privatsphäre durch lokale Browser-Verarbeitung schützt.',
      keywords: ['datenschutz cardtara'],
    },
    terms: {
      title: 'Nutzungsbedingungen – CardTara',
      description: 'Lesen Sie die Nutzungsbedingungen für die kostenlosen Tools von CardTara.',
      keywords: ['nutzungsbedingungen cardtara'],
    },
    disclaimer: {
      title: 'Haftungsausschluss – CardTara',
      description: 'Hinweise zu Unicode-Kompatibilität, Spielernamen und dem virtuellen Geschwindigkeitstest.',
      keywords: ['haftungsausschluss cardtara'],
    },
    accessibility: {
      title: 'Barrierefreiheit – CardTara',
      description: 'Tastaturnavigation, Dunkelmodus und barrierefreies Design bei CardTara.',
      keywords: ['barrierefreiheit cardtara'],
    },
    favorites: {
      title: 'Gespeicherte Favoriten – CardTara',
      description: 'Greifen Sie auf Ihre lokal gespeicherten Emojis und Symbole zu.',
    },
    'recently-used': {
      title: 'Zuletzt Verwendet – CardTara',
      description: 'Kopieren Sie kürzlich verwendete Zeichen und Texte erneut.',
    },
    tools: {
      title: 'Alle 27 Kostenlosen Tools – CardTara',
      description: 'Alle 27 kostenlosen CardTara-Tools: Emojis, Lautsprecher-Reiniger, Herz-Symbole, Geviertstrich, Groß-/Kleinschreibung und Grußkarten.',
      keywords: ['alle cardtara tools', 'symbole kopieren', 'schriftgenerator'],
    },
    search: {
      title: 'CardTara durchsuchen – Emojis, Symbole & Tools',
      description: 'Durchsuchen Sie sofort Tausende von Emojis, Symbolen, Kaomojis und Tools.',
    },
    faq: {
      title: 'Häufig gestellte Fragen (FAQ) – CardTara Hilfe',
      description: 'Antworten zu CardTara: 100% lokaler Datenschutz ohne Server-Upload, Unicode-Schriften, 165Hz Lautsprecher-Reiniger und 27 kostenlose Tools.',
      keywords: ['cardtara faq', 'häufige fragen', 'lokaler datenschutz'],
    },
    'cookies-policy': {
      title: 'Cookie- & Local-Storage-Richtlinie – CardTara',
      description: 'Erfahren Sie, wie CardTara Browser-LocalStorage ohne Tracking-Cookies nutzt und wie Sie gespeicherte Daten jederzeit löschen.',
      keywords: ['cookie richtlinie cardtara', 'localstorage datenschutz'],
    },
  },
  ar: {
    about: {
      title: 'حول CardTara – 27 أداة نسخ ونسخ نصوص مجانية',
      description: 'اكتشف CardTara من PDFTara: 27 أداة مجانية في المتصفح للرموز التعبيرية والرموز والخطوط والألقاب بدون تسجيل.',
      keywords: ['حول cardtara', 'أدوات نسخ ولصق مجانية', 'أدوات يونيكود'],
    },
    contact: {
      title: 'اتصل بـ CardTara – الدعم والتعليقات',
      description: 'أرسل التعليقات أو طلبات الرموز أو تقارير الأخطاء إلى فريق CardTara.',
      keywords: ['اتصل بـ cardtara', 'دعم cardtara'],
    },
    'privacy-policy': {
      title: 'سياسة الخصوصية – CardTara',
      description: 'تعرف على كيفية حماية CardTara لخصوصيتك من خلال المعالجة المحلية في المتصفح.',
      keywords: ['سياسة خصوصية cardtara', 'خصوصية localstorage'],
    },
    terms: {
      title: 'شروط الاستخدام – CardTara',
      description: 'راجع شروط الاستخدام لأدوات CardTara المجانية على الإنترنت.',
      keywords: ['شروط استخدام cardtara'],
    },
    disclaimer: {
      title: 'إخلاء المسؤولية – CardTara',
      description: 'ملاحظات حول توافق يونيكود وتوفر الأسماء والمحاكاة الافتراضية.',
      keywords: ['إخلاء مسؤولية cardtara'],
    },
    accessibility: {
      title: 'بيان سهولة الوصول – CardTara',
      description: 'استكشف ميزات سهولة الوصول في CardTara بما في ذلك التنقل بلوحة المفاتيح والوضع الداكن.',
      keywords: ['سهولة وصول cardtara', 'وضع داكن'],
    },
    favorites: {
      title: 'المفضلة المحفوظة – CardTara',
      description: 'الوصول إلى الرموز التعبيرية والرموز والأسماء المحفوظة محلياً.',
    },
    'recently-used': {
      title: 'العناصر المستخدمة مؤخراً – CardTara',
      description: 'إعادة نسخ الرموز والرموز التعبيرية التي نسختها مؤخراً.',
    },
    tools: {
      title: 'جميع الأدوات الـ 27 المجانية – CardTara',
      description: 'تصفح جميع أدوات CardTara الـ 27 المجانية: الرموز التعبيرية، منظف السماعات، صانع البطاقات، ومحول الحالة والفتوحات.',
      keywords: ['أدوات cardtara المجانية', 'قائمة الرموز والتعبير', 'مولد الخطوط والألقاب'],
    },
    search: {
      title: 'بحث في CardTara – الرموز التعبيرية والأدوات',
      description: 'ابحث في الآلاف من الرموز التعبيرية والرموز وأحرف يونيكود والأدوات.',
    },
    faq: {
      title: 'الأسئلة الشائعة (FAQ) – مركز مساعدة CardTara',
      description: 'إجابات لجميع الأسئلة حول CardTara: خصوصية عدم الرفع للخادم، خطوط يونيكود، منظف السماعات 165 هرتز، و27 أداة مجانية.',
      keywords: ['الأسئلة الشائعة cardtara', 'مساعدة cardtara', 'خصوصية المتصفح'],
    },
    'cookies-policy': {
      title: 'سياسة ملفات تعريف الارتباط والتخزين المحلي – CardTara',
      description: 'تعرف على كيفية استخدام CardTara للتخزين المحلي بدون ملفات تتبع، مع إمكانية مسح بياناتك في أي وقت.',
      keywords: ['سياسة الكوكيز cardtara', 'خصوصية التخزين المحلي'],
    },
  },
  it: {
    about: {
      title: 'Informazioni su CardTara – 27 Strumenti Gratuiti',
      description: 'Scopri CardTara di PDFTara: 27 strumenti gratuiti basati su browser per emoji, simboli, font, nickname e utilità di testo senza registrazione.',
      keywords: ['informazioni cardtara', 'strumenti copia incolla gratis', 'utilità unicode'],
    },
    contact: {
      title: 'Contatta CardTara – Supporto e Feedback',
      description: 'Invia feedback, richieste di simboli o segnalazioni di bug al team di CardTara.',
      keywords: ['contatta cardtara', 'supporto cardtara'],
    },
    'privacy-policy': {
      title: 'Informativa sulla Privacy – CardTara',
      description: 'Scopri come CardTara protegge la tua privacy con elaborazione locale nel browser.',
      keywords: ['privacy cardtara', 'localstorage privacy'],
    },
    terms: {
      title: 'Termini di Utilizzo – CardTara',
      description: 'Verifica le condizioni d’uso e le linee guida per gli strumenti gratuiti di CardTara.',
      keywords: ['termini utilizzo cardtara'],
    },
    disclaimer: {
      title: 'Disclaimer – CardTara',
      description: 'Note importanti sulla compatibilità Unicode e disponibilità dei nomi.',
      keywords: ['disclaimer cardtara', 'compatibilità unicode'],
    },
    accessibility: {
      title: 'Accessibilità – CardTara',
      description: 'Esplorare le funzionalità di accessibilità di CardTara, tra cui navigazione da tastiera e modalità scura.',
      keywords: ['accessibilità cardtara', 'modalità scura'],
    },
    favorites: {
      title: 'Preferiti Salvati – CardTara',
      description: 'Accedi ai tuoi emoji, simboli e nomi salvati localmente.',
    },
    'recently-used': {
      title: 'Usati di Recente – CardTara',
      description: 'Ricopia rapidamente emoji, simboli e testo utilizzati di recente.',
    },
    tools: {
      title: 'Tutti i 27 Strumenti Gratuiti – CardTara',
      description: 'Sfoglia tutti i 27 strumenti gratuiti di CardTara: Emoji, pulitore altoparlante, biglietti d’auguri, simboli cuore e convertitore di maiuscole.',
      keywords: ['strumenti cardtara gratis', 'lista simboli emoji', 'generatore font nicks'],
    },
    search: {
      title: 'Cerca su CardTara – Emoji, Simboli e Strumenti',
      description: 'Cerca tra migliaia di emoji, simboli, caratteri Unicode e strumenti.',
    },
    faq: {
      title: 'Domande Frequenti (FAQ) – Supporto CardTara',
      description: 'Risposte alle domande frequenti su CardTara: privacy senza caricamento su server, font Unicode, pulitore altoparlanti 165Hz e 27 strumenti gratuiti.',
      keywords: ['cardtara faq', 'domande frequenti', 'privacy senza server'],
    },
    'cookies-policy': {
      title: 'Informativa sui Cookie e Archiviazione Locale – CardTara',
      description: 'Scopri come CardTara utilizza LocalStorage nel browser senza cookie di tracciamento. Cancella i tuoi dati locali in qualsiasi momento.',
      keywords: ['informativa cookie cardtara', 'privacy localstorage'],
    },
  },
  ru: {
    about: {
      title: 'О CardTara – 27 Бесплатных Инструмента Копирования',
      description: 'Узнайте о CardTara от PDFTara: 27 бесплатных браузерных инструмента для эмодзи, символов, шрифтов и никнеймов без регистрации.',
      keywords: ['о cardtara', 'бесплатные инструменты копирования', 'unicode инструменты'],
    },
    contact: {
      title: 'Контакты CardTara – Поддержка и Отзывы',
      description: 'Отправляйте отзывы, запросы символов или сообщения об ошибках команде CardTara.',
      keywords: ['контакты cardtara', 'поддержка cardtara'],
    },
    'privacy-policy': {
      title: 'Политика Конфиденциальности – CardTara',
      description: 'Узнайте, как CardTara защищает вашу конфиденциальность с помощью локальной обработки.',
      keywords: ['политика конфиденциальности cardtara', 'localstorage'],
    },
    terms: {
      title: 'Условия Использования – CardTara',
      description: 'Ознакомьтесь с правилами допустимого использования бесплатных утилит CardTara.',
      keywords: ['условия использования cardtara'],
    },
    disclaimer: {
      title: 'Отказ от Ответственности – CardTara',
      description: 'Примечания относительно совместимости Unicode, имен в играх и симулятора.',
      keywords: ['отказ от ответственности cardtara'],
    },
    accessibility: {
      title: 'Доступность – CardTara',
      description: 'Функции доступности CardTara, включая навигацию с клавиатуры и темную тему.',
      keywords: ['доступность cardtara', 'темная тема'],
    },
    favorites: {
      title: 'Сохраненное Избранное – CardTara',
      description: 'Получите доступ к сохраненным эмодзи, символам и именам.',
    },
    'recently-used': {
      title: 'Недавно Использованные – CardTara',
      description: 'Быстрое повторное копирование эмодзи, символов и текста.',
    },
    tools: {
      title: 'Все 27 Бесплатных Инструмента – CardTara',
      description: 'Просмотрите все 27 бесплатных инструмента CardTara: эмодзи, очиститель динамика, открытки, символы сердца и конвертер регистра.',
      keywords: ['инструменты cardtara', 'список символов эмодзи', 'генератор шрифтов'],
    },
    search: {
      title: 'Поиск по CardTara – Эмодзи, Символы и Инструменты',
      description: 'Ищите тысячи эмодзи, символов, знаков Unicode и инструментов.',
    },
    faq: {
      title: 'Частые вопросы (FAQ) – Помощь CardTara',
      description: 'Ответы на популярные вопросы о CardTara: 100% локальная обработка без загрузки на сервер, шрифты Unicode, очистка динамика 165 Гц и 27 инструмента.',
      keywords: ['cardtara faq', 'частые вопросы', 'приватность без сервера'],
    },
    'cookies-policy': {
      title: 'Политика файлов cookie и локального хранилища – CardTara',
      description: 'Узнайте, как CardTara использует браузерное LocalStorage без отслеживающих cookie. Очистите локальные данные в любой момент.',
      keywords: ['политика cookie cardtara', 'приватность localstorage'],
    },
  },
};

const HOME_KEYWORDS_BY_LANG: Partial<Record<Language, string[]>> = {
  en: [
    'free copy paste symbols',
    'emoji copy and paste',
    'fancy text generator free',
    'em dash copy paste',
    'degree symbol copy paste',
    'trademark copyright symbol',
    'case converter online free',
    'heart symbols copy paste',
    'kaomoji copy paste',
    'gaming nickname generator',
    'invisible text copy paste',
    'instagram bio maker',
  ],
  hi: [
    'इमोजी कॉपी पेस्ट मुफ्त',
    'फैंसी टेक्स्ट जनरेटर',
    'हार्ट सिंबल कॉपी पेस्ट',
    'एम डैश डिग्री सिंबल कॉपी',
    'टेक्स्ट केस कन्वर्टर हिंदी',
    'गेमिंग निकनेम जनरेटर Free Fire BGMI',
    'इनविजिबल टेक्स्ट कॉपी',
    'इंस्टाग्राम बायो मेकर',
    'काओमोजी कॉपी पेस्ट',
    'copy paste symbols free',
  ],
  es: [
    'copiar y pegar simbolos gratis',
    'emojis para copiar y pegar',
    'generador de texto elegante',
    'raya em dash grado simbolo copiar',
    'conversor de mayusculas y minusculas',
    'simbolos de corazon copiar',
    'apodos para juegos free fire',
    'texto invisible copiar y pegar',
    'creador de bio instagram',
    'kaomoji copiar y pegar',
  ],
  pt: [
    'simbolos para copiar e colar gratis',
    'emojis para copiar e colar',
    'gerador de texto estiloso',
    'travessao grau marca registrada copiar',
    'conversor de maiusculas e minusculas',
    'simbolos de coracao copiar',
    'gerador de nicks free fire roblox',
    'texto invisivel copiar e colar',
    'criador de bio instagram',
    'kaomoji copiar e colar',
  ],
  id: [
    'salin tempel simbol gratis',
    'emoji salin dan tempel',
    'generator teks keren font unicode',
    'simbol em dash derajat merek dagang',
    'pengubah huruf besar kecil online',
    'simbol hati estetik salin tempel',
    'generator nickname game free fire ml',
    'teks kosong tak terlihat salin',
    'pembuat bio instagram keren',
    'kaomoji jepang salin tempel',
  ],
  ja: [
    '記号 コピペ 無料',
    '絵文字 コピペ',
    'おしゃれな文字 ジェネレーター',
    'エムダッシュ 度数記号 コピー',
    '大文字小文字 変換 ツール',
    'ハート 記号 コピペ',
    'ゲーム ニックネーム 作成',
    '空白文字 コピペ',
    'インスタ bio 作成',
    '顔文字 コピペ',
  ],
  zh: [
    '特殊符号 复制粘贴 免费',
    '表情符号 复制',
    '花体字 生成器',
    '破折号 度数符号 复制',
    '大小写转换 在线',
    '爱心符号 复制粘贴',
    '游戏昵称生成器',
    '隐形空白字符 复制',
    'Instagram 简介制作器',
    '颜文字 复制粘贴',
  ],
  fr: [
    'symboles copier coller gratuit',
    'émojis copier coller',
    'générateur de texte stylé',
    'tiret cadratin symbole degré',
    'convertisseur majuscule minuscule',
    'nettoyeur haut parleur eau',
    'symboles cœur copier',
    'pseudo gaming free fire',
  ],
  de: [
    'symbole kopieren und einfügen kostenlos',
    'emojis kopieren',
    'schöner text generator',
    'geviertstrich grad zeichen kopieren',
    'groß kleinschreibung konverter',
    'lautsprecher reiniger wasser auswerfen',
    'herz symbole kopieren',
    'gaming spitznamen generator',
  ],
  ar: [
    'رموز نسخ ولصق مجانية',
    'نسخ ولصق الرموز التعبيرية',
    'مولد النصوص المزخرفة مجاناً',
    'نسخ شرطة em dash',
    'نسخ رمز الدرجة',
    'رمز العلامة التجارية وحقوق النشر',
    'محول حالة النصوص مجاناً',
    'نسخ رموز القلب',
    'نسخ كاواموجي',
    'مولد ألقاب الألعاب',
    'نسخ النص غير المرئي',
    'صانع السيرة الذاتية لانستغرام',
  ],
  it: [
    'simboli copia incolla gratis',
    'emoji copia e incolla',
    'generatore di testo elegante gratis',
    'trattino em dash copia',
    'simbolo grado copia',
    'simbolo marchio copyright',
    'convertitore maiuscole minuscole online',
    'simboli cuore copia e incolla',
    'kaomoji copia e incolla',
    'generatore nickname gaming',
    'testo invisibile copia incolla',
    'creatore bio instagram',
  ],
  ru: [
    'бесплатные символы копировать вставить',
    'эмодзи копировать и вставить',
    'генератор красивого текста бесплатно',
    'копировать тире em dash',
    'символ градуса копировать',
    'знак авторского права товарный знак',
    'конвертер регистра онлайн бесплатно',
    'символы сердечка копировать вставить',
    'каомодзи копировать вставить',
    'генератор никнеймов для игр',
    'невидимый текст копировать вставить',
    'создатель био инстаграм',
  ],
};

const TOOL_KEYWORDS_BY_LANG: Partial<Record<Language, Partial<Record<ToolSlug, string[]>>>> = {
  en: {
    'heart-symbols': ['heart symbols copy paste', 'aesthetic hearts', 'cute heart emoji', 'outline heart symbol', 'free heart symbols'],
    emojis: ['emoji copy and paste', 'free emoji picker', 'trending emojis', 'unicode emoji list', 'copy emojis online'],
    'aesthetic-symbols': ['aesthetic symbols copy paste', 'sparkle symbols', 'cute text dividers', 'star symbols for bio'],
    'keyboard-symbols': ['em dash copy paste', 'degree symbol copy paste', 'trademark symbol copy', 'copyright symbol', 'pound sign copy', 'fractions copy paste'],
    'fancy-text': ['fancy text generator free', 'unicode font generator', 'stylish text copy paste', 'instagram font generator'],
    'case-converter': ['case converter online free', 'title case converter', 'sentence case converter', 'uppercase to lowercase', 'remove extra spaces'],
    'gaming-nicknames': ['gaming nickname generator free', 'free fire stylish name', 'bgmi name symbols', 'pubg stylish nickname', 'valorant name generator'],
    kaomoji: ['kaomoji copy paste', 'japanese emoticons', 'shrug kaomoji', 'cute text faces'],
    'invisible-text': ['invisible text copy paste', 'blank space unicode', 'u+3164 invisible character', 'empty text generator'],
    'arrows-signs': ['arrow symbols copy paste', 'checkmark symbol copy', 'pointer arrow unicode', 'tick mark copy'],
    'unicode-symbols': ['unicode symbols copy paste', 'html entities lookup', 'math unicode symbols', 'zodiac chess music symbols'],
    'instagram-bio-maker': ['instagram bio maker free', 'stylish ig bio templates', 'aesthetic bio generator', '150 char bio counter'],
    'greeting-card-maker': ['free online greeting card maker', 'happy new year 2027 card maker', 'black friday digital card', 'animated birthday surprise card', 'shareable greeting link', 'download greeting card png'],
    'discord-name-generator': ['discord name generator', 'aesthetic discord display name', 'discord server symbols'],
    'roblox-nickname-generator': ['roblox nickname generator', 'roblox display name ideas', 'cute roblox usernames'],
    'car-speed-test': ['virtual car speed test', 'online speedometer simulator', '0-100 speed simulator', 'reaction speed test'],
    'speaker-cleaner': ['speaker cleaner online', 'fix my speakers', 'water eject sound 165hz', 'remove water from phone speaker', 'speaker dust cleaner'],
    'ai-privacy-scrubber': ['ai prompt privacy scrubber', 'pii redactor online', 'anonymize text for chatgpt', 'redact ssn email offline', 'strip api keys from prompt', 'remove hidden characters text'],
    'discord-timestamp-generator': ['discord timestamp generator', 'discord countdown maker', 'unix timestamp discord', 'hammer time discord', 'est pst to discord timestamp', 'discord spoiler message builder'],
    'linkedin-x-formatter': ['linkedin text formatter', 'linkedin bold italic text', 'linkedin see more preview 210', 'twitter x post formatter', 'linkedin blank line spacer', 'unicode social post formatter'],
    'email-signature-generator': ['free email signature generator', 'email signature no watermark', 'gmail html signature maker', 'outlook signature generator free', 'apple mail signature creator'],
    'mic-webcam-tester': ['webcam and mic tester online', 'pre call zoom camera test', 'microphone test live db', 'google meet mic check', 'microsoft teams camera test', 'free webcam resolution check'],
    'dead-pixel-screen-test': ['dead pixel test online', 'backlight bleed test', 'ips glow checker', 'monitor refresh rate hz test', 'stuck pixel screen test', 'laptop display check'],
    'keyboard-tester': ['online keyboard tester', 'keyboard ghosting nkro test', 'mechanical key chatter test', 'mac keyboard key checker', 'test stuck laptop keys online'],
    'digital-coloring-book': [
      'free online coloring studio no login',
      'stay inside lines online coloring app',
      'mandala symmetry coloring online free',
      'convert photo to coloring page in browser',
      'printable svg coloring sheets a4 pdf',
      'cute kawaii and space coloring pages online',
      '120 color palette digital coloring book',
    ],
    'teacher-worksheet-maker': [
      'free math worksheet generator with answer key pdf',
      'custom name tracing worksheet generator printable',
      'cursive handwriting practice sheet generator a4',
      'printable word search and maze maker for teachers',
      'hindi varnamala matra practice worksheet pdf',
      'kids 4x4 sudoku and analog clock worksheet generator',
      'multi page printable homework packet pdf no watermark',
    ],
    'dragon-name-generator': ['dragon name generator', 'fantasy dragon names', 'dnd dragon name maker', 'fire ice dragon names'],
    'random-state-generator': ['random state generator', 'random us state picker', '50 states generator', 'us state capital quiz'],
    'warriors-name-generator': ['warriors name generator', 'warrior cats clan name generator', 'thunderclan riverclan names', 'rpg warrior names'],
    'random-object-generator': ['random object generator', 'random thing generator', 'pictionary object prompts', 'drawing object ideas'],
    'random-pokemon-generator': ['random pokemon generator', 'pokemon team randomizer', 'gen 1 to 9 pokemon picker', 'nuzlocke team generator'],
    'random-birthday-generator': ['random birthday generator', 'random birth date generator', 'character birthday zodiac', 'random dob generator'],
    'random-celebrity-generator': ['random celebrity generator', 'famous person generator', 'celebrity charades picker', 'random actor athlete'],
    'horse-name-generator': ['horse name generator', 'racehorse name maker', 'western horse names', 'cute pony name generator'],
    'height-comparison': [
      'height comparison',
      'visual height comparison chart',
      'compare heights online',
      'couple height difference chart',
      'feet and inches to cm height chart',
      'tall comparison tool free',
    ],
    'bold-text-generator': [
      'bold text generator',
      'bold text generator copy and paste',
      'italic text generator',
      'hindi bold text generator',
      'urdu bold text generator',
      'arabic bold text generator',
      'bold text generator linkedin',
      'bold text generator instagram',
      'bold text font',
      'bold text',
      'text generator',
      'font generator',
      'fancy text generator',
      'yaytext alternative',
    ],
  },
  hi: {
    'heart-symbols': ['हार्ट सिंबल कॉपी पेस्ट', 'दिल का इमोजी', 'सफेद काला टूटा दिल सिंबल', 'heart symbols copy paste'],
    emojis: ['इमोजी कॉपी पेस्ट', 'मुफ्त इमोजी पिकर', 'ट्रेंडिंग इमोजी', 'emoji copy and paste hindi'],
    'aesthetic-symbols': ['एस्थेटिक सिंबल कॉपी पेस्ट', 'तारे चांद फूल सिंबल', 'बायो डिवाइडर सिंबल', 'aesthetic symbols'],
    'keyboard-symbols': ['एम डैश सिंबल कॉपी', 'डिग्री चिह्न कॉपी पेस्ट', 'ट्रेडमार्क कॉपीराइट सिंबल', 'पाउंड यूरो रुपया चिह्न', 'em dash degree symbol'],
    'fancy-text': ['फैंसी टेक्स्ट जनरेटर हिंदी', 'स्टाइलिश नाम फॉन्ट कॉपी', 'इंस्टाग्राम फॉन्ट', 'fancy text generator'],
    'case-converter': ['टेक्स्ट केस कन्वर्टर', 'बड़े से छोटे अक्षर बदलें', 'टाइटल केस सेंटेंस केस', 'अतिरिक्त स्पेस हटाएं', 'case converter'],
    'gaming-nicknames': ['गेमिंग निकनेम जनरेटर', 'फ्री फायर स्टाइलिश नाम', 'BGMI PUBG नाम सिंबल', 'gaming nickname generator'],
    kaomoji: ['काओमोजी कॉपी पेस्ट', 'जापानी टेक्स्ट इमोजी', 'क्यूट फेस सिंबल', 'kaomoji copy paste'],
    'invisible-text': ['इनविजिबल टेक्स्ट कॉपी पेस्ट', 'खाली स्पेस कॉपी', 'ब्लैंक नाम फ्री फायर', 'invisible text unicode'],
    'arrows-signs': ['तीर का निशान कॉपी पेस्ट', 'राइट टिक चेक मार्क सिंबल', 'arrow symbols copy paste'],
    'unicode-symbols': ['यूनिकोड सिंबल लिस्ट', 'गणित मुद्रा राशि चिह्न', 'HTML एंटिटी कोड', 'unicode symbols'],
    'instagram-bio-maker': ['इंस्टाग्राम बायो मेकर', 'स्टाइलिश बायो हिंदी', '150 अक्षर बायो टेम्पलेट', 'instagram bio maker'],
    'greeting-card-maker': ['मुफ्त ग्रीटिंग कार्ड मेकर', 'नया साल 2027 कार्ड', 'दिवाली जन्मदिन कार्ड मेकर', 'online surprise card link'],
    'discord-name-generator': ['डिस्कॉर्ड नेम जनरेटर', 'स्टाइलिश डिस्कॉर्ड डिस्प्ले नाम', 'discord name generator'],
    'roblox-nickname-generator': ['रोब्लॉक्स निकनेम जनरेटर', 'रोब्लॉक्स कूल नाम आइडियाज', 'roblox nickname ideas'],
    'car-speed-test': ['वर्चुअल कार स्पीड टेस्ट', 'स्पीडोमीटर सिम्युलेटर गेम', '0-100 स्पीड टेस्ट', 'car speed simulator'],
    'speaker-cleaner': ['स्पीकर क्लीनर ऑनलाइन', 'फोन स्पीकर से पानी निकालें', '165hz साउंड टेस्ट', 'water eject speaker cleaner'],
    'ai-privacy-scrubber': ['एआई प्राइवेसी स्क्रबर', 'पीआईआई रिडैक्टर', 'चैटजीपीटी प्राइवेसी टूल', 'ai prompt privacy scrubber'],
    'discord-timestamp-generator': ['डिस्कॉर्ड टाइमस्टैम्प जेनरेटर', 'डिस्कॉर्ड काउंटडाउन', 'यूनिक्स टाइमस्टैम्प', 'discord timestamp generator'],
    'linkedin-x-formatter': ['लिंक्डइन टेक्स्ट फॉर्मेटर', 'बोल्ड इटैलिक पोस्ट मेकर', 'सी मोर प्रीव्यू', 'linkedin formatter'],
    'email-signature-generator': ['फ्री ईमेल सिग्नेचर जेनरेटर', 'जीमेल आउटलुक सिग्नेचर', 'बिना वॉटरमार्क सिग्नेचर', 'email signature maker'],
    'mic-webcam-tester': ['माइक और वेबकैम टेस्टर', 'ज़ूम कैमरा माइक चेक', 'ऑनलाइन माइक टेस्ट', 'mic webcam tester'],
    'dead-pixel-screen-test': ['डेड पिक्सल स्क्रीन टेस्ट', 'मॉनिटर रिफ्रेश रेट टेस्ट', 'बैकलाइट ब्लीड टेस्ट', 'dead pixel test'],
    'keyboard-tester': ['कीबोर्ड टेस्टर ऑनलाइन', 'एनकेआरओ घोस्टिंग टेस्ट', 'की चैटर चेक', 'keyboard tester online'],
    'digital-coloring-book': [
      'फोटो को कलरिंग पेज बनाएं',
      'मुफ्त ऑनलाइन कलरिंग बुक हिंदी',
      'हाथ से ड्रॉ और कलर करने वाला टूल',
      'बच्चों के लिए प्रिंट कलरिंग पीडीएफ',
    ],
    'teacher-worksheet-maker': [
      'फ्री वर्कशीट मेकर हिंदी इंग्लिश मैथ्स',
      'बच्चों के नाम ट्रेसिंग वर्कशीट पीडीएफ',
      'हिंदी स्वर व्यंजन मात्रा अभ्यास वर्कशीट',
      'गणित वर्कशीट उत्तर कुंजी सहित पीडीएफ',
    ],
    'dragon-name-generator': ['ड्रैगन नेम जेनरेटर', 'फैंटेसी ड्रैगन नाम', 'dragon name generator'],
    'random-state-generator': ['रैंडम यूएस स्टेट जेनरेटर', 'अमेरिकी राज्य पिकर', 'random state generator'],
    'warriors-name-generator': ['वॉरियर्स नेम जेनरेटर', 'क्लैन और योद्धा नाम', 'warriors name generator'],
    'random-object-generator': ['रैंडम ऑब्जेक्ट जेनरेटर', 'ड्राइंग पिक्शनरी ऑब्जेक्ट', 'random object generator'],
    'random-pokemon-generator': ['रैंडम पोकेमॉन जेनरेटर', 'पोकेमॉन टीम बिल्डर', 'random pokemon generator'],
    'random-birthday-generator': ['रैंडम बर्थडे जेनरेटर', 'जन्मतिथि और राशि पिकर', 'random birthday generator'],
    'random-celebrity-generator': ['रैंडम सेलिब्रिटी जेनरेटर', 'प्रसिद्ध व्यक्ति पिकर', 'random celebrity generator'],
    'horse-name-generator': ['हॉर्स नेम जेनरेटर', 'घोड़े और रेसहॉर्स के नाम', 'horse name generator'],
    'height-comparison': ['हाइट कंपैरिजन टूल', 'लंबाई तुलना चार्ट', 'फीट इंच सेंटीमीटर हाइट चार्ट', 'height comparison'],
    'bold-text-generator': [
      'बोल्ड टेक्स्ट जेनरेटर',
      'hindi bold text generator',
      'bold text generator copy and paste',
      'italic text generator',
      'urdu bold text generator',
      'bold text generator instagram',
      'bold text generator linkedin',
      'फैंसी टेक्स्ट जेनरेटर हिंदी',
    ],
  },
  es: {
    'heart-symbols': ['simbolos de corazon copiar y pegar', 'corazones aesthetic', 'corazon negro blanco roto', 'heart symbols'],
    emojis: ['copiar y pegar emojis gratis', 'buscador de emojis', 'lista de emojis unicode', 'emoji copy paste'],
    'aesthetic-symbols': ['simbolos aesthetic copiar y pegar', 'estrellas brillos separadores', 'decoracion de texto'],
    'keyboard-symbols': ['copiar raya em dash', 'simbolo de grado copiar', 'marca registrada copyright', 'simbolos de moneda y fracciones'],
    'fancy-text': ['generador de texto elegante gratis', 'fuentes unicode para instagram', 'letras bonitas copiar y pegar'],
    'case-converter': ['conversor de mayusculas y minusculas gratis', 'convertir texto a titulo', 'quitar espacios extra'],
    'gaming-nicknames': ['generador de apodos gaming gratis', 'nombres para free fire pubg', 'nicks con simbolos'],
    kaomoji: ['kaomoji copiar y pegar', 'emoticonos japoneses', 'caritas de texto lindas'],
    'invisible-text': ['texto invisible copiar y pegar', 'espacio en blanco unicode', 'caracter invisible free fire'],
    'arrows-signs': ['flechas para copiar y pegar', 'simbolo check visto bueno', 'signos y flechas unicode'],
    'unicode-symbols': ['simbolos unicode copiar y pegar', 'entidades html', 'simbolos matematicos musica zodiaco'],
    'instagram-bio-maker': ['creador de bio para instagram gratis', 'plantillas bio aesthetic', 'contador 150 caracteres'],
    'greeting-card-maker': ['crear tarjetas digitales gratis', 'tarjetas ano nuevo 2027', 'tarjeta animada cumpleanos', 'tarjeta black friday'],
    'discord-name-generator': ['generador de nombres para discord', 'nicks aesthetic discord'],
    'roblox-nickname-generator': ['generador de apodos para roblox', 'ideas nombres cortos roblox'],
    'car-speed-test': ['test de velocidad virtual', 'simulador de velocimetro online', 'prueba reaccion 0-100'],
    'speaker-cleaner': ['limpiador de altavoces online', 'expulsar agua altavoz movil', 'sonido 165hz'],
    'ai-privacy-scrubber': ['anonimizador de texto ia', 'limpiador privacidad chatgpt', 'ocultar datos personales pii'],
    'discord-timestamp-generator': ['generador timestamp discord', 'cuenta regresiva discord', 'codigo unix discord'],
    'linkedin-x-formatter': ['formateador texto linkedin', 'negrita cursiva linkedin', 'vista previa ver mas linkedin'],
    'email-signature-generator': ['generador firma correo gratis', 'firma html gmail outlook sin marca'],
    'mic-webcam-tester': ['probar microfono y camara online', 'test webcam zoom meet gratis'],
    'dead-pixel-screen-test': ['test pixeles muertos pantalla', 'comprobar fugas luz monitor hz'],
    'keyboard-tester': ['probador de teclado online', 'test teclas atascadas nkro ghosting'],
    'digital-coloring-book': [
      'libro para colorear online gratis sin registro',
      'convertir foto en dibujo para colorear',
      'colorear con pincel y relleno gratis',
      'descargar paginas para colorear a4 pdf',
    ],
    'teacher-worksheet-maker': [
      'generador de fichas matematicas con respuestas pdf',
      'generador caligrafia nombre personalizado imprimir',
      'crear sopa de letras y laberintos escolares gratis',
      'fichas educativas a4 y carta para maestros sin marca',
    ],
    'dragon-name-generator': ['generador de nombres de dragones', 'nombres de dragones fantásticos'],
    'random-state-generator': ['generador de estados aleatorios', 'estados de estados unidos al azar'],
    'warriors-name-generator': ['generador de nombres de guerreros', 'nombres clanes gatos guerreros'],
    'random-object-generator': ['generador de objetos aleatorios', 'objetos para dibujar pictionary'],
    'random-pokemon-generator': ['generador de pokemon aleatorio', 'equipo pokemon al azar'],
    'random-birthday-generator': ['generador de cumpleaños aleatorio', 'fecha de nacimiento al azar'],
    'random-celebrity-generator': ['generador de celebridades aleatorio', 'famosos al azar'],
    'horse-name-generator': ['generador de nombres de caballos', 'nombres de caballos y ponis'],
    'height-comparison': ['comparador de estaturas online', 'comparar alturas pies y cm', 'height comparison'],
    'bold-text-generator': [
      'generador de texto en negrita',
      'bold text generator copy and paste',
      'generador de texto en cursiva',
      'texto en negrita para linkedin e instagram',
      'generador de fuentes y letras bonitas',
    ],
  },
  pt: {
    'heart-symbols': ['simbolos de coracao copiar e colar', 'coracoes aesthetic', 'coracao preto branco partido', 'heart symbols'],
    emojis: ['copiar e colar emojis gratis', 'buscador de emojis', 'lista emojis unicode', 'emoji copy paste'],
    'aesthetic-symbols': ['simbolos aesthetic copiar e colar', 'estrelas flores divisores', 'simbolos para bio'],
    'keyboard-symbols': ['copiar travessao em dash', 'simbolo de grau copiar', 'marca registrada copyright', 'moedas e fracoes copiar'],
    'fancy-text': ['gerador de texto estiloso gratis', 'fontes unicode instagram', 'letras diferentes copiar e colar'],
    'case-converter': ['conversor de maiusculas e minusculas gratis', 'converter texto titulo', 'remover espacos extras'],
    'gaming-nicknames': ['gerador de nicks para jogos gratis', 'nomes free fire pubg', 'apelidos com simbolos'],
    kaomoji: ['kaomoji copiar e colar', 'emoticons japoneses', 'carinhas de texto fofas'],
    'invisible-text': ['texto invisivel copiar e colar', 'espaco invisivel unicode', 'nick invisivel free fire'],
    'arrows-signs': ['setas para copiar e colar', 'simbolo de certo check', 'setas e sinais unicode'],
    'unicode-symbols': ['simbolos unicode copiar e colar', 'entidades html', 'simbolos matematicos musica'],
    'instagram-bio-maker': ['criador de bio para instagram gratis', 'modelos bio aesthetic', 'contador 150 caracteres'],
    'greeting-card-maker': ['criador de cartoes virtuais gratis', 'cartao ano novo 2027', 'cartao animado aniversario', 'cartao black friday'],
    'discord-name-generator': ['gerador de nomes para discord', 'nicks aesthetic discord'],
    'roblox-nickname-generator': ['gerador de apelidos para roblox', 'ideias nomes curtos roblox'],
    'car-speed-test': ['teste de velocidade virtual', 'simulador de velocimetro online', 'desafio 0-100 navegador'],
    'speaker-cleaner': ['limpar alto falante celular', 'ejetar agua som 165hz'],
    'ai-privacy-scrubber': ['anonimizador texto ia chatgpt', 'ocultar dados pessoais pii online'],
    'discord-timestamp-generator': ['gerador timestamp discord', 'contagem regressiva discord unix'],
    'linkedin-x-formatter': ['formatador texto linkedin negrito', 'previa ver mais linkedin x'],
    'email-signature-generator': ['gerador assinatura email gratis', 'assinatura html gmail outlook sem marca'],
    'mic-webcam-tester': ['testar microfone e webcam online', 'teste camera zoom meet gratis'],
    'dead-pixel-screen-test': ['teste pixel morto tela monitor', 'teste vazamento luz hz'],
    'keyboard-tester': ['testador de teclado online', 'teste teclas presas nkro ghosting'],
    'digital-coloring-book': [
      'livro de colorir online gratis sem cadastro',
      'converter foto em desenho para colorir',
      'pintar desenho online com pincel',
      'baixar pagina para colorir a4 pdf',
    ],
    'teacher-worksheet-maker': [
      'gerador de atividades matematica com gabarito pdf',
      'gerador de caligrafia nome pontilhado imprimir',
      'criar caca palavras e labirinto escolar gratis',
      'folhas de exercicios professores a4 sem marca',
    ],
    'dragon-name-generator': ['gerador de nomes de dragões', 'nomes de dragão fantasia'],
    'random-state-generator': ['gerador de estados aleatórios eua', 'sortear estado americano'],
    'warriors-name-generator': ['gerador de nomes de guerreiros', 'nomes de clãs guerreiros'],
    'random-object-generator': ['gerador de objetos aleatórios', 'objetos para desenhar'],
    'random-pokemon-generator': ['gerador de pokemon aleatório', 'equipe pokemon aleatória'],
    'random-birthday-generator': ['gerador de aniversário aleatório', 'data de nascimento aleatória'],
    'random-celebrity-generator': ['gerador de celebridades aleatório', 'famosos aleatórios'],
    'horse-name-generator': ['gerador de nomes de cavalos', 'nomes para cavalos e pôneis'],
    'height-comparison': ['comparador de altura online', 'comparar estaturas pes e cm', 'height comparison'],
    'bold-text-generator': [
      'gerador de texto em negrito copiar e colar',
      'gerador de texto em italico',
      'texto em negrito linkedin instagram',
      'gerador de fontes e letras estilosas',
    ],
  },
  id: {
    'heart-symbols': ['simbol hati salin dan tempel', 'simbol cinta estetik', 'hati hitam putih patah', 'heart symbols'],
    emojis: ['salin dan tempel emoji gratis', 'pencari emoji online', 'daftar emoji unicode'],
    'aesthetic-symbols': ['simbol estetik salin tempel', 'simbol bintang bunga pembatas', 'hiasan bio tiktok ig'],
    'keyboard-symbols': ['salin em dash simbol', 'simbol derajat salin tempel', 'simbol merek dagang hak cipta', 'simbol mata uang pecahan'],
    'fancy-text': ['generator teks keren gratis', 'font unicode instagram tiktok', 'tulisan unik salin tempel'],
    'case-converter': ['pengubah huruf besar kecil gratis', 'konverter title case sentence case', 'hapus spasi ganda'],
    'gaming-nicknames': ['generator nickname game gratis', 'nama keren free fire pubg ml', 'nickname simbol unik'],
    kaomoji: ['kaomoji salin dan tempel', 'emotikon jepang lucu', 'simbol wajah teks'],
    'invisible-text': ['teks kosong salin tempel', 'spasi tak terlihat unicode', 'nama kosong free fire'],
    'arrows-signs': ['simbol panah salin tempel', 'tanda centang ceklis salin', 'panah dan tanda unicode'],
    'unicode-symbols': ['simbol unicode salin tempel', 'entitas html', 'simbol matematika musik zodiak'],
    'instagram-bio-maker': ['pembuat bio instagram gratis', 'template bio estetik', 'penghitung 150 karakter'],
    'greeting-card-maker': ['pembuat kartu ucapan online gratis', 'kartu tahun baru 2027', 'kartu ulang tahun animasi', 'kartu kejutan digital'],
    'discord-name-generator': ['generator nama discord keren', 'nama tampilan discord estetik'],
    'roblox-nickname-generator': ['generator nickname roblox gratis', 'ide nama roblox lucu pendek'],
    'car-speed-test': ['tes kecepatan mobil virtual', 'simulator speedometer online', 'tes reaksi 0-100'],
    'speaker-cleaner': ['pembersih speaker hp online', 'keluarkan air speaker 165hz'],
    'ai-privacy-scrubber': ['penghapus data pribadi ai', 'anonimkan teks chatgpt pii'],
    'discord-timestamp-generator': ['generator timestamp discord', 'hitung mundur discord unix'],
    'linkedin-x-formatter': ['pemformat teks linkedin tebal', 'pratinjau lihat selengkapnya linkedin'],
    'email-signature-generator': ['pembuat tanda tangan email gratis', 'signature gmail outlook tanpa watermark'],
    'mic-webcam-tester': ['tes mikrofon dan webcam online', 'cek kamera zoom google meet'],
    'dead-pixel-screen-test': ['tes dead pixel layar monitor', 'cek backlight bleed refresh rate hz'],
    'keyboard-tester': ['tes keyboard online', 'cek tombol macet nkro ghosting'],
    'digital-coloring-book': [
      'buku mewarnai online gratis tanpa daftar',
      'ubah foto menjadi gambar mewarnai',
      'menggambar dan mewarnai pakai kuas online',
      'cetak halaman mewarnai a4 pdf',
    ],
    'teacher-worksheet-maker': [
      'generator lembar kerja matematika kunci jawaban pdf',
      'buat lembar menebalkan nama anak huruf putus gratis',
      'pembuat teka teki cari kata dan labirin sekolah',
      'cetak soal latihan siswa a4 pdf tanpa watermark',
    ],
    'dragon-name-generator': ['generator nama naga keren', 'nama naga fantasi'],
    'random-state-generator': ['generator negara bagian as acak', 'pilih negara bagian amerika'],
    'warriors-name-generator': ['generator nama prajurit klan', 'nama warrior cats rpg'],
    'random-object-generator': ['generator benda acak', 'tebak gambar benda acak'],
    'random-pokemon-generator': ['generator pokemon acak', 'tim pokemon acak'],
    'random-birthday-generator': ['generator tanggal lahir acak', 'tanggal lahir zodiak acak'],
    'random-celebrity-generator': ['generator selebriti acak', 'artis terkenal acak'],
    'horse-name-generator': ['generator nama kuda', 'nama kuda pacu dan poni'],
    'height-comparison': ['perbandingan tinggi badan online', 'grafik selisih tinggi cm dan kaki', 'height comparison'],
    'bold-text-generator': [
      'generator teks tebal salin tempel',
      'generator teks miring italic',
      'teks tebal untuk linkedin dan instagram',
      'bold text generator copy and paste',
      'generator font keren unicode',
    ],
  },
};

export function isToolSlug(slug: string): slug is ToolSlug {
  return TOOLS_REGISTRY.some((t) => t.slug === slug);
}

export function buildHomeMetadata(lang: Language, useLangPrefix = false): Metadata {
  const t = UI_TRANSLATIONS[lang];
  const path = lang === 'en' || !useLangPrefix ? '/' : `/${lang}`;
  const canonical = `${SITE_CONFIG.url}${path === '/' ? '' : path}`;
  const alternates = buildLanguageAlternates('', SITE_CONFIG.url);
  const ogLocale = LANGUAGE_META[lang].ogLocale;
  const alternateLocales = SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
    (l) => LANGUAGE_META[l].ogLocale
  );

  return {
    title: t.home.seoTitle,
    description: t.home.seoDescription,
    keywords: HOME_KEYWORDS_BY_LANG[lang] ?? HOME_KEYWORDS_BY_LANG.en,
    alternates: {
      canonical,
      languages: alternates,
    },
    openGraph: {
      type: 'website',
      title: t.home.seoTitle,
      description: t.home.seoDescription,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: ogLocale,
      alternateLocale: alternateLocales,
      images: [
        {
          url: '/og-image.jpg',
          width: 1376,
          height: 768,
          alt: t.home.seoTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.home.seoTitle,
      description: t.home.seoDescription,
      images: ['/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}

export function buildSlugMetadata(
  slug: AnySlug,
  lang: Language,
  _useLangPrefix = false
): Metadata {
  let title = '';
  let description = '';
  let keywords: string[] | undefined;

  if (isToolSlug(slug)) {
    const content = getToolContent(slug, lang);
    title = content.seoTitle;
    description = content.seoDescription;
    keywords = TOOL_KEYWORDS_BY_LANG[lang]?.[slug] ?? [
      content.h1,
      ...(HOME_KEYWORDS_BY_LANG[lang]?.slice(0, 4) ?? TOOL_KEYWORDS_BY_LANG.en?.[slug] ?? []),
    ];
  } else {
    const langStat = STATIC_META_BY_LANG[lang] ?? STATIC_META_BY_LANG.en!;
    const stat = langStat[slug] ?? STATIC_META_BY_LANG.en![slug];
    title = stat.title;
    description = stat.description;
    keywords = stat.keywords;
  }

  const path = getLocalizedHref(lang, slug, lang !== 'en');
  const canonical = `${SITE_CONFIG.url}${path}`;
  const alternates = buildLanguageAlternates(slug, SITE_CONFIG.url);
  const ogLocale = LANGUAGE_META[lang].ogLocale;
  const alternateLocales = SUPPORTED_LANGUAGES.filter((l) => l !== lang).map(
    (l) => LANGUAGE_META[l].ogLocale
  );

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical,
      languages: alternates,
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: ogLocale,
      alternateLocale: alternateLocales,
      images: [
        {
          url: '/og-image.jpg',
          width: 1376,
          height: 768,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}
