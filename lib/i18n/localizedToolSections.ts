import { Language } from './languages';

export interface LocalizedToolSections {
  aboutFallbackFn: (h1: string, shortDesc: string) => string;
  howToUseFn: (h1: string) => string[];
  featuresFn: (h1: string) => string[];
  benefitsFn: (h1: string) => string[];
  helpfulInfoFn: (h1: string) => string;
  faqsFn: (h1: string, shortDesc: string) => Array<{ question: string; answer: string }>;
}

export const LOCALIZED_TOOL_SECTIONS: Record<Exclude<Language, 'en'>, LocalizedToolSections> = {
  hi: {
    aboutFallbackFn: (h1, shortDesc) =>
      `${h1} (CardTara / PDFTara) को इस तरह डिज़ाइन किया गया है कि आप बिना किसी लॉगिन, ऐप इंस्टॉलेशन या वॉटरमार्क के सीधे अपने ब्राउज़र में तेज़ी से काम पूरा कर सकें। ${shortDesc}\n\nयह टूल 100% क्लाइंट-साइड यानी आपके अपने डिवाइस पर काम करता है। आपके द्वारा टाइप किया गया कोई भी टेक्स्ट, फ़ोटो, या पसंदीदा विकल्प किसी बाहरी सर्वर पर अपलोड नहीं होते, बल्कि केवल आपके ब्राउज़र में सुरक्षित रहते हैं ताकि डेस्कटॉप और मोबाइल दोनों पर तुरंत परिणाम मिल सकें।`,
    howToUseFn: (h1) => [
      `${h1} में अपना टेक्स्ट, विकल्प या इनपुट चुनें।`,
      'आवश्यकता अनुसार श्रेणी, स्टाइल, भाषा या सेटिंग्स कस्टमाइज़ करें।',
      'एक क्लिक में परिणाम कॉपी करें या उच्च गुणवत्ता (PNG/PDF/HTML) में डाउनलोड करें।',
      'त्वरित पुनः उपयोग के लिए अपने पसंदीदा आइटम ब्राउज़र के LocalStorage में सहेजें।',
    ],
    featuresFn: (h1) => [
      `${h1} बिना किसी अकाउंट या साइन-अप के तुरंत ब्राउज़र में चलता है`,
      '100% लोकल प्रोसेसिंग — आपका डेटा और फ़ाइलें कभी सर्वर पर नहीं भेजी जातीं',
      'मोबाइल, टैबलेट और डेस्कटॉप के लिए तेज, रेस्पॉन्सिव और डार्क-मोड सपोर्टेड इंटरफ़ेस',
      'एक-क्लिक कॉपी, कीबोर्ड शॉर्टकट और तुरंत प्रीव्यू सुविधा',
    ],
    benefitsFn: (h1) => [
      `${h1} की मदद से रोजमर्रा के क्रिएटिव और डिजिटल काम सेकंडों में पूरे होते हैं।`,
      'बिना किसी वॉटरमार्क या छिपे शुल्क के पूरी तरह मुफ्त उपयोग।',
      'LocalStorage आधारित इतिहास और पसंदीदा सूची से बार-बार इस्तेमाल आसान।',
    ],
    helpfulInfoFn: (h1) =>
      `${h1} आधुनिक ब्राउज़र स्टैंडर्ड (HTML5, Unicode और Web APIs) पर आधारित है। यदि कोई विशेष चिह्न पुराने मोबाइल फ़ोन पर न दिखे, तो ब्राउज़र या सिस्टम अपडेट करने पर सभी अक्षर साफ दिखते हैं।`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `क्या ${h1} बिना लॉगिन के पूरी तरह मुफ्त है?`,
        answer:
          'हाँ। CardTara का यह टूल 100% मुफ्त है और बिना रजिस्ट्रेशन या क्रेडिट कार्ड के सीधे आपके ब्राउज़र में चलता है।',
      },
      {
        question: `क्या ${h1} में दर्ज डेटा किसी सर्वर पर अपलोड होता है?`,
        answer: `नहीं। ${shortDesc} इसकी पूरी प्रोसेसिंग केवल आपके ब्राउज़र में लोकल स्तर पर होती है।`,
      },
      {
        question: `क्या मैं इसे मोबाइल फ़ोन और कंप्यूटर दोनों पर उपयोग कर सकता हूँ?`,
        answer:
          'जी हाँ, यह Chrome, Safari, Firefox और Edge के सभी आधुनिक मोबाइल व डेस्कटॉप वर्ज़न पर सुचारू रूप से काम करता है।',
      },
    ],
  },
  de: {
    aboutFallbackFn: (h1, shortDesc) =>
      `${h1} von CardTara (PDFTara) wurde für eine schnelle, übersichtliche Nutzung direkt im Webbrowser entwickelt – ganz ohne Registrierung, Software-Installation oder Wasserzeichen. ${shortDesc}\n\nDie gesamte Verarbeitung findet zu 100 % lokal auf Ihrem eigenen Gerät statt. Ihre Eingaben, Einstellungen oder hochgeladenen Dateien werden niemals an fremde Server übertragen und bleiben jederzeit privat in Ihrem Browser.`,
    howToUseFn: (h1) => [
      `Wählen Sie im Bereich ${h1} Ihre gewünschte Vorlage, Kategorie oder Eingabe.`,
      'Passen Sie Text, Design, Filter oder Parameter in der Live-Vorschau nach Bedarf an.',
      'Kopieren Sie das Ergebnis mit einem Klick in die Zwischenablage oder laden Sie die Datei direkt herunter.',
      'Speichern Sie häufig genutzte Favoriten lokal in Ihrem Browser für den schnellen Zugriff.',
    ],
    featuresFn: (h1) => [
      `${h1} funktioniert sofort im Browser ohne Kontoerstellung oder Anmeldung`,
      '100 % clientseitige Verarbeitung ohne Server-Upload Ihrer privaten Eingaben',
      'Optimiert für Smartphone, Tablet und Desktop inklusive Hell-/Dunkel-Modus',
      'Ein-Klick-Kopie und sauber formatierte Exporte ohne Wasserzeichen',
    ],
    benefitsFn: (h1) => [
      `${h1} spart wertvolle Zeit durch sofortige Live-Ergebnisse ohne überladene Menüs.`,
      'Komplett kostenlos nutzbar für private, schulische und kreative Projekte.',
      'Lokale Favoriten- und Verlaufsfunktion über den Browser-LocalStorage.',
    ],
    helpfulInfoFn: (h1) =>
      `${h1} nutzt moderne Web-Standards (HTML5, Unicode und Browser-APIs). Sollten ältere Betriebssysteme einzelne Sonderzeichen als Kästchen darstellen, hilft ein aktueller Browser oder ein System-Update.`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `Ist ${h1} kostenlos und ohne Registrierung nutzbar?`,
        answer:
          'Ja. Alle Werkzeuge auf CardTara sind vollständig kostenlos und laufen ohne Konto oder Abo direkt in Ihrem Browser.',
      },
      {
        question: `Werden meine Daten bei ${h1} auf einen Server hochgeladen?`,
        answer: `Nein. ${shortDesc} Alle Aktionen laufen rein lokal auf Ihrem Endgerät ab.`,
      },
      {
        question: `Funktioniert ${h1} auf Smartphone und PC?`,
        answer:
          'Ja, die Oberfläche ist vollständig responsiv und unterstützt Chrome, Safari, Firefox und Edge auf allen gängigen Geräten.',
      },
    ],
  },
  fr: {
    aboutFallbackFn: (h1, shortDesc) =>
      `${h1} sur CardTara (PDFTara) est conçu pour fonctionner instantanément dans votre navigateur, sans inscription, sans téléchargement et sans filigrane. ${shortDesc}\n\nTout le traitement s’effectue à 100 % localement sur votre appareil : vos textes, préférences, images et favoris ne sont jamais envoyés vers des serveurs externes.`,
    howToUseFn: (h1) => [
      `Saisissez votre texte ou sélectionnez une option dans ${h1}.`,
      'Personnalisez les styles, filtres ou paramètres selon vos besoins en temps réel.',
      'Copiez le résultat en un clic dans le presse-papiers ou exportez votre fichier.',
      'Enregistrez vos favoris localement dans le navigateur pour y accéder à tout moment.',
    ],
    featuresFn: (h1) => [
      `${h1} accessible immédiatement sans création de compte`,
      'Traitement 100 % local côté client garantissant la confidentialité de vos données',
      'Interface fluide sur mobile, tablette et ordinateur avec mode clair et sombre',
      'Copie rapide en un clic et exportations nettes sans filigrane',
    ],
    benefitsFn: (h1) => [
      `${h1} vous fait gagner du temps grâce à un aperçu instantané et une prise en main immédiate.`,
      'Entièrement gratuit pour un usage personnel, créatif ou éducatif.',
      'Historique et favoris conservés en privé via LocalStorage.',
    ],
    helpfulInfoFn: (h1) =>
      `${h1} repose sur les standards web modernes (HTML5, Unicode et API navigateur). Sur d’anciens appareils, certains symboles récents nécessitent un navigateur ou système d’exploitation à jour.`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `${h1} est-il vraiment gratuit et sans inscription ?`,
        answer:
          'Oui. Cet outil CardTara est 100 % gratuit et utilisable directement sans créer de compte.',
      },
      {
        question: `Mes textes ou fichiers sont-ils envoyés sur un serveur avec ${h1} ?`,
        answer: `Non. ${shortDesc} Tout fonctionne exclusivement en local dans votre navigateur.`,
      },
      {
        question: 'L’outil est-il compatible avec mobile et ordinateur ?',
        answer:
          'Oui, il fonctionne parfaitement sur Chrome, Safari, Firefox et Edge sur iOS, Android, Windows et macOS.',
      },
    ],
  },
  es: {
    aboutFallbackFn: (h1, shortDesc) =>
      `${h1} en CardTara (PDFTara) está pensado para trabajar rápido directamente desde tu navegador web, sin registro, sin descargas ni marcas de agua. ${shortDesc}\n\nTodo el procesamiento ocurre 100 % en local dentro de tu dispositivo: tus textos, imágenes, configuraciones y favoritos permanecen privados en tu navegador y nunca se envían a servidores externos.`,
    howToUseFn: (h1) => [
      `Introduce tu texto o elige una categoría dentro de ${h1}.`,
      'Ajusta el estilo, formato, filtros u opciones con vista previa instantánea.',
      'Copia el resultado con un clic al portapapeles o descarga tu archivo.',
      'Guarda tus elementos favoritos localmente en el navegador para usarlos luego.',
    ],
    featuresFn: (h1) => [
      `${h1} disponible al instante sin necesidad de registrarse`,
      'Procesamiento 100 % local en el navegador sin subir tus archivos a servidores',
      'Diseño adaptable para móvil, tableta y ordenador con modo claro y oscuro',
      'Copia rápida en un clic y descargas limpias sin marca de agua',
    ],
    benefitsFn: (h1) => [
      `${h1} ahorra tiempo al ofrecer resultados inmediatos en una interfaz clara y sin distracciones.`,
      'Gratis para uso diario, académico, social y creativo.',
      'Favoritos e historial guardados de forma privada mediante LocalStorage.',
    ],
    helpfulInfoFn: (h1) =>
      `${h1} funciona sobre estándares web actuales (HTML5, Unicode y APIs del navegador). En dispositivos muy antiguos algunos símbolos recientes pueden requerir actualizar el sistema o el navegador.`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `¿${h1} es gratis y funciona sin crear cuenta?`,
        answer:
          'Sí. Todas las utilidades de CardTara son totalmente gratuitas y operan directo en tu navegador sin registro.',
      },
      {
        question: `¿${h1} envía mis datos o archivos a algún servidor?`,
        answer: `No. ${shortDesc} Toda la ejecución se realiza localmente en tu navegador web.`,
      },
      {
        question: '¿Funciona igual en teléfono móvil y en PC?',
        answer:
          'Sí, es totalmente compatible con navegadores modernos como Chrome, Safari, Edge y Firefox en cualquier pantalla.',
      },
    ],
  },
  pt: {
    aboutFallbackFn: (h1, shortDesc) =>
      `${h1} na CardTara (PDFTara) foi desenvolvido para oferecer agilidade direto no navegador, sem cadastro, sem instalação e sem marca d’água. ${shortDesc}\n\nTodo o processamento acontece 100% localmente no seu dispositivo. Seus textos, fotos, ajustes e favoritos nunca são enviados para servidores externos.`,
    howToUseFn: (h1) => [
      `Digite seu texto ou selecione uma opção em ${h1}.`,
      'Personalize estilos, filtros ou configurações com visualização ao vivo.',
      'Copie o resultado com um clique ou baixe diretamente para o seu aparelho.',
      'Salve seus itens favoritos no navegador para acessar rapidamente depois.',
    ],
    featuresFn: (h1) => [
      `${h1} pronto para uso imediato sem login ou cadastro`,
      'Execução 100% local no navegador para máxima privacidade',
      'Layout responsivo para celular, tablet e computador com tema claro e escuro',
      'Cópia instantânea em um clique e downloads sem marca d’água',
    ],
    benefitsFn: (h1) => [
      `${h1} acelera suas tarefas diárias com resposta imediata e interface limpa.`,
      'Gratuito para projetos pessoais, estudos, redes sociais e trabalho.',
      'Favoritos e histórico salvos localmente via LocalStorage.',
    ],
    helpfulInfoFn: (h1) =>
      `${h1} utiliza padrões web modernos (HTML5, Unicode e APIs locais do navegador). Caso um símbolo recente apareça como quadrado em aparelhos antigos, atualizar o navegador resolve o problema.`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `${h1} é gratuito e dispensa cadastro?`,
        answer:
          'Sim. Todas as ferramentas da CardTara são gratuitas e funcionam direto no navegador sem conta.',
      },
      {
        question: `Os dados inseridos em ${h1} são enviados para algum servidor?`,
        answer: `Não. ${shortDesc} Tudo é processado exclusivamente no seu dispositivo.`,
      },
      {
        question: 'Posso usar no celular e no computador?',
        answer:
          'Sim, funciona perfeitamente no Chrome, Safari, Firefox e Edge em dispositivos Android, iOS, Windows e Mac.',
      },
    ],
  },
  id: {
    aboutFallbackFn: (h1, shortDesc) =>
      `${h1} di CardTara (PDFTara) dirancang agar Anda dapat langsung bekerja cepat di browser tanpa daftar akun, tanpa instal aplikasi, dan tanpa watermark. ${shortDesc}\n\nSeluruh proses berjalan 100% secara lokal di perangkat Anda. Teks, foto, pilihan, dan daftar favorit Anda tidak pernah diunggah ke server eksternal mana pun.`,
    howToUseFn: (h1) => [
      `Masukkan teks atau pilih kategori yang Anda inginkan di ${h1}.`,
      'Sesuaikan gaya, format, filter, atau pengaturan melalui pratinjau langsung.',
      'Salin hasil dalam satu klik ke clipboard atau unduh file secara instan.',
      'Simpan item favorit secara lokal di browser untuk penggunaan cepat berikutnya.',
    ],
    featuresFn: (h1) => [
      `${h1} dapat langsung dipakai gratis tanpa login atau pendaftaran`,
      'Pemrosesan 100% sisi klien menjaga privasi teks dan berkas Anda',
      'Tampilan responsif untuk HP, tablet, dan desktop dengan mode terang & gelap',
      'Salin 1 klik serta hasil ekspor bersih tanpa watermark',
    ],
    benefitsFn: (h1) => [
      `${h1} menghemat waktu dengan hasil instan di satu halaman yang ringan dan rapi.`,
      'Gratis sepenuhnya untuk kebutuhan konten, sekolah, game, maupun kerja.',
      'Riwayat dan favorit tersimpan aman di LocalStorage browser Anda.',
    ],
    helpfulInfoFn: (h1) =>
      `${h1} dibangun menggunakan standar web modern (HTML5, Unicode, dan Web API). Jika simbol tertentu tampak kotak pada perangkat lama, memperbarui browser atau OS biasanya langsung memperbaikinya.`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `Apakah ${h1} gratis dan bisa dipakai tanpa daftar?`,
        answer:
          'Ya. Semua alat di CardTara 100% gratis dan berjalan langsung di browser tanpa perlu membuat akun.',
      },
      {
        question: `Apakah data saya di ${h1} dikirim ke server?`,
        answer: `Tidak. ${shortDesc} Seluruh pemrosesan dilakukan secara lokal di perangkat Anda.`,
      },
      {
        question: 'Apakah alat ini berjalan lancar di HP dan laptop?',
        answer:
          'Ya, mendukung Chrome, Safari, Firefox, Edge, dan browser modern lainnya di Android, iOS, maupun PC.',
      },
    ],
  },
  ja: {
    aboutFallbackFn: (h1, shortDesc) =>
      `CardTara（PDFTara）の「${h1}」は、アカウント登録やアプリインストールなしで、ブラウザ上からすぐに使える高速・無料のオンラインツールです。${shortDesc}\n\nすべての処理はお使いの端末内のブラウザ上で100%完結するため、入力したテキストや画像、お気に入り設定が外部サーバーへ送信されることはありません。`,
    howToUseFn: (h1) => [
      `「${h1}」の入力欄に文字を入力するか、一覧から項目を選択します。`,
      '必要に応じてスタイル・カテゴリ・フィルターやサイズを調整します。',
      'ワンクリックでクリップボードにコピー、またはPNG・PDF形式で保存します。',
      'よく使う項目はお気に入りに保存して、いつでも素早く再利用できます。',
    ],
    featuresFn: (h1) => [
      `登録・ログイン不要ですぐに使える${h1}`,
      'サーバー送信を行わない100%クライアントサイド処理の安心設計',
      'スマホ・タブレット・PC対応のレスポンシブUIとライト/ダークテーマ切替',
      'ワンクリックコピーと透かしなしの高品質エクスポート',
    ],
    benefitsFn: (h1) => [
      `「${h1}」により、日々のクリエイティブ作業やSNS・ドキュメント編集を大幅に時短できます。`,
      '完全無料・無制限で個人利用から学習・制作まで幅広く活用可能。',
      'LocalStorageにお気に入りと履歴をプライベート保存。',
    ],
    helpfulInfoFn: (h1) =>
      `「${h1}」はHTML5、Unicode、最新Web APIに準拠しています。古いOSや端末で一部の記号が表示されない場合は、ブラウザまたはOSのアップデートをお試しください。`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `「${h1}」は登録なしで無料利用できますか？`,
        answer:
          'はい。CardTaraのすべてのツールはアカウント登録不要・完全無料でご利用いただけます。',
      },
      {
        question: `入力した文字や画像はサーバーに保存されますか？`,
        answer: `いいえ。${shortDesc} すべての処理はご利用のブラウザ内部でローカル実行されます。`,
      },
      {
        question: 'スマートフォンでも利用できますか？',
        answer:
          'はい。iPhone・Android・Windows・Macの主要ブラウザ（Chrome、Safari、Edge、Firefox）に対応しています。',
      },
    ],
  },
  zh: {
    aboutFallbackFn: (h1, shortDesc) =>
      `CardTara（PDFTara 旗下）提供的「${h1}」专为快速高效的浏览器体验而打造，无需注册账号、无需下载安装且无任何水印。${shortDesc}\n\n所有功能均在您的浏览器本地 100% 运行，您输入的文本、照片、参数设置和收藏夹数据绝不会上传至任何外部服务器。`,
    howToUseFn: (h1) => [
      `在「${h1}」中输入文本或选择所需的模板与分类。`,
      '根据需求实时调整样式、筛选条件、格式或排版参数。',
      '点击即可一键复制到剪贴板，或直接导出无水印高清文件。',
      '将常用项目收藏至浏览器本地，方便下次随时快速调用。',
    ],
    featuresFn: (h1) => [
      `免登录免注册，打开网页即可使用「${h1}」`,
      '100% 浏览器本地客户端处理，严密保护您的内容隐私',
      '全面适配电脑、平板与手机触控操作，支持浅色与深色模式',
      '一键极速复制及无水印 PNG / PDF 高清导出',
    ],
    benefitsFn: (h1) => [
      `使用「${h1}」让日常社交排版、学习练习或创作效率成倍提升。`,
      '完全免费开放，无使用次数限制或隐藏付费墙。',
      '通过浏览器 LocalStorage 安全保存个人收藏与历史记录。',
    ],
    helpfulInfoFn: (h1) =>
      `「${h1}」基于现代 HTML5、Unicode 与浏览器 Web API 标准构建。若较旧设备无法显示极少数生僻字符，升级系统或浏览器字体即可正常显示。`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `「${h1}」是否完全免费且不需要注册？`,
        answer: '是的。CardTara 上的全部工具均免费提供，无需创建账号即可在浏览器中直接使用。',
      },
      {
        question: `我在「${h1}」中输入的内容会上传到服务器吗？`,
        answer: `不会。${shortDesc} 所有计算和转换均在您本地的浏览器中完成。`,
      },
      {
        question: '支持在手机和平板电脑上使用吗？',
        answer:
          '支持。页面已针对 Chrome、Safari、Firefox、Edge 等主流手机及桌面浏览器完成全面适配。',
      },
    ],
  },
  ar: {
    aboutFallbackFn: (h1, shortDesc) =>
      `تم تصميم أداة «${h1}» من CardTara (PDFTara) لتمنحك سرعة فائقة وسهولة تامة داخل المتصفح مباشرة بدون تسجيل حساب أو تثبيت تطبيقات. ${shortDesc}\n\nتعمل الأداة بالكامل محلياً على جهازك بنسبة 100%، مما يعني أن النصوص والصور والإعدادات والتفضيلات لا تغادر متصفحك ولا يتم رفعها إلى أي خادم خارجي.`,
    howToUseFn: (h1) => [
      `أدخل النص أو اختر الفئة والقالب المناسب داخل ${h1}.`,
      'قم بتخصيص التنسيق أو الألوان أو الإعدادات مع المعاينة الفورية.',
      'انقر للنسخ الفوري إلى الحافظة أو لتنزيل الملف بجودة عالية بدون علامة مائية.',
      'احفظ العناصر المفضلة محلياً في المتصفح للوصول إليها لاحقاً بسرعة.',
    ],
    featuresFn: (h1) => [
      `تعمل أداة ${h1} مباشرة بدون إنشاء حساب أو اشتراك`,
      'معالجة محلية 100% داخل المتصفح لحماية خصوصيتك بالكامل',
      'واجهة متجاوبة للهاتف والكمبيوتر مع دعم الوضع الفاتح والداكن',
      'نسخ بنقرة واحدة وتصدير نظيف بدون أي علامات مائية',
    ],
    benefitsFn: (h1) => [
      `توفر لك أداة ${h1} الوقت وتمنحك نتائج احترافية في ثوانٍ معدودة.`,
      'مجانية بالكامل للاستخدام الشخصي والدراسي والإبداعي.',
      'حفظ تلقائي للمفضلة والسجل في مساحة المتصفح المحلية LocalStorage.',
    ],
    helpfulInfoFn: (h1) =>
      `تعتمد أداة ${h1} على معايير الويب الحديثة (HTML5 وUnicode وواجهات المتصفح). إذا لم يظهر رمز معين على أجهزة قديمة جداً، يُنصح بتحديث المتصفح أو النظام.`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `هل أداة ${h1} مجانية تماماً وبدون تسجيل؟`,
        answer: 'نعم، جميع أدوات CardTara مجانية 100% وتعمل في المتصفح مباشرة بدون إنشاء حساب.',
      },
      {
        question: `هل يتم رفع بياناتي أو ملفاتي عند استخدام ${h1}؟`,
        answer: `لا. ${shortDesc} تتم جميع العمليات محلياً داخل متصفحك فقط.`,
      },
      {
        question: 'هل تعمل الأداة على الهاتف والكمبيوتر؟',
        answer:
          'نعم، تعمل بسلاسة على جميع المتصفحات الحديثة مثل Chrome وSafari وFirefox وEdge.',
      },
    ],
  },
  it: {
    aboutFallbackFn: (h1, shortDesc) =>
      `${h1} su CardTara (PDFTara) è progettato per offrire massima rapidità direttamente dal browser, senza registrazione, senza app da installare e senza filigrana. ${shortDesc}\n\nTutta l’elaborazione avviene al 100% in locale sul tuo dispositivo: testi, immagini, preferenze e cronologia restano privati nel tuo browser e non vengono mai inviati a server esterni.`,
    howToUseFn: (h1) => [
      `Inserisci il testo o seleziona una categoria o modello in ${h1}.`,
      'Personalizza stili, filtri o impostazioni grazie all’anteprima in tempo reale.',
      'Copia il risultato con un clic negli appunti oppure esporta il file finale.',
      'Salva i tuoi preferiti localmente nel browser per riutilizzarli subito.',
    ],
    featuresFn: (h1) => [
      `${h1} utilizzabile subito gratis senza registrazione`,
      'Elaborazione 100% lato client nel browser senza caricamento su server',
      'Interfaccia responsive per smartphone, tablet e desktop con tema chiaro e scuro',
      'Copia istantanea con un clic ed esportazioni pulite senza filigrana',
    ],
    benefitsFn: (h1) => [
      `${h1} velocizza il lavoro quotidiano con risultati immediati e interfaccia ordinata.`,
      'Completamente gratuito per uso personale, scolastico e creativo.',
      'Preferiti e cronologia salvati localmente tramite LocalStorage.',
    ],
    helpfulInfoFn: (h1) =>
      `${h1} si basa su standard web moderni (HTML5, Unicode e API del browser). Su sistemi molto datati alcuni simboli recenti possono richiedere l’aggiornamento del browser.`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `${h1} è davvero gratuito e senza account?`,
        answer:
          'Sì. Tutti gli strumenti di CardTara sono gratuiti e funzionano direttamente nel browser senza registrazione.',
      },
      {
        question: `I miei dati vengono inviati a un server usando ${h1}?`,
        answer: `No. ${shortDesc} Ogni operazione avviene interamente in locale sul tuo dispositivo.`,
      },
      {
        question: 'Funziona sia su telefono che su computer?',
        answer:
          'Sì, è ottimizzato per tutti i browser moderni come Chrome, Safari, Firefox ed Edge.',
      },
    ],
  },
  ru: {
    aboutFallbackFn: (h1, shortDesc) =>
      `Инструмент «${h1}» на CardTara (PDFTara) создан для быстрой и удобной работы прямо в браузере — без регистрации, установки программ и водяных знаков. ${shortDesc}\n\nВся обработка выполняется на 100% локально на вашем устройстве. Ваши тексты, изображения, настройки и избранное никогда не отправляются на внешние серверы.`,
    howToUseFn: (h1) => [
      `Введите текст или выберите подходящий раздел в инструменте «${h1}».`,
      'Настройте стиль, фильтры или параметры с мгновенным предпросмотром.',
      'Скопируйте результат в буфер обмена одним кликом или сохраните готовый файл.',
      'Добавляйте нужные варианты в Избранное для быстрого доступа в будущем.',
    ],
    featuresFn: (h1) => [
      `«${h1}» работает бесплатно и без создания учётной записи`,
      '100% локальная обработка в браузере без отправки данных на сервер',
      'Адаптивный интерфейс для телефона, планшета и ПК со светлой и тёмной темой',
      'Копирование в один клик и чистый экспорт без водяных знаков',
    ],
    benefitsFn: (h1) => [
      `«${h1}» экономит время за счёт мгновенного результата в одном удобном окне.`,
      'Полностью бесплатно для учёбы, творчества, соцсетей и повседневных задач.',
      'Избранное и история хранятся локально в вашем браузере через LocalStorage.',
    ],
    helpfulInfoFn: (h1) =>
      `«${h1}» использует современные веб-стандарты (HTML5, Unicode и локальные API браузера). Если на старых устройствах редкий символ отображается квадратом, обновите браузер или ОС.`,
    faqsFn: (h1, shortDesc) => [
      {
        question: `Является ли инструмент «${h1}» бесплатным и доступным без регистрации?`,
        answer:
          'Да. Все утилиты CardTara полностью бесплатны и запускаются прямо в браузере без аккаунта.',
      },
      {
        question: `Отправляются ли мои тексты или файлы на сервер в «${h1}»?`,
        answer: `Нет. ${shortDesc} Вся обработка происходит исключительно локально в вашем браузере.`,
      },
      {
        question: 'Работает ли инструмент на смартфоне и компьютере?',
        answer:
          'Да, поддерживаются все современные браузеры (Chrome, Safari, Firefox, Edge) на Android, iOS, Windows и macOS.',
      },
    ],
  },
};
