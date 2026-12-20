import { Language } from './languages';

export interface HomeExtraCopy {
  heroBadge: string;
  bannerEyebrow: string;
  bannerHeadline: string;
  bannerCta: string;
  dockTitle: string;
  dockHint: string;
  tabs: {
    all: string;
    symbols: string;
    text: string;
    generators: string;
    utilities: string;
  };
  categories: {
    emojisExpressions: string;
    symbolsGlyphs: string;
    textGenerators: string;
    interactiveUtilities: string;
  };
  keyboardCardDesc: string;
  keyboardCardCta: string;
  whyUseBody: string;
  howWorksSteps: [string, string, string];
  featuresList: [string, string, string, string];
  faqs: Array<{ q: string; a: string }>;
  seoArticleP1: string;
  seoArticleP2: string;
}

export const HOME_EXTRA_COPY: Record<string, HomeExtraCopy> = {
  en: {
    heroBadge: 'CardTara · PDFTara · 27 Free Browser Tools',
    bannerEyebrow: 'Instant Creative Studio',
    bannerHeadline: 'One Click to Copy. Zero Sign-Up.',
    bannerCta: 'Try — ° ™',
    dockTitle: 'Quick-Copy Daily Essentials',
    dockHint: 'Tap any item to copy',
    tabs: {
      all: 'All',
      symbols: 'Symbols',
      text: 'Text & Case',
      generators: 'Generators',
      utilities: 'Utilities',
    },
    categories: {
      emojisExpressions: 'Emojis & Expressions',
      symbolsGlyphs: 'Symbols & Keyboard Glyphs',
      textGenerators: 'Text, Case & Name Generators',
      interactiveUtilities: 'Interactive Utilities',
    },
    keyboardCardDesc:
      'One-click copy for hard-to-type writing, weather, legal, and currency glyphs used daily across the US, UK, and Canada.',
    keyboardCardCta: 'Open Full Symbol & Shortcut Lookup',
    whyUseBody:
      'Instead of juggling cluttered pages just to copy an em dash, degree symbol, heart, format a bio, generate worksheets, or send a greeting card, CardTara brings 27 focused creative and writing utilities into one fast, accessible workspace.',
    howWorksSteps: [
      'Search or pick a category—emojis, keyboard symbols, case converter, kaomoji, or generators.',
      'Customize or click any character to copy straight to your clipboard.',
      'Save favorites locally and paste anywhere—Instagram, Discord, Google Docs, Word, or games.',
    ],
    featuresList: [
      'Instant client-side clipboard, converters & generators',
      'Private LocalStorage & IndexedDB favorites and drafts',
      'Available in 12 languages including English, Hindi, Spanish, French, German & Arabic',
      'Mobile-first touch targets & light/dark theme toggle',
    ],
    faqs: [
      {
        q: 'Are all CardTara tools free to use without registration?',
        a: 'Yes. Every emoji explorer, symbol library, keyboard glyph picker, text case converter, font generator, worksheet maker, coloring studio, and simulator on CardTara is free and runs directly in your browser without creating an account.',
      },
      {
        q: 'How does CardTara handle my favorites and recently copied items?',
        a: 'Your favorites and recently used history are stored locally in your own browser via LocalStorage. Nothing you type in text converters or generators is uploaded to external servers.',
      },
      {
        q: 'Will fancy fonts and symbols work on Instagram, Discord, WhatsApp, Docs, and Roblox?',
        a: 'Unicode characters work across most modern apps, Google Docs, Microsoft Word, and social platforms, though individual apps enforce different rules for @usernames versus display names.',
      },
      {
        q: 'Does the Virtual Car Speed Test measure real driving speed?',
        a: 'No. The Car Speed Test is strictly an interactive browser entertainment simulation and never accesses GPS or real vehicle telemetry. Never interact with it while driving.',
      },
    ],
    seoArticleP1:
      'Digital expression relies on small visual cues—an expressive emoji reaction, a clean editorial em dash (—), a degree sign (°), a trademark mark (™), or properly capitalized Title Case text. CardTara brings these everyday building blocks together under the PDFTara utility suite with zero logins and zero clutter.',
    seoArticleP2:
      'Because every generator, text cleaner, and symbol library processes directly inside your web browser, you get immediate results across desktop, tablet, and mobile devices. Bookmark your favorite characters, switch seamlessly between twelve supported languages, and toggle light or dark mode anytime.',
  },
  ja: {
    heroBadge: 'CardTara · PDFTara · 27の無料ブラウザツール',
    bannerEyebrow: 'インスタントクリエイティブスタジオ',
    bannerHeadline: 'ワンクリックコピー。登録不要。',
    bannerCta: '試す — ° ™',
    dockTitle: 'クイックコピー（日常の必需品）',
    dockHint: 'タップしてコピー',
    tabs: {
      all: 'すべて',
      symbols: '記号',
      text: 'テキスト・ケース',
      generators: 'ジェネレーター',
      utilities: 'ユーティリティ',
    },
    categories: {
      emojisExpressions: '絵文字と表現',
      symbolsGlyphs: '記号とキーボードグリフ',
      textGenerators: 'テキスト・ケース・名前',
      interactiveUtilities: 'インタラクティブツール',
    },
    keyboardCardDesc: '米国・英国・カナダで日常的に使用される、入力しにくい文字、天気、法律、通貨グリフのワンクリックコピー。',
    keyboardCardCta: 'すべての記号とショートカットを見る',
    whyUseBody: 'エムダッシュ、度数記号、ハートのコピーやバイオの作成、カードの送信のために複雑なページを行き来する代わりに、CardTaraは27の必須クリエイティブツールを高速でアクセシブルなワークスペースに統合します。',
    howWorksSteps: [
      '絵文字、キーボード記号、ケース変換、顔文字、ジェネレーターからカテゴリを検索または選択。',
      '任意の文字をクリックまたはカスタマイズして、クリップボードに直接コピー。',
      'お気に入りをローカルに保存し、Instagram、Discord、Google Docs、Word、ゲームなどに貼り付け。',
    ],
    featuresList: [
      'インスタントなクライアントサイドのクリップボード・変換・生成',
      'LocalStorageによるプライベートなお気に入り・履歴',
      '英語、ヒンディー語、スペイン語、ポルトガル語、日本語など12言語に対応',
      'モバイルファーストのタッチターゲットとライト/ダークテーマ切替',
    ],
    faqs: [
      {
        q: 'CardTaraのすべてのツールは登録不要で無料ですか？',
        a: 'はい。すべての絵文字、記号、キーボードグリフ、テキストケース変換、フォント生成、バイオメーカー、シミュレーターは完全に無料で、アカウント作成なしでブラウザで直接動作します。',
      },
      {
        q: 'お気に入りや最近コピーしたアイテムはどのように処理されますか？',
        a: 'お気に入りと最近使用した履歴は、お使いのブラウザのLocalStorageにローカルに保存されます。',
      },
      {
        q: 'Instagram、Discord、WhatsApp、Docs、Robloxでファンシーフォントや記号は使えますか？',
        a: 'Unicode文字はほとんどの最新アプリ、Google Docs、Microsoft Word、SNSプラットフォームで動作します。',
      },
      {
        q: '仮想カー速度テストは実際の運転速度を測定しますか？',
        a: 'いいえ。車速テストはインタラクティブなブラウザ上のエンターテインメントシミュレーションであり、GPSや実際の車両データにアクセスすることはありません。',
      },
    ],
    seoArticleP1: 'デジタル表現は、表情豊かな絵文字リアクション、美しい編集用エムダッシュ（—）、度数記号（°）、商標（™）、または適切に大文字化されたテキストなどの小さな視覚的手がかりに依存しています。',
    seoArticleP2: 'すべてのジェネレーター、テキストクリーナー、記号ライブラリはWebブラウザ内で直接処理されるため、デスクトップ、タブレット、モバイルデバイスで即座に結果を得ることができます。',
  },
  zh: {
    heroBadge: 'CardTara · PDFTara · 27个免费浏览器工具',
    bannerEyebrow: '即时创意工作室',
    bannerHeadline: '一键复制。免注册。',
    bannerCta: '试用 — ° ™',
    dockTitle: '日常必备快捷复制',
    dockHint: '点击任意项目即可复制',
    tabs: {
      all: '全部',
      symbols: '符号',
      text: '文本与大小写',
      generators: '生成器',
      utilities: '实用工具',
    },
    categories: {
      emojisExpressions: '表情符号与表达',
      symbolsGlyphs: '符号与键盘字形',
      textGenerators: '文本、大小写与名称生成器',
      interactiveUtilities: '交互式工具',
    },
    keyboardCardDesc: '一键复制美、英、加等地日常使用的难输入写作、天气、法律和货币符号。',
    keyboardCardCta: '打开完整符号与快捷方式查询',
    whyUseBody: '无需在繁琐的页面间切换来复制破折号、度数符号、爱心、排版简介或发送贺卡，CardTara将27个专注于创意和写作的实用工具汇聚到一个快速、无障碍的工作区中。',
    howWorksSteps: [
      '搜索或选择类别——表情符号、键盘符号、大小写转换器、颜文字或生成器。',
      '自定义或点击任意字符，直接复制到剪贴板。',
      '在本地保存收藏夹，并随时粘贴到 Instagram、Discord、Google Docs、Word 或游戏里。',
    ],
    featuresList: [
      '即时客户端剪贴板、转换器与生成器',
      '私密 LocalStorage 收藏夹与历史记录',
      '支持英语、印地语、西班牙语、葡萄牙语、日语、中文、法语、德语等12种语言',
      '移动优先的触摸目标与浅色/深色主题切换',
    ],
    faqs: [
      {
        q: 'CardTara 的所有工具都可以免费使用且无需注册吗？',
        a: '是的。CardTara 上的每一个表情符号浏览器、符号库、键盘字形选择器、文本大小写转换器、字体生成器、简介制作器和模拟器都是完全免费的，且直接在浏览器中运行，无需创建账户。',
      },
      {
        q: 'CardTara 如何处理我的收藏夹和最近复制的项目？',
        a: '您的收藏夹和最近使用历史记录通过 LocalStorage 仅存储在您自己的浏览器本地。',
      },
      {
        q: '炫酷字体和符号在 Instagram、Discord、WhatsApp、Docs 和 Roblox 上管用吗？',
        a: 'Unicode 字符适用于大多数现代应用、Google Docs、Microsoft Word 和社交平台。',
      },
      {
        q: '虚拟汽车速度测试测量的是真正的驾驶速度吗？',
        a: '不是。汽车速度测试严格来说是一个互动浏览器娱乐模拟，绝不访问 GPS 或真实的车辆遥测数据。',
      },
    ],
    seoArticleP1: '数字表达依赖于小的视觉线索——富有表现力的表情符号反应、整洁的破折号（—）、度数符号（°）、商标（™）或正确大写标题格式的文本。',
    seoArticleP2: '由于每个生成器、文本清理器和符号库都在您的网页浏览器中直接处理，您可以在桌面、平板电脑和移动设备上获得即时的结果。',
  },
  fr: {
    heroBadge: 'CardTara · PDFTara · 27 Outils Gratuits',
    bannerEyebrow: 'Studio Créatif Instantané',
    bannerHeadline: 'Un clic pour copier. Sans inscription.',
    bannerCta: 'Essayer — ° ™',
    dockTitle: 'Essentiels Quotidiens (Copie Rapide)',
    dockHint: 'Appuyez pour copier',
    tabs: {
      all: 'Tout',
      symbols: 'Symboles',
      text: 'Texte & Casse',
      generators: 'Générateurs',
      utilities: 'Utilitaires',
    },
    categories: {
      emojisExpressions: 'Émojis & Expressions',
      symbolsGlyphs: 'Symboles & Clavier',
      textGenerators: 'Générateurs de Texte & Noms',
      interactiveUtilities: 'Utilitaires Interactifs',
    },
    keyboardCardDesc: 'Copie en un clic pour les caractères difficiles, météo, juridiques et monétaires utilisés aux USA, UK et Canada.',
    keyboardCardCta: 'Ouvrir le Catalogue Complet',
    whyUseBody: 'Fini de jongler entre des pages encombrées pour copier un tiret, un degré, un cœur ou créer une carte de vœux : CardTara rassemble 27 outils créatifs dans un espace rapide et accessible.',
    howWorksSteps: [
      'Recherchez ou choisissez une catégorie : émojis, symboles, convertisseur de casse, kaomoji ou générateurs.',
      'Personnalisez ou cliquez sur n’importe quel caractère pour le copier dans le presse-papiers.',
      'Sauvegardez vos favoris localement et collez partout (Instagram, Discord, Docs, jeux).',
    ],
    featuresList: [
      'Presse-papiers, convertisseurs et générateurs côté client',
      'Favoris et historique privés dans LocalStorage',
      'Disponible en 12 langues dont français, anglais, espagnol, allemand',
      'Design mobile-first et bascule mode clair/sombre',
    ],
    faqs: [
      {
        q: 'Tous les outils de CardTara sont-ils gratuits et sans inscription ?',
        a: 'Oui. Chaque explorateur, bibliothèque de symboles, convertisseur et simulateur fonctionne directement dans votre navigateur sans compte.',
      },
      {
        q: 'Comment CardTara gère-t-il mes favoris ?',
        a: 'Vos favoris et historique récent sont stockés localement dans votre propre navigateur via LocalStorage.',
      },
      {
        q: 'Les polices stylisées fonctionnent-elles sur Instagram, Discord et Roblox ?',
        a: 'Oui, les caractères Unicode standard fonctionnent sur la plupart des applications modernes.',
      },
      {
        q: 'Le test de vitesse de voiture virtuel mesure-t-il la vraie vitesse ?',
        a: 'Non. C’est une simulation de divertissement interactive pour navigateur.',
      },
    ],
    seoArticleP1: 'L’expression numérique repose sur de petits indices visuels—un émoji expressif, un tiret cadratin propre (—), un degré (°), une marque (™) ou un texte bien capitalisé.',
    seoArticleP2: 'Chaque générateur s’exécutant directement dans votre navigateur, vous obtenez des résultats immédiats sur bureau, tablette et mobile.',
  },
  de: {
    heroBadge: 'CardTara · PDFTara · 27 Kostenlose Browser-Tools',
    bannerEyebrow: 'Sofortiges Kreativ-Studio',
    bannerHeadline: 'Ein Klick zum Kopieren. Ohne Registrierung.',
    bannerCta: 'Testen — ° ™',
    dockTitle: 'Schnellkopie für den Alltag',
    dockHint: 'Tippen zum Kopieren',
    tabs: {
      all: 'Alle',
      symbols: 'Symbole',
      text: 'Text & Groß/Klein',
      generators: 'Generatoren',
      utilities: 'Dienstprogramme',
    },
    categories: {
      emojisExpressions: 'Emojis & Ausdrücke',
      symbolsGlyphs: 'Symbole & Tastatur',
      textGenerators: 'Text-, Fall- & Namensgeneratoren',
      interactiveUtilities: 'Interaktive Tools',
    },
    keyboardCardDesc: 'Ein-Klick-Kopie für schwer zu tippende Schreib-, Wetter-, Rechts- und Währungssymbole.',
    keyboardCardCta: 'Vollständige Symbol- und Shortcut-Übersicht öffnen',
    whyUseBody: 'Anstatt sich durch überladene Seiten zu klicken, um einen Geviertstrich, ein Grad-Zeichen oder ein Herz zu kopieren, vereint CardTara 27 fokussierte Kreativ- und Schreibwerkzeuge in einem schnellen Arbeitsbereich.',
    howWorksSteps: [
      'Kategorie suchen oder auswählen – Emojis, Tastatursymbole, Fallkonverter, Kaomojis oder Generatoren.',
      'Beliebiges Zeichen anpassen oder anklicken, um es direkt in die Zwischenablage zu kopieren.',
      'Favoriten lokal speichern und überall einfügen – Instagram, Discord, Google Docs, Word oder Spiele.',
    ],
    featuresList: [
      'Sofortige clientseitige Zwischenablage, Konverter & Generatoren',
      'Private LocalStorage-Favoriten & Verlauf',
      'Verfügbar in 12 Sprachen inklusive Deutsch, Englisch, Spanisch, Französisch',
      'Mobile-First Touch-Ziele & Hell/Dunkel-Modus Umschalter',
    ],
    faqs: [
      {
        q: 'Sind alle CardTara-Tools kostenlos und ohne Registrierung nutzbar?',
        a: 'Ja. Jedes Tool auf CardTara ist komplett kostenlos und läuft direkt in Ihrem Browser ohne Kontoerstellung.',
      },
      {
        q: 'Wie handhabt CardTara meine Favoriten und den Verlauf?',
        a: 'Ihre Favoriten und der kürzlich verwendete Verlauf werden lokal in Ihrem eigenen Browser über LocalStorage gespeichert.',
      },
      {
        q: 'Funktionieren ausgefallene Schriftarten auf Instagram, Discord und Roblox?',
        a: 'Unicode-Zeichen funktionieren in den meisten modernen Apps und sozialen Plattformen.',
      },
      {
        q: 'Misst der virtuelle Autogeschwindigkeitstest die echte Fahrgeschwindigkeit?',
        a: 'Nein. Der Autogeschwindigkeitstest ist rein eine interaktive Browser-Unterhaltungssimulation.',
      },
    ],
    seoArticleP1: 'Der digitale Ausdruck stützt sich auf kleine visuelle Hinweise—eine ausdrucksstarke Emoji-Reaktion, einen sauberen Geviertstrich (—), ein Grad-Zeichen (°), ein Markenzeichen (™) oder richtig geschriebenen Text.',
    seoArticleP2: 'Da jeder Generator direkt in Ihrem Webbrowser arbeitet, erhalten Sie sofortige Ergebnisse auf Desktop, Tablet und Mobilgeräten.',
  },
  hi: {
    heroBadge: 'CardTara · PDFTara · 27 मुफ्त ऑनलाइन टूल्स',
    bannerEyebrow: 'इंस्टेंट क्रिएटिव स्टूडियो',
    bannerHeadline: 'एक क्लिक में कॉपी। बिना लॉगिन।',
    bannerCta: 'आज़माएं — ° ™',
    dockTitle: 'रोज़मर्रा के ज़रूरी सिंबल (तुरंत कॉपी)',
    dockHint: 'कॉपी करने के लिए टैप करें',
    tabs: {
      all: 'सभी',
      symbols: 'सिंबल',
      text: 'टेक्स्ट और केस',
      generators: 'जेनरेटर',
      utilities: 'यूटिलिटी',
    },
    categories: {
      emojisExpressions: 'इमोजी और काओमोजी',
      symbolsGlyphs: 'सिंबल और कीबोर्ड चिह्न',
      textGenerators: 'टेक्स्ट, केस और नाम जेनरेटर',
      interactiveUtilities: 'इंटरैक्टिव टूल्स',
    },
    keyboardCardDesc:
      'एम डैश (—), डिग्री (°), ट्रेडमार्क (™ © ®), पाउंड (£), यूरो (€) और भिन्न चिह्नों को 1 क्लिक में कॉपी करें।',
    keyboardCardCta: 'पूरा सिंबल और शॉर्टकट टूल खोलें',
    whyUseBody:
      'एम डैश, डिग्री सिंबल, दिल का चिह्न, ग्रीटिंग कार्ड, वर्कशीट या केस बदलने के लिए अलग-अलग साइट्स खोलने के बजाय, CardTara एक ही तेज और साफ प्लेटफॉर्म पर 27 मुफ्त टूल्स देता है।',
    howWorksSteps: [
      'इमोजी, कीबोर्ड सिंबल, केस कन्वर्टर, ग्रीटिंग कार्ड, काओमोजी या नाम जेनरेटर श्रेणी चुनें या खोजें।',
      'अपना टेक्स्ट लिखें या किसी भी सिंबल पर क्लिक करके तुरंत क्लिपबोर्ड में कॉपी करें।',
      'पसंदीदा आइटम ब्राउज़र में सहेजें और Instagram, WhatsApp, Discord, Docs या गेम्स में पेस्ट करें।',
    ],
    featuresList: [
      'ब्राउज़र में तुरंत चलने वाले कॉपी, कन्वर्टर और जेनरेटर टूल्स',
      'LocalStorage और IndexedDB में सुरक्षित पसंदीदा और ड्राफ्ट',
      'हिन्दी, English, Español, Français, Deutsch, العربية सहित 12 भाषाओं में उपलब्ध',
      'मोबाइल-फ्रेंडली डिज़ाइन और लाइट/डार्क मोड सपोर्ट',
    ],
    faqs: [
      {
        q: 'क्या CardTara के सभी टूल्स बिना रजिस्ट्रेशन के मुफ्त हैं?',
        a: 'हाँ। CardTara के सभी 27 इमोजी, सिंबल, ग्रीटिंग कार्ड, टीचर वर्कशीट मेकर, कलरिंग बुक, केस कन्वर्टर, फैंसी टेक्स्ट, बायो मेकर और स्पीड सिम्युलेटर पूरी तरह मुफ्त हैं और बिना लॉगिन ब्राउज़र में चलते हैं।',
      },
      {
        q: 'क्या मेरा डेटा या कॉपी किए गए आइटम सर्वर पर भेजे जाते हैं?',
        a: 'नहीं। आपके पसंदीदा और हाल के आइटम केवल आपके ब्राउज़र के LocalStorage में सुरक्षित रहते हैं।',
      },
      {
        q: 'क्या फैंसी फ़ॉन्ट और सिंबल Instagram, Discord, WhatsApp और Free Fire में काम करते हैं?',
        a: 'हाँ, मानक यूनिकोड चिह्न अधिकांश आधुनिक ऐप्स और गेम्स के डिस्प्ले नाम व बायो में काम करते हैं।',
      },
      {
        q: 'क्या वर्चुअल कार स्पीड टेस्ट असली गाड़ी की स्पीड नापता है?',
        a: 'नहीं। यह केवल मनोरंजन के लिए एक ब्राउज़र सिम्युलेटर है और GPS या असली वाहन डेटा का उपयोग नहीं करता।',
      },
    ],
    seoArticleP1:
      'डिजिटल लेखन और सोशल मीडिया में छोटे चिह्न जैसे इमोजी, एम डैश (—), डिग्री (°), ट्रेडमार्क (™) और सही Title Case टेक्स्ट बहुत मायने रखते हैं। CardTara बिना किसी साइन-अप के इन सभी टूल्स को PDFTara के अंतर्गत एक साथ लाता है।',
    seoArticleP2:
      'चूँकि हर जेनरेटर, टेक्स्ट क्लीनर और सिंबल लाइब्रेरी सीधे आपके ब्राउज़र में चलती है, आपको मोबाइल और डेस्कटॉप दोनों पर तुरंत परिणाम मिलते हैं। अपनी भाषा चुनें और लाइट या डार्क मोड का आनंद लें।',
  },
  es: {
    heroBadge: 'CardTara · PDFTara · 27 Herramientas Gratis',
    bannerEyebrow: 'Estudio Creativo Instantáneo',
    bannerHeadline: 'Copia en 1 Clic. Sin Registro.',
    bannerCta: 'Probar — ° ™',
    dockTitle: 'Esenciales Diarios (Copia Rápida)',
    dockHint: 'Toca cualquier símbolo para copiar',
    tabs: {
      all: 'Todo',
      symbols: 'Símbolos',
      text: 'Texto y Mayúsculas',
      generators: 'Generadores',
      utilities: 'Utilidades',
    },
    categories: {
      emojisExpressions: 'Emojis y Expresiones',
      symbolsGlyphs: 'Símbolos y Teclado',
      textGenerators: 'Texto, Mayúsculas y Nombres',
      interactiveUtilities: 'Utilidades Interactivas',
    },
    keyboardCardDesc:
      'Copia en un clic símbolos difíciles de escribir como raya (—), grado (°), marca (™ © ®), monedas y fracciones.',
    keyboardCardCta: 'Abrir Buscador Completo de Símbolos',
    whyUseBody:
      'En lugar de abrir mil páginas para copiar una raya, el signo de grado, un corazón o crear una tarjeta, CardTara reúne 27 herramientas gratuitas en un solo espacio rápido.',
    howWorksSteps: [
      'Busca o elige una categoría: emojis, símbolos de teclado, conversor de texto, tarjetas digitales o generadores.',
      'Personaliza o haz clic en cualquier carácter para copiarlo al portapapeles.',
      'Guarda favoritos localmente y pega en Instagram, Discord, Google Docs, Word o juegos.',
    ],
    featuresList: [
      'Portapapeles, conversores y generadores instantáneos en el navegador',
      'Favoritos e historial privados en LocalStorage',
      'Disponible en 12 idiomas incluyendo español, inglés, portugués y francés',
      'Diseño adaptado a móviles con modo claro y oscuro',
    ],
    faqs: [
      {
        q: '¿Todas las herramientas de CardTara son gratis y sin registro?',
        a: 'Sí. Todas las 27 utilidades de emojis, símbolos, fuentes, tarjetas digitales, fichas escolares, conversor de texto y apodos funcionan gratis en tu navegador sin crear cuenta.',
      },
      {
        q: '¿Cómo guarda CardTara mis favoritos e historial?',
        a: 'Se guardan localmente en tu navegador mediante LocalStorage. Nada de lo que escribes se envía a servidores externos.',
      },
      {
        q: '¿Los símbolos y fuentes funcionan en Instagram, Discord, WhatsApp y Roblox?',
        a: 'Sí, los caracteres Unicode estándar funcionan en la mayoría de aplicaciones modernas y biografías.',
      },
      {
        q: '¿El Test de Velocidad Virtual mide velocidad real?',
        a: 'No. Es únicamente una simulación de entretenimiento en el navegador y no utiliza GPS ni sensores del vehículo.',
      },
    ],
    seoArticleP1:
      'La comunicación digital mejora con pequeños detalles: un emoji expresivo, una raya editorial (—), el símbolo de grado (°), marca registrada (™) o un texto bien formateado. CardTara reúne estas herramientas diarias bajo PDFTara sin registros.',
    seoArticleP2:
      'Cada generador, limpiador de espacios y buscador de símbolos se ejecuta directamente en tu navegador para darte resultados inmediatos en computadora y móvil.',
  },
  pt: {
    heroBadge: 'CardTara · PDFTara · 27 Ferramentas Grátis',
    bannerEyebrow: 'Estúdio Criativo Instantâneo',
    bannerHeadline: 'Copie em 1 Clique. Sem Cadastro.',
    bannerCta: 'Testar — ° ™',
    dockTitle: 'Essenciais Diários (Cópia Rápida)',
    dockHint: 'Toque em qualquer item para copiar',
    tabs: {
      all: 'Tudo',
      symbols: 'Símbolos',
      text: 'Texto e Caixa',
      generators: 'Geradores',
      utilities: 'Utilitários',
    },
    categories: {
      emojisExpressions: 'Emojis e Expressões',
      symbolsGlyphs: 'Símbolos e Teclado',
      textGenerators: 'Texto, Caixa e Nomes',
      interactiveUtilities: 'Utilitários Interativos',
    },
    keyboardCardDesc:
      'Cópia em um clique para símbolos difíceis de digitar como travessão (—), grau (°), marca (™ © ®), moedas e frações.',
    keyboardCardCta: 'Abrir Lista Completa de Símbolos',
    whyUseBody:
      'Em vez de abrir vários sites apenas para copiar um travessão, símbolo de grau, coração ou criar cartões, a CardTara reúne 27 ferramentas gratuitas em um único lugar.',
    howWorksSteps: [
      'Pesquise ou escolha uma categoria: emojis, símbolos de teclado, conversor de texto, cartões ou geradores.',
      'Personalize ou clique em qualquer caractere para copiar para a área de transferência.',
      'Salve favoritos localmente e cole no Instagram, Discord, Google Docs, Word ou jogos.',
    ],
    featuresList: [
      'Área de transferência, conversores e geradores instantâneos no navegador',
      'Favoritos e histórico privados no LocalStorage',
      'Disponível em 12 idiomas incluindo português, inglês e espanhol',
      'Interface responsiva para celular com tema claro e escuro',
    ],
    faqs: [
      {
        q: 'Todas as ferramentas da CardTara são gratuitas e sem cadastro?',
        a: 'Sim. Todas as 27 ferramentas funcionam gratuitamente diretamente no navegador, sem necessidade de conta.',
      },
      {
        q: 'Como a CardTara guarda meus favoritos e itens recentes?',
        a: 'Seus favoritos e histórico ficam salvos apenas no LocalStorage do seu navegador.',
      },
      {
        q: 'Fontes estilosas e símbolos funcionam no Instagram, Discord, WhatsApp e Roblox?',
        a: 'Sim, caracteres Unicode padrão são compatíveis com a maioria dos aplicativos e perfis modernos.',
      },
      {
        q: 'O Teste de Velocidade Virtual mede velocidade real?',
        a: 'Não. É apenas uma simulação de entretenimento no navegador e nunca acessa GPS.',
      },
    ],
    seoArticleP1:
      'A expressão digital depende de detalhes visuais: um emoji expressivo, um travessão limpo (—), o símbolo de grau (°), marca registrada (™) ou texto formatado em Title Case. A CardTara reúne tudo isso sob a suíte PDFTara.',
    seoArticleP2:
      'Como cada gerador e biblioteca de símbolos roda direto no navegador, você obtém resultados imediatos no celular ou computador com suporte a 12 idiomas.',
  },
  id: {
    heroBadge: 'CardTara · PDFTara · 27 Alat Gratis',
    bannerEyebrow: 'Studio Kreatif Instan',
    bannerHeadline: 'Salin 1 Klik. Tanpa Daftar.',
    bannerCta: 'Coba — ° ™',
    dockTitle: 'Simbol Harian Penting (Salin Cepat)',
    dockHint: 'Ketuk item apa saja untuk menyalin',
    tabs: {
      all: 'Semua',
      symbols: 'Simbol',
      text: 'Teks & Huruf',
      generators: 'Generator',
      utilities: 'Utilitas',
    },
    categories: {
      emojisExpressions: 'Emoji & Ekspresi',
      symbolsGlyphs: 'Simbol & Tombol Keyboard',
      textGenerators: 'Teks, Huruf & Nama Game',
      interactiveUtilities: 'Alat Interaktif',
    },
    keyboardCardDesc:
      'Salin 1 klik simbol penting yang sulit diketik seperti em dash (—), derajat (°), merek dagang (™ © ®), mata uang, dan pecahan.',
    keyboardCardCta: 'Buka Daftar Lengkap Simbol Keyboard',
    whyUseBody:
      'Alih-alih membuka banyak situs hanya untuk menyalin em dash, simbol derajat, hati, atau membuat kartu ucapan, CardTara menghadirkan 27 alat gratis dalam satu ruang kerja cepat.',
    howWorksSteps: [
      'Cari atau pilih kategori: emoji, simbol keyboard, pengubah huruf, pembuat kartu, kaomoji, atau generator nama.',
      'Sesuaikan atau klik karakter apa saja untuk langsung menyalin ke clipboard.',
      'Simpan favorit secara lokal dan tempel di Instagram, Discord, Google Docs, Word, atau game.',
    ],
    featuresList: [
      'Clipboard, konverter, dan generator instan langsung di browser',
      'Favorit & riwayat tersimpan pribadi di LocalStorage',
      'Tersedia dalam 12 bahasa termasuk Indonesia, Inggris, Hindi & Spanyol',
      'Desain ramah ponsel dengan mode terang dan gelap',
    ],
    faqs: [
      {
        q: 'Apakah semua alat di CardTara gratis tanpa pendaftaran?',
        a: 'Ya. Semua 27 alat emoji, simbol, pembuat kartu ucapan, lembar kerja guru, pengubah huruf, teks keren, dan simulator berjalan gratis di browser tanpa akun.',
      },
      {
        q: 'Bagaimana CardTara menyimpan favorit dan riwayat salinan saya?',
        a: 'Favorit dan riwayat disimpan secara lokal di browser Anda melalui LocalStorage tanpa dikirim ke server.',
      },
      {
        q: 'Apakah font keren dan simbol berfungsi di Instagram, Discord, WhatsApp, dan Roblox?',
        a: 'Ya, karakter Unicode standar berfungsi di sebagian besar aplikasi dan game modern.',
      },
      {
        q: 'Apakah Tes Kecepatan Mobil Virtual mengukur kecepatan kendaraan asli?',
        a: 'Tidak. Alat ini murni simulasi hiburan di browser dan tidak mengakses GPS.',
      },
    ],
    seoArticleP1:
      'Ekspresi digital modern bergantung pada detail visual yang rapi—emoji ekspresif, tanda em dash (—), simbol derajat (°), merek dagang (™), hingga kapitalisasi Title Case yang tepat. CardTara menyatukan semuanya di bawah PDFTara tanpa login.',
    seoArticleP2:
      'Karena seluruh generator, pembersih spasi, dan pustaka simbol diproses langsung di browser Anda, hasilnya instan di desktop maupun ponsel dengan dukungan dua belas bahasa.',
  },
  ar: {
    heroBadge: 'CardTara · PDFTara · 27 أداة مجانية في المتصفح',
    bannerEyebrow: 'استوديو إبداعي فوري',
    bannerHeadline: 'انقر للنسخ. بدون تسجيل.',
    bannerCta: 'تجربة — ° ™',
    dockTitle: 'الأساسيات اليومية (نسخ سريع)',
    dockHint: 'انقر على أي عنصر للنسخ',
    tabs: {
      all: 'الكل',
      symbols: 'الرموز',
      text: 'النصوص والحالة',
      generators: 'المولدات',
      utilities: 'الأدوات',
    },
    categories: {
      emojisExpressions: 'الرموز التعبيرية والتعبيرات',
      symbolsGlyphs: 'الرموز وعلامات لوحة المفاتيح',
      textGenerators: 'مولدات النصوص والأسماء',
      interactiveUtilities: 'أدوات تفاعلية',
    },
    keyboardCardDesc: 'نسخ بضغطة واحدة للرموز الصعبة، الطقس، القانون، وعلامات العملات المستخدمة يومياً.',
    keyboardCardCta: 'فتح دليل الرموز والاختصارات الكامل',
    whyUseBody: 'يجمع CardTara 27 أداة إبداعية وكتابية في مساحة عمل واحدة سريعة وسهلة الوصول.',
    howWorksSteps: [
      'ابحث أو اختر فئة—الرموز التعبيرية، رموز لوحة المفاتيح، أو المولدات.',
      'قم بتخصيص أو النقر على أي حرف للنسخ مباشرة إلى الحافظة.',
      'احفظ المفضلة محلياً والصق في أي مكان—انستغرام، ديسكورد، أو مستندات جوجل.',
    ],
    featuresList: [
      'حافظة فورية في المتصفح، محولات ومولدات',
      'مفضلة وسجل خاصة عبر LocalStorage',
      'متوفر بـ 12 لغة تشمل العربية والإيطالية والروسية',
      'تصميم مخصص للهواتف مع تبديل النمط الفاتح والداكن',
    ],
    faqs: [
      {
        q: 'هل جميع أدوات CardTara مجانية وبدون تسجيل؟',
        a: 'نعم. كل مستكشف رموز تعبيرية ومكتبة رموز ومحول حالة مجاني بالكامل ويعمل مباشرة في متصفحك.',
      },
      {
        q: 'كيف يتعامل CardTara مع مفضلتي والعناصر المنسوخة حديثاً؟',
        a: 'يتم تخزين مفضلاتك وسجل الاستخدام الأخير محلياً في متصفحك عبر LocalStorage.',
      },
      {
        q: 'هل تعمل الخطوط المزخرفة والرموز على انستغرام وديسكورد؟',
        a: 'نعم، تعمل أحرف يونيكود عبر معظم التطبيقات الحديثة والمنصات الاجتماعية.',
      },
      {
        q: 'هل يقيس اختبار سرعة السيارة الافتراضي سرعة القيادة الحقيقية؟',
        a: 'لا. اختبار سرعة السيارة هو محاكاة ترفيهية تفاعلية في المتصفح ولا يوصل أبداً بـ GPS.',
      },
    ],
    seoArticleP1: 'يعتمد التعبير الرقمي على إشارات بصريّة صغيرة—تفاعل تعبيري واضح، شرطة إدارية نظيفة (—)، رمز الدرجة (°)، أو علامة تجارية (™).',
    seoArticleP2: 'نظرًا لأن كل مولد ومنظف نصوص يتم معالجته مباشرة داخل متصفح الويب الخاص بك، فأنت تحصل على نتائج فورية.',
  },
  it: {
    heroBadge: 'CardTara · PDFTara · 27 Strumenti Browser Gratuiti',
    bannerEyebrow: 'Studio Creativo Istantaneo',
    bannerHeadline: 'Un clic per copiare. Nessuna registrazione.',
    bannerCta: 'Prova — ° ™',
    dockTitle: 'Elementi Essenziali (Copia Rapida)',
    dockHint: 'Tocca qualsiasi elemento per copiare',
    tabs: {
      all: 'Tutti',
      symbols: 'Simboli',
      text: 'Testo e Maiuscole',
      generators: 'Generatori',
      utilities: 'Utilità',
    },
    categories: {
      emojisExpressions: 'Emoji ed Espressioni',
      symbolsGlyphs: 'Simboli e Tastiera',
      textGenerators: 'Testo, Maiuscole e Nomi',
      interactiveUtilities: 'Utilità Interattive',
    },
    keyboardCardDesc: 'Copia in un clic per caratteri difficili da digitare, meteo, legali e valute.',
    keyboardCardCta: 'Apri Catalogo Completo Simboli',
    whyUseBody: 'CardTara riunisce 27 strumenti creativi in un unico spazio di lavoro veloce.',
    howWorksSteps: [
      'Cerca o scegli una categoria: emoji, simboli, convertitore o generatori.',
      'Personalizza o clicca su qualsiasi carattere per copiarlo negli appunti.',
      'Salva i preferiti localmente e incollali ovunque: Instagram, Discord, Word.',
    ],
    featuresList: [
      'Appunti lato client istantanei, convertitori e generatori',
      'Preferiti e cronologia privati tramite LocalStorage',
      'Disponibile in 12 lingue tra cui italiano, arabo e russo',
      'Design mobile-first e modalità chiara/scura',
    ],
    faqs: [
      {
        q: 'Tutti gli strumenti di CardTara sono gratuiti e senza registrazione?',
        a: 'Sì. Ogni strumento è completamente gratuito e funziona direttamente nel browser.',
      },
      {
        q: 'Come gestisce CardTara i miei preferiti?',
        a: 'I tuoi preferiti e la cronologia sono memorizzati localmente tramite LocalStorage.',
      },
      {
        q: 'I caratteri speciali funzionano su Instagram, Discord e WhatsApp?',
        a: 'Sì, i caratteri Unicode standard funzionano nella maggior parte delle app.',
      },
      {
        q: 'Il test di velocità dell’auto virtuale misura la velocità reale?',
        a: 'No. È rigorosamente una simulazione di intrattenimento per browser.',
      },
    ],
    seoArticleP1: 'L’espressione digitale si basa su piccoli dettagli visivi: un’emoji espressiva, un trattino em pulito (—), il simbolo del grado (°).',
    seoArticleP2: 'Poiché ogni generatore viene elaborato direttamente nel tuo browser, ottieni risultati immediati su desktop e mobile.',
  },
  ru: {
    heroBadge: 'CardTara · PDFTara · 27 Бесплатных Инструмента',
    bannerEyebrow: 'Мгновенная Творческая Студия',
    bannerHeadline: 'Один клик для копирования. Без регистрации.',
    bannerCta: 'Попробовать — ° ™',
    dockTitle: 'Ежедневные Основные Инструменты',
    dockHint: 'Нажмите для копирования',
    tabs: {
      all: 'Все',
      symbols: 'Символы',
      text: 'Текст и Регистр',
      generators: 'Генераторы',
      utilities: 'Утилиты',
    },
    categories: {
      emojisExpressions: 'Эмодзи и Выражения',
      symbolsGlyphs: 'Символы и Клавиатура',
      textGenerators: 'Генераторы Текста и Имен',
      interactiveUtilities: 'Интерактивные Утилиты',
    },
    keyboardCardDesc: 'Копирование в один клик для труднодоступных символов, знаков погоды и валют.',
    keyboardCardCta: 'Открыть Полный Каталог Символов',
    whyUseBody: 'CardTara объединяет 27 полезных творческих инструмента в одном быстром рабочем пространстве.',
    howWorksSteps: [
      'Найдите или выберите категорию: эмодзи, символы клавиатуры или генераторы.',
      'Нажмите на любой символ для копирования прямо в буфер обмена.',
      'Сохраняйте избранное локально и вставляйте в Instagram, Discord, Word.',
    ],
    featuresList: [
      'Мгновенный буфер обмена, конвертеры и генераторы на клиенте',
      'Личные избранные и история через LocalStorage',
      'Доступно на 12 языках включая русский, итальянский и арабский',
      'Мобильный дизайн с переключением светлой и темной тем',
    ],
    faqs: [
      {
        q: 'Все ли инструменты CardTara бесплатны и без регистрации?',
        a: 'Да. Каждый инструмент полностью бесплатен и работает прямо в браузере без аккаунта.',
      },
      {
        q: 'Как CardTara обрабатывает мои избранные?',
        a: 'Избранное и история сохраняются локально в вашем браузере через LocalStorage.',
      },
      {
        q: 'Работают ли шрифты и символы в Instagram и Discord?',
        a: 'Да, символы Unicode работают в большинстве современных приложений и соцсетей.',
      },
      {
        q: 'Измеряет ли тест скорости автомобиля реальную скорость?',
        a: 'Нет. Это чисто интерактивная браузерная симуляция для развлечения.',
      },
    ],
    seoArticleP1: 'Цифровое выражение опирается на мелкие визуальные детали: выразительную реакцию эмодзи, чистое тире (—), знак градуса (°).',
    seoArticleP2: 'Поскольку каждый генератор работает прямо в веб-браузере, вы получаете мгновенные результаты на любых устройствах.',
  },
};

export interface AboutPageCopy {
  h1: string;
  subtitle: string;
  missionTitle: string;
  missionBody: string;
  visionTitle: string;
  visionBody: string;
  offersTitle: string;
  offersList: string[];
  privacyTitle: string;
  privacyBody: string;
  globalTitle: string;
  globalBody: string;
  inclusiveTitle: string;
  inclusiveBody: string;
  feedbackTitle: string;
  feedbackBody: string;
}

export const ABOUT_COPY: Record<string, AboutPageCopy> = {
  en: {
    h1: 'About CardTara',
    subtitle:
      'CardTara is a free creative and educational browser platform offering 27 instant tools including emojis, Unicode symbols, fancy text, printable teacher worksheets, a digital coloring studio, word puzzles, and hardware testers.',
    missionTitle: 'Our Mission',
    missionBody:
      'Help creators, educators, students, writers, and developers express ideas digitally through simple, accessible, and genuinely useful browser tools—with zero registration walls.',
    visionTitle: 'Our Vision',
    visionBody:
      'To maintain a calm, privacy-first digital toolkit under the PDFTara ecosystem where everyday creators, teachers, gamers, and writers find dependable utilities in seconds.',
    offersTitle: 'What CardTara Offers',
    offersList: [
      'Heart Symbols, Aesthetic Symbols, Arrows & Unicode Reference Explorer',
      'Em Dash (—), Degree (°), Trademark (™ © ®), Currency & Fractions Lookup',
      'Teacher Worksheet & Print Studio (Math, English, Hindi, Tracing & Answer Keys)',
      'Digital Coloring Book Studio with 40+ templates and local Photo-to-Line-Art converter',
      'Word Puzzle Games & Printable Word Search / Crossword Generator',
      'Animated Greeting Card & Surprise Link Maker for 50+ global occasions',
      'AI Privacy Scrubber, Speaker Cleaner (165Hz Water Eject) & Hardware Testers',
      '25+ live Unicode Fancy Text styles, Gaming/Discord/Roblox Nicknames & Bio Makers',
    ],
    privacyTitle: 'Privacy Philosophy',
    privacyBody:
      'Text transformations, worksheet generation, coloring conversion, microphone checks, favorites, and drafts run 100% locally in your browser without accounts or server uploads.',
    globalTitle: 'Global Accessibility',
    globalBody:
      'CardTara supports 12 languages—English, Hindi, Spanish, Portuguese, Indonesian, Japanese, Chinese, French, German, Arabic (RTL), Italian, and Russian—with dark mode.',
    inclusiveTitle: 'Inclusive Design',
    inclusiveBody:
      'Keyboard shortcuts, high-contrast color pairings, visible focus rings, and reduced-motion support are built across every tool.',
    feedbackTitle: 'Future Development & Feedback',
    feedbackBody:
      'CardTara continues to expand with new Unicode datasets, printable educational templates, and localization refinements. Have a suggestion or bug report? Reach out through our contact page.',
  },
  hi: {
    h1: 'CardTara के बारे में',
    subtitle:
      'CardTara एक मुफ्त ऑनलाइन क्रिएटिव और एजुकेशनल प्लेटफॉर्म है जो 27 टूल्स—इमोजी, सिंबल, टीचर वर्कशीट मेकर, डिजिटल कलरिंग बुक, फैंसी टेक्स्ट, गेमिंग निकनेम और बायो टूल्स प्रदान करता है।',
    missionTitle: 'हमारा मिशन',
    missionBody:
      'बिना किसी लॉगिन या जटिल प्रक्रिया के, तेज और आसान ब्राउज़र टूल्स के जरिए लोगों को डिजिटल अभिव्यक्ति में मदद करना।',
    visionTitle: 'हमारी दृष्टि',
    visionBody:
      'PDFTara इकोसिस्टम के अंतर्गत एक भरोसेमंद डिजिटल टूलकिट प्रदान करना जहाँ शिक्षक, लेखक, गेमर और क्रिएटर सेकंडों में सही टूल्स पा सकें।',
    offersTitle: 'CardTara पर उपलब्ध सुविधाएं',
    offersList: [
      'हार्ट सिंबल, एस्थेटिक सिंबल, तीर और यूनिकोड एक्सप्लोरर',
      'एम डैश (—), डिग्री (°), ट्रेडमार्क (™ © ®), मुद्रा और भिन्न चिह्न',
      'टीचर वर्कशीट और प्रिंट स्टूडियो (गणित, अंग्रेजी, हिन्दी, ट्रेसिंग और उत्तर कुंजी)',
      'डिजिटल कलरिंग बुक और फोटो-टू-लाइन-आर्ट कन्वर्टर',
      'एनिमेटेड ग्रीटिंग कार्ड मेकर और वर्ड पज़ल गेम्स',
      'गेमिंग, डिस्कॉर्ड और रोब्लॉक्स निकनेम जेनरेटर',
      '150-अक्षर लाइव प्रीव्यू के साथ इंस्टाग्राम बायो और लिंक्डइन फॉर्मैटर',
      'AI प्राइवेसी स्क्रबर, स्पीकर क्लीनर और कीबोर्ड/माइक/स्क्रीन टेस्टर',
    ],
    privacyTitle: 'गोपनीयता नीति',
    privacyBody:
      'टेक्स्ट रूपांतरण, वर्कशीट निर्माण, कलरिंग फोटो और पसंदीदा आइटम सीधे आपके ब्राउज़र में चलते हैं और सर्वर पर अपलोड नहीं होते।',
    globalTitle: 'बहुभाषी सपोर्ट',
    globalBody:
      'CardTara हिन्दी, अंग्रेजी, स्पेनिश, फ्रेंच, जर्मन, अरबी, जापानी और चीनी सहित 12 भाषाओं तथा डार्क मोड के साथ उपलब्ध है।',
    inclusiveTitle: 'सुगम डिज़ाइन',
    inclusiveBody:
      'कीबोर्ड नेविगेशन, उच्च कंट्रास्ट और मोबाइल-अनुकूल इंटरफ़ेस हर टूल में शामिल है।',
    feedbackTitle: 'सुझाव और प्रतिक्रिया',
    feedbackBody:
      'यदि आपके पास किसी नए सिंबल या टूल के लिए सुझाव है, तो हमारे संपर्क पृष्ठ के माध्यम से साझा करें।',
  },
  es: {
    h1: 'Sobre CardTara',
    subtitle:
      'CardTara es una plataforma gratuita con 27 utilidades online para copiar emojis, símbolos, caracteres Unicode, texto elegante, tarjetas digitales, hojas escolares, libro de colorear, apodos y bios sociales.',
    missionTitle: 'Nuestra Misión',
    missionBody:
      'Ayudar a expresarse digitalmente con herramientas rápidas, accesibles y gratuitas directamente en el navegador y sin registros.',
    visionTitle: 'Nuestra Visión',
    visionBody:
      'Mantener una colección confiable bajo el ecosistema PDFTara donde creadores, docentes, jugadores y escritores encuentren utilidades Unicode al instante.',
    offersTitle: 'Qué Ofrece CardTara',
    offersList: [
      'Símbolos de Corazón, Aesthetic, Flechas y Explorador Unicode',
      'Raya (—), Grado (°), Marca Registrada (™ © ®), Monedas y Fracciones',
      'Creador de Fichas Escolares para Imprimir y Libro de Colorear Digital',
      'Buscador de Emojis con puntos de código Unicode y combinaciones',
      'Creador de Tarjetas Digitales y Sorpresas para más de 50 ocasiones',
      'Generadores de apodos para Gaming, Discord y Roblox',
      'Creador de Bio para Instagram y Formateador de LinkedIn y X',
      'Limpiador de Altavoces 165Hz, Escáner de Privacidad IA y Pruebas de Hardware',
    ],
    privacyTitle: 'Privacidad Local',
    privacyBody:
      'Todas las transformaciones y favoritos se procesan localmente en tu navegador mediante LocalStorage e IndexedDB.',
    globalTitle: 'Alcance Global',
    globalBody:
      'Disponible en 12 idiomas incluyendo español, inglés, hindi, portugués, francés y alemán con diseño adaptable y modo oscuro.',
    inclusiveTitle: 'Diseño Inclusivo',
    inclusiveBody:
      'Atajos de teclado, alto contraste y etiquetas accesibles en todas las herramientas.',
    feedbackTitle: 'Sugerencias y Mejoras',
    feedbackBody:
      '¿Quieres sugerir un símbolo o reportar un error? Escríbenos desde nuestra página de contacto.',
  },
  pt: {
    h1: 'Sobre a CardTara',
    subtitle:
      'A CardTara é uma plataforma gratuita com 27 ferramentas online para copiar emojis, símbolos, caracteres Unicode, texto estiloso, cartões digitais, atividades escolares, apelidos e bios.',
    missionTitle: 'Nossa Missão',
    missionBody:
      'Ajudar na expressão digital por meio de ferramentas simples, rápidas e gratuitas no navegador, sem cadastro.',
    visionTitle: 'Nossa Visão',
    visionBody:
      'Manter um conjunto confiável de utilitários sob o ecossistema PDFTara para criadores, professores, jogadores e redatores.',
    offersTitle: 'O Que a CardTara Oferece',
    offersList: [
      'Símbolos de Coração, Aesthetic, Setas e Explorador Unicode',
      'Travessão (—), Grau (°), Marca Registrada (™ © ®), Moedas e Frações',
      'Gerador de Atividades Escolares A4 e Estúdio de Colorir Digital',
      'Buscador de Emojis com códigos Unicode e combinações',
      'Criador de Cartões Digitais e Surpresas para mais de 50 ocasiões',
      'Geradores de apelidos para Jogos, Discord e Roblox',
      'Criador de Bio para Instagram e Assinatura de E-mail',
      'Limpeza de Alto-Falante 165Hz, Privacidade IA e Testes de Hardware',
    ],
    privacyTitle: 'Privacidade Local',
    privacyBody:
      'As transformações de texto e favoritos funcionam localmente no navegador via LocalStorage e IndexedDB.',
    globalTitle: 'Acessibilidade Global',
    globalBody:
      'Disponível em 12 idiomas incluindo português, inglês, espanhol, hindi e francês com tema claro e escuro.',
    inclusiveTitle: 'Design Inclusivo',
    inclusiveBody:
      'Atalhos de teclado, alto contraste e suporte para leitores de tela em todas as páginas.',
    feedbackTitle: 'Evolução e Contato',
    feedbackBody:
      'Tem alguma sugestão de recurso ou símbolo? Fale conosco pela página de contato.',
  },
  id: {
    h1: 'Tentang CardTara',
    subtitle:
      'CardTara adalah platform online gratis dengan 27 alat browser untuk menyalin emoji, simbol, kartu ucapan digital, lembar kerja guru, buku mewarnai, karakter Unicode, teks keren, nickname game, dan bio sosial.',
    missionTitle: 'Misi Kami',
    missionBody:
      'Membantu ekspresi digital melalui alat kreatif yang cepat, mudah diakses, dan gratis langsung di browser tanpa pendaftaran.',
    visionTitle: 'Visi Kami',
    visionBody:
      'Menghadirkan rangkaian alat digital tepercaya di bawah ekosistem PDFTara bagi kreator, guru, gamer, penulis, dan pengembang.',
    offersTitle: 'Apa yang Ditawarkan CardTara',
    offersList: [
      'Simbol Hati, Simbol Estetik, Panah & Penjelajah Unicode',
      'Em Dash (—), Derajat (°), Merek Dagang (™ © ®), Mata Uang & Pecahan',
      'Pembuat Lembar Kerja Guru A4 & Studio Mewarnai Digital',
      'Pencari Emoji dengan titik kode Unicode dan kombinasi',
      '25+ gaya Teks Keren Unicode & Pembuat Kartu Ucapan Animasi',
      'Generator nickname untuk Game, Discord, dan Roblox',
      'Pembuat Bio Instagram, LinkedIn Formatter & Tanda Tangan Email',
      'Pembersih Speaker 165Hz, AI Privacy Scrubber & Penguji Perangkat',
    ],
    privacyTitle: 'Privasi Lokal',
    privacyBody:
      'Semua konversi teks, lembar kerja, gambar, dan favorit diproses secara lokal di browser Anda.',
    globalTitle: 'Dukungan Global',
    globalBody:
      'Tersedia dalam 12 bahasa termasuk Indonesia, Inggris, Hindi, Spanyol, dan Portugis lengkap dengan mode gelap.',
    inclusiveTitle: 'Desain Inklusif',
    inclusiveBody:
      'Pintasan keyboard, kontras warna jelas, dan label aksesibel tersedia di setiap alat.',
    feedbackTitle: 'Masukan & Pengembangan',
    feedbackBody:
      'Punya saran koleksi simbol baru atau laporan kendala? Hubungi kami melalui halaman kontak.',
  },
  ar: {
    h1: 'حول CardTara',
    subtitle: 'CardTara هو منصة إبداعية مجانية على الإنترنت توفر الرموز التعبيرية والرموز وأحرف يونيكود والنصوص المزخرفة والألقاب وأدوات المتصفح الإبداعية.',
    missionTitle: 'مهمتنا',
    missionBody: 'مساعدة الناس على التعبير عن أنفسهم رقمياً من خلال أدوات إبداعية بسيطة وسهلة الوصول ومفيدة حقاً—بدون تسجيل.',
    visionTitle: 'رؤيتنا',
    visionBody: 'الحفاظ على مجموعة أدوات رقمية موثوقة تحت نظام PDFTara حيث يجد المبدعون واللاعبون والكتاب أدوات نظيفة في ثوانٍ.',
    offersTitle: 'ما يقدمه CardTara',
    offersList: [
      'مستكشف رموز القلب والرموز الجمالية والأسهم ويونيكود',
      'بحث شرطة Em (—) والدرجة (°) والعلامة التجارية (™ © ®)',
      'محول حالة النصوص ومنظف المسافات مع عدادات حية',
      'مستكشف الرموز التعبيرية القابل للبحث مع نقاط كود يونيكود',
      'أكثر من 25 نمط نص يونيكود مزخرف مع نسخ فوري',
      'مولدات أفكار أسماء الألعاب لديسكورد وروبلوكس',
      'صانع السيرة الذاتية لانستغرام مع معاينة حية لـ 150 حرفاً',
      'مولد النصوص غير المرئية ومحاكاة سرعة السيارة',
    ],
    privacyTitle: 'فلسفة الخصوصية',
    privacyBody: 'تعمل تحويلات النصوص، وتوليد الألقاب، والمفضلة محلياً في متصفحك دون الحاجة إلى حسابات أو رفع النصوص المدخلة.',
    globalTitle: 'سهولة الوصول العالمية',
    globalBody: 'يدعم CardTara 12 لغة بما في ذلك العربية والإيطالية والروسية والإنجليزية بتصميم متجاوب.',
    inclusiveTitle: 'تصميم شامل',
    inclusiveBody: 'اختصارات لوحة المفاتيح وتناسق الألوان عالي التباين مدمجة في كل أداة.',
    feedbackTitle: 'التطوير المستقبلي والتعليقات',
    feedbackBody: 'هل لديك اقتراح أو تقرير خطأ؟ تواصل معنا عبر صفحة الاتصال.',
  },
  it: {
    h1: 'Informazioni su CardTara',
    subtitle: 'CardTara è una piattaforma creativa online gratuita che offre emoji, simboli, caratteri Unicode, testo elegante, nickname e utilità basate su browser.',
    missionTitle: 'La Nostra Missione',
    missionBody: 'Aiutare le persone a esprimersi digitalmente attraverso strumenti creativi semplici, accessibili e utili, senza barriere di registrazione.',
    visionTitle: 'La Nostra Visione',
    visionBody: 'Mantenere un toolkit digitale affidabile nell’ecosistema PDFTara in cui creatori, giocatori e scrittori trovino utilità Unicode pulite.',
    offersTitle: 'Cosa Offre CardTara',
    offersList: [
      'Esploratore di Simboli Cuore, Aesthetic, Frecce e Unicode',
      'Trattino Em (—), Grado (°), Marchio (™ © ®), Valute e Frazioni',
      'Convertitore di maiuscole/minuscole e pulitore di spazi',
      'Esploratore di emoji ricercabile con punti di codice Unicode',
      'Oltre 25 stili di testo Unicode con copia e esportazione istantanea',
      'Generatori di nickname per gaming, Discord e Roblox',
      'Creatore di bio per Instagram con anteprima live di 150 caratteri',
      'Generatore di testo invisibile e simulatore virtuale di velocità',
    ],
    privacyTitle: 'Filosofia della Privacy',
    privacyBody: 'Le trasformazioni di testo, i preferiti e la cronologia recente funzionano localmente nel browser senza richiedere account.',
    globalTitle: 'Accessibilità Globale',
    globalBody: 'CardTara supporta 12 lingue tra cui italiano, arabo, russo, inglese e spagnolo.',
    inclusiveTitle: 'Design Inclusivo',
    inclusiveBody: 'Scorciatoie da tastiera e anelli di focus visibili sono integrati in ogni strumento.',
    feedbackTitle: 'Sviluppo Futuro e Feedback',
    feedbackBody: 'Hai un suggerimento o una segnalazione di bug? Contattaci tramite la nostra pagina di contatto.',
  },
  ru: {
    h1: 'О платформе CardTara',
    subtitle: 'CardTara — бесплатная творческая онлайн-платформа, предоставляющая эмодзи, символы, Unicode, красивый текст, никнеймы и браузерные утилиты.',
    missionTitle: 'Наша Миссия',
    missionBody: 'Помогать людям выражать себя с помощью простых и полезных творческих инструментов без барьеров регистрации.',
    visionTitle: 'Наше Видение',
    visionBody: 'Поддерживать надежный цифровой набор инструментов в экосистеме PDFTara для создателей и геймеров.',
    offersTitle: 'Что Предлагает CardTara',
    offersList: [
      'Символы сердечек, эстетические символы, стрелки и справочник Unicode',
      'Тире (—), Градус (°), Товарный знак (™ © ®), Валюты и Дроби',
      'Конвертер регистра и очиститель пробелов в реальном времени',
      'Поиск эмодзи с кодами Unicode и комбинациями',
      'Более 25 стилей Unicode-текста с мгновенным копированием',
      'Генераторы никнеймов для игр, Discord и Roblox',
      'Создатель био для Instagram с предпросмотром на 150 символов',
      'Генератор невидимого текста и симулятор скорости автомобиля',
    ],
    privacyTitle: 'Философия Конфиденциальности',
    privacyBody: 'Преобразования текста, избранное и история работают локально в вашем браузере через LocalStorage.',
    globalTitle: 'Глобальная Доступность',
    globalBody: 'CardTara поддерживает 12 языков включая русский, итальянский, арабский, английский и другие.',
    inclusiveTitle: 'Инклюзивный Дизайн',
    inclusiveBody: 'Сочетания клавиш и высококонтрастные цветовые палитры встроены в каждый инструмент.',
    feedbackTitle: 'Обратная Связь',
    feedbackBody: 'Есть предложение или отчет об ошибке? Свяжитесь с нами через страницу контактов.',
  },
};

export interface AllToolsCopy {
  subtitle: string;
  groups: {
    symbols: string;
    text: string;
    generators: string;
    utilities: string;
  };
}

export const ALL_TOOLS_COPY: Record<string, AllToolsCopy> = {
  en: {
    subtitle:
      'Browse all 27 free copy-paste utilities, symbol explorers, keyboard glyph lookups, printable worksheet studios, coloring pages, and browser tools on CardTara.',
    groups: {
      symbols: 'Emojis, Symbols, Keyboard Glyphs & Kaomoji',
      text: 'Fancy Text, Unicode Fonts & Case Converter',
      generators: 'Nickname, Bio & Puzzle Generators',
      utilities: 'Printable Studios, Cards & Browser Utilities',
    },
  },
  hi: {
    subtitle:
      'CardTara के सभी 27 मुफ्त कॉपी-पेस्ट टूल्स, सिंबल एक्सप्लोरर, ग्रीटिंग कार्ड मेकर, टीचर वर्कशीट मेकर, कलरिंग बुक, केस कन्वर्टर और ब्राउज़र टूल्स देखें।',
    groups: {
      symbols: 'इमोजी, सिंबल, कीबोर्ड चिह्न और काओमोजी',
      text: 'फैंसी टेक्स्ट, यूनिकोड फ़ॉन्ट और केस कन्वर्टर',
      generators: 'निकनेम, बायो और पज़ल जेनरेटर',
      utilities: 'प्रिंटेबल स्टूडियो, कार्ड और ब्राउज़र यूटिलिटीज',
    },
  },
  es: {
    subtitle:
      'Explora las 27 herramientas gratuitas de copiar y pegar, buscador de símbolos, fichas escolares, libro de colorear, conversor de mayúsculas y generadores en CardTara.',
    groups: {
      symbols: 'Emojis, Símbolos, Teclado y Kaomoji',
      text: 'Texto Elegante, Fuentes Unicode y Conversor',
      generators: 'Generadores de Apodos, Bios y Juegos',
      utilities: 'Estudios Imprimibles y Utilidades Web',
    },
  },
  pt: {
    subtitle:
      'Explore todas as 27 ferramentas gratuitas de copiar e colar, buscador de símbolos, atividades escolares, conversor de texto e geradores na CardTara.',
    groups: {
      symbols: 'Emojis, Símbolos, Teclado e Kaomoji',
      text: 'Texto Estiloso, Fontes Unicode e Conversor',
      generators: 'Geradores de Nicks, Bios e Jogos',
      utilities: 'Estúdios Imprimíveis e Utilitários Web',
    },
  },
  id: {
    subtitle:
      'Jelajahi semua 27 alat salin tempel gratis, pencari simbol, lembar kerja guru, buku mewarnai, pengubah huruf, dan utilitas browser di CardTara.',
    groups: {
      symbols: 'Emoji, Simbol, Tombol Keyboard & Kaomoji',
      text: 'Teks Keren, Font Unicode & Pengubah Huruf',
      generators: 'Generator Nickname, Bio & Puzzle',
      utilities: 'Studio Cetak & Utilitas Kreatif Browser',
    },
  },
  ja: {
    subtitle:
      'CardTaraの27の無料コピー＆ペーストツール、記号検索、ワークシート作成、塗り絵スタジオ、テキスト変換、ジェネレーターを一覧で探索できます。',
    groups: {
      symbols: '絵文字・記号・キーボード文字・顔文字',
      text: 'ファンシーテキスト・Unicode・ケース変換',
      generators: 'ニックネーム・プロフィール・パズル作成',
      utilities: '印刷スタジオ・カード・ブラウザユーティリティ',
    },
  },
  zh: {
    subtitle:
      '浏览 CardTara 全部 27 款免费在线工具，包含表情符号、特殊符号、教师练习纸生成器、数字填色本、花体字转换与浏览器实用程序。',
    groups: {
      symbols: '表情符号、特殊符号、键盘字符与颜文字',
      text: '花体字、Unicode 字体与大小写转换',
      generators: '昵称、简介与益智文字生成器',
      utilities: '打印工作区、贺卡与浏览器实用工具',
    },
  },
  fr: {
    subtitle:
      'Parcourez les 27 outils gratuits de CardTara : émojis, symboles, fiches pédagogiques imprimables, coloriage numérique, texte stylé et utilitaires navigateur.',
    groups: {
      symbols: 'Émojis, Symboles, Clavier & Kaomoji',
      text: 'Texte Stylé, Polices Unicode & Casse',
      generators: 'Générateurs de Pseudos, Bios & Jeux',
      utilities: 'Studios Imprimables, Cartes & Utilitaires',
    },
  },
  de: {
    subtitle:
      'Entdecken Sie alle 27 kostenlosen CardTara-Tools: Emojis, Symbole, Arbeitsblatt-Generator, digitales Malbuch, Schrifteffekte und Browser-Dienstprogramme.',
    groups: {
      symbols: 'Emojis, Symbole, Tastatur & Kaomoji',
      text: 'Schöner Text, Unicode-Schriften & Konverter',
      generators: 'Spitznamen-, Bio- & Rätsel-Generatoren',
      utilities: 'Druck-Studios, Grußkarten & Browser-Tools',
    },
  },
  ar: {
    subtitle:
      'تصفح جميع أدوات CardTara المجانية البالغ عددها 27 أداة للرموز التعبيرية والنصوص المزخرفة وأوراق العمل والتلوين وأدوات المتصفح.',
    groups: {
      symbols: 'الرموز التعبيرية والرموز ولوحة المفاتيح',
      text: 'النصوص المزخرفة ومحول حالة الأحرف',
      generators: 'مولدات الألقاب والبايو والألغاز',
      utilities: 'استوديوهات الطباعة والبطاقات وأدوات المتصفح',
    },
  },
  it: {
    subtitle:
      'Esplora tutti i 27 strumenti gratuiti su CardTara: emoji, simboli, schede didattiche stampabili, libro da colorare, testo stilizzato e utilità browser.',
    groups: {
      symbols: 'Emoji, Simboli, Tastiera e Kaomoji',
      text: 'Testo Stilizzato, Unicode e Maiuscole',
      generators: 'Generatori di Nickname, Bio e Giochi',
      utilities: 'Studi Stampabili, Biglietti e Utilità Web',
    },
  },
  ru: {
    subtitle:
      'Откройте все 27 бесплатных инструментов CardTara: эмодзи, символы, генератор рабочих листов, цифровая раскраска, красивый текст и браузерные утилиты.',
    groups: {
      symbols: 'Эмодзи, Символы, Клавиатура и Каомодзи',
      text: 'Красивый Текст, Шрифты Unicode и Регистр',
      generators: 'Генераторы Никнеймов, Био и Головоломок',
      utilities: 'Студии Печати, Открытки и Браузерные Утилиты',
    },
  },
};

export interface ContactCopy {
  h1: string;
  subtitle: string;
  inquiryLabel: string;
  nameLabel: string;
  emailLabel: string;
  subjectLabel: string;
  messageLabel: string;
  submitLabel: string;
  directEmailTitle: string;
  topicsTitle: string;
}

export const CONTACT_COPY: Record<string, ContactCopy> = {
  en: {
    h1: 'Contact CardTara',
    subtitle:
      'Share feedback, report a bug, request a new Unicode collection, or reach out with business and privacy inquiries.',
    inquiryLabel: 'Inquiry Type',
    nameLabel: 'Name',
    emailLabel: 'Email',
    subjectLabel: 'Subject',
    messageLabel: 'Message',
    submitLabel: 'Prepare Message',
    directEmailTitle: 'Direct Contact Email',
    topicsTitle: 'Topics We Welcome',
  },
  hi: {
    h1: 'CardTara से संपर्क करें',
    subtitle:
      'सुझाव भेजें, बग रिपोर्ट करें, नए यूनिकोड सिंबल की मांग करें या व्यावसायिक और गोपनीयता प्रश्नों के लिए संपर्क करें।',
    inquiryLabel: 'संपर्क का प्रकार',
    nameLabel: 'नाम',
    emailLabel: 'ईमेल',
    subjectLabel: 'विषय',
    messageLabel: 'संदेश',
    submitLabel: 'संदेश तैयार करें',
    directEmailTitle: 'सीधा संपर्क ईमेल',
    topicsTitle: 'किन विषयों पर संपर्क करें',
  },
  es: {
    h1: 'Contacto CardTara',
    subtitle:
      'Envía comentarios, reporta errores, solicita nuevas colecciones Unicode o contáctanos por consultas comerciales y privacidad.',
    inquiryLabel: 'Tipo de Consulta',
    nameLabel: 'Nombre',
    emailLabel: 'Correo Electrónico',
    subjectLabel: 'Asunto',
    messageLabel: 'Mensaje',
    submitLabel: 'Preparar Mensaje',
    directEmailTitle: 'Correo de Contacto Directo',
    topicsTitle: 'Temas Bienvenidos',
  },
  pt: {
    h1: 'Contato CardTara',
    subtitle:
      'Envie sugestões, relate erros, peça novas coleções Unicode ou entre em contato sobre parcerias e privacidade.',
    inquiryLabel: 'Tipo de Contato',
    nameLabel: 'Nome',
    emailLabel: 'E-mail',
    subjectLabel: 'Assunto',
    messageLabel: 'Mensagem',
    submitLabel: 'Preparar Mensagem',
    directEmailTitle: 'E-mail Direto',
    topicsTitle: 'Assuntos Bem-Vindos',
  },
  id: {
    h1: 'Hubungi CardTara',
    subtitle:
      'Bagikan masukan, laporkan bug, minta koleksi Unicode baru, atau hubungi kami untuk pertanyaan bisnis dan privasi.',
    inquiryLabel: 'Jenis Pertanyaan',
    nameLabel: 'Nama',
    emailLabel: 'Email',
    subjectLabel: 'Subjek',
    messageLabel: 'Pesan',
    submitLabel: 'Siapkan Pesan',
    directEmailTitle: 'Email Kontak Langsung',
    topicsTitle: 'Topik yang Kami Terima',
  },
  ja: {
    h1: 'CardTara お問い合わせ',
    subtitle:
      'ご意見・ご要望、不具合の報告、新しいUnicode記号やツールのリクエスト、プライバシーや法人のお問い合わせはこちら。',
    inquiryLabel: 'お問い合わせ種別',
    nameLabel: 'お名前',
    emailLabel: 'メールアドレス',
    subjectLabel: '件名',
    messageLabel: 'メッセージ',
    submitLabel: 'メール下書きを作成',
    directEmailTitle: '直通連絡メールアドレス',
    topicsTitle: 'お問い合わせ内容の例',
  },
  zh: {
    h1: '联系 CardTara',
    subtitle:
      '欢迎分享反馈、报告问题、请求新增 Unicode 符号与实用工具，或就商务与隐私合规事宜与我们联系。',
    inquiryLabel: '咨询类型',
    nameLabel: '您的姓名',
    emailLabel: '电子邮箱',
    subjectLabel: '主题',
    messageLabel: '留言内容',
    submitLabel: '生成邮件草稿',
    directEmailTitle: '直连联系邮箱',
    topicsTitle: '欢迎沟通的主题',
  },
  fr: {
    h1: 'Contacter CardTara',
    subtitle:
      'Partagez vos retours, signalez un bug, demandez de nouveaux symboles Unicode ou contactez-nous pour toute question commerciale ou de confidentialité.',
    inquiryLabel: 'Type de Demande',
    nameLabel: 'Nom',
    emailLabel: 'E-mail',
    subjectLabel: 'Objet',
    messageLabel: 'Message',
    submitLabel: 'Préparer le Message',
    directEmailTitle: 'E-mail de Contact Direct',
    topicsTitle: 'Sujets Acceptés',
  },
  de: {
    h1: 'CardTara Kontakt',
    subtitle:
      'Senden Sie Feedback, melden Sie Fehler, wünschen Sie neue Unicode-Symbole oder kontaktieren Sie uns zu Datenschutz- und Geschäftsanfragen.',
    inquiryLabel: 'Anfragetyp',
    nameLabel: 'Name',
    emailLabel: 'E-Mail',
    subjectLabel: 'Betreff',
    messageLabel: 'Nachricht',
    submitLabel: 'Nachricht vorbereiten',
    directEmailTitle: 'Direkte Kontakt-E-Mail',
    topicsTitle: 'Willkommene Themen',
  },
  ar: {
    h1: 'اتصل بـ CardTara',
    subtitle:
      'شارك ملاحظاتك، أبلغ عن خطأ، اطلب رموزاً وأدوات جديدة، أو تواصل معنا لاستفسارات الأعمال والخصوصية.',
    inquiryLabel: 'نوع الاستفسار',
    nameLabel: 'الاسم',
    emailLabel: 'البريد الإلكتروني',
    subjectLabel: 'الموضوع',
    messageLabel: 'الرسالة',
    submitLabel: 'تجهيز الرسالة',
    directEmailTitle: 'البريد الإلكتروني المباشر',
    topicsTitle: 'المواضيع التي نرحب بها',
  },
  it: {
    h1: 'Contatta CardTara',
    subtitle:
      'Invia feedback, segnala un problema, richiedi nuovi simboli Unicode o scrivici per richieste editoriali e sulla privacy.',
    inquiryLabel: 'Tipo di Richiesta',
    nameLabel: 'Nome',
    emailLabel: 'Email',
    subjectLabel: 'Oggetto',
    messageLabel: 'Messaggio',
    submitLabel: 'Prepara Messaggio',
    directEmailTitle: 'Email di Contatto Diretta',
    topicsTitle: 'Argomenti Accolti',
  },
  ru: {
    h1: 'Связаться с CardTara',
    subtitle:
      'Оставьте отзыв, сообщите об ошибке, предложите новые символы Unicode или напишите нам по вопросам конфиденциальности и сотрудничества.',
    inquiryLabel: 'Тип обращения',
    nameLabel: 'Имя',
    emailLabel: 'Email',
    subjectLabel: 'Тема',
    messageLabel: 'Сообщение',
    submitLabel: 'Подготовить сообщение',
    directEmailTitle: 'Прямой Email для связи',
    topicsTitle: 'Темы обращений',
  },
};

export interface LegalLocalizedHeadings {
  privacyTitle: string;
  privacySections: [string, string, string, string, string, string];
  termsTitle: string;
  termsSections: [string, string, string, string, string];
  disclaimerTitle: string;
  disclaimerSubtitle: string;
  disclaimerSections: [string, string, string, string, string];
  accessibilityTitle: string;
  accessibilitySubtitle: string;
  accessibilitySections: [string, string, string, string];
}

export const LEGAL_HEADINGS: Record<string, LegalLocalizedHeadings> = {
  en: {
    privacyTitle: 'Privacy Policy',
    privacySections: [
      '1. Overview & Browser Processing',
      '2. LocalStorage (Favorites & Recently Used)',
      '3. Technical Information, Cookies, Analytics & Advertising',
      '4. Third-Party Services & Links',
      '5. Data Retention & User Rights',
      '6. Privacy Contact',
    ],
    termsTitle: 'Terms of Use',
    termsSections: [
      '1. Acceptable Use & User Responsibilities',
      '2. Intellectual Property & Generated Content',
      '3. Tool Limitations & Availability',
      '4. Limitation of Liability',
      '5. Changes & Contact',
    ],
    disclaimerTitle: 'Disclaimer',
    disclaimerSubtitle: 'Important information about CardTara tools and external brands',
    disclaimerSections: [
      'Tools Provided As-Is',
      'Unicode & Platform Compatibility',
      'Gaming & Social Name Availability',
      'Virtual Car Speed Test Notice',
      'No Third-Party Affiliation',
    ],
    accessibilityTitle: 'Accessibility Statement',
    accessibilitySubtitle: 'Committed to accessible creative tools for everyone',
    accessibilitySections: [
      'Keyboard Accessibility',
      'Screen Readers & Semantic Markup',
      'Contrast, Text Resizing & Reduced Motion',
      'Accessibility Feedback',
    ],
  },
  hi: {
    privacyTitle: 'गोपनीयता नीति (Privacy Policy)',
    privacySections: [
      '1. अवलोकन और ब्राउज़र प्रोसेसिंग',
      '2. LocalStorage (पसंदीदा और हाल के आइटम)',
      '3. तकनीकी जानकारी, कुकीज़, एनालिटिक्स और विज्ञापन',
      '4. थर्ड-पार्टी सेवाएं और लिंक',
      '5. डेटा संग्रहण और उपयोगकर्ता अधिकार',
      '6. गोपनीयता संपर्क',
    ],
    termsTitle: 'उपयोग की शर्तें (Terms of Use)',
    termsSections: [
      '1. स्वीकार्य उपयोग और उपयोगकर्ता की जिम्मेदारी',
      '2. बौद्धिक संपदा और जेनरेट की गई सामग्री',
      '3. टूल सीमाएं और उपलब्धता',
      '4. दायित्व की सीमा',
      '5. बदलाव और संपर्क',
    ],
    disclaimerTitle: 'अस्वीकरण (Disclaimer)',
    disclaimerSubtitle: 'CardTara टूल्स और बाहरी ब्रांड्स से जुड़ी महत्वपूर्ण जानकारी',
    disclaimerSections: [
      'टूल्स की उपलब्धता',
      'यूनिकोड और प्लेटफॉर्म संगतता',
      'गेमिंग और सोशल नाम की उपलब्धता',
      'वर्चुअल कार स्पीड टेस्ट सूचना',
      'कोई थर्ड-पार्टी संबद्धता नहीं',
    ],
    accessibilityTitle: 'एक्सेसिबिलिटी विवरण',
    accessibilitySubtitle: 'सभी उपयोगकर्ताओं के लिए सुलभ क्रिएटिव टूल्स',
    accessibilitySections: [
      'कीबोर्ड एक्सेसिबिलिटी',
      'स्क्रीन रीडर और सेमेंटिक HTML',
      'कंट्रास्ट, टेक्स्ट आकार और रिड्यूस्ड मोशन',
      'एक्सेसिबिलिटी प्रतिक्रिया',
    ],
  },
  es: {
    privacyTitle: 'Política de Privacidad',
    privacySections: [
      '1. Resumen y Procesamiento en el Navegador',
      '2. LocalStorage (Favoritos e Historial)',
      '3. Información Técnica, Cookies, Analítica y Publicidad',
      '4. Servicios y Enlaces de Terceros',
      '5. Retención de Datos y Derechos del Usuario',
      '6. Contacto de Privacidad',
    ],
    termsTitle: 'Términos de Uso',
    termsSections: [
      '1. Uso Aceptable y Responsabilidades',
      '2. Propiedad Intelectual y Contenido Generado',
      '3. Limitaciones y Disponibilidad',
      '4. Limitación de Responsabilidad',
      '5. Cambios y Contacto',
    ],
    disclaimerTitle: 'Aviso Legal',
    disclaimerSubtitle: 'Información importante sobre herramientas CardTara y marcas externas',
    disclaimerSections: [
      'Herramientas Tal Cual',
      'Compatibilidad Unicode y Plataformas',
      'Disponibilidad de Nombres en Juegos y Redes',
      'Aviso del Test Virtual de Velocidad',
      'Sin Afiliación con Terceros',
    ],
    accessibilityTitle: 'Declaración de Accesibilidad',
    accessibilitySubtitle: 'Comprometidos con herramientas creativas accesibles para todos',
    accessibilitySections: [
      'Accesibilidad por Teclado',
      'Lectores de Pantalla y HTML Semántico',
      'Contraste, Tamaño de Texto y Movimiento Reducido',
      'Comentarios sobre Accesibilidad',
    ],
  },
  pt: {
    privacyTitle: 'Política de Privacidade',
    privacySections: [
      '1. Visão Geral e Processamento no Navegador',
      '2. LocalStorage (Favoritos e Recentes)',
      '3. Informações Técnicas, Cookies, Análise e Publicidade',
      '4. Serviços e Links de Terceiros',
      '5. Retenção de Dados e Direitos do Usuário',
      '6. Contato de Privacidade',
    ],
    termsTitle: 'Termos de Uso',
    termsSections: [
      '1. Uso Aceitável e Responsabilidades',
      '2. Propriedade Intelectual e Conteúdo Gerado',
      '3. Limitações e Disponibilidade',
      '4. Limitação de Responsabilidade',
      '5. Alterações e Contato',
    ],
    disclaimerTitle: 'Aviso Legal',
    disclaimerSubtitle: 'Informações importantes sobre ferramentas CardTara e marcas externas',
    disclaimerSections: [
      'Ferramentas Como Estão',
      'Compatibilidade Unicode e Plataformas',
      'Disponibilidade de Nomes em Jogos e Redes',
      'Aviso do Teste Virtual de Velocidade',
      'Sem Afiliação com Terceiros',
    ],
    accessibilityTitle: 'Declaração de Acessibilidade',
    accessibilitySubtitle: 'Compromisso com ferramentas criativas acessíveis para todos',
    accessibilitySections: [
      'Acessibilidade por Teclado',
      'Leitores de Tela e Marcação Semântica',
      'Contraste, Tamanho de Fonte e Movimento Reduzido',
      'Feedback de Acessibilidade',
    ],
  },
  id: {
    privacyTitle: 'Kebijakan Privasi',
    privacySections: [
      '1. Ringkasan & Pemrosesan Browser',
      '2. LocalStorage (Favorit & Baru Digunakan)',
      '3. Informasi Teknis, Cookie, Analitik & Iklan',
      '4. Layanan & Tautan Pihak Ketiga',
      '5. Retensi Data & Hak Pengguna',
      '6. Kontak Privasi',
    ],
    termsTitle: 'Ketentuan Penggunaan',
    termsSections: [
      '1. Penggunaan yang Wajar & Tanggung Jawab',
      '2. Kekayaan Intelektual & Konten yang Dihasilkan',
      '3. Batasan & Ketersediaan Alat',
      '4. Batasan Tanggung Jawab',
      '5. Perubahan & Kontak',
    ],
    disclaimerTitle: 'Penafian',
    disclaimerSubtitle: 'Informasi penting mengenai alat CardTara dan merek pihak ketiga',
    disclaimerSections: [
      'Alat Disediakan Sebagaimana Adanya',
      'Kompatibilitas Unicode & Platform',
      'Ketersediaan Nama Game & Media Sosial',
      'Pemberitahuan Tes Kecepatan Mobil Virtual',
      'Tidak Ada Afiliasi Pihak Ketiga',
    ],
    accessibilityTitle: 'Pernyataan Aksesibilitas',
    accessibilitySubtitle: 'Berkomitmen pada alat kreatif yang mudah diakses semua orang',
    accessibilitySections: [
      'Aksesibilitas Keyboard',
      'Pembaca Layar & Markup Semantik',
      'Kontras, Ukuran Teks & Gerakan Terbatas',
      'Masukan Aksesibilitas',
    ],
  },
  ja: {
    privacyTitle: 'プライバシーポリシー',
    privacySections: [
      '1. 概要とブラウザ処理',
      '2. LocalStorage（お気に入り・履歴）',
      '3. 技術情報、Cookie、広告',
      '4. サードパーティサービス',
      '5. データの保持とユーザーの権利',
      '6. お問い合わせ',
    ],
    termsTitle: '利用規約',
    termsSections: [
      '1. 許容される利用と責任',
      '2. 知的財産権とコンテンツ',
      '3. 制限と可用性',
      '4. 責任の制限',
      '5. 変更と連絡先',
    ],
    disclaimerTitle: '免責事項',
    disclaimerSubtitle: 'CardTaraツールおよび商標に関する重要情報',
    disclaimerSections: [
      '現状有姿での提供',
      'Unicodeおよびプラットフォームの互換性',
      'ゲーム・SNSのネーム利用',
      '車速シミュレーターの注意',
      'サードパーティとの非提携',
    ],
    accessibilityTitle: 'アクセシビリティ方針',
    accessibilitySubtitle: 'すべてのユーザーに向けたアクセシブルなクリエイティブツールの提供',
    accessibilitySections: [
      'キーボードアクセシビリティ',
      'スクリーンリーダー対応',
      'コントラスト・モーション軽減',
      'フィードバック',
    ],
  },
  zh: {
    privacyTitle: '隐私政策',
    privacySections: [
      '1. 概述与浏览器处理',
      '2. LocalStorage（收藏夹与历史记录）',
      '3. 技术信息、Cookie、分析与广告',
      '4. 第三方服务与链接',
      '5. 数据保留与用户权利',
      '6. 隐私联系人',
    ],
    termsTitle: '使用条款',
    termsSections: [
      '1. 可接受的使用与责任',
      '2. 知识产权与生成内容',
      '3. 限制与可用性',
      '4. 责任限制',
      '5. 变更与联系方式',
    ],
    disclaimerTitle: '免责声明',
    disclaimerSubtitle: '关于 CardTara 工具及第三方商标的重要信息',
    disclaimerSections: [
      '按原样提供工具',
      'Unicode 与平台兼容性',
      '游戏及社交平台名称可用性',
      '虚拟车速测试通知',
      '无第三方关联',
    ],
    accessibilityTitle: '无障碍声明',
    accessibilitySubtitle: '致力于为所有人提供易于访问的创意工具',
    accessibilitySections: [
      '键盘无障碍',
      '屏幕阅读器与语义化标记',
      '对比度、文字大小与精简动效',
      '无障碍反馈',
    ],
  },
  fr: {
    privacyTitle: 'Politique de Confidentialité',
    privacySections: [
      '1. Aperçu et Traitement Navigateur',
      '2. LocalStorage (Favoris et Historique)',
      '3. Infos Techniques, Cookies et Publicité',
      '4. Services et Liens Tiers',
      '5. Conservation et Droits des Utilisateurs',
      '6. Contact Confidentialité',
    ],
    termsTitle: 'Conditions d\'Utilisation',
    termsSections: [
      '1. Utilisation Acceptable et Responsabilités',
      '2. Propriété Intellectuelle et Contenu',
      '3. Limitations et Disponibilité',
      '4. Limitation de Responsabilité',
      '5. Modifications et Contact',
    ],
    disclaimerTitle: 'Avertissement',
    disclaimerSubtitle: 'Informations importantes sur les outils CardTara et marques tierces',
    disclaimerSections: [
      'Outils Tels Quels',
      'Compatibilité Unicode et Plateformes',
      'Disponibilité des Noms sur les Jeux',
      'Avis Test de Vitesse Virtuel',
      'Aucune Affiliation Tiers',
    ],
    accessibilityTitle: 'Déclaration d\'Accessibilité',
    accessibilitySubtitle: 'Engagés pour des outils créatifs accessibles à tous',
    accessibilitySections: [
      'Accessibilité Clavier',
      'Lecteurs d’Écran et Sémantique',
      'Contraste, Taille de Police et Mouvement',
      'Commentaires d\'Accessibilité',
    ],
  },
  de: {
    privacyTitle: 'Datenschutzrichtlinie',
    privacySections: [
      '1. Übersicht & Browser-Verarbeitung',
      '2. LocalStorage (Favoriten & Verlauf)',
      '3. Technische Infos, Cookies & Werbung',
      '4. Drittanbieter-Dienste & Links',
      '5. Datenspeicherung & Benutzerrechte',
      '6. Datenschutz-Kontakt',
    ],
    termsTitle: 'Nutzungsbedingungen',
    termsSections: [
      '1. Zulässige Nutzung & Verantwortlichkeit',
      '2. Geistiges Eigentum & Inhalte',
      '3. Einschränkungen & Verfügbarkeit',
      '4. Haftungsbeschränkung',
      '5. Änderungen & Kontakt',
    ],
    disclaimerTitle: 'Haftungsausschluss',
    disclaimerSubtitle: 'Wichtige Informationen zu CardTara-Tools und Marken',
    disclaimerSections: [
      'Tools Wie Besehen',
      'Unicode- & Plattform-Kompatibilität',
      'Verfügbarkeit von Namen in Spielen',
      'Hinweis zum virtuellen Geschwindigkeitstest',
      'Keine Drittanbieter-Partnerschaft',
    ],
    accessibilityTitle: 'Barrierefreiheitserklärung',
    accessibilitySubtitle: 'Verpflichtung zu barrierefreien Kreativ-Tools für alle',
    accessibilitySections: [
      'Tastatur-Barrierefreiheit',
      'Screenreader & Semantik',
      'Kontrast, Schriftgröße & Reduzierte Bewegung',
      'Feedback zur Barrierefreiheit',
    ],
  },
  ar: {
    privacyTitle: 'سياسة الخصوصية',
    privacySections: [
      '1. نظرة عامة ومعالجة المتصفح المحلية',
      '2. LocalStorage و IndexedDB (المفضلة والمسودات)',
      '3. المعلومات الفنية وملفات تعريف الارتباط و Google AdSense',
      '4. خدمات وروابط الجهات الخارجية',
      '5. الاحتفاظ بالبيانات وحقوق الخصوصية',
      '6. التواصل بخصوص الخصوصية',
    ],
    termsTitle: 'شروط الاستخدام',
    termsSections: [
      '1. الاستخدام المقبول ومسؤوليات المستخدم',
      '2. الملكية الفكرية والمحتوى المنشأ',
      '3. حدود الأدوات والتوافر',
      '4. تحديد المسؤولية',
      '5. التعديلات والتواصل',
    ],
    disclaimerTitle: 'إخلاء المسؤولية',
    disclaimerSubtitle: 'معلومات مهمة حول أدوات CardTara والعلامات التجارية الخارجية',
    disclaimerSections: [
      'الأدوات متوفرة كما هي',
      'توافق يونيكود والمنصات',
      'توافر أسماء الألعاب والمنصات',
      'إشعار اختبار سرعة السيارة الافتراضي',
      'عدم وجود ارتباط بجهات خارجية',
    ],
    accessibilityTitle: 'بيان إمكانية الوصول',
    accessibilitySubtitle: 'الالتزام بتوفير أدوات إبداعية سهلة الوصول للجميع',
    accessibilitySections: [
      'إمكانية الوصول بلوحة المفاتيح',
      'قارئات الشاشة والهيكل الدلالي',
      'التباين وحجم النص وتقليل الحركة',
      'ملاحظات إمكانية الوصول',
    ],
  },
  it: {
    privacyTitle: 'Informativa sulla Privacy',
    privacySections: [
      '1. Panoramica ed Elaborazione nel Browser',
      '2. LocalStorage e IndexedDB (Preferiti e Bozze)',
      '3. Informazioni Tecniche, Cookie, Analisi e Google AdSense',
      '4. Servizi e Collegamenti di Terze Parti',
      '5. Conservazione dei Dati e Diritti dell’Utente',
      '6. Contatto Privacy',
    ],
    termsTitle: 'Termini di Utilizzo',
    termsSections: [
      '1. Uso Accettabile e Responsabilità',
      '2. Proprietà Intellettuale e Contenuti Generati',
      '3. Limitazioni e Disponibilità degli Strumenti',
      '4. Limitazione di Responsabilità',
      '5. Modifiche e Contatti',
    ],
    disclaimerTitle: 'Esclusione di Responsabilità',
    disclaimerSubtitle: 'Informazioni importanti sugli strumenti CardTara e marchi terzi',
    disclaimerSections: [
      'Strumenti Forniti Così Come Sono',
      'Compatibilità Unicode e Piattaforme',
      'Disponibilità Nomi per Giochi e Social',
      'Avviso sul Test di Velocità Virtuale',
      'Nessuna Affiliazione con Terze Parti',
    ],
    accessibilityTitle: 'Dichiarazione di Accessibilità',
    accessibilitySubtitle: 'Impegnati per strumenti creativi accessibili a tutti',
    accessibilitySections: [
      'Accessibilità da Tastiera',
      'Screen Reader e HTML Semantico',
      'Contrasto, Dimensione Testo e Movimento Ridotto',
      'Feedback sull’Accessibilità',
    ],
  },
  ru: {
    privacyTitle: 'Политика конфиденциальности',
    privacySections: [
      '1. Обзор и локальная обработка в браузере',
      '2. LocalStorage и IndexedDB (Избранное и черновики)',
      '3. Технические данные, Cookie, аналитика и Google AdSense',
      '4. Сторонние сервисы и ссылки',
      '5. Хранение данных и права пользователей',
      '6. Контакты по вопросам конфиденциальности',
    ],
    termsTitle: 'Условия использования',
    termsSections: [
      '1. Допустимое использование и ответственность',
      '2. Интеллектуальная собственность и созданный контент',
      '3. Ограничения и доступность инструментов',
      '4. Ограничение ответственности',
      '5. Изменения и контакты',
    ],
    disclaimerTitle: 'Отказ от ответственности',
    disclaimerSubtitle: 'Важная информация об инструментах CardTara и сторонних брендах',
    disclaimerSections: [
      'Инструменты предоставляются «как есть»',
      'Совместимость Unicode и платформ',
      'Доступность никнеймов в играх и соцсетях',
      'Уведомление о виртуальном тесте скорости',
      'Отсутствие аффилированности с третьими лицами',
    ],
    accessibilityTitle: 'Заявление о доступности',
    accessibilitySubtitle: 'Стремление к созданию удобных творческих инструментов для всех',
    accessibilitySections: [
      'Навигация с клавиатуры',
      'Программы чтения с экрана и семантика',
      'Контрастность, масштаб шрифта и уменьшение движения',
      'Обратная связь по доступности',
    ],
  },
};
