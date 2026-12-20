import { Language } from '@/lib/i18n/languages';

export interface OccasionUiStrings {
  studioBreadcrumb: string;
  whyCreatePrefix: string;
  whyCreateSuffix: string;
  faqTitle: string;
  popularSearchesPrefix: string;
  popularSearchesSuffix: string;
  exploreMoreTitle: string;
  cardsSuffix: string;
  browseStudiosTitle: string;
  browseStudiosSubtitle: string;
}

export interface OccasionLangTemplate {
  makerTitle: string;
  subtitleFn: (occasionName: string) => string;
  descriptionFn: (occasionName: string) => string;
  highlightsFn: (occasionName: string) => string[];
  faqsFn: (occasionName: string) => Array<{ question: string; answer: string }>;
  keywordsFn: (occasionName: string) => string[];
  ui: OccasionUiStrings;
}

export const OCCASION_LOCALIZATION_TEMPLATES: Record<
  Exclude<Language, 'en'>,
  OccasionLangTemplate
> = {
  hi: {
    makerTitle: 'फ्री ग्रीटिंग कार्ड मेकर',
    subtitleFn: (name) =>
      `${name} के लिए सुंदर टेम्पलेट्स, अपनी फोटो, कस्टम नाम और हिंदी-अंग्रेजी शुभकामनाओं के साथ मुफ्त डिजिटल कार्ड और WhatsApp स्टेटस बनाएं।`,
    descriptionFn: (name) =>
      `${name} ग्रीटिंग कार्ड अपनी फोटो, नाम, शायरी और म्यूजिक इफेक्ट्स के साथ फ्री बनाएं। बिना लॉगिन PNG, JPG, प्रिंटेबल PDF या QR लिंक डाउनलोड करें।`,
    highlightsFn: (name) => [
      `${name} के लिए खास रंगीन टेम्पलेट्स, फोटो फ्रेम और एनिमेटेड इफेक्ट्स`,
      `तैयार हिंदी, हिंग्लिश और अंग्रेजी ${name} शुभकामनाएं व शायरी ऑफलाइन उपलब्ध`,
      `बिना किसी वॉटरमार्क के 9:16 WhatsApp स्टेटस, PNG, JPG और PDF तुरंत डाउनलोड करें`,
    ],
    faqsFn: (name) => [
      {
        question: `क्या मैं ${name} कार्ड पर अपनी फोटो और नाम फ्री में जोड़ सकता हूँ?`,
        answer:
          'हाँ। Info टैब में अपना व प्राप्तकर्ता का नाम लिखें, Photo Studio से अपनी फोटो अपलोड करें और बिना किसी लॉगिन या वॉटरमार्क के PNG, JPG या PDF डाउनलोड करें।',
      },
      {
        question: `${name} का ग्रीटिंग कार्ड WhatsApp पर कैसे शेयर करें?`,
        answer:
          'आप एनिमेटेड सरप्राइज लिंक या QR कोड कॉपी करके भेज सकते हैं, या फिर 9:16 WhatsApp Status इमेज डाउनलोड करके सीधे शेयर कर सकते हैं।',
      },
    ],
    keywordsFn: (name) => [
      `${name} ग्रीटिंग कार्ड मेकर`,
      `${name} फोटो कार्ड फ्री`,
      `${name} शुभकामनाएं हिंदी`,
      `${name} whatsapp status मेकर`,
      `मुफ्त ग्रीटिंग कार्ड ऑनलाइन`,
    ],
    ui: {
      studioBreadcrumb: 'ग्रीटिंग कार्ड स्टूडियो',
      whyCreatePrefix: 'CardTara पर ',
      whyCreateSuffix: ' कार्ड क्यों बनाएं?',
      faqTitle: 'अक्सर पूछे जाने वाले सवाल',
      popularSearchesPrefix: 'लोकप्रिय ',
      popularSearchesSuffix: ' कार्ड खोजें',
      exploreMoreTitle: 'अन्य अवसरों के ग्रीटिंग कार्ड देखें',
      cardsSuffix: 'कार्ड',
      browseStudiosTitle: 'सभी अवसरों के कार्ड स्टूडियो और शुभकामनाएं देखें',
      browseStudiosSubtitle:
        'हर त्योहार और खास अवसर के लिए थीम, इफेक्ट्स और हिंदी/हिंग्लिश/अंग्रेजी शुभकामनाओं से सजे कार्ड स्टूडियो खोलें।',
    },
  },
  de: {
    makerTitle: 'Kostenloser Grußkarten-Maker',
    subtitleFn: (name) =>
      `Gestalten Sie individuelle ${name}-Grußkarten mit eigenem Foto, persönlichem Namen, Animationen und Sofort-Download als PNG, JPG oder druckfertiges PDF.`,
    descriptionFn: (name) =>
      `Kostenlose ${name}-Grußkarten direkt im Browser erstellen: mit eigenem Foto, animierten Effekten, QR-Code-Link und PNG/PDF-Export ohne Anmeldung.`,
    highlightsFn: (name) => [
      `Fertige ${name}-Designvorlagen mit Fotorahmen, Filtern und Partikeleffekten`,
      `Interaktiver Überraschungsumschlag per Link, QR-Code oder hochauflösender Bilddatei`,
      `100 % datenschutzfreundlich im Browser – Export als 1080×1350 PNG, 9:16 Story oder PDF ohne Wasserzeichen`,
    ],
    faqsFn: (name) => [
      {
        question: `Kann ich auf meiner ${name}-Karte ein eigenes Foto und einen Namen hinzufügen?`,
        answer:
          'Ja. Geben Sie im Bereich Info den Empfänger- und Absendernamen ein, laden Sie lokal im Browser ein Foto hoch und exportieren Sie Ihre fertige Karte sofort als PNG, JPG oder PDF.',
      },
      {
        question: `Ist der ${name}-Grußkarten-Maker komplett kostenlos und ohne Registrierung?`,
        answer:
          'Ja. Alle Vorlagen, Effekte, QR-Links und hochauflösenden Downloads auf CardTara funktionieren ohne Konto, ohne Abo und ohne Wasserzeichen direkt in Ihrem Browser.',
      },
    ],
    keywordsFn: (name) => [
      `${name} Grußkarte erstellen`,
      `${name} Karte mit Foto kostenlos`,
      `${name} Glückwünsche online gestalten`,
      `${name} Karte ausdrucken PDF`,
      `kostenloser Grußkarten Maker`,
    ],
    ui: {
      studioBreadcrumb: 'Grußkarten-Studio',
      whyCreatePrefix: 'Warum ',
      whyCreateSuffix: '-Karten auf CardTara gestalten?',
      faqTitle: 'Häufig gestellte Fragen',
      popularSearchesPrefix: 'Beliebte ',
      popularSearchesSuffix: '-Karten-Themen',
      exploreMoreTitle: 'Weitere Anlässe & Grußkarten entdecken',
      cardsSuffix: 'Karten',
      browseStudiosTitle: 'Alle Anlass-Kartenstudios & Vorlagen entdecken',
      browseStudiosSubtitle:
        'Öffnen Sie spezialisierte Grußkarten-Studios mit passenden Farbthemen, Effekten und Textvorlagen für jeden Anlass.',
    },
  },
  fr: {
    makerTitle: 'Créateur de Cartes Gratuit',
    subtitleFn: (name) =>
      `Créez gratuitement de superbes cartes ${name} avec votre photo, un message personnalisé, des animations et un téléchargement instantané en PNG, JPG ou PDF.`,
    descriptionFn: (name) =>
      `Créez une carte ${name} gratuite en ligne avec photo, musique, effets animés, lien de partage QR et export PNG/PDF haute résolution sans inscription.`,
    highlightsFn: (name) => [
      `Modèles élégants pour ${name} avec cadres photo, filtres et animations`,
      `Enveloppe interactive partageable par lien, QR code ou image WhatsApp`,
      `Traitement 100 % local dans le navigateur – export PNG, JPG et PDF sans filigrane`,
    ],
    faqsFn: (name) => [
      {
        question: `Puis-je ajouter ma propre photo et un prénom sur la carte ${name} ?`,
        answer:
          'Oui. Saisissez les prénoms dans l’onglet Info, importez une photo directement depuis votre appareil et téléchargez votre carte en PNG, JPG ou PDF sans inscription.',
      },
      {
        question: `Comment partager ma carte ${name} par lien ou sur WhatsApp ?`,
        answer:
          'Cliquez sur Partager pour générer un lien interactif ou un QR code avec ouverture d’enveloppe animée, ou téléchargez l’image en format Story 9:16.',
      },
    ],
    keywordsFn: (name) => [
      `carte ${name} gratuite`,
      `créer carte ${name} avec photo`,
      `carte virtuelle animée ${name}`,
      `télécharger carte ${name} pdf`,
      `créateur de cartes en ligne gratuit`,
    ],
    ui: {
      studioBreadcrumb: 'Studio Cartes de Vœux',
      whyCreatePrefix: 'Pourquoi créer vos cartes ',
      whyCreateSuffix: ' sur CardTara ?',
      faqTitle: 'Foire aux questions',
      popularSearchesPrefix: 'Recherches populaires : cartes ',
      popularSearchesSuffix: '',
      exploreMoreTitle: 'Découvrir d’autres occasions de cartes',
      cardsSuffix: 'Cartes',
      browseStudiosTitle: 'Parcourir tous les studios par occasion',
      browseStudiosSubtitle:
        'Ouvrez des studios dédiés avec thèmes visuels, effets animés et vœux prêts à personnaliser.',
    },
  },
  es: {
    makerTitle: 'Creador de Tarjetas Gratis',
    subtitleFn: (name) =>
      `Diseña tarjetas personalizadas de ${name} con tu foto, dedicatoria, efectos animados y descarga gratuita en PNG, JPG o PDF sin registro.`,
    descriptionFn: (name) =>
      `Crea tarjetas de ${name} gratis online con foto, música, mensajes listos para editar, enlace QR interactivo y descarga en PNG o PDF sin marca de agua.`,
    highlightsFn: (name) => [
      `Plantillas temáticas de ${name} con marcos para fotos, filtros y animaciones`,
      `Comparte como sobre sorpresa interactivo con código QR o imagen para WhatsApp`,
      `Edición 100 % privada en tu navegador y descarga en PNG, JPG o PDF sin marca de agua`,
    ],
    faqsFn: (name) => [
      {
        question: `¿Puedo crear una tarjeta de ${name} con mi propia foto gratis?`,
        answer:
          'Sí. Escribe los nombres en la pestaña Info, sube cualquier foto desde tu dispositivo en el navegador y descarga tu diseño en PNG, JPG o PDF sin crear cuenta.',
      },
      {
        question: `¿Cómo envío la tarjeta de ${name} por WhatsApp o enlace?`,
        answer:
          'Puedes copiar el enlace interactivo o el código QR para abrir un sobre animado, o descargar la imagen en formato Story 9:16 lista para estados de WhatsApp.',
      },
    ],
    keywordsFn: (name) => [
      `tarjetas de ${name} gratis`,
      `crear tarjeta ${name} con foto`,
      `mensajes y deseos ${name}`,
      `tarjeta digital animada ${name}`,
      `descargar tarjeta ${name} pdf`,
    ],
    ui: {
      studioBreadcrumb: 'Estudio de Tarjetas',
      whyCreatePrefix: '¿Por qué crear tarjetas de ',
      whyCreateSuffix: ' en CardTara?',
      faqTitle: 'Preguntas frecuentes',
      popularSearchesPrefix: 'Búsquedas populares de ',
      popularSearchesSuffix: '',
      exploreMoreTitle: 'Explorar más ocasiones de tarjetas',
      cardsSuffix: 'Tarjetas',
      browseStudiosTitle: 'Explorar estudios de tarjetas por ocasión',
      browseStudiosSubtitle:
        'Abre estudios dedicados con estilos festivos, efectos visuales y dedicatorias listas para personalizar.',
    },
  },
  pt: {
    makerTitle: 'Criador de Cartões Grátis',
    subtitleFn: (name) =>
      `Crie cartões virtuais de ${name} grátis com sua foto, nome personalizado, animações festivas e download em PNG, JPG ou PDF sem cadastro.`,
    descriptionFn: (name) =>
      `Faça cartões de ${name} online grátis com foto, música, mensagens prontas, link interativo com QR Code e download em PNG ou PDF sem marca d’água.`,
    highlightsFn: (name) => [
      `Modelos prontos de ${name} com molduras para foto, filtros e animações`,
      `Envelope surpresa interativo com QR Code ou imagem 9:16 para Status do WhatsApp`,
      `Processamento 100% no navegador e download em PNG, JPG e PDF sem marca d’água`,
    ],
    faqsFn: (name) => [
      {
        question: `Posso colocar minha foto e nome no cartão de ${name} gratuitamente?`,
        answer:
          'Sim. Preencha os nomes na aba Info, envie uma foto diretamente no seu navegador e exporte o cartão em PNG, JPG ou PDF sem fazer login.',
      },
      {
        question: `Como compartilhar meu cartão de ${name} no WhatsApp?`,
        answer:
          'Copie o link surpresa ou QR Code gerado na hora, ou baixe a imagem no formato 9:16 Story para postar no WhatsApp Status e Instagram.',
      },
    ],
    keywordsFn: (name) => [
      `cartão de ${name} grátis`,
      `fazer cartão ${name} com foto`,
      `mensagens de ${name} personalizadas`,
      `cartão virtual animado ${name}`,
      `baixar cartão ${name} pdf`,
    ],
    ui: {
      studioBreadcrumb: 'Estúdio de Cartões',
      whyCreatePrefix: 'Por que criar cartões de ',
      whyCreateSuffix: ' na CardTara?',
      faqTitle: 'Perguntas frequentes',
      popularSearchesPrefix: 'Buscas populares para ',
      popularSearchesSuffix: '',
      exploreMoreTitle: 'Explorar outras ocasiões de cartões',
      cardsSuffix: 'Cartões',
      browseStudiosTitle: 'Ver todos os estúdios de cartões por ocasião',
      browseStudiosSubtitle:
        'Abra estúdios prontos com temas exclusivos, efeitos animados e mensagens personalizáveis.',
    },
  },
  id: {
    makerTitle: 'Pembuat Kartu Ucapan Gratis',
    subtitleFn: (name) =>
      `Buat kartu ucapan ${name} gratis dengan foto sendiri, nama kustom, efek animasi, dan unduh langsung sebagai PNG, JPG, atau PDF tanpa daftar.`,
    descriptionFn: (name) =>
      `Desain kartu ucapan ${name} online gratis dengan foto, musik, ucapan siap pakai, tautan QR interaktif, serta download PNG/PDF tanpa watermark.`,
    highlightsFn: (name) => [
      `Template bertema ${name} lengkap dengan bingkai foto, filter, dan efek konfeti`,
      `Bagikan sebagai amplop kejutan interaktif, kode QR, atau gambar Story WhatsApp`,
      `100% privat di browser Anda — ekspor PNG, JPG & PDF tanpa tanda air`,
    ],
    faqsFn: (name) => [
      {
        question: `Apakah saya bisa menambahkan foto dan nama di kartu ${name} secara gratis?`,
        answer:
          'Ya. Masukkan nama pengirim dan penerima di tab Info, pilih foto dari perangkat Anda, lalu unduh gambar PNG, JPG, atau PDF secara gratis tanpa akun.',
      },
      {
        question: `Bagaimana cara mengirim kartu ucapan ${name} ke WhatsApp?`,
        answer:
          'Klik tombol Bagikan untuk menyalin tautan kartu animasi atau kode QR, atau unduh format Story 9:16 untuk langsung diunggah ke Status WhatsApp.',
      },
    ],
    keywordsFn: (name) => [
      `kartu ucapan ${name} gratis`,
      `buat kartu ${name} pakai foto`,
      `ucapan ${name} status whatsapp`,
      `desain kartu ${name} online`,
      `cetak kartu ucapan ${name} pdf`,
    ],
    ui: {
      studioBreadcrumb: 'Studio Kartu Ucapan',
      whyCreatePrefix: 'Mengapa membuat kartu ',
      whyCreateSuffix: ' di CardTara?',
      faqTitle: 'Pertanyaan yang Sering Diajukan',
      popularSearchesPrefix: 'Pencarian populer kartu ',
      popularSearchesSuffix: '',
      exploreMoreTitle: 'Jelajahi kartu ucapan acara lainnya',
      cardsSuffix: 'Kartu',
      browseStudiosTitle: 'Jelajahi Studio Kartu Berdasarkan Acara',
      browseStudiosSubtitle:
        'Buka studio khusus yang dilengkapi tema warna, efek animasi, dan ucapan siap edit.',
    },
  },
  ja: {
    makerTitle: '無料グリーティングカード作成',
    subtitleFn: (name) =>
      `${name}向けのオリジナルグリーティングカードを、写真・メッセージ・アニメーション付きで無料作成。ログイン不要でPNG・JPG・PDF保存やURL共有ができます。`,
    descriptionFn: (name) =>
      `${name}のメッセージカードをブラウザで無料作成。お気に入りの写真、BGM、アニメーション、QR共有リンク、透かしなしPNG/PDFダウンロードに対応。`,
    highlightsFn: (name) => [
      `${name}専用デザインテンプレートと写真フレーム・アニメーション演出`,
      `URLリンクやQRコードで開くアニメーション封筒カードとして共有可能`,
      `登録不要・透かしなしで高解像度PNG、JPG、A4印刷用PDFを即保存`,
    ],
    faqsFn: (name) => [
      {
        question: `${name}のカードに自分の写真や名前を無料で入れられますか？`,
        answer:
          'はい。入力欄に宛名や差出人名を入力し、ブラウザ上で写真を読み込むだけで、登録なし・透かしなしでPNG、JPG、PDFとして保存できます。',
      },
      {
        question: `作成した${name}カードをLINEやSNSで送る方法は？`,
        answer:
          '共有ボタンからインタラクティブなカードのURLやQRコードをコピーして送信するか、9:16や1:1の画像を保存してそのまま投稿できます。',
      },
    ],
    keywordsFn: (name) => [
      `${name} メッセージカード 無料`,
      `${name} グリーティングカード 写真入り`,
      `${name} カード 作成 ブラウザ`,
      `${name} カード 印刷 PDF`,
    ],
    ui: {
      studioBreadcrumb: 'グリーティングカードスタジオ',
      whyCreatePrefix: 'CardTaraで',
      whyCreateSuffix: 'カードを作る理由',
      faqTitle: 'よくある質問',
      popularSearchesPrefix: '人気の',
      popularSearchesSuffix: 'カード関連キーワード',
      exploreMoreTitle: '他のイベント・お祝いカードを探す',
      cardsSuffix: 'カード',
      browseStudiosTitle: 'イベント別カードスタジオ一覧',
      browseStudiosSubtitle:
        '各イベントに合わせたテーマ・演出・メッセージ文例付きのデザインスタジオを開けます。',
    },
  },
  zh: {
    makerTitle: '免费贺卡制作工具',
    subtitleFn: (name) =>
      `免费制作精致的${name}电子贺卡：支持上传个人照片、自定义祝福语、礼花动画效果，免注册一键导出高清PNG、JPG或PDF。`,
    descriptionFn: (name) =>
      `在线免费制作${name}个性贺卡，支持照片相框、背景音乐、动态信封特效、二维码分享链接及无水印PNG/PDF下载。`,
    highlightsFn: (name) => [
      `${name}专属精选模板，支持本地照片裁剪与滤镜装饰`,
      `可生成动态开封链接或二维码，微信、WhatsApp一键分享`,
      `纯浏览器本地制作，免登录无水印下载高清PNG、JPG及PDF`,
    ],
    faqsFn: (name) => [
      {
        question: `我可以免费在${name}贺卡中添加照片和姓名吗？`,
        answer:
          '可以。在信息栏填写收件人与寄件人姓名，并直接在浏览器加载照片，即可免注册生成无水印的PNG、JPG或PDF贺卡。',
      },
      {
        question: `如何将制作好的${name}电子贺卡分享给亲友？`,
        answer:
          '点击分享按钮即可复制动态贺卡链接或生成二维码，也可直接下载高清图片发送给亲友或用于朋友圈状态。',
      },
    ],
    keywordsFn: (name) => [
      `${name}贺卡免费制作`,
      `${name}电子贺卡带照片`,
      `${name}祝福卡片在线生成`,
      `${name}贺卡打印PDF下载`,
    ],
    ui: {
      studioBreadcrumb: '电子贺卡工作室',
      whyCreatePrefix: '为什么在 CardTara 制作',
      whyCreateSuffix: '贺卡？',
      faqTitle: '常见问题解答',
      popularSearchesPrefix: '热门',
      popularSearchesSuffix: '贺卡搜索',
      exploreMoreTitle: '探索更多节日与祝福贺卡',
      cardsSuffix: '贺卡',
      browseStudiosTitle: '按节日与场景浏览贺卡工作室',
      browseStudiosSubtitle:
        '打开预设好主题配色、动态特效与精选祝福语的专属贺卡设计器。',
    },
  },
  ar: {
    makerTitle: 'صانع بطاقات التهنئة المجاني',
    subtitleFn: (name) =>
      `صمّم بطاقات تهنئة مميزة لمناسبة ${name} مع صورتك الخاصة، اسمك، تأثيرات متحركة، وتحميل فوري بصيغة PNG أو JPG أو PDF مجاناً بدون تسجيل.`,
    descriptionFn: (name) =>
      `أنشئ بطاقة تهنئة مجانية لمناسبة ${name} في المتصفح مع الصور، الموسيقى، رابط مشاركة تفاعلي ورمز QR، وتصدير عالي الجودة بدون علامة مائية.`,
    highlightsFn: (name) => [
      `قوالب مخصصة لمناسبة ${name} مع إطارات صور وتأثيرات احتفالية متحركة`,
      `مشاركة فورية عبر رابط ظرف تفاعلي أو رمز QR أو صورة لحالات واتساب`,
      `خصوصية كاملة داخل المتصفح مع تحميل مجاني بصيغة PNG وJPG وPDF بدون علامة مائية`,
    ],
    faqsFn: (name) => [
      {
        question: `هل يمكنني إضافة صورتي واسمي على بطاقة ${name} مجاناً؟`,
        answer:
          'نعم. أدخل اسم المرسل والمستلم في قسم المعلومات، وارفع صورتك محلياً داخل المتصفح، ثم قم بتحميل البطاقة فوراً بصيغة PNG أو JPG أو PDF بدون تسجيل.',
      },
      {
        question: `كيف أشارك بطاقة ${name} عبر واتساب؟`,
        answer:
          'يمكنك نسخ الرابط التفاعلي أو رمز QR لفتح البطاقة كظرف متحرك، أو تحميل الصورة بمقاس القصة 9:16 للنشر مباشرة على واتساب.',
      },
    ],
    keywordsFn: (name) => [
      `بطاقة تهنئة ${name} مجانية`,
      `تصميم بطاقة ${name} بالاسم والصورة`,
      `حالات واتساب ${name}`,
      `تحميل بطاقة ${name} pdf`,
    ],
    ui: {
      studioBreadcrumb: 'استوديو بطاقات التهنئة',
      whyCreatePrefix: 'لماذا تصمم بطاقات ',
      whyCreateSuffix: ' على CardTara؟',
      faqTitle: 'الأسئلة الشائعة',
      popularSearchesPrefix: 'عمليات بحث شائعة لبطاقات ',
      popularSearchesSuffix: '',
      exploreMoreTitle: 'استكشف المزيد من مناسبات التهنئة',
      cardsSuffix: 'بطاقات',
      browseStudiosTitle: 'تصفح استوديوهات البطاقات حسب المناسبة',
      browseStudiosSubtitle:
        'افتح استوديوهات جاهزة بالتصاميم والألوان والتأثيرات وعبارات التهنئة لكل مناسبة.',
    },
  },
  it: {
    makerTitle: 'Creatore di Biglietti d’Auguri',
    subtitleFn: (name) =>
      `Crea biglietti d’auguri personalizzati per ${name} con foto, dedica, animazioni festive e download gratuito in PNG, JPG o PDF senza registrazione.`,
    descriptionFn: (name) =>
      `Crea gratis online biglietti di ${name} con foto, musica, effetti animati, link QR interattivo ed esportazione PNG/PDF ad alta risoluzione senza filigrana.`,
    highlightsFn: (name) => [
      `Modelli dedicati per ${name} con cornici fotografiche, filtri ed effetti animati`,
      `Busta sorpresa interattiva condivisibile via link, QR Code o formato Story WhatsApp`,
      `Elaborazione 100% locale nel browser — scarica PNG, JPG e PDF senza filigrana`,
    ],
    faqsFn: (name) => [
      {
        question: `Posso inserire la mia foto e il mio nome sul biglietto di ${name} gratis?`,
        answer:
          'Sì. Inserisci i nomi nella scheda Info, carica una foto localmente nel browser ed esporta subito il biglietto in formato PNG, JPG o PDF senza account.',
      },
      {
        question: `Come posso inviare il biglietto di ${name} su WhatsApp?`,
        answer:
          'Copia il link interattivo o il codice QR per aprire la busta animata, oppure scarica l’immagine in formato 9:16 per pubblicarla direttamente sullo stato di WhatsApp.',
      },
    ],
    keywordsFn: (name) => [
      `biglietti auguri ${name} gratis`,
      `creare biglietto ${name} con foto`,
      `frasi e auguri ${name}`,
      `biglietto digitale animato ${name}`,
      `scaricare biglietto ${name} pdf`,
    ],
    ui: {
      studioBreadcrumb: 'Studio Biglietti d’Auguri',
      whyCreatePrefix: 'Perché creare biglietti per ',
      whyCreateSuffix: ' su CardTara?',
      faqTitle: 'Domande frequenti',
      popularSearchesPrefix: 'Ricerche popolari per biglietti ',
      popularSearchesSuffix: '',
      exploreMoreTitle: 'Scopri altre occasioni per biglietti d’auguri',
      cardsSuffix: 'Biglietti',
      browseStudiosTitle: 'Sfoglia gli studio per ogni occasione',
      browseStudiosSubtitle:
        'Apri studi dedicati con temi festivi, animazioni e messaggi pronti da personalizzare.',
    },
  },
  ru: {
    makerTitle: 'Бесплатный Создатель Открыток',
    subtitleFn: (name) =>
      `Создавайте красивые открытки на тему «${name}» со своим фото, именем, анимациями и мгновенным скачиванием в PNG, JPG или PDF без регистрации.`,
    descriptionFn: (name) =>
      `Бесплатный конструктор открыток «${name}» в браузере: добавляйте фото, музыку, эффекты, создавайте QR-ссылку и скачивайте PNG/PDF без водяных знаков.`,
    highlightsFn: (name) => [
      `Готовые шаблоны для «${name}» с фоторамками, фильтрами и анимациями`,
      `Интерактивный конверт-сюрприз по ссылке, QR-коду или картинка для статуса`,
      `100% локально в браузере — экспорт PNG, JPG и PDF без регистрации и водяных знаков`,
    ],
    faqsFn: (name) => [
      {
        question: `Можно ли бесплатно добавить своё фото и имя на открытку «${name}»?`,
        answer:
          'Да. Укажите имена во вкладке Инфо, загрузите фото прямо в браузере и сразу скачайте открытку в PNG, JPG или PDF без регистрации.',
      },
      {
        question: `Как отправить открытку «${name}» в WhatsApp или Telegram?`,
        answer:
          'Скопируйте готовую интерактивную ссылку или QR-код, либо скачайте изображение в формате 9:16 для публикации в сторис и мессенджерах.',
      },
    ],
    keywordsFn: (name) => [
      `открытка ${name} бесплатно`,
      `создать открытку ${name} с фото`,
      `поздравление ${name} онлайн`,
      `скачать открытку ${name} pdf`,
    ],
    ui: {
      studioBreadcrumb: 'Студия Открыток',
      whyCreatePrefix: 'Почему создают открытки «',
      whyCreateSuffix: '» на CardTara?',
      faqTitle: 'Частые вопросы',
      popularSearchesPrefix: 'Популярные запросы: открытки «',
      popularSearchesSuffix: '»',
      exploreMoreTitle: 'Другие поводы и коллекции открыток',
      cardsSuffix: 'Открытки',
      browseStudiosTitle: 'Каталог студий открыток по поводам',
      browseStudiosSubtitle:
        'Откройте тематические студии с готовыми стилями, анимацией и текстами поздравлений.',
    },
  },
};

export const EN_OCCASION_UI: OccasionUiStrings = {
  studioBreadcrumb: 'Greeting Card Studio',
  whyCreatePrefix: 'Why Create ',
  whyCreateSuffix: ' Cards on CardTara?',
  faqTitle: 'Frequently Asked Questions',
  popularSearchesPrefix: 'Popular ',
  popularSearchesSuffix: ' Card Searches',
  exploreMoreTitle: 'Explore More Greeting Card Occasions',
  cardsSuffix: 'Cards',
  browseStudiosTitle: 'Browse Occasion Card Studios & Wishes',
  browseStudiosSubtitle:
    'Open dedicated greeting studios pre-loaded with themes, effects, and Hindi/Hinglish/English wishes.',
};
