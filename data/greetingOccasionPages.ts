import { GreetingOccasionId } from './greetingCards';
import { Language } from '@/lib/i18n/languages';
import {
  EN_OCCASION_UI,
  OCCASION_LOCALIZATION_TEMPLATES,
  OccasionUiStrings,
} from './greetingOccasionLocalization';

export interface LocalizedOccasionCopy {
  badge: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
}

export interface ResolvedLocalizedOccasionCopy extends LocalizedOccasionCopy {
  highlights: string[];
  faqs: Array<{ question: string; answer: string }>;
  keywords: string[];
  ui: OccasionUiStrings;
}

export interface OccasionSeoPage {
  slug: string;
  occasionId: GreetingOccasionId;
  badge: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  keywords: string[];
  highlights: string[];
  faqs: Array<{ question: string; answer: string }>;
  hi: LocalizedOccasionCopy;
}

const LANG_CARD_WORD: Record<Exclude<Language, 'en' | 'hi'>, { maker: string; free: string }> = {
  es: { maker: 'Creador de Tarjetas Gratis', free: 'Personaliza con foto, música y descarga PNG/PDF gratis en tu navegador.' },
  pt: { maker: 'Criador de Cartões Grátis', free: 'Personalize com foto, música e baixe em PNG/PDF grátis no navegador.' },
  id: { maker: 'Pembuat Kartu Ucapan Gratis', free: 'Buat kartu ucapan dengan foto, musik & download PNG/PDF gratis di browser.' },
  ja: { maker: '無料グリーティングカード作成', free: '写真・音楽・メッセージ入りカードをブラウザで無料作成＆PNG/PDF保存。' },
  zh: { maker: '免费贺卡制作工具', free: '在浏览器免费制作带照片和音乐的个性贺卡，支持PNG和PDF下载。' },
  fr: { maker: 'Créateur de Cartes Gratuit', free: 'Créez et téléchargez gratuitement vos cartes avec photo en PNG ou PDF.' },
  de: { maker: 'Kostenloser Grußkarten-Maker', free: 'Grußkarten mit Foto, Musik & Effekten kostenlos im Browser gestalten.' },
  ar: { maker: 'صانع بطاقات التهنئة المجاني', free: 'أنشئ بطاقات مع الصور والموسيقى والتحميل بصيغة PNG/PDF مجاناً في المتصفح.' },
  it: { maker: 'Creatore di Biglietti d’Auguri', free: 'Crea biglietti personalizzati con foto e musica, scarica in PNG/PDF gratis.' },
  ru: { maker: 'Бесплатный Создатель Открыток', free: 'Создавайте открытки с фото и музыкой, скачивайте в PNG/PDF прямо в браузере.' },
};

const LANG_OCCASION_NAMES: Record<Exclude<Language, 'en' | 'hi'>, Record<string, string>> = {
  de: {
    'new-year-2027': 'Neujahr 2027',
    'diwali': 'Diwali',
    'republic-day': 'Tag der Republik (26. Januar)',
    'independence-day': 'Unabhängigkeitstag',
    'holi': 'Holi Fest',
    'eid': 'Eid Mubarak',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Geburtstag',
    'love-romantic': 'Liebe & Romantik',
    'anniversary': 'Jahrestag',
    'christmas': 'Weihnachten',
    'friendship': 'Freundschaft',
    'mothers-day': 'Muttertag',
    'fathers-day': 'Vatertag',
    'congratulations': 'Herzlichen Glückwunsch',
    'thank-you': 'Danke schön',
    'sorry': 'Entschuldigung',
    'get-well-soon': 'Gute Besserung',
    'shayari-wishes': 'Shayari & Wünsche',
    'thanksgiving': 'Thanksgiving',
    'halloween': 'Halloween',
    'fourth-of-july': '4. Juli',
    'valentines-day': 'Valentinstag',
    'easter': 'Ostern',
    'hanukkah': 'Chanukka',
    'lunar-new-year': 'Chinesisches Neujahr',
    'graduation': 'Abschluss',
    'dhanteras': 'Dhanteras',
    'ram-navami': 'Ram Navami',
    'maha-shivratri': 'Maha Shivratri',
    'chhath-puja': 'Chhath Puja',
    'makar-sankranti': 'Makar Sankranti',
    'lohri': 'Lohri',
    'sakat-chauth': 'Sakat Chauth',
    'pongal': 'Pongal',
    'nag-panchami': 'Nag Panchami',
    'st-patricks-day': 'St. Patrick’s Day',
    'womens-day': 'Weltfrauentag',
    'canada-day': 'Kanada-Tag',
    'memorial-day': 'Memorial Day (USA)',
    'veterans-day': 'Veteranentag',
    'boxing-day': 'Boxing Day',
    'bonfire-night': 'Bonfire Night (UK)',
    'australia-day': 'Australia Day',
    'anzac-day': 'ANZAC Day',
    'harmony-day': 'Harmony Day',
    'magh-mela-2027': 'Magh Mela 2027 (Prayagraj)',
    'kanwar-yatra': 'Kanwar Yatra (Bol Bam)',
    'janmashtami': 'Krishna Janmashtami',
    'dussehra': 'Dussehra (Vijayadashami)',
    'karva-chauth': 'Karva Chauth',
    'kisan-diwas': 'Kisan Diwas (Tag der Bauern)',
  },
  fr: {
    'new-year-2027': 'Nouvel An 2027',
    'diwali': 'Diwali',
    'republic-day': 'Fête de la République (26 janvier)',
    'independence-day': 'Fête de l’Indépendance',
    'holi': 'Fête de Holi',
    'eid': 'Aïd el-Fitr',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Joyeux Anniversaire',
    'love-romantic': 'Amour & Romance',
    'anniversary': 'Anniversaire',
    'christmas': 'Joyeux Noël',
    'friendship': 'Fête des Amis',
    'mothers-day': 'Fête des Mères',
    'fathers-day': 'Fête des Pères',
    'congratulations': 'Félicitations',
    'thank-you': 'Merci',
    'sorry': 'Désolé',
    'get-well-soon': 'Bon Rétablissement',
    'shayari-wishes': 'Poèmes & Souhaits',
    'thanksgiving': 'Action de Grâce',
    'halloween': 'Halloween',
    'fourth-of-july': '4 Juillet',
    'valentines-day': 'Saint-Valentin',
    'easter': 'Pâques',
    'hanukkah': 'Hanoucca',
    'lunar-new-year': 'Nouvel An Lunaire',
    'graduation': 'Remise de Diplôme',
    'dhanteras': 'Dhanteras',
    'ram-navami': 'Ram Navami',
    'maha-shivratri': 'Maha Shivratri',
    'chhath-puja': 'Chhath Puja',
    'makar-sankranti': 'Makar Sankranti',
    'lohri': 'Lohri',
    'sakat-chauth': 'Sakat Chauth',
    'pongal': 'Pongal',
    'nag-panchami': 'Nag Panchami',
    'st-patricks-day': 'Saint-Patrick',
    'womens-day': 'Journée de la Femme',
    'canada-day': 'Fête du Canada',
    'memorial-day': 'Memorial Day (USA)',
    'veterans-day': 'Jour du Souvenir',
    'boxing-day': 'Boxing Day',
    'bonfire-night': 'Nuit de Guy Fawkes',
    'australia-day': 'Fête de l’Australie',
    'anzac-day': 'Journée de l’ANZAC',
    'harmony-day': 'Harmony Day',
    'magh-mela-2027': 'Magh Mela 2027 (Prayagraj)',
    'kanwar-yatra': 'Kanwar Yatra (Bol Bam)',
    'janmashtami': 'Krishna Janmashtami',
    'dussehra': 'Dussehra (Vijayadashami)',
    'karva-chauth': 'Karva Chauth',
    'kisan-diwas': 'Kisan Diwas (Journée des Agriculteurs)',
  },
  es: {
    'new-year-2027': 'Año Nuevo 2027',
    'diwali': 'Diwali',
    'republic-day': 'Día de la República (26 de Enero)',
    'independence-day': 'Día de la Independencia',
    'holi': 'Festival de Holi',
    'eid': 'Eid Mubarak',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Feliz Cumpleaños',
    'love-romantic': 'Amor y Romance',
    'anniversary': 'Aniversario',
    'christmas': 'Feliz Navidad',
    'friendship': 'Día de la Amistad',
    'mothers-day': 'Día de las Madres',
    'fathers-day': 'Día de los Padres',
    'congratulations': 'Felicitaciones',
    'thank-you': 'Muchas Gracias',
    'sorry': 'Lo Siento',
    'get-well-soon': 'Pronta Recuperación',
    'shayari-wishes': 'Poemas y Deseos',
    'thanksgiving': 'Día de Acción de Gracias',
    'halloween': 'Halloween',
    'fourth-of-july': '4 de Julio',
    'valentines-day': 'Día de San Valentín',
    'easter': 'Pascua',
    'hanukkah': 'Janucá',
    'lunar-new-year': 'Año Nuevo Lunar',
    'graduation': 'Graduación',
    'dhanteras': 'Dhanteras',
    'ram-navami': 'Ram Navami',
    'maha-shivratri': 'Maha Shivratri',
    'chhath-puja': 'Chhath Puja',
    'makar-sankranti': 'Makar Sankranti',
    'lohri': 'Lohri',
    'sakat-chauth': 'Sakat Chauth',
    'pongal': 'Pongal',
    'nag-panchami': 'Nag Panchami',
    'st-patricks-day': 'Día de San Patricio',
    'womens-day': 'Día de la Mujer',
    'canada-day': 'Día de Canadá',
    'memorial-day': 'Memorial Day (EE. UU.)',
    'veterans-day': 'Día de los Veteranos',
    'boxing-day': 'Boxing Day',
    'bonfire-night': 'Noche de las Hogueras',
    'australia-day': 'Día de Australia',
    'anzac-day': 'Día ANZAC',
    'harmony-day': 'Día de la Armonía',
    'magh-mela-2027': 'Magh Mela 2027 (Prayagraj)',
    'kanwar-yatra': 'Kanwar Yatra (Bol Bam)',
    'janmashtami': 'Krishna Janmashtami',
    'dussehra': 'Dussehra (Vijayadashami)',
    'karva-chauth': 'Karva Chauth',
    'kisan-diwas': 'Kisan Diwas (Día del Agricultor)',
  },
  pt: {
    'new-year-2027': 'Ano Novo 2027',
    'diwali': 'Diwali',
    'republic-day': 'Dia da República (26 de Janeiro)',
    'independence-day': 'Dia da Independência',
    'holi': 'Festival Holi',
    'eid': 'Eid Mubarak',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Feliz Aniversário',
    'love-romantic': 'Amor & Romance',
    'anniversary': 'Aniversário',
    'christmas': 'Feliz Natal',
    'friendship': 'Dia da Amizade',
    'mothers-day': 'Dia das Mães',
    'fathers-day': 'Dia dos Pais',
    'congratulations': 'Parabéns',
    'thank-you': 'Muito Obrigado',
    'sorry': 'Desculpe',
    'get-well-soon': 'Melhoras',
    'shayari-wishes': 'Poemas & Desejos',
    'thanksgiving': 'Dia de Ação de Graças',
    'halloween': 'Halloween',
    'fourth-of-july': '4 de Julho',
    'valentines-day': 'Dia dos Namorados',
    'easter': 'Páscoa',
    'hanukkah': 'Chanucá',
    'lunar-new-year': 'Ano Novo Lunar',
    'graduation': 'Formatura',
    'dhanteras': 'Dhanteras',
    'ram-navami': 'Ram Navami',
    'maha-shivratri': 'Maha Shivratri',
    'chhath-puja': 'Chhath Puja',
    'makar-sankranti': 'Makar Sankranti',
    'lohri': 'Lohri',
    'sakat-chauth': 'Sakat Chauth',
    'pongal': 'Pongal',
    'nag-panchami': 'Nag Panchami',
    'st-patricks-day': 'Dia de São Patrício',
    'womens-day': 'Dia da Mulher',
    'canada-day': 'Dia do Canadá',
    'memorial-day': 'Memorial Day (EUA)',
    'veterans-day': 'Dia dos Veteranos',
    'boxing-day': 'Boxing Day',
    'bonfire-night': 'Noite das Fogueiras',
    'australia-day': 'Dia da Austrália',
    'anzac-day': 'Dia ANZAC',
    'harmony-day': 'Dia da Harmonia',
    'magh-mela-2027': 'Magh Mela 2027 (Prayagraj)',
    'kanwar-yatra': 'Kanwar Yatra (Bol Bam)',
    'janmashtami': 'Krishna Janmashtami',
    'dussehra': 'Dussehra (Vijayadashami)',
    'karva-chauth': 'Karva Chauth',
    'kisan-diwas': 'Kisan Diwas (Dia do Agricultor)',
  },
  id: {
    'new-year-2027': 'Tahun Baru 2027',
    'diwali': 'Diwali',
    'republic-day': 'Hari Republik (26 Januari)',
    'independence-day': 'Hari Kemerdekaan',
    'holi': 'Festival Holi',
    'eid': 'Idul Fitri',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Selamat Ulang Tahun',
    'love-romantic': 'Cinta & Romantis',
    'anniversary': 'Hari Jadi',
    'christmas': 'Selamat Natal',
    'friendship': 'Hari Persahabatan',
    'mothers-day': 'Hari Ibu',
    'fathers-day': 'Hari Ayah',
    'congratulations': 'Selamat & Sukses',
    'thank-you': 'Terima Kasih',
    'sorry': 'Mohon Maaf',
    'get-well-soon': 'Semoga Lekas Sembuh',
    'shayari-wishes': 'Puisi & Harapan',
    'thanksgiving': 'Thanksgiving',
    'halloween': 'Halloween',
    'fourth-of-july': '4 Juli',
    'valentines-day': 'Hari Valentine',
    'easter': 'Paskah',
    'hanukkah': 'Hanukkah',
    'lunar-new-year': 'Tahun Baru Imlek',
    'graduation': 'Kelulusan',
    'dhanteras': 'Dhanteras',
    'ram-navami': 'Ram Navami',
    'maha-shivratri': 'Maha Shivratri',
    'chhath-puja': 'Chhath Puja',
    'makar-sankranti': 'Makar Sankranti',
    'lohri': 'Lohri',
    'sakat-chauth': 'Sakat Chauth',
    'pongal': 'Pongal',
    'nag-panchami': 'Nag Panchami',
    'st-patricks-day': 'Hari St. Patrick',
    'womens-day': 'Hari Perempuan Sedunia',
    'canada-day': 'Hari Kanada',
    'memorial-day': 'Memorial Day (AS)',
    'veterans-day': 'Hari Veteran',
    'boxing-day': 'Boxing Day',
    'bonfire-night': 'Bonfire Night (UK)',
    'australia-day': 'Hari Australia',
    'anzac-day': 'Hari ANZAC',
    'harmony-day': 'Harmony Day',
    'magh-mela-2027': 'Magh Mela 2027 (Prayagraj)',
    'kanwar-yatra': 'Kanwar Yatra (Bol Bam)',
    'janmashtami': 'Krishna Janmashtami',
    'dussehra': 'Dussehra (Vijayadashami)',
    'karva-chauth': 'Karva Chauth',
    'kisan-diwas': 'Kisan Diwas (Hari Petani India)',
  },
  ja: {
    'new-year-2027': '新年 2027',
    'diwali': 'ディワリ',
    'republic-day': '共和国記念日 (1月26日)',
    'independence-day': '独立記念日',
    'holi': 'ホーリー祭',
    'eid': 'イード・ムバラク',
    'raksha-bandhan': 'ラクシャ・バンドハン',
    'ganesh-chaturthi': 'ガネーシュ・チャトゥルティー',
    'navratri': 'ナヴラトリ',
    'birthday': 'お誕生日おめでとう',
    'love-romantic': '愛とロマンス',
    'anniversary': '記念日',
    'christmas': 'メリークリスマス',
    'friendship': '友情の日',
    'mothers-day': '母の日',
    'fathers-day': '父の日',
    'congratulations': 'おめでとうございます',
    'thank-you': 'ありがとう',
    'sorry': 'ごめんなさい',
    'get-well-soon': 'お見舞い',
    'shayari-wishes': '詩と願い事',
    'thanksgiving': '感謝祭',
    'halloween': 'ハロウィン',
    'fourth-of-july': '7月4日',
    'valentines-day': 'バレンタインデー',
    'easter': 'イースター',
    'hanukkah': 'ハヌカ',
    'lunar-new-year': '旧正月',
    'graduation': '卒業おめでとう',
    'dhanteras': 'ダンテラス',
    'ram-navami': 'ラーム・ナヴァミ',
    'maha-shivratri': 'マハー・シヴァラートリー',
    'chhath-puja': 'チャト・プージャ',
    'makar-sankranti': 'マカル・サンクラーンティ',
    'lohri': 'ローリー祭',
    'sakat-chauth': 'サカット・チャウト',
    'pongal': 'ポンガル祭',
    'nag-panchami': 'ナーグ・パンチャミー',
    'st-patricks-day': '聖パトリックの祝日',
    'womens-day': '国際女性デー',
    'canada-day': 'カナダデー',
    'memorial-day': 'メモリアルデー',
    'veterans-day': '退役軍人の日',
    'boxing-day': 'ボクシングデー',
    'bonfire-night': 'ボンファイア・ナイト',
    'australia-day': 'オーストラリアデー',
    'anzac-day': 'アンザック・デー',
    'harmony-day': 'ハーモニーデー',
    'magh-mela-2027': 'マッグ・メーラ 2027 (プラヤーグラージ)',
    'kanwar-yatra': 'カンワル・ヤトラ (Shravan)',
    'janmashtami': 'クリシュナ・ジャンマシュタミ',
    'dussehra': 'ダシェラー祭 (Vijayadashami)',
    'karva-chauth': 'カルワ・チャウト',
    'kisan-diwas': 'キサン・ディワス（インド農民の日）',
  },
  zh: {
    'new-year-2027': '2027新年',
    'diwali': '排灯节',
    'republic-day': '共和国日 (1月26日)',
    'independence-day': '独立日',
    'holi': '洒红节',
    'eid': '开斋节',
    'raksha-bandhan': '兄弟姐妹节',
    'ganesh-chaturthi': '象头神节',
    'navratri': '九夜节',
    'birthday': '生日快乐',
    'love-romantic': '浪漫爱情',
    'anniversary': '纪念日',
    'christmas': '圣诞快乐',
    'friendship': '友谊日',
    'mothers-day': '母亲节',
    'fathers-day': '父亲节',
    'congratulations': '恭喜祝贺',
    'thank-you': '谢谢你',
    'sorry': '真诚致歉',
    'get-well-soon': '早日康复',
    'shayari-wishes': '祝福语与诗篇',
    'thanksgiving': '感恩节',
    'halloween': '万圣节',
    'fourth-of-july': '美国独立日',
    'valentines-day': '情人节',
    'easter': '复活节',
    'hanukkah': '光明节',
    'lunar-new-year': '农历新年',
    'graduation': '毕业季',
    'dhanteras': '财神节 (Dhanteras)',
    'ram-navami': '罗摩诞辰 (Ram Navami)',
    'maha-shivratri': '湿婆节 (Maha Shivratri)',
    'chhath-puja': '太阳神节 (Chhath Puja)',
    'makar-sankranti': '风筝丰收节',
    'lohri': '篝火丰收节 (Lohri)',
    'sakat-chauth': 'Sakat Chauth',
    'pongal': '丰收节 (Pongal)',
    'nag-panchami': '蛇神节 (Nag Panchami)',
    'st-patricks-day': '圣帕特里克节',
    'womens-day': '国际妇女节',
    'canada-day': '加拿大国庆日',
    'memorial-day': '美国阵亡将士纪念日',
    'veterans-day': '退伍军人节',
    'boxing-day': '节礼日 (Boxing Day)',
    'bonfire-night': '英国篝火夜',
    'australia-day': '澳大利亚国庆日',
    'anzac-day': '澳新军团日 (ANZAC Day)',
    'harmony-day': '澳大利亚和谐日',
    'magh-mela-2027': '2027大壶圣浴节 (Prayagraj Magh Mela)',
    'kanwar-yatra': '圣水朝圣节 (Kanwar Yatra)',
    'janmashtami': '克里希纳诞辰节 (Janmashtami)',
    'dussehra': '十胜节 (Dussehra)',
    'karva-chauth': '卡瓦巧斯节 (Karva Chauth)',
    'kisan-diwas': '印度农民节 (Kisan Diwas)',
  },
  ar: {
    'new-year-2027': 'رأس السنة 2027',
    'diwali': 'ديوالي',
    'republic-day': 'عيد الجمهورية (26 يناير)',
    'independence-day': 'عيد الاستقلال',
    'holi': 'مهرجان هولي',
    'eid': 'عيد مبارك',
    'raksha-bandhan': 'راكشا بندان',
    'ganesh-chaturthi': 'غانيش چاتورثي',
    'navratri': 'نافرياتري',
    'birthday': 'عيد ميلاد سعيد',
    'love-romantic': 'حب ورومانسية',
    'anniversary': 'ذكرى سنوية',
    'christmas': 'عيد ميلاد مجيد',
    'friendship': 'يوم الصداقة',
    'mothers-day': 'عيد الأم',
    'fathers-day': 'عيد الأب',
    'congratulations': 'تهانينا',
    'thank-you': 'شكراً لك',
    'sorry': 'نعتذر لك',
    'get-well-soon': 'الشفاء العاجل',
    'shayari-wishes': 'أمنيات وشعر',
    'thanksgiving': 'عيد الشكر',
    'halloween': 'هالوين',
    'fourth-of-july': 'الرابع من يوليو',
    'valentines-day': 'عيد الحب',
    'easter': 'عيد الفصح',
    'hanukkah': 'عيد الأنوار',
    'lunar-new-year': 'رأس السنة الصينية',
    'graduation': 'التخرج',
    'dhanteras': 'دانتيراس',
    'ram-navami': 'رام نافامي',
    'maha-shivratri': 'ماها شيفراتري',
    'chhath-puja': 'تشات بوجا',
    'makar-sankranti': 'ماكار سانكرانتي',
    'lohri': 'مهرجان لوري',
    'sakat-chauth': 'ساكات تشاوث',
    'pongal': 'مهرجان بونغال',
    'nag-panchami': 'ناغ بانشامي',
    'st-patricks-day': 'يوم القديس باتريك',
    'womens-day': 'اليوم العالمي للمرأة',
    'canada-day': 'عيد كندا',
    'memorial-day': 'يوم الذكرى (أمريكا)',
    'veterans-day': 'يوم المحاربين القدامى',
    'boxing-day': 'بوكسينغ داي',
    'bonfire-night': 'ليلة البونفاير (بريطانيا)',
    'australia-day': 'يوم أستراليا',
    'anzac-day': 'يوم أنزاك',
    'harmony-day': 'يوم الانسجام',
    'magh-mela-2027': 'ماغ ميلا 2027 (براياغراج)',
    'kanwar-yatra': 'كانوار ياترا (شرافان)',
    'janmashtami': 'كريشنا جانماشتامي',
    'dussehra': 'دوسيهرا (فيجاياداشامي)',
    'karva-chauth': 'كارفا تشاوث',
    'kisan-diwas': 'كيسان ديواس (يوم المزارعين)',
  },
  it: {
    'new-year-2027': 'Capodanno 2027',
    'diwali': 'Diwali',
    'republic-day': 'Festa della Repubblica (26 gennaio)',
    'independence-day': 'Giorno dell’Indipendenza',
    'holi': 'Festa di Holi',
    'eid': 'Eid Mubarak',
    'raksha-bandhan': 'Raksha Bandhan',
    'ganesh-chaturthi': 'Ganesh Chaturthi',
    'navratri': 'Navratri',
    'birthday': 'Buon Compleanno',
    'love-romantic': 'Amore & Romanticismo',
    'anniversary': 'Anniversario',
    'christmas': 'Buon Natale',
    'friendship': 'Giornata dell’Amicizia',
    'mothers-day': 'Festa della Mamma',
    'fathers-day': 'Festa del Papà',
    'congratulations': 'Congratulazioni',
    'thank-you': 'Grazie Mille',
    'sorry': 'Scusami',
    'get-well-soon': 'Guarisci Presto',
    'shayari-wishes': 'Poesie & Auguri',
    'thanksgiving': 'Giorno del Ringraziamento',
    'halloween': 'Halloween',
    'fourth-of-july': '4 Luglio',
    'valentines-day': 'San Valentino',
    'easter': 'Buona Pasqua',
    'hanukkah': 'Hanukkah',
    'lunar-new-year': 'Capodanno Lunare',
    'graduation': 'Laurea & Diploma',
    'dhanteras': 'Dhanteras',
    'ram-navami': 'Ram Navami',
    'maha-shivratri': 'Maha Shivratri',
    'chhath-puja': 'Chhath Puja',
    'makar-sankranti': 'Makar Sankranti',
    'lohri': 'Lohri',
    'sakat-chauth': 'Sakat Chauth',
    'pongal': 'Pongal',
    'nag-panchami': 'Nag Panchami',
    'st-patricks-day': 'San Patrizio',
    'womens-day': 'Festa della Donna',
    'canada-day': 'Canada Day',
    'memorial-day': 'Memorial Day (USA)',
    'veterans-day': 'Giorno della Memoria',
    'boxing-day': 'Boxing Day',
    'bonfire-night': 'Bonfire Night (UK)',
    'australia-day': 'Australia Day',
    'anzac-day': 'ANZAC Day',
    'harmony-day': 'Harmony Day',
    'magh-mela-2027': 'Magh Mela 2027 (Prayagraj)',
    'kanwar-yatra': 'Kanwar Yatra (Bol Bam)',
    'janmashtami': 'Krishna Janmashtami',
    'dussehra': 'Dussehra (Vijayadashami)',
    'karva-chauth': 'Karva Chauth',
    'kisan-diwas': 'Kisan Diwas (Giornata degli Agricoltori)',
  },
  ru: {
    'new-year-2027': 'Новый Год 2027',
    'diwali': 'Дивали',
    'republic-day': 'День Республики (26 января)',
    'independence-day': 'День Независимости',
    'holi': 'Праздник Холи',
    'eid': 'Ид Мубарак',
    'raksha-bandhan': 'Ракша Бандхан',
    'ganesh-chaturthi': 'Ганеш Чатуртхи',
    'navratri': 'Навратри',
    'birthday': 'С Днем Рождения',
    'love-romantic': 'Любовь и Романтика',
    'anniversary': 'Годовщина',
    'christmas': 'С Рождеством',
    'friendship': 'День Дружбы',
    'mothers-day': 'День Матери',
    'fathers-day': 'День Отца',
    'congratulations': 'Поздравляем',
    'thank-you': 'Спасибо',
    'sorry': 'Извините',
    'get-well-soon': 'Скорейшего Выздоровления',
    'shayari-wishes': 'Стихи и Пожелания',
    'thanksgiving': 'День Благодарения',
    'halloween': 'Хэллоуин',
    'fourth-of-july': '4 Июля',
    'valentines-day': 'День Святого Валентина',
    'easter': 'Пасха',
    'hanukkah': 'Ханука',
    'lunar-new-year': 'Лунный Новый Год',
    'graduation': 'Выпускной',
    'dhanteras': 'Дхантерас',
    'ram-navami': 'Рама Навами',
    'maha-shivratri': 'Маха Шиваратри',
    'chhath-puja': 'Чхат Пуджа',
    'makar-sankranti': 'Макар Санкранти',
    'lohri': 'Лори',
    'sakat-chauth': 'Сакат Чаут',
    'pongal': 'Понгал',
    'nag-panchami': 'Наг Панчами',
    'st-patricks-day': 'День святого Патрика',
    'womens-day': '8 Марта · Женский день',
    'canada-day': 'День Канады',
    'memorial-day': 'День поминовения (США)',
    'veterans-day': 'День ветеранов',
    'boxing-day': 'День подарков',
    'bonfire-night': 'Ночь костров',
    'australia-day': 'День Австралии',
    'anzac-day': 'День АНЗАК',
    'harmony-day': 'День гармонии',
    'magh-mela-2027': 'Магх Мела 2027 (Праяградж)',
    'kanwar-yatra': 'Канвар Ятра (Бол Бам)',
    'janmashtami': 'Кришна Джанмаштами',
    'dussehra': 'Дуссехра (Виджаядашами)',
    'karva-chauth': 'Карва Чоут',
    'kisan-diwas': 'Кисан Дивас (День фермеров)',
  },
};

export function getLocalizedOccasionSeo(
  page: OccasionSeoPage,
  lang: Language
): ResolvedLocalizedOccasionCopy {
  if (lang === 'en') {
    return {
      badge: page.badge,
      title: page.title,
      description: page.description,
      h1: page.h1,
      subtitle: page.subtitle,
      highlights: page.highlights,
      faqs: page.faqs,
      keywords: page.keywords,
      ui: EN_OCCASION_UI,
    };
  }
  if (lang === 'hi') {
    const hiTpl = OCCASION_LOCALIZATION_TEMPLATES.hi;
    return {
      ...page.hi,
      highlights: hiTpl.highlightsFn(page.hi.badge),
      faqs: hiTpl.faqsFn(page.hi.badge),
      keywords: hiTpl.keywordsFn(page.hi.badge),
      ui: hiTpl.ui,
    };
  }
  const extra = LANG_CARD_WORD[lang];
  const tpl = OCCASION_LOCALIZATION_TEMPLATES[lang];
  const localizedBadge = LANG_OCCASION_NAMES[lang]?.[page.slug] || page.badge;
  return {
    badge: localizedBadge,
    title: `${localizedBadge} · ${extra.maker} – CardTara`,
    description: tpl.descriptionFn(localizedBadge),
    h1: `${localizedBadge} – ${extra.maker}`,
    subtitle: tpl.subtitleFn(localizedBadge),
    highlights: tpl.highlightsFn(localizedBadge),
    faqs: tpl.faqsFn(localizedBadge),
    keywords: tpl.keywordsFn(localizedBadge),
    ui: tpl.ui,
  };
}

export const GREETING_OCCASION_PAGES: OccasionSeoPage[] = [
  {
    slug: 'new-year-2027',
    occasionId: 'new-year',
    badge: 'New Year 2027',
    title: 'Happy New Year 2027 Greeting Card Maker – CardTara',
    description:
      'Create free animated Happy New Year 2027 greeting cards with 55+ templates, fireworks, custom photos, Hindi & English wishes, and PNG/JPG/PDF downloads.',
    h1: 'Happy New Year 2027 Greeting Card & Surprise Maker',
    subtitle:
      'Design luxury gold or neon New Year 2027 greeting cards with 55+ ready-made templates, fireworks, personal photos, voice notes, and instant QR or WhatsApp sharing.',
    keywords: [
      'happy new year 2027 greeting card maker',
      'new year 2027 wishes card online free',
      'animated new year 2027 card with photo',
      'naya saal 2027 greeting card',
      'new year 2027 shayari and wishes',
      'happy new year 2027 whatsapp status maker',
      'नव वर्ष 2027 शुभकामना कार्ड',
      'new year 2027 template editor free',
      'printable new year 2027 card pdf',
    ],
    highlights: [
      '55+ New Year 2027 editable designs across Gold, Neon, Minimal, Floral & Hindi themes',
      '1080×1350 Portrait, 1:1 Square & 9:16 WhatsApp Status Story sizes',
      'English, Hindi & Hinglish 2027 wishes and shayari library included offline',
      '100% private browser editing — download PNG, JPG, PDF, or QR share link',
    ],
    faqs: [
      {
        question: 'Can I make a Happy New Year 2027 card with my own photo for free?',
        answer:
          'Yes. Upload any photo directly in your browser, apply Heart, Circle, or Polaroid frames and warm/cool filters, and download a crisp PNG, JPG, or PDF without signing up or uploading images to a server.',
      },
      {
        question: 'How do I share my New Year 2027 surprise card on WhatsApp?',
        answer:
          'You can copy a personalized surprise link or QR code that opens as an interactive envelope, scratch card, or 3D flip card, or download the 1080×1920 Story image to post directly on WhatsApp Status.',
      },
      {
        question: 'Are Hindi and Hinglish New Year 2027 wishes included?',
        answer:
          'Yes. Open the Messages & Shayari tab to switch between English, Hindi, and Hinglish wishes, or click Shuffle Wish to generate a personalized greeting.',
      },
    ],
    hi: {
      badge: 'नव वर्ष 2027',
      title: 'Happy New Year 2027 कार्ड मेकर (हिंदी व फोटो के साथ) – CardTara',
      description: '55+ रेडी-मेड टेम्पलेट, पटाखे, अपनी फोटो और हिंदी-अंग्रेजी शायरी के साथ फ्री Happy New Year 2027 ग्रीटिंग कार्ड बनाएं और PNG/PDF डाउनलोड करें।',
      h1: 'नव वर्ष 2027 (Happy New Year 2027) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'आतिशबाजी, अपनी फोटो, हिंदी/हिंग्लिश शायरी और 55+ एडिटेबल टेम्पलेट्स के साथ शानदार न्यू ईयर 2027 कार्ड फ्री में बनाएं और WhatsApp पर शेयर करें।',
    },
  },
  {
    slug: 'diwali',
    occasionId: 'diwali',
    badge: 'Diwali',
    title: 'Shubh Diwali Greeting Card Maker Free (Photo & Hindi) – CardTara',
    description:
      'Create Shubh Deepavali 2026/2027 greeting cards free with glowing diyas, fireworks, custom photo frames, Hindi & Hinglish Diwali shayari, and WhatsApp downloads.',
    h1: 'Shubh Diwali Greeting Card & Deepavali Wishes Maker',
    subtitle:
      'Share radiant festival-of-lights cards with saffron & marigold themes, fireworks animations, personal photos, and copy-ready Hindi, Hinglish, and English Diwali wishes.',
    keywords: [
      'diwali greeting card maker free',
      'happy diwali 2026 2027 greeting card',
      'shubh deepavali wishes card with name and photo',
      'diwali whatsapp status maker online',
      'diwali shayari greeting card hindi',
      'दीपावली शुभकामना कार्ड मेकर',
      'शुभ दीपावली फोटो कार्ड फ्री',
      'happy diwali ecard online free',
      'diwali card download png pdf',
    ],
    highlights: [
      'Festive Marigold, Royal Gold & Saffron Glow themes with diya & lantern stickers',
      'Hindi, Hinglish & English Deepavali wishes and Laxmi Puja greetings offline',
      'Story 9:16 export sized perfectly for WhatsApp Status & Instagram Reels',
    ],
    faqs: [
      {
        question: 'Can I write my family name and add a photo on the Diwali card?',
        answer:
          'Yes. Enter Recipient and Sender names in the Info tab, upload your family photo inside Photo Studio, and your Diwali card updates live in real time.',
      },
      {
        question: 'Are Hindi Shubh Deepavali wishes and shayari included?',
        answer:
          'Yes. Open Messages & Shayari to choose from Hindi, Hinglish, and English Diwali wishes or type your own greeting.',
      },
    ],
    hi: {
      badge: 'शुभ दीपावली',
      title: 'शुभ दीपावली (Diwali) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'दीयों, आतिशबाजी, अपनी फोटो और हिंदी-हिंग्लिश शायरी के साथ फ्री शुभ दीपावली ग्रीटिंग कार्ड और WhatsApp स्टेटस बनाएं।',
      h1: 'शुभ दीपावली (Diwali) ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'अपनी फोटो, परिवार के नाम और हिंदी-अंग्रेजी दीपावली शायरी के साथ सुंदर दिवाली कार्ड बनाएं और फ्री PNG, JPG या PDF में डाउनलोड करें।',
    },
  },
  {
    slug: 'republic-day',
    occasionId: 'republic-day',
    badge: '26 January',
    title: '26 January Republic Day Greeting Card Maker (Tricolor) – CardTara',
    description:
      'Create free 26 January Happy Republic Day (Ganatantra Diwas) greeting cards with Indian tricolor themes, photo frames, Hindi & English wishes, and WhatsApp Story export.',
    h1: '26 January Republic Day & Ganatantra Diwas Card Maker',
    subtitle:
      'Celebrate 26 January with Indian tricolor pride templates, confetti & fireworks effects, custom photos, and heartfelt Hindi, Hinglish, and English Republic Day wishes.',
    keywords: [
      '26 january republic day greeting card maker',
      'happy republic day 2027 card with photo and name',
      'ganatantra diwas wishes card hindi',
      '26 january whatsapp status maker online',
      '26 जनवरी गणतंत्र दिवस शुभकामना कार्ड',
      'republic day poster and card maker free',
      'indian tricolor greeting card online',
      '26 jan patriotic shayari card',
    ],
    highlights: [
      'Dedicated Indian Tricolor Pride & Saffron Honor templates with 🇮🇳 flag stickers',
      '26 January Hindi, Hinglish & English Ganatantra Diwas wishes included offline',
      'Instant 9:16 WhatsApp Status, Square & printable PDF downloads with zero signup',
    ],
    faqs: [
      {
        question: 'Can I add my name and photo on a 26 January Republic Day card?',
        answer:
          'Yes. Type your name or organization in the Info tab, upload a photo inside Photo Studio, and export a crisp PNG, JPG, or printable PDF immediately.',
      },
      {
        question: 'Are Hindi 26 January Ganatantra Diwas wishes included?',
        answer:
          'Yes. Choose ready-made Hindi, Hinglish, or English Republic Day wishes in the Messages & Shayari tab with one click.',
      },
    ],
    hi: {
      badge: '26 जनवरी गणतंत्र दिवस',
      title: '26 जनवरी गणतंत्र दिवस (Republic Day) कार्ड मेकर – CardTara',
      description: 'तिरंगा थीम, अपनी फोटो और हिंदी-अंग्रेजी शुभकामनाओं के साथ 26 जनवरी गणतंत्र दिवस ग्रीटिंग कार्ड और WhatsApp स्टेटस फ्री बनाएं।',
      h1: '26 जनवरी गणतंत्र दिवस (Republic Day) ग्रीटिंग कार्ड मेकर',
      subtitle: 'भारतीय तिरंगा थीम, अपनी फोटो, नाम और देशभक्ति शायरी के साथ 26 जनवरी का शानदार कार्ड और स्टेटस इमेज तुरंत डाउनलोड करें।',
    },
  },
  {
    slug: 'independence-day',
    occasionId: 'independence-day',
    badge: '15 August',
    title: '15 August Independence Day Greeting Card Maker Free – CardTara',
    description:
      'Make free 15 August Happy Independence Day (Swatantrata Diwas) greeting cards with Indian tricolor styles, live fireworks, custom photos & Hindi wishes.',
    h1: '15 August Independence Day & Swatantrata Diwas Card Maker',
    subtitle:
      'Honor India’s Independence Day on 15 August with tricolor fireworks templates, custom photo frames, Hindi & English patriotic wishes, and instant PNG/PDF export.',
    keywords: [
      '15 august independence day greeting card maker',
      'happy independence day card with name and photo',
      'swatantrata diwas wishes card hindi',
      '15 august whatsapp status maker free',
      '15 अगस्त स्वतंत्रता दिवस शुभकामना कार्ड',
      'indian independence day ecard online',
      'tiranga greeting card maker with photo',
      '15 aug patriotic shayari card',
    ],
    highlights: [
      'Tricolor Pride & Saffron palettes with live fireworks & 🇮🇳 stickers',
      '15 August Swatantrata Diwas wishes in Hindi, Hinglish & English',
      'Download high-res 9:16 WhatsApp Story, Portrait PNG, or printable PDF',
    ],
    faqs: [
      {
        question: 'How do I create a 15 August card with my photo for WhatsApp Status?',
        answer:
          'Pick a 15 August template, set Canvas Aspect to Story 9:16 in Design & Effects, add your photo in Photo Studio, and click Download PNG.',
      },
      {
        question: 'Can I customize 15 August cards for schools or offices?',
        answer:
          'Yes. Add your school, team, or sender name and print crisp high-resolution PDF cards or share QR links directly.',
      },
    ],
    hi: {
      badge: '15 अगस्त स्वतंत्रता दिवस',
      title: '15 अगस्त स्वतंत्रता दिवस (Independence Day) कार्ड मेकर – CardTara',
      description: 'तिरंगा थीम, पटाखे, अपनी फोटो और हिंदी देशभक्ति शायरी के साथ 15 अगस्त स्वतंत्रता दिवस कार्ड और WhatsApp स्टेटस फ्री बनाएं।',
      h1: '15 अगस्त स्वतंत्रता दिवस (Independence Day) ग्रीटिंग कार्ड मेकर',
      subtitle: 'अपनी फोटो, नाम और तिरंगा इफेक्ट्स के साथ 15 अगस्त स्वतंत्रता दिवस के लिए शानदार ग्रीटिंग कार्ड और WhatsApp स्टेटस बनाएं।',
    },
  },
  {
    slug: 'holi',
    occasionId: 'holi',
    badge: 'Holi',
    title: 'Happy Holi Greeting Card Maker Free (Hindi & Photo) – CardTara',
    description:
      'Make colorful Happy Holi greeting cards free with confetti bursts, vibrant gradients, custom photos, Hindi & Hinglish Holi shayari, and instant WhatsApp sharing.',
    h1: 'Happy Holi Greeting Card & Color Celebration Studio',
    subtitle:
      'Send joyful splashes of color with vibrant Holi card templates, playful confetti animations, personal photos, and copy-ready Holi wishes in Hindi and English.',
    keywords: [
      'happy holi greeting card maker',
      'holi wishes card with name and photo',
      'holi shayari greeting card online',
      'holi whatsapp status maker free',
      'होली शुभकामना कार्ड मेकर हिंदी',
      'rang barse holi card with photo',
      'happy holi ecard free download',
    ],
    highlights: [
      'Vibrant gradients & festive confetti burst animations',
      'Hindi, Hinglish & English Holi wishes and shayari',
      'Zero signup & instant PNG/JPG/PDF downloads',
    ],
    faqs: [
      {
        question: 'How can I send my Holi card quickly to friends?',
        answer:
          'Use the Share & QR button to copy the interactive link, open WhatsApp directly, or download a PNG/JPG card.',
      },
    ],
    hi: {
      badge: 'होली शुभकामनाएं',
      title: 'Happy Holi ग्रीटिंग कार्ड मेकर (फोटो और हिंदी शायरी) – CardTara',
      description: 'रंगों भरी थीम, अपनी फोटो और हिंदी-हिंग्लिश होली शायरी के साथ फ्री Happy Holi ग्रीटिंग कार्ड और WhatsApp स्टेटस बनाएं।',
      h1: 'Happy Holi ग्रीटिंग कार्ड और रंगोत्सव स्टूडियो',
      subtitle: 'रंग-बिरंगे इफेक्ट्स, अपनी फोटो और मजेदार होली शायरी के साथ तुरंत ग्रीटिंग कार्ड बनाएं और WhatsApp पर भेजें।',
    },
  },
  {
    slug: 'eid',
    occasionId: 'eid',
    badge: 'Eid Mubarak',
    title: 'Eid Mubarak Greeting Card Maker Online Free (Photo & Name) – CardTara',
    description:
      'Design elegant Eid Mubarak greeting cards with emerald & gold themes, crescent moon stickers, starry animations, personal photos, and instant QR or WhatsApp sharing.',
    h1: 'Eid Mubarak Greeting Card & Blessings Maker',
    subtitle:
      'Craft graceful emerald and royal gold Eid Mubarak cards adorned with crescent moons, lantern stickers, family photos, and warm wishes.',
    keywords: [
      'eid mubarak greeting card maker',
      'eid card online free with name and photo',
      'eid mubarak wishes card download',
      'chaand mubarak whatsapp status maker',
      'ईद मुबारक ग्रीटिंग कार्ड मेकर',
      'eid ul fitr eid ul adha ecard free',
      'eid mubarak shayari card online',
    ],
    highlights: [
      'Emerald Luxe & Royal Gold palettes with crescent moon & lantern stickers',
      'Starry night particle animation and envelope reveal',
      'Export crisp PNG, JPG, PDF, or share link with QR code',
    ],
    faqs: [
      {
        question: 'Are Eid cards free to download without watermarks blocking the design?',
        answer:
          'Yes. Every export is 100% free with zero signup and clean, balanced typography.',
      },
    ],
    hi: {
      badge: 'ईद मुबारक',
      title: 'ईद मुबारक (Eid Mubarak) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'चांद-सितारों, एमराल्ड गोल्ड थीम और अपनी फोटो व नाम के साथ खूबसूरत ईद मुबारक ग्रीटिंग कार्ड फ्री में बनाएं।',
      h1: 'ईद मुबारक ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'चांद और लालटेन स्टिकर, अपनी फोटो और दुआओं के साथ ईद मुबारक कार्ड बनाएं और WhatsApp या PDF में शेयर करें।',
    },
  },
  {
    slug: 'raksha-bandhan',
    occasionId: 'raksha-bandhan',
    badge: 'Raksha Bandhan',
    title: 'Happy Raksha Bandhan Greeting Card Maker (Rakhi Wishes) – CardTara',
    description:
      'Create free Raksha Bandhan greeting cards with rakhi stickers, sibling photo frames, Hindi & Hinglish Rakhi shayari, gift reveals, and instant WhatsApp downloads.',
    h1: 'Happy Raksha Bandhan & Rakhi Greeting Card Studio',
    subtitle:
      'Celebrate the special brother-sister bond with marigold & rose Rakhi templates, Polaroid sibling photos, gift box reveals, and heartfelt Hindi wishes.',
    keywords: [
      'raksha bandhan greeting card maker free',
      'happy rakhi card with photo and name',
      'raksha bandhan wishes card hindi',
      'rakhi whatsapp status maker online',
      'रक्षाबंधन शुभकामना कार्ड मेकर',
      'bhai behan shayari greeting card',
      'rakhi gift surprise card link',
    ],
    highlights: [
      'Festive Marigold & Classic Rose themes with 🪢 Rakhi stickers',
      'Interactive Gift Box & Envelope reveal modes for sibling surprises',
      'Hindi, Hinglish & English Raksha Bandhan wishes ready offline',
    ],
    faqs: [
      {
        question: 'Can I attach a secret gift voucher link inside my Raksha Bandhan card?',
        answer:
          'Yes. Select Link / Code in the Info tab and switch Reveal Mode to Gift Box so your sibling unwraps a surprise link.',
      },
    ],
    hi: {
      badge: 'रक्षाबंधन',
      title: 'रक्षाबंधन (Raksha Bandhan) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'राखी स्टिकर, भाई-बहन की फोटो और हिंदी शायरी के साथ फ्री रक्षाबंधन ग्रीटिंग कार्ड व गिफ्ट सरप्राइज लिंक बनाएं।',
      h1: 'रक्षाबंधन (Raksha Bandhan) ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'भाई-बहन के प्यारे रिश्ते के लिए राखी थीम, फोटो फ्रेम और हिंदी शुभकामनाओं वाला सुंदर कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'ganesh-chaturthi',
    occasionId: 'ganesh-chaturthi',
    badge: 'Ganesh Chaturthi',
    title: 'Happy Ganesh Chaturthi Greeting Card Maker Free – CardTara',
    description:
      'Make auspicious Ganesh Chaturthi greeting cards online free with saffron & gold themes, Ganpati Bappa Morya wishes in Hindi & English, and WhatsApp exports.',
    h1: 'Ganesh Chaturthi & Ganpati Bappa Morya Card Maker',
    subtitle:
      'Design radiant saffron and royal gold Ganesh Chaturthi cards with flower petals, custom family names, Hindi blessings, and printable PDF downloads.',
    keywords: [
      'ganesh chaturthi greeting card maker',
      'ganpati bappa morya wishes card free',
      'ganesh chaturthi card with photo and name',
      'गणेश चतुर्थी शुभकामना कार्ड मेकर',
      'ganesh chaturthi whatsapp status online',
      'marathi hindi ganesh festival ecard',
    ],
    highlights: [
      'Saffron Glow & Royal Gold templates with 🕉️ and diya stickers',
      'Hindi & English Ganpati Bappa Morya wishes included offline',
      'Export WhatsApp Story 9:16, PNG, JPG, or printable PDF',
    ],
    faqs: [
      {
        question: 'Can I share a Ganesh Chaturthi invitation or greeting card on WhatsApp?',
        answer:
          'Yes. Customize the subtitle, date, and family name in the Info tab, then download a crisp image or copy the interactive share link.',
      },
    ],
    hi: {
      badge: 'गणेश चतुर्थी',
      title: 'गणेश चतुर्थी (Ganesh Chaturthi) ग्रीटिंग कार्ड मेकर – CardTara',
      description: 'गणपति बप्पा मोरया शुभकामनाओं, केसरिया थीम और अपनी फोटो के साथ फ्री गणेश चतुर्थी ग्रीटिंग कार्ड बनाएं।',
      h1: 'गणेश चतुर्थी (Ganpati Bappa Morya) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'केसरिया व गोल्डन थीम, परिवार के नाम और हिंदी शुभकामनाओं के साथ शुभ गणेश चतुर्थी कार्ड फ्री में बनाएं।',
    },
  },
  {
    slug: 'navratri',
    occasionId: 'navratri',
    badge: 'Navratri',
    title: 'Shubh Navratri & Dussehra Greeting Card Maker Free – CardTara',
    description:
      'Create vibrant Shubh Navratri, Durga Puja & Dussehra greeting cards with crimson & marigold themes, custom photos, Hindi wishes, and WhatsApp downloads.',
    h1: 'Shubh Navratri, Durga Puja & Dussehra Card Maker',
    subtitle:
      'Send festive blessings across all nine nights of Navratri and Dussehra with glowing diya themes, custom family photos, and Hindi/English greetings.',
    keywords: [
      'shubh navratri greeting card maker',
      'navratri wishes card with photo and name',
      'durga puja dussehra card maker free',
      'नवरात्रि शुभकामना कार्ड मेकर हिंदी',
      'happy navratri whatsapp status maker',
      'garba invitation card maker online',
    ],
    highlights: [
      'Crimson Lantern & Marigold palettes with glowing sparkles and diyas',
      'Suitable for Navratri, Garba invites, Durga Puja & Dussehra wishes',
      'Instant PNG, JPG, PDF, and QR code sharing',
    ],
    faqs: [
      {
        question: 'Can I make Garba night invites or Vijayadashami cards here?',
        answer:
          'Yes. Edit the badge, date, and custom message in the Info tab to turn any Navratri template into a Garba invite or Dussehra greeting.',
      },
    ],
    hi: {
      badge: 'शुभ नवरात्रि',
      title: 'शुभ नवरात्रि और दशहरा ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'माँ दुर्गा के पावन पर्व नवरात्रि, दुर्गा पूजा और दशहरा के लिए फोटो व हिंदी शायरी के साथ फ्री ग्रीटिंग कार्ड बनाएं।',
      h1: 'शुभ नवरात्रि, दुर्गा पूजा व दशहरा ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'नवरात्रि व गरबा इनवाइट के लिए सुंदर थीम, परिवार का नाम और हिंदी शुभकामना कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'birthday',
    occasionId: 'birthday',
    badge: 'Birthday',
    title: 'Free Birthday Greeting Card Maker with Photo & Music – CardTara',
    description:
      'Make animated birthday greeting cards online free with photo frames, confetti effects, scratch-to-reveal wishes, quiz surprises, voice messages & PDF download.',
    h1: 'Birthday Greeting Card & Interactive Surprise Maker',
    subtitle:
      'Surprise friends, family, or partners with animated birthday envelopes, scratch-off wishes, quiz unlocks, photo collages, voice notes, and printable PDF cards.',
    keywords: [
      'birthday greeting card maker free',
      'happy birthday card with photo and name',
      'animated birthday surprise link',
      'janamdin mubarak card maker',
      'जन्मदिन शुभकामना कार्ड मेकर',
      'birthday whatsapp status card online',
      'scratch to reveal birthday card free',
      'printable birthday card pdf maker',
    ],
    highlights: [
      'Interactive Envelope, Gift Box, Scratch Card, Quiz & 3D Flip reveal modes',
      'Warm, funny, emotional & Hinglish birthday messages ready in 1 click',
      'Optional microphone voice note previewed locally in browser',
    ],
    faqs: [
      {
        question: 'Can I add a secret gift code or scratch surprise to a birthday card?',
        answer:
          'Yes. Choose Link / Code in the Info tab for vouchers or secret gift links, and switch Reveal Mode to Scratch-to-Reveal or Gift Box in Surprise & Audio.',
      },
      {
        question: 'Can I print the birthday card as a PDF?',
        answer:
          'Yes. Click Download PDF to export a crisp, print-ready high-resolution PDF generated directly in your browser.',
      },
    ],
    hi: {
      badge: 'जन्मदिन मुबारक',
      title: 'जन्मदिन (Birthday) ग्रीटिंग कार्ड मेकर फोटो व नाम के साथ – CardTara',
      description: 'अपनी फोटो, केक स्टिकर, वॉयस मैसेज और स्क्रैच सरप्राइज के साथ फ्री Happy Birthday ग्रीटिंग कार्ड बनाएं और PDF/PNG डाउनलोड करें।',
      h1: 'जन्मदिन (Happy Birthday) ग्रीटिंग कार्ड व सरप्राइज मेकर',
      subtitle: 'दोस्तों और परिवार के लिए फोटो, हिंदी-अंग्रेजी शायरी, क्विज़ लॉक और एनिमेटेड कन्फेटी के साथ शानदार बर्थडे कार्ड बनाएं।',
    },
  },
  {
    slug: 'love-romantic',
    occasionId: 'love',
    badge: 'Romance',
    title: 'Romantic & Love Greeting Card Maker Free – CardTara',
    description:
      'Design romantic love cards with floating hearts, Polaroid photo frames, Hindi & English love shayari, secret code lock, and instant share links.',
    h1: 'Romantic Love Greeting Card & Secret Message Studio',
    subtitle:
      'Craft heartfelt digital love notes with rose themes, floating hearts, Polaroid frames, romantic shayari, and optional secret-code unlock.',
    keywords: [
      'romantic greeting card maker free',
      'love card online with photo',
      'secret love message link generator',
      'hindi love shayari greeting card',
      'i love you card maker online',
      'प्यार भरी शायरी कार्ड मेकर',
      'romantic anniversary birthday love card',
    ],
    highlights: [
      'Floating hearts & flower petals animations with soft pastel & rose themes',
      'Heart & Polaroid photo frames with before/after filter preview',
      'Lock your card with a Secret Code so only your partner can open it',
    ],
    faqs: [
      {
        question: 'How does Secret Code unlock work on love cards?',
        answer:
          'Set any word or anniversary date as your secret code in Surprise & Audio. When your recipient opens the share link, they enter the code to unlock the card.',
      },
      {
        question: 'Do my private photos stay safe?',
        answer:
          'Yes. Photos stay inside your own browser memory and local device drafts. CardTara never uploads personal photos to any server.',
      },
    ],
    hi: {
      badge: 'रोमांटिक लव कार्ड',
      title: 'रोमांटिक लव (Love) व सीक्रेट मैसेज कार्ड मेकर फ्री – CardTara',
      description: 'दिल वाले फोटो फ्रेम, हिंदी लव शायरी और सीक्रेट पासकोड लॉक के साथ फ्री रोमांटिक ग्रीटिंग कार्ड बनाएं।',
      h1: 'रोमांटिक लव ग्रीटिंग कार्ड व सीक्रेट शायरी स्टूडियो',
      subtitle: 'पार्टनर के लिए रोज़ थीम, पोलरॉइड फोटो फ्रेम और सीक्रेट कोड अनलॉक के साथ खास डिजिटल लव लेटर बनाएं।',
    },
  },
  {
    slug: 'anniversary',
    occasionId: 'anniversary',
    badge: 'Anniversary',
    title: 'Anniversary Greeting Card Maker Online Free – CardTara',
    description:
      'Create elegant wedding & couple anniversary cards with royal gold styles, custom dates, Polaroid photo frames, Hindi & English wishes, and shareable QR links.',
    h1: 'Anniversary Greeting Card & Milestone Studio',
    subtitle:
      'Celebrate years together with champagne gold designs, couple photo frames, custom milestone dates, and heartfelt anniversary wishes.',
    keywords: [
      'anniversary greeting card maker',
      'happy anniversary card with photo and date',
      'wedding anniversary wishes card free',
      'marriage anniversary card hindi shayari',
      'शादी की सालगिरह कार्ड मेकर',
      'couple anniversary ecard pdf download',
    ],
    highlights: [
      'Optional milestone date & year badge right on the envelope',
      'Royal Champagne, Emerald Luxe & Classic Rose templates',
      'Instant PNG, JPG, PDF, and QR code export',
    ],
    faqs: [
      {
        question: 'Can I include our anniversary date on the card?',
        answer:
          'Yes. Enter your milestone year or date in the Info tab to display it cleanly inside both the live preview and exported card.',
      },
    ],
    hi: {
      badge: 'सालगिरह मुबारक',
      title: 'शादी की सालगिरह (Anniversary) कार्ड मेकर फोटो के साथ – CardTara',
      description: 'रॉयल गोल्ड थीम, कपल फोटो फ्रेम और तारीख के साथ शादी की सालगिरह (Anniversary) का ग्रीटिंग कार्ड फ्री बनाएं।',
      h1: 'शादी की सालगिरह (Anniversary) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'अपने खास माइलस्टोन की तारीख, कपल फोटो और प्यारे संदेशों के साथ यादगार एनिवर्सरी कार्ड बनाएं।',
    },
  },
  {
    slug: 'christmas',
    occasionId: 'christmas',
    badge: 'Christmas',
    title: 'Merry Christmas Greeting Card Maker with Snow – CardTara',
    description:
      'Create Merry Christmas greeting cards with falling snow animation, winter themes, family photos, and printable PDF & shareable links.',
    h1: 'Merry Christmas & Holiday Card Maker',
    subtitle:
      'Spread cozy winter cheer with falling snow effects, Polaroid family photo frames, festive stickers, and printable holiday cards.',
    keywords: [
      'christmas greeting card maker free',
      'animated christmas card with snow',
      'merry christmas printable pdf card',
      'family photo christmas card online',
      'xmas ecard maker no signup',
      'क्रिसमस ग्रीटिंग कार्ड मेकर फ्री',
    ],
    highlights: [
      'Gentle falling snow effect respecting reduced-motion settings',
      'Winter Snow & Cozy Paper templates with holiday tree & gift stickers',
      'Printable PDF & high-res PNG downloads',
    ],
    faqs: [
      {
        question: 'Can I print my Christmas card at home?',
        answer:
          'Yes. Click Download PDF to save a clean, high-resolution PDF file ready for home or local shop printing.',
      },
    ],
    hi: {
      badge: 'मैरी क्रिसमस',
      title: 'मैरी क्रिसमस (Merry Christmas) कार्ड मेकर स्नो इफेक्ट के साथ – CardTara',
      description: 'स्नोफॉल एनिमेशन, फैमिली फोटो फ्रेम और प्रिंटेबल PDF के साथ फ्री Merry Christmas ग्रीटिंग कार्ड बनाएं।',
      h1: 'मैरी क्रिसमस (Merry Christmas) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'गिरती बर्फ के एनिमेशन, क्रिसमस ट्री स्टिकर्स और फैमिली फोटो के साथ सुंदर हॉलिडे कार्ड तैयार करें।',
    },
  },
  {
    slug: 'friendship',
    occasionId: 'friendship',
    badge: 'Friendship',
    title: 'Friendship Day & Best Friend Card Maker – CardTara',
    description:
      'Make funny or heartfelt best friend greeting cards with Hinglish dosti shayari, Polaroid photo frames, quiz unlocks, and scratch-to-reveal surprises.',
    h1: 'Friendship & Bestie Greeting Card Studio',
    subtitle:
      'Celebrate your best friends with funny captions, Hinglish dosti messages, Polaroid snapshots, and interactive scratch surprises.',
    keywords: [
      'friendship day greeting card maker',
      'best friend card with photo free',
      'dosti shayari card maker',
      'funny bestie greeting card online',
      'दोस्ती शायरी कार्ड मेकर',
    ],
    highlights: [
      'Funny, warm & Hinglish dosti message library',
      'Polaroid photo frame & floating decorative stickers',
      'Instant WhatsApp share link & QR code',
    ],
    faqs: [
      {
        question: 'Can I customize text fonts and sticker placement?',
        answer:
          'Yes. Add floating stickers in Design & Effects and drag, scale, or remove them freely right on the card preview.',
      },
    ],
    hi: {
      badge: 'फ्रेंडशिप डे',
      title: 'फ्रेंडशिप डे और बेस्ट फ्रेंड (Dosti) कार्ड मेकर – CardTara',
      description: 'बेस्ट फ्रेंड की फोटो, मजेदार कैप्शन और हिंदी-हिंग्लिश दोस्ती शायरी के साथ फ्री फ्रेंडशिप कार्ड बनाएं।',
      h1: 'बेस्ट फ्रेंड व दोस्ती ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'पोलरॉइड फोटो फ्रेम, क्विज़ सरप्राइज और मजेदार दोस्ती शायरी के साथ अपने यार के लिए खास कार्ड बनाएं।',
    },
  },
  {
    slug: 'mothers-day',
    occasionId: 'mothers-day',
    badge: "Mother's Day",
    title: "Mother's Day Greeting Card Maker Free – CardTara",
    description:
      "Create a heartfelt Mother's Day card with floral pastel themes, family photo frames, flower petals animation, voice notes, and printable PDF download.",
    h1: "Mother's Day Greeting Card & Gratitude Studio",
    subtitle:
      'Design a gentle, loving tribute for Mom with pastel floral styles, floating petals, family photos, and heartfelt messages.',
    keywords: [
      'mothers day greeting card maker free',
      'card for mom with photo online',
      'mothers day printable card pdf',
      'happy mothers day wishes hindi',
      'मदर्स डे ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Pastel Blush & Botanical Sage floral designs',
      'Heart & Polaroid photo frames with warm filters',
      'Printable PDF & instant WhatsApp link',
    ],
    faqs: [
      {
        question: 'Can I record a voice note for Mom in the browser?',
        answer:
          'Yes. Use the Surprise & Audio tab to record a local microphone voice greeting and preview it right inside the card.',
      },
    ],
    hi: {
      badge: 'मदर्स डे',
      title: "मदर्स डे (Mother's Day) ग्रीटिंग कार्ड मेकर फ्री – CardTara",
      description: 'फूलों वाली थीम, फैमिली फोटो और दिल छू लेने वाले संदेशों के साथ माँ के लिए फ्री Mother’s Day कार्ड बनाएं।',
      h1: "मदर्स डे (Mother's Day) ग्रीटिंग कार्ड स्टूडियो",
      subtitle: 'पेस्टल फ्लोरल डिजाइन, वॉयस मैसेज और फोटो फ्रेम के साथ माँ के लिए प्यार भरा कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'fathers-day',
    occasionId: 'fathers-day',
    badge: "Father's Day",
    title: "Father's Day Greeting Card Maker Free – CardTara",
    description:
      "Design a classy Father's Day greeting card with minimal editorial or noir themes, custom photos, gratitude notes, and printable PDF export.",
    h1: "Father's Day Greeting Card & Appreciation Studio",
    subtitle:
      'Honor Dad with clean editorial typography, classic frames, warm appreciation notes, and instant print or digital sharing.',
    keywords: [
      'fathers day greeting card maker free',
      'fathers day card with photo and message',
      'card for dad printable pdf',
      'happy fathers day wishes hindi',
      'फादर्स डे ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Midnight Indigo, Royal Champagne & Minimal Editorial styles',
      'Heartfelt & formal messages for Dad included offline',
      'Instant PNG, JPG, and PDF downloads',
    ],
    faqs: [
      {
        question: 'Is any account required to create a Father’s Day card?',
        answer:
          'No. Everything runs locally in your browser with zero login or subscription.',
      },
    ],
    hi: {
      badge: 'फादर्स डे',
      title: "फादर्स डे (Father's Day) ग्रीटिंग कार्ड मेकर फ्री – CardTara",
      description: 'क्लासिक डिजाइन, फैमिली फोटो और सम्मान भरे संदेशों के साथ पापा के लिए फ्री Father’s Day कार्ड बनाएं।',
      h1: "फादर्स डे (Father's Day) ग्रीटिंग कार्ड स्टूडियो",
      subtitle: 'रॉयल थीम, फोटो फ्रेम और हिंदी-अंग्रेजी शुभकामनाओं के साथ पापा के लिए खास डिजिटल या प्रिंटेबल कार्ड बनाएं।',
    },
  },
  {
    slug: 'congratulations',
    occasionId: 'congratulations',
    badge: 'Congratulations',
    title: 'Congratulations Greeting Card Maker Free – CardTara',
    description:
      'Celebrate graduations, promotions, new jobs, or weddings with animated Congratulations cards, confetti bursts, custom badges, and instant share links.',
    h1: 'Congratulations & Milestone Greeting Card Maker',
    subtitle:
      'Applaud big wins with celebratory confetti, bold milestone badges, and inspiring messages for career, study, or life moments.',
    keywords: [
      'congratulations greeting card maker',
      'congrats card online free',
      'promotion new job greeting card',
      'badhai ho card maker hindi',
      'बधाई ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Custom milestone badge and date display on every card',
      'Formal, warm & casual Hinglish congratulation wishes',
      'Landscape, Portrait, Square & Story canvas presets',
    ],
    faqs: [
      {
        question: 'Can I use Congratulations cards for team or colleague wins?',
        answer:
          'Yes. Filter wishes by Formal tone in Messages & Shayari for clean workplace-ready congratulations.',
      },
    ],
    hi: {
      badge: 'बधाई कार्ड',
      title: 'बधाई (Congratulations) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'नई नौकरी, प्रमोशन, परीक्षा या बड़ी सफलता पर कन्फेटी इफेक्ट्स के साथ फ्री Congratulations ग्रीटिंग कार्ड बनाएं।',
      h1: 'बधाई (Congratulations) ग्रीटिंग कार्ड व माइलस्टोन स्टूडियो',
      subtitle: 'गोल्डन थीम, कन्फेटी और फॉर्मल व कैजुअल बधाई संदेशों के साथ तुरंत डिजिटल या प्रिंट कार्ड बनाएं।',
    },
  },
  {
    slug: 'thank-you',
    occasionId: 'thank-you',
    badge: 'Thank You',
    title: 'Free Thank You Greeting Card Maker Online – CardTara',
    description:
      'Write and design thoughtful Thank You cards with minimal or botanical themes, personal notes, QR codes, and printable PDF export.',
    h1: 'Thank You & Appreciation Card Maker',
    subtitle:
      'Express sincere gratitude to mentors, friends, teachers, or clients with clean editorial cards, warm notes, and effortless sharing.',
    keywords: [
      'thank you greeting card maker free',
      'thank you card online with name',
      'appreciation card pdf download',
      'dhanyawad card maker hindi',
      'धन्यवाद ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Minimal Editorial, Botanical Sage & Paper Craft templates',
      'Polite formal & warm personal gratitude wishes',
      'Instant PNG, JPG, PDF, and QR code sharing',
    ],
    faqs: [
      {
        question: 'Can I save drafts and come back later?',
        answer:
          'Yes. CardTara auto-saves your latest work locally and lets you store multiple named drafts inside your browser.',
      },
    ],
    hi: {
      badge: 'धन्यवाद कार्ड',
      title: 'धन्यवाद (Thank You) ग्रीटिंग कार्ड मेकर ऑनलाइन फ्री – CardTara',
      description: 'टीचर, दोस्त, मेंटर या क्लाइंट के लिए मिनिमल व बोटैनिकल थीम वाला फ्री Thank You ग्रीटिंग कार्ड बनाएं।',
      h1: 'धन्यवाद (Thank You) व आभार ग्रीटिंग कार्ड मेकर',
      subtitle: 'साफ-सुथरे एडिटोरियल डिजाइन और दिल से लिखे आभार संदेश के साथ डिजिटल या PDF थैंक यू कार्ड डाउनलोड करें।',
    },
  },
  {
    slug: 'sorry',
    occasionId: 'sorry',
    badge: 'Sorry',
    title: 'Heartfelt Sorry & Apology Greeting Card Maker Free – CardTara',
    description:
      'Make sincere Sorry & Apology greeting cards online free with gentle paper craft themes, Hinglish & Hindi apology notes, and private share links.',
    h1: 'Sincere Sorry & Apology Greeting Card Studio',
    subtitle:
      'Mend misunderstandings gently with thoughtful paper-craft cards, calm petals animations, heartfelt Hindi/English apologies, and private surprise links.',
    keywords: [
      'sorry greeting card maker free',
      'i am sorry card online with name',
      'apology ecard maker no signup',
      'dil se sorry card hindi hinglish',
      'माफी ग्रीटिंग कार्ड मेकर',
    ],
    highlights: [
      'Warm Paper Craft & Soft Rose designs tailored for sincere notes',
      'Heartfelt English & Hinglish apology wishes included offline',
      'Optional Secret Code unlock so only your recipient sees your message',
    ],
    faqs: [
      {
        question: 'Can I share a Sorry card privately without posting publicly?',
        answer:
          'Yes. Copy your direct link or lock it with a Secret Code—CardTara never publishes or stores private messages on a server.',
      },
    ],
    hi: {
      badge: 'दिल से सॉरी',
      title: 'सॉरी (Sorry & Apology) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'दिल से माफी मांगने और रिश्तों को जोड़ने के लिए हिंदी-हिंग्लिश संदेशों वाला फ्री Sorry ग्रीटिंग कार्ड बनाएं।',
      h1: 'सॉरी (Sorry) व माफी ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'शांत पेपर-क्राफ्ट थीम और सच्चे शब्दों के साथ खास सॉरी कार्ड बनाकर प्राइवेट लिंक या PNG से भेजें।',
    },
  },
  {
    slug: 'get-well-soon',
    occasionId: 'get-well',
    badge: 'Get Well Soon',
    title: 'Free Get Well Soon Greeting Card Maker Online – CardTara',
    description:
      'Send warm Get Well Soon greeting cards online free with botanical sunshine themes, uplifting recovery wishes, custom photos, and printable PDF downloads.',
    h1: 'Get Well Soon & Warm Recovery Card Studio',
    subtitle:
      'Brighten someone’s recovery day with calm sage & sunshine designs, gentle messages in Hindi and English, and print-ready or instant WhatsApp cards.',
    keywords: [
      'get well soon greeting card maker free',
      'speedy recovery ecard online',
      'get well soon card with photo pdf',
      'jaldi theek ho jao card hindi',
      'जल्दी ठीक हो जाओ ग्रीटिंग कार्ड',
    ],
    highlights: [
      'Botanical Sage & Calm Sunshine color palettes',
      'Warm recovery wishes in English & Hinglish included',
      'Download printable PDF or send a thoughtful digital card',
    ],
    faqs: [
      {
        question: 'Can multiple family members sign or personalize a Get Well Soon card?',
        answer:
          'Yes. Type all family names inside the Sender field and customize your warm recovery note in seconds.',
      },
    ],
    hi: {
      badge: 'जल्दी ठीक हो जाएं',
      title: 'Get Well Soon ग्रीटिंग कार्ड मेकर ऑनलाइन फ्री – CardTara',
      description: 'अपनों के जल्द स्वस्थ होने की कामना के लिए शांत बोटैनिकल थीम और हिंदी-अंग्रेजी संदेशों वाला कार्ड फ्री बनाएं।',
      h1: 'Get Well Soon ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'हल्के सूरजमुखी और प्रकृति थीम के साथ प्यार भरा रिकवरी संदेश भेजें और तुरंत PNG या PDF डाउनलोड करें।',
    },
  },
  {
    slug: 'shayari-wishes',
    occasionId: 'love',
    badge: 'Shayari',
    title: 'Hindi & Hinglish Shayari Greeting Card Maker – CardTara',
    description:
      'Create stylish Hindi & Hinglish Shayari greeting cards for Love, New Year 2027, Birthday, Diwali & Friendship with offline shayari library and photo frames.',
    h1: 'Hindi & Hinglish Shayari Greeting Card Studio',
    subtitle:
      'Pair poetic Hindi and Hinglish shayari with custom photo frames, sunset or royal gold designs, and instant WhatsApp status downloads.',
    keywords: [
      'hindi shayari greeting card maker',
      'hinglish shayari card online',
      'shayari photo card maker free',
      'हिंदी शायरी फोटो कार्ड मेकर',
      'dosti love birthday shayari card',
      'whatsapp status shayari maker online',
    ],
    highlights: [
      'Curated offline Hindi, Hinglish & English shayari library',
      'One-click recipient name insertion inside every shayari',
      '9:16 Story & 1:1 Square exports ready for WhatsApp & Instagram',
    ],
    faqs: [
      {
        question: 'Do I need an internet API or AI key for shayari?',
        answer:
          'No. The shayari and wish generator works 100% offline using CardTara’s built-in multilingual library.',
      },
    ],
    hi: {
      badge: 'हिंदी व हिंग्लिश शायरी',
      title: 'हिंदी व हिंग्लिश शायरी फोटो कार्ड मेकर फ्री – CardTara',
      description: 'लव, दोस्ती, जन्मदिन, दिवाली और न्यू ईयर 2027 के लिए अपनी फोटो व नाम के साथ हिंदी शायरी कार्ड फ्री बनाएं।',
      h1: 'हिंदी व हिंग्लिश शायरी ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'अपनी पसंदीदा शायरी चुनें, नाम और फोटो जोड़ें, और 9:16 WhatsApp स्टेटस या HD कार्ड एक क्लिक में डाउनलोड करें।',
    },
  },
  {
    slug: 'thanksgiving',
    occasionId: 'thanksgiving',
    badge: 'Thanksgiving',
    title: 'Free Thanksgiving Greeting Card Maker (USA Harvest) – CardTara',
    description:
      'Design warm Thanksgiving greeting cards online free with autumn harvest themes, family photos, gratitude notes, and printable PDF or QR share links.',
    h1: 'Thanksgiving Greeting Card & Gratitude Studio',
    subtitle:
      'Share warm harvest blessings and heartfelt gratitude with autumn-themed Thanksgiving cards, family Polaroid frames, and instant printable PDFs.',
    keywords: [
      'thanksgiving greeting card maker free',
      'happy thanksgiving ecard online',
      'printable thanksgiving gratitude card',
      'thanksgiving dinner card with family photo',
      'usa thanksgiving card maker no signup',
    ],
    highlights: [
      'Warm Autumn Harvest & Craft Paper templates with turkey & leaf stickers',
      'Personalize recipient and family names with zero login',
      'Export print-ready PDF, PNG, JPG, or share interactive links worldwide',
    ],
    faqs: [
      {
        question: 'Can I make printable Thanksgiving dinner cards for free?',
        answer:
          'Yes. Design your card with family names and export a high-resolution PDF or PNG right in your browser with zero signup.',
      },
    ],
    hi: {
      badge: 'थैंक्सगिविंग (USA)',
      title: 'थैंक्सगिविंग (Thanksgiving) ग्रीटिंग कार्ड मेकर – CardTara',
      description: 'ऑटम हार्वेस्ट थीम, फैमिली फोटो और आभार संदेशों के साथ फ्री Thanksgiving ग्रीटिंग कार्ड और प्रिंटेबल PDF बनाएं।',
      h1: 'थैंक्सगिविंग (Thanksgiving) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'अपनों का आभार व्यक्त करने के लिए गर्मजोशी भरे हार्वेस्ट कार्ड, फोटो फ्रेम और PDF डाउनलोड करें।',
    },
  },
  {
    slug: 'halloween',
    occasionId: 'halloween',
    badge: 'Halloween',
    title: 'Spooky Halloween Greeting Card & Party Invite Maker – CardTara',
    description:
      'Create animated Halloween greeting cards and party invites with neon pumpkin themes, quiz riddles, gift box reveals, and WhatsApp/Instagram Story downloads.',
    h1: 'Halloween Greeting Card & Spooky Party Studio',
    subtitle:
      'Send eerie laughs, spooky riddle reveals, and Trick-or-Treat party cards with midnight pumpkin styles and 9:16 Story exports.',
    keywords: [
      'halloween greeting card maker free',
      'spooky halloween ecard online',
      'halloween party invite maker browser',
      'trick or treat animated card',
      'halloween story maker 9:16',
    ],
    highlights: [
      'Spooky Midnight & Neon Party themes with pumpkin & candle stickers',
      'Interactive Quiz Unlock & Gift Box surprise modes',
      '1080×1920 Story & Square exports for social sharing',
    ],
    faqs: [
      {
        question: 'Can I add a custom spooky riddle before friends open the card?',
        answer:
          'Yes. Select Quiz Unlock in the Surprise tab, type your Halloween riddle and answer, and share the link or QR code.',
      },
    ],
    hi: {
      badge: 'हैलोवीन पार्टी',
      title: 'हैलोवीन (Halloween) स्पूकी ग्रीटिंग कार्ड व पार्टी इनवाइट – CardTara',
      description: 'नियॉन पम्पकिन थीम, क्विज़ पहेली और गिफ्ट सरप्राइज के साथ फ्री Halloween ग्रीटिंग कार्ड और स्टोरी बनाएं।',
      h1: 'हैलोवीन (Halloween) कार्ड व स्पूकी पार्टी स्टूडियो',
      subtitle: 'पार्टी इनवाइट और दोस्तों के लिए मजेदार हैलोवीन क्विज़ कार्ड तुरंत ब्राउज़र में तैयार करें।',
    },
  },
  {
    slug: 'fourth-of-july',
    occasionId: 'fourth-of-july',
    badge: '4th of July',
    title: '4th of July Independence Day Greeting Card Maker (USA) – CardTara',
    description:
      'Design patriotic 4th of July greeting cards with live fireworks animations, 3-2-1 countdown reveals, custom photos, and instant PNG/JPG/PDF downloads.',
    h1: '4th of July USA Independence Day Card Maker',
    subtitle:
      'Celebrate July 4th with Starlight Navy themes, sparkling midnight fireworks, countdown reveals, and family cookout photo frames.',
    keywords: [
      '4th of july greeting card maker',
      'happy fourth of july ecard free',
      'independence day fireworks card usa',
      'july 4th barbecue party invite online',
      '4th of july story card png pdf',
    ],
    highlights: [
      'Starlight Navy palette with live fireworks particle burst',
      'Interactive 3-2-1 Countdown reveal and family BBQ photo collages',
      'Zero signup — download PNG, JPG, or PDF immediately',
    ],
    faqs: [
      {
        question: 'Does the 4th of July card include live fireworks animations?',
        answer:
          'Yes. Fireworks bursts play automatically when opened or replayed, while keeping particle counts smooth on mobile devices.',
      },
    ],
    hi: {
      badge: '4th ऑफ़ जुलाई (USA)',
      title: '4th ऑफ़ जुलाई (USA Independence Day) कार्ड मेकर – CardTara',
      description: 'लाइव आतिशबाजी, काउंटडाउन सरप्राइज और फैमिली फोटो के साथ 4th of July ग्रीटिंग कार्ड फ्री बनाएं।',
      h1: '4th ऑफ़ जुलाई (USA स्वतंत्रता दिवस) कार्ड मेकर',
      subtitle: 'स्टारलाइट नेवी थीम और पटाखों के एनिमेशन के साथ तुरंत USA इंडिपेंडेंस डे कार्ड डाउनलोड करें।',
    },
  },
  {
    slug: 'valentines-day',
    occasionId: 'valentines-day',
    badge: "Valentine's Day",
    title: "Free Valentine's Day Love Card Maker Online – CardTara",
    description:
      "Create romantic Valentine's Day greeting cards with floating hearts, Polaroid photo frames, secret-code unlock, and printable PDF or link sharing.",
    h1: "Valentine's Day Love Card & Secret Message Studio",
    subtitle:
      'Surprise your Valentine with rose letter templates, floating hearts, Polaroid photo frames, voice notes, and secret passcode reveals.',
    keywords: [
      'valentines day greeting card maker free',
      'romantic valentine ecard with photo',
      'secret valentine love message link',
      'happy valentines day card hindi shayari',
      'printable feb 14 love card pdf',
    ],
    highlights: [
      'Classic Rose, Pastel Blush & Minimal Editorial romance themes',
      'Secret Code Lock & Scratch-to-Reveal love notes',
      'Heart & Polaroid photo frames kept 100% private in browser',
    ],
    faqs: [
      {
        question: 'Can I lock my Valentine card with a secret word?',
        answer:
          'Yes. Choose Secret Code in the Surprise tab so only your partner can unlock the love message inside.',
      },
    ],
    hi: {
      badge: 'वैलेंटाइन्स डे',
      title: "वैलेंटाइन्स डे (Valentine's Day) लव कार्ड मेकर फ्री – CardTara",
      description: 'दिल वाले एनिमेशन, पोलरॉइड फोटो, हिंदी लव शायरी और सीक्रेट कोड लॉक के साथ Valentine कार्ड फ्री बनाएं।',
      h1: 'वैलेंटाइन्स डे (14 Feb) लव कार्ड व सीक्रेट मैसेज स्टूडियो',
      subtitle: 'अपने पार्टनर के लिए रोज़ थीम, वॉयस नोट और पासकोड लॉक वाला खास वैलेंटाइन कार्ड बनाएं।',
    },
  },
  {
    slug: 'easter',
    occasionId: 'easter',
    badge: 'Easter',
    title: 'Happy Easter Greeting Card & Spring Wishes Maker – CardTara',
    description:
      'Design cheerful Happy Easter greeting cards with pastel spring styles, floral petals, egg hunt quiz reveals, and printable PDF downloads.',
    h1: 'Happy Easter & Spring Renewal Card Studio',
    subtitle:
      'Send joyful spring greetings with pastel floral palettes, Easter egg quiz surprises, family photos, and instant print-ready cards.',
    keywords: [
      'happy easter greeting card maker free',
      'easter egg hunt ecard online',
      'printable spring easter card pdf',
      'easter sunday family card with photo',
    ],
    highlights: [
      'Cute Pastel & Botanical Sage spring templates',
      'Fun Easter Egg Hunt quiz unlock mode for friends & kids',
      'High-resolution PNG, JPG, and printable PDF downloads',
    ],
    faqs: [
      {
        question: 'Can I customize the Easter template colors and stickers?',
        answer:
          'Yes. Every template is 100% editable—change fonts, colors, messages, stickers, and reveal styles anytime.',
      },
    ],
    hi: {
      badge: 'हैप्पी ईस्टर',
      title: 'हैप्पी ईस्टर (Happy Easter) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'पेस्टल स्प्रिंग थीम, ईस्टर एग क्विज़ और फैमिली फोटो के साथ फ्री Happy Easter ग्रीटिंग कार्ड बनाएं।',
      h1: 'हैप्पी ईस्टर व स्प्रिंग ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'खूबसूरत फूलों और क्विज़ सरप्राइज के साथ ईस्टर संडे के लिए प्रिंटेबल व डिजिटल कार्ड तैयार करें।',
    },
  },
  {
    slug: 'hanukkah',
    occasionId: 'hanukkah',
    badge: 'Hanukkah',
    title: 'Happy Hanukkah Greeting Card Maker (Festival of Lights) – CardTara',
    description:
      'Create elegant Hanukkah greeting cards with winter blue, silver & gold themes, menorah stickers, starry glow animations, and printable PDF cards.',
    h1: 'Hanukkah Festival of Lights Card Studio',
    subtitle:
      'Share warm Chag Sameach wishes with serene winter blue and gold cards, glowing star effects, and printable family greetings.',
    keywords: [
      'happy hanukkah greeting card maker',
      'chag sameach ecard online free',
      'printable hanukkah card pdf',
      'menorah festival of lights greeting card',
    ],
    highlights: [
      'Winter Blue, Royal Gold & Frost Aurora themes with menorah stickers',
      'Starry light particle effects and 3D flip card reveal',
      'Download crisp PNG, JPG, PDF, or share link worldwide',
    ],
    faqs: [
      {
        question: 'Are Hanukkah cards free to print and share with family?',
        answer:
          'Yes. You can download printable PDFs and share interactive card links worldwide completely free with zero signup.',
      },
    ],
    hi: {
      badge: 'हनूकाह (Hanukkah)',
      title: 'हनूकाह (Hanukkah) फेस्टिवल ऑफ लाइट्स कार्ड मेकर – CardTara',
      description: 'मेनोराह स्टिकर, विंटर ब्लू-गोल्ड थीम और तारों के एनिमेशन के साथ फ्री Hanukkah ग्रीटिंग कार्ड बनाएं।',
      h1: 'हनूकाह (Hanukkah) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'शांत नीले और गोल्डन रंगों में आठ दिनों के प्रकाश पर्व की शुभकामनाएं भेजें और PDF डाउनलोड करें।',
    },
  },
  {
    slug: 'lunar-new-year',
    occasionId: 'lunar-new-year',
    badge: 'Lunar New Year',
    title: 'Lunar New Year Greeting Card & Red Envelope Maker – CardTara',
    description:
      'Design Crimson & Gold Lunar New Year greeting cards with lucky red envelope gift reveals, lanterns, fireworks, and WhatsApp Story exports.',
    h1: 'Lunar New Year Greeting Card & Red Envelope Studio',
    subtitle:
      'Celebrate good fortune and joyful reunions with crimson lantern palettes, red envelope reveals, golden fireworks, and customizable wishes.',
    keywords: [
      'lunar new year greeting card maker',
      'chinese new year red envelope ecard',
      'gong xi fa cai greeting card free',
      'spring festival fortune card online',
    ],
    highlights: [
      'Crimson Lantern & Royal Gold designs with lucky envelope stickers',
      'Interactive Gift Box / Red Envelope reveal with fireworks',
      '100% browser private with instant PNG, JPG & PDF export',
    ],
    faqs: [
      {
        question: 'Can I include a lucky gift link inside the Lunar New Year card?',
        answer:
          'Yes. Switch Card Content to Secret Link / Code in the Info tab to share a gift voucher or message inside.',
      },
    ],
    hi: {
      badge: 'लूनर न्यू ईयर',
      title: 'लूनर न्यू ईयर व रेड एनवलप ग्रीटिंग कार्ड मेकर – CardTara',
      description: 'क्रिमसन लालटेन थीम, लकी रेड एनवलप गिफ्ट सरप्राइज और आतिशबाजी के साथ फ्री Lunar New Year कार्ड बनाएं।',
      h1: 'लूनर न्यू ईयर व लकी रेड एनवलप कार्ड स्टूडियो',
      subtitle: 'सुख-समृद्धि की शुभकामनाओं और गिफ्ट सरप्राइज के साथ लाल-सुनहरे रंगों वाला लूनर न्यू ईयर कार्ड बनाएं।',
    },
  },
  {
    slug: 'graduation',
    occasionId: 'graduation',
    badge: 'Graduation',
    title: 'Graduation Greeting Card Maker (Class of 2027) – CardTara',
    description:
      'Create proud Graduation Day cards for Class of 2027 with royal gold themes, confetti bursts, cap stickers, custom photos, and printable PDF downloads.',
    h1: 'Graduation Milestone & Class of 2027 Card Maker',
    subtitle:
      'Applaud graduates across schools, colleges, and universities with royal gold Class of 2027 designs, confetti bursts, and photo frames.',
    keywords: [
      'graduation greeting card maker free',
      'class of 2027 congrats card online',
      'printable graduation card with photo',
      'college school graduation ecard',
    ],
    highlights: [
      'Royal Gold, Midnight Honors & Minimal Campus templates',
      'Optional graduate photo frame with Polaroid or Circle crops',
      'Instant PNG, JPG, PDF, and QR code sharing',
    ],
    faqs: [
      {
        question: 'Can I upload a graduation photo on the card?',
        answer:
          'Yes. Open the Photo tab to add local graduation photos and frame them in Polaroid, Circle, or Rounded styles.',
      },
    ],
    hi: {
      badge: 'ग्रेजुएशन (Class of 2027)',
      title: 'ग्रेजुएशन (Graduation Class of 2027) कार्ड मेकर – CardTara',
      description: 'रॉयल गोल्ड थीम, ग्रेजुएशन कैप स्टिकर और फोटो फ्रेम के साथ फ्री Graduation बधाई कार्ड व PDF बनाएं।',
      h1: 'ग्रेजुएशन (Class of 2027) बधाई कार्ड स्टूडियो',
      subtitle: 'स्कूल या कॉलेज पास करने की खुशी में फोटो और कन्फेटी इफेक्ट्स वाला शानदार ग्रेजुएशन कार्ड बनाएं।',
    },
  },
  {
    slug: 'dhanteras',
    occasionId: 'dhanteras',
    badge: 'Dhanteras',
    title: 'Happy Dhanteras Greeting Card Maker (Hindi & English) – CardTara',
    description:
      'Create free Shubh Dhanteras greeting cards with glowing golden diyas, kalash & gold coin photo backdrops, Hindi & English wishes, and instant PNG/GIF/PDF download.',
    h1: 'Shubh Dhanteras Greeting Card & Wishes Maker',
    subtitle:
      'Design radiant Dhanteras cards featuring glowing earthen diyas, sacred gold kalash photography, Hindi shayari, and WhatsApp-ready downloads.',
    keywords: [
      'shubh dhanteras greeting card maker free',
      'happy dhanteras wishes card hindi',
      'dhanteras whatsapp status card with photo',
      'dhanteras animated ecard free',
    ],
    highlights: [
      'Luxury Dhanteras Kalash, gold coins & glowing diya photo scene included',
      'Ready-made Hindi, Hinglish & English Lakshmi-Dhanvantari blessings',
      'Export animated GIF, HD PNG, printable PDF, or instant link',
    ],
    faqs: [
      {
        question: 'Can I customize Dhanteras wishes in Hindi and add my family photo?',
        answer:
          'Yes. Type any Hindi or English greeting, upload a family photo privately in your browser, and download instantly with zero watermarks.',
      },
    ],
    hi: {
      badge: 'शुभ धनतेरस',
      title: 'शुभ धनतेरस (Happy Dhanteras) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'सोने के कलश, जलते दीयों, हिंदी शुभकामनाओं और परिवार की फोटो के साथ फ्री धनतेरस कार्ड बनाएं।',
      h1: 'शुभ धनतेरस ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'माँ लक्ष्मी और भगवान धन्वंतरि के आशीर्वाद वाला गोल्डन धनतेरस कार्ड मिनटों में डाउनलोड करें।',
    },
  },
  {
    slug: 'ram-navami',
    occasionId: 'ram-navami',
    badge: 'Ram Navami',
    title: 'Happy Ram Navami Greeting Card Maker (Hindi Wishes) – CardTara',
    description:
      'Design devotional Shubh Ram Navami greeting cards with temple sunrise photography, glowing diyas, Hindi blessings, and free PNG/GIF/PDF downloads.',
    h1: 'Shubh Ram Navami Greeting Card & Wishes Studio',
    subtitle:
      'Craft heartfelt Ram Navami cards with saffron temple scenes, sacred lotus stickers, floating petals, and personalized Jai Shri Ram blessings.',
    keywords: [
      'happy ram navami greeting card maker',
      'ram navami wishes card hindi shayari',
      'jai shri ram whatsapp status card free',
      'ram navami photo card online',
    ],
    highlights: [
      'Dawn temple courtyard photography with marigold & lotus pools',
      'Authentic Hindi & English Shri Ram blessings ready to copy or customize',
      'Animated petals effect with animated GIF, PNG & PDF download',
    ],
    faqs: [
      {
        question: 'Can I download Ram Navami cards for WhatsApp status?',
        answer:
          'Yes. Switch Aspect Ratio to Story 9:16 and download HD PNG or animated GIF/MP4 ready for WhatsApp Status and Reels.',
      },
    ],
    hi: {
      badge: 'शुभ राम नवमी',
      title: 'राम नवमी (Ram Navami) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'मंदिर सूर्योदय फोटो, कमल स्टिकर और जय श्री राम हिंदी शुभकामनाओं के साथ फ्री राम नवमी कार्ड बनाएं।',
      h1: 'शुभ राम नवमी ग्रीटिंग कार्ड व शुभकामना स्टूडियो',
      subtitle: 'भक्तिमय मंदिर थीम और फूलों के एनिमेशन के साथ राम नवमी का सुंदर डिजिटल कार्ड तैयार करें।',
    },
  },
  {
    slug: 'maha-shivratri',
    occasionId: 'maha-shivratri',
    badge: 'Maha Shivratri',
    title: 'Happy Maha Shivratri Greeting Card & Status Maker – CardTara',
    description:
      'Create serene Maha Shivratri greeting cards with Himalayan moon & trishul photography, Har Har Mahadev Hindi wishes, starry glow, and free downloads.',
    h1: 'Maha Shivratri Greeting Card & Har Har Mahadev Studio',
    subtitle:
      'Share divine Maha Shivratri wishes with starry Himalayan night photography, sacred trishul emblems, and custom Hindi or English blessings.',
    keywords: [
      'maha shivratri greeting card maker free',
      'har har mahadev wishes card hindi',
      'shivratri whatsapp status card photo',
      'om namah shivaya ecard online',
    ],
    highlights: [
      'Starry Himalayan night, crescent moon & brass trishul backdrop',
      'Curated Om Namah Shivaya & Har Har Mahadev wishes in Hindi & English',
      'Animated starlight & diya effects with instant PNG, GIF & PDF export',
    ],
    faqs: [
      {
        question: 'Is Maha Shivratri card maker completely free with no login?',
        answer:
          'Yes. Design unlimited Maha Shivratri cards directly in your browser without creating an account or uploading photos to any server.',
      },
    ],
    hi: {
      badge: 'महाशिवरात्रि',
      title: 'महाशिवरात्रि (Maha Shivratri) ग्रीटिंग कार्ड व स्टेटस मेकर – CardTara',
      description: 'हिमालय चांद, त्रिशूल, रुद्राक्ष थीम और हर हर महादेव हिंदी संदेशों के साथ फ्री महाशिवरात्रि कार्ड बनाएं।',
      h1: 'महाशिवरात्रि (हर हर महादेव) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'तारों भरी रात, त्रिशूल व दीप की रोशनी के साथ भक्तिपूर्ण महाशिवरात्रि कार्ड तुरंत डाउनलोड करें।',
    },
  },
  {
    slug: 'chhath-puja',
    occasionId: 'chhath-puja',
    badge: 'Chhath Puja',
    title: 'Happy Chhath Puja Greeting Card Maker (Ghat & Arghya) – CardTara',
    description:
      'Create devotional Chhath Puja greeting cards featuring golden ghat sunrise, bamboo supli, floating diyas, Hindi wishes, and free PNG/GIF/PDF download.',
    h1: 'Chhath Puja Ghat Sunrise Greeting Card Studio',
    subtitle:
      'Send heartfelt Chhathi Maiya & Surya Arghya wishes with authentic river ghat photography, floating diyas, and Hindi family greetings.',
    keywords: [
      'chhath puja greeting card maker free',
      'happy chhath puja wishes card hindi',
      'chhath puja photo card maker online',
      'chhathi maiya whatsapp status card',
    ],
    highlights: [
      'Authentic river ghat sunrise, bamboo supli & floating diyas backdrop',
      'Devotional Chhath Puja Hindi, Bhojpuri-touch & Hinglish wishes',
      'Floating lanterns/diyas animation with HD PNG, GIF & PDF export',
    ],
    faqs: [
      {
        question: 'Does the Chhath Puja studio include Hindi wishes and family photo upload?',
        answer:
          'Yes. Pick ready-made Hindi Chhath wishes in the Wishes tab and add your own family photo inside Polaroid or Rounded frames.',
      },
    ],
    hi: {
      badge: 'छठ पूजा',
      title: 'छठ पूजा (Chhath Puja) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'घाट सूर्योदय, सूप-दउरा, तैरते दीयों और छठी मैया की हिंदी शुभकामनाओं के साथ फ्री छठ पूजा कार्ड बनाएं।',
      h1: 'छठ पूजा घाट सूर्योदय ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'सूर्य देव और छठी मैया के आशीर्वाद वाला पावन छठ पूजा कार्ड फोटो व नाम के साथ तुरंत बनाएं।',
    },
  },
  {
    slug: 'makar-sankranti',
    occasionId: 'makar-sankranti',
    badge: 'Makar Sankranti',
    title: 'Happy Makar Sankranti Greeting Card & Kite Maker – CardTara',
    description:
      'Design joyful Makar Sankranti & Uttarayan greeting cards with colorful sky kites photography, til-gul wishes in Hindi & English, and free PNG/GIF downloads.',
    h1: 'Makar Sankranti & Uttarayan Kite Card Studio',
    subtitle:
      'Celebrate sunny winter skies and harvest joy with colorful flying kites photography, marigold garlands, and sweet til-gul wishes.',
    keywords: [
      'makar sankranti greeting card maker free',
      'happy makar sankranti wishes hindi card',
      'uttarayan kite festival ecard online',
      'til gul sankranti whatsapp card',
    ],
    highlights: [
      'Sunny blue-gold sky filled with colorful kites & marigold border scene',
      'Festive til-gul wishes in Hindi, Hinglish & English ready to personalize',
      'Story 9:16 & Portrait 4:5 exports for WhatsApp, Instagram & print',
    ],
    faqs: [
      {
        question: 'Can I make Makar Sankranti and Uttarayan cards with my name?',
        answer:
          'Yes. Enter your name and your friend’s name in the Studio to personalize the headline, wish, and shareable greeting card.',
      },
    ],
    hi: {
      badge: 'मकर संक्रांति',
      title: 'मकर संक्रांति (Makar Sankranti) पतंग कार्ड मेकर फ्री – CardTara',
      description: 'रंग-बिरंगी उड़ती पतंगों, तिल-गुड़ हिंदी शुभकामनाओं और फोटो फ्रेम के साथ फ्री मकर संक्रांति कार्ड बनाएं।',
      h1: 'मकर संक्रांति व उत्तरायण ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'सुनहरे आसमान में उड़ती पतंगों और मीठी शुभकामनाओं के साथ तुरंत व्हाट्सएप कार्ड डाउनलोड करें।',
    },
  },
  {
    slug: 'lohri',
    occasionId: 'lohri',
    badge: 'Lohri',
    title: 'Happy Lohri Greeting Card Maker (Bonfire & Dhol) – CardTara',
    description:
      'Create warm Happy Lohri greeting cards with crackling night bonfire, dhol & sugarcane photography, Punjabi/Hindi/English wishes, and animated GIF/PNG downloads.',
    h1: 'Happy Lohri Bonfire & Dhol Greeting Card Studio',
    subtitle:
      'Share festive Lohri warmth with realistic night bonfire sparks, traditional dhol photography, and joyful Hindi, Hinglish & English wishes.',
    keywords: [
      'happy lohri greeting card maker free',
      'lohri wishes card hindi punjabi',
      'lohri bonfire photo card online',
      'lohri whatsapp status video gif card',
    ],
    highlights: [
      'Realistic Punjabi Lohri courtyard bonfire, dhol & sugarcane scene',
      'Sparkling ember effects with animated GIF & HD PNG downloads',
      'Personalized family greetings with optional local photo upload',
    ],
    faqs: [
      {
        question: 'Can I download an animated Lohri card with sparkling fire effects?',
        answer:
          'Yes. Click Animated GIF or Video Export to capture the live sparkling Lohri animation for WhatsApp and social sharing.',
      },
    ],
    hi: {
      badge: 'हैप्पी लोहड़ी',
      title: 'लोहड़ी (Happy Lohri) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'जलती लोहड़ी, ढोल, गन्ना व रेवड़ी फोटो थीम और हिंदी/हिंग्लिश संदेशों के साथ फ्री लोहड़ी कार्ड बनाएं।',
      h1: 'हैप्पी लोहड़ी (अग्नि व ढोल) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'सुनहरी चिंगारियों और पारंपरिक लोहड़ी शुभकामनाओं वाला शानदार कार्ड तुरंत बनाएं और शेयर करें।',
    },
  },
  {
    slug: 'sakat-chauth',
    occasionId: 'sakat-chauth',
    badge: 'Sakat Chauth',
    title: 'Shubh Sakat Chauth Greeting Card Maker (Moon & Tilkut) – CardTara',
    description:
      'Create devotional Sakat Chauth greeting cards with starry crescent moon photography, brass kalash, Ganesh blessings in Hindi, and free PNG/PDF download.',
    h1: 'Shubh Sakat Chauth & Tilkut Chauth Card Studio',
    subtitle:
      'Share peaceful Sakat Chauth wishes featuring glowing moonlight, traditional kalash & til laddoo photography, and heartfelt Hindi blessings.',
    keywords: [
      'sakat chauth greeting card maker',
      'sakat chauth wishes card hindi',
      'tilkut chauth moon photo card free',
      'sakat chauth whatsapp status card',
    ],
    highlights: [
      'Starry terrace night, crescent moon, brass kalash & tilkut scene',
      'Heartfelt Hindi Sakat Chauth & Lord Ganesha blessing messages',
      'Easy customization for family names, photos, and printable PDF',
    ],
    faqs: [
      {
        question: 'Can I write custom Hindi wishes on my Sakat Chauth card?',
        answer:
          'Yes. Choose from curated Hindi Sakat Chauth messages or type your own blessing in Hindi or English.',
      },
    ],
    hi: {
      badge: 'सकट चौथ',
      title: 'सकट चौथ (Sakat Chauth) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'चांद दर्शन, कलश, तिलकुट फोटो थीम और श्री गणेश हिंदी शुभकामनाओं के साथ फ्री सकट चौथ कार्ड बनाएं।',
      h1: 'शुभ सकट चौथ व तिलकुट चौथ कार्ड स्टूडियो',
      subtitle: 'तारों भरे चांद और गणेश जी के आशीर्वाद वाला सकट चौथ कार्ड मिनटों में डाउनलोड करें।',
    },
  },
  {
    slug: 'pongal',
    occasionId: 'pongal',
    badge: 'Pongal',
    title: 'Happy Pongal Greeting Card Maker (Pot, Sugarcane & Kolam) – CardTara',
    description:
      'Create vibrant Happy Pongal greeting cards with overflowing clay Pongal pot, sugarcane & kolam rangoli photography, family wishes, and free PNG/GIF/PDF download.',
    h1: 'Happy Pongal Harvest & Kolam Greeting Card Studio',
    subtitle:
      'Celebrate Thai Pongal and Mattu Pongal with authentic clay pot, sugarcane & colorful kolam photography and sunny harvest blessings.',
    keywords: [
      'happy pongal greeting card maker free',
      'thai pongal wishes card online',
      'pongal pot sugarcane photo card',
      'printable pongal greeting card pdf',
    ],
    highlights: [
      'Authentic South Indian decorated Pongal pot, sugarcane & kolam scene',
      'Warm English & Hindi Pongal harvest wishes ready to edit',
      'Zero signup with HD PNG, animated GIF, and PDF export',
    ],
    faqs: [
      {
        question: 'Can I customize Happy Pongal cards for family and office friends?',
        answer:
          'Yes. Edit recipient names, add your own greeting text or Tamil/English headline, and download immediately.',
      },
    ],
    hi: {
      badge: 'हैप्पी पोंगल',
      title: 'पोंगल (Happy Pongal) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'मटके, गन्ने, रंगोली कोलम फोटो थीम और फसल पर्व की शुभकामनाओं के साथ फ्री पोंगल कार्ड बनाएं।',
      h1: 'हैप्पी पोंगल (फसल व कोलम) ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'खुशियों से भरे पोंगल पर्व के लिए पारंपरिक सुंदर ग्रीटिंग कार्ड तुरंत बनाएं व डाउनलोड करें।',
    },
  },
  {
    slug: 'nag-panchami',
    occasionId: 'nag-panchami',
    badge: 'Nag Panchami',
    title: 'Shubh Nag Panchami Greeting Card Maker (Hindi Wishes) – CardTara',
    description:
      'Design serene Nag Panchami greeting cards with sacred temple lotus & brass diya photography, devotional Hindi blessings, and free PNG/GIF/PDF downloads.',
    h1: 'Shubh Nag Panchami Temple Devotion Card Studio',
    subtitle:
      'Craft peaceful Nag Panchami greetings featuring sacred stone temple lotus photography, glowing diyas, and respectful Hindi blessings.',
    keywords: [
      'nag panchami greeting card maker',
      'nag panchami wishes card hindi',
      'shubh nag panchami whatsapp card free',
      'shravan festival greeting card online',
    ],
    highlights: [
      'Serene carved temple altar, glowing brass diyas & pink lotus scene',
      'Respectful Hindi & English Shravan festival wishes ready to copy',
      'Instant PNG, animated GIF & printable PDF downloads',
    ],
    faqs: [
      {
        question: 'Can I share Nag Panchami cards directly via link or WhatsApp?',
        answer:
          'Yes. Export as an image/GIF for WhatsApp or click Share Link to send an interactive animated card.',
      },
    ],
    hi: {
      badge: 'नाग पंचमी',
      title: 'नाग पंचमी (Nag Panchami) ग्रीटिंग कार्ड मेकर फ्री – CardTara',
      description: 'पावन मंदिर, कमल व दीप फोटो थीम और हिंदी शुभकामनाओं के साथ फ्री नाग पंचमी कार्ड बनाएं।',
      h1: 'शुभ नाग पंचमी ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'श्रावण मास के पावन पर्व नाग पंचमी की शुभकामनाएं सुंदर मंदिर थीम कार्ड के साथ भेजें।',
    },
  },
  {
    slug: 'st-patricks-day',
    occasionId: 'st-patricks-day',
    badge: "St. Patrick's Day",
    title: "Happy St. Patrick's Day Card Maker (USA, UK, Canada) – CardTara",
    description:
      "Create lucky St. Patrick's Day greeting cards with emerald shamrock clovers & gold coin photography, festive confetti effects, and free PNG/GIF/PDF downloads.",
    h1: "Happy St. Patrick's Day Clover & Gold Card Studio",
    subtitle:
      "Send emerald luck across the USA, Canada, UK & Ireland with four-leaf clover photography, golden coins, custom wishes, and instant downloads.",
    keywords: [
      "st patricks day greeting card maker free",
      "happy st patricks day ecard online",
      "shamrock clover luck card printable pdf",
      "march 17 irish greeting card with photo",
    ],
    highlights: [
      'Rich emerald velvet backdrop with shamrock clovers & gold coins',
      'Playful Irish luck wishes and customizable confetti bursts',
      'High-res PNG, animated GIF & printable PDF with zero sign-up',
    ],
    faqs: [
      {
        question: "Can I add a party invite message to my St. Patrick's Day card?",
        answer:
          'Yes. Customize the subtitle, date badge, and body text for party invites, family wishes, or team greetings.',
      },
    ],
    hi: {
      badge: "सेंट पैट्रिक्स डे",
      title: "सेंट पैट्रिक्स डे (St. Patrick's Day) कार्ड मेकर फ्री – CardTara",
      description: 'हरे क्लोवर, गोल्ड कॉइन्स और फेस्टिव इफेक्ट्स के साथ फ्री St. Patrick Day कार्ड बनाएं।',
      h1: "सेंट पैट्रिक्स डे (17 March) लकी कार्ड स्टूडियो",
      subtitle: 'USA, UK और Canada में 17 मार्च के जश्न के लिए ग्रीन क्लोवर वाला शानदार कार्ड बनाएं।',
    },
  },
  {
    slug: 'womens-day',
    occasionId: 'womens-day',
    badge: "Women's Day",
    title: "International Women's Day Card Maker (March 8) – CardTara",
    description:
      "Celebrate International Women's Day with blush peony & mimosa photography, heartfelt appreciation messages, and free PNG, GIF & printable PDF cards.",
    h1: "International Women's Day Tribute Card Studio",
    subtitle:
      'Honor mothers, sisters, mentors, friends, and colleagues on March 8 with floral studio photography, floating petals, and inspiring wishes.',
    keywords: [
      "international womens day card maker free",
      "happy womens day ecard march 8",
      "womens day appreciation card with photo",
      "printable womens day card pdf",
    ],
    highlights: [
      'Editorial blush peonies, mimosa blooms & silk ribbon backdrop',
      'Inspiring English & Hindi Women’s Day appreciation messages',
      'Private local photo upload with Polaroid or Heart frames',
    ],
    faqs: [
      {
        question: "Can I make customized Women's Day cards for my office team?",
        answer:
          'Yes. Change recipient names in seconds and download high-resolution PNG or PDF cards completely free.',
      },
    ],
    hi: {
      badge: 'अंतर्राष्ट्रीय महिला दिवस',
      title: "अंतर्राष्ट्रीय महिला दिवस (Women's Day) कार्ड मेकर – CardTara",
      description: 'गुलाबी फूलों की थीम, फोटो फ्रेम और सम्मान संदेशों के साथ फ्री 8 मार्च महिला दिवस कार्ड बनाएं।',
      h1: 'अंतर्राष्ट्रीय महिला दिवस (8 March) सम्मान कार्ड स्टूडियो',
      subtitle: 'माँ, बहन, पत्नी, दोस्त या सहकर्मी के लिए फूलों व एनिमेशन वाला खास आभार कार्ड तैयार करें।',
    },
  },
  {
    slug: 'canada-day',
    occasionId: 'canada-day',
    badge: 'Canada Day',
    title: 'Happy Canada Day Greeting Card Maker (July 1 Fireworks) – CardTara',
    description:
      'Design vibrant July 1 Canada Day greeting cards with crimson lake fireworks & maple leaf photography, customizable wishes, and free PNG/GIF/PDF downloads.',
    h1: 'Happy Canada Day (July 1) Maple & Fireworks Card Studio',
    subtitle:
      'Celebrate True North pride from Vancouver to Toronto with red-and-silver lakeside fireworks photography, maple leaf accents, and animated effects.',
    keywords: [
      'happy canada day greeting card maker',
      'july 1 canada day ecard free',
      'canada day fireworks card online',
      'printable canada day card pdf',
    ],
    highlights: [
      'Crimson & silver lake fireworks with glowing red maple leaves',
      'Live fireworks particle animation with Story & Portrait exports',
      'Instant free PNG, GIF, video & printable PDF downloads',
    ],
    faqs: [
      {
        question: 'Can I share Canada Day cards on Instagram Stories or print them?',
        answer:
          'Yes. Choose Story 9:16 for social media or Portrait/Landscape for crisp home and office printing.',
      },
    ],
    hi: {
      badge: 'कनाडा डे (1 जुलाई)',
      title: 'कनाडा डे (Happy Canada Day July 1) कार्ड मेकर – CardTara',
      description: 'मेपल लीफ और आतिशबाजी फोटो थीम के साथ 1 जुलाई कनाडा डे का फ्री ग्रीटिंग कार्ड बनाएं।',
      h1: 'हैप्पी कनाडा डे (1 July) आतिशबाजी कार्ड स्टूडियो',
      subtitle: 'कनाडा दिवस के जश्न के लिए लाल-सफेद आतिशबाजी वाला डिजिटल व प्रिंटेबल कार्ड तुरंत डाउनलोड करें।',
    },
  },
  {
    slug: 'memorial-day',
    occasionId: 'memorial-day',
    badge: 'Memorial Day',
    title: 'USA Memorial Day Tribute & Greeting Card Maker – CardTara',
    description:
      'Create respectful USA Memorial Day tribute cards with twilight stars, folded flag & red poppy photography, customizable notes, and free PNG/PDF exports.',
    h1: 'USA Memorial Day Honor & Remembrance Card Studio',
    subtitle:
      'Pay dignified tribute on Memorial Day with midnight navy starlight, red poppies, and thoughtful appreciation messages.',
    keywords: [
      'memorial day greeting card maker free',
      'usa memorial day tribute card online',
      'printable memorial day card pdf',
      'happy memorial day ecard',
    ],
    highlights: [
      'Respectful midnight twilight, folded stars & stripes, and red poppies',
      'Dignified formal tribute messages ready to personalize',
      'Clean watermark-free PNG, JPG & printable PDF downloads',
    ],
    faqs: [
      {
        question: 'Are Memorial Day cards free to print for community events?',
        answer:
          'Yes. Export high-resolution printable PDF or PNG files completely free with zero watermarks.',
      },
    ],
    hi: {
      badge: 'मेमोरियल डे (USA)',
      title: 'USA मेमोरियल डे (Memorial Day) ट्रिब्यूट कार्ड मेकर – CardTara',
      description: 'सितारों व लाल पॉपी फूलों के साथ सम्मानजनक USA मेमोरियल डे कार्ड फ्री बनाएं व PDF डाउनलोड करें।',
      h1: 'USA मेमोरियल डे सम्मान व ट्रिब्यूट कार्ड स्टूडियो',
      subtitle: 'वीरों के सम्मान में शांत व प्रभावशाली मेमोरियल डे कार्ड तुरंत तैयार करें।',
    },
  },
  {
    slug: 'veterans-day',
    occasionId: 'veterans-day',
    badge: 'Veterans & Remembrance Day',
    title: 'Veterans Day & Remembrance Day Card Maker (Nov 11) – CardTara',
    description:
      'Design heartfelt Veterans Day & Remembrance Day cards (USA, UK, Canada, Australia) with crimson Flanders poppies, candlelight & free PDF/PNG download.',
    h1: 'Veterans & Remembrance Day (Nov 11) Poppy Card Studio',
    subtitle:
      'Express gratitude on November 11 across the USA, UK, Canada & Australia with crimson poppy photography and thoughtful thank-you notes.',
    keywords: [
      'veterans day thank you card maker free',
      'remembrance day poppy card uk canada',
      'november 11 veterans ecard online',
      'printable remembrance poppy card pdf',
    ],
    highlights: [
      'Twilight Flanders red poppies & golden memorial candlelight scene',
      'Tailored for USA Veterans Day & UK/Canada/Australia Remembrance Day',
      'Zero watermarks with instant printable PDF and shareable links',
    ],
    faqs: [
      {
        question: 'Does this work for both US Veterans Day and UK/Canada Remembrance Day?',
        answer:
          'Yes. You can edit the badge and headline to say Veterans Day, Remembrance Day, or Lest We Forget.',
      },
    ],
    hi: {
      badge: 'वेटरन्स व रिमेंबरेंस डे',
      title: 'वेटरन्स व रिमेंबरेंस डे (Nov 11) कार्ड मेकर – CardTara',
      description: 'लाल पॉपी फूलों और कैंडललाइट थीम के साथ 11 नवंबर रिमेंबरेंस व वेटरन्स डे कार्ड फ्री बनाएं।',
      h1: 'वेटरन्स व रिमेंबरेंस डे (11 Nov) थैंक यू कार्ड स्टूडियो',
      subtitle: 'USA, UK, कनाडा और ऑस्ट्रेलिया में सैनिकों के सम्मान हेतु सुंदर पॉपी कार्ड तुरंत डाउनलोड करें।',
    },
  },
  {
    slug: 'boxing-day',
    occasionId: 'boxing-day',
    badge: 'Boxing Day',
    title: 'Happy Boxing Day Greeting Card Maker (UK, Canada, AU) – CardTara',
    description:
      'Create festive Boxing Day (Dec 26) greeting cards with tartan winter gifts & fairy lights photography, snowfall effects, and free PNG/GIF/PDF download.',
    h1: 'Happy Boxing Day (Dec 26) Winter Gifts Card Studio',
    subtitle:
      'Extend holiday cheer across the UK, Canada & Australia with cozy tartan gift boxes, twinkling fairy lights, and warm seasonal greetings.',
    keywords: [
      'happy boxing day greeting card maker',
      'december 26 boxing day ecard uk canada',
      'festive winter tartan gift card pdf',
      'boxing day wishes card online free',
    ],
    highlights: [
      'Forest green & crimson tartan wrapped gifts with golden fairy bokeh',
      'Live gentle snowfall animation with instant GIF & PNG downloads',
      'Customizable UK, Canadian, or Australian Boxing Day greetings',
    ],
    faqs: [
      {
        question: 'Can I send Boxing Day cards digitally on December 26?',
        answer:
          'Yes. Share via interactive link, QR code, or download an animated GIF or PNG in seconds.',
      },
    ],
    hi: {
      badge: 'बॉक्सिंग डे (26 Dec)',
      title: 'हैप्पी बॉक्सिंग डे (Boxing Day 26 Dec) कार्ड मेकर – CardTara',
      description: 'टार्टन गिफ्ट बॉक्स और स्नोफॉल एनिमेशन के साथ UK, कनाडा और ऑस्ट्रेलिया के लिए बॉक्सिंग डे कार्ड बनाएं।',
      h1: 'हैप्पी बॉक्सिंग डे (26 December) गिफ्ट कार्ड स्टूडियो',
      subtitle: 'क्रिसमस के अगले दिन की छुट्टियों की शुभकामनाएं शानदार विंटर गिफ्ट कार्ड के साथ भेजें।',
    },
  },
  {
    slug: 'bonfire-night',
    occasionId: 'bonfire-night',
    badge: 'Bonfire Night',
    title: 'UK Bonfire Night Greeting Card Maker (Nov 5 Sparklers) – CardTara',
    description:
      'Create sparkling November 5 UK Bonfire Night greeting cards & party invites with autumn fireworks, glowing embers, and free PNG/GIF/PDF downloads.',
    h1: 'UK Bonfire Night (5th November) Fireworks Card Studio',
    subtitle:
      'Light up Guy Fawkes / Bonfire Night across the UK with golden sparklers, glowing bonfire embers, and instant party or greeting cards.',
    keywords: [
      'bonfire night greeting card maker uk',
      'november 5 fireworks invite card free',
      'guy fawkes night ecard online',
      'sparklers bonfire wishes card pdf',
    ],
    highlights: [
      'Authentic British Nov 5 sparklers, bonfire embers & night fireworks scene',
      'Live animated fireworks bursts with GIF, MP4 & PNG downloads',
      'Great for Bonfire Night invites, safety notes & family wishes',
    ],
    faqs: [
      {
        question: 'Can I turn a Bonfire Night template into a party invitation?',
        answer:
          'Yes. Edit the Date Tag and Subtitle with your event time and location, then export PNG or share the link.',
      },
    ],
    hi: {
      badge: 'बॉन्फायर नाइट (UK)',
      title: 'UK बॉन्फायर नाइट (Bonfire Night Nov 5) कार्ड मेकर – CardTara',
      description: 'सुनहरे स्पार्कलर और आतिशबाजी थीम के साथ 5 नवंबर UK बॉन्फायर नाइट कार्ड व इनवाइट फ्री बनाएं।',
      h1: 'UK बॉन्फायर नाइट (5 Nov) आतिशबाजी कार्ड स्टूडियो',
      subtitle: 'ब्रिटिश बॉन्फायर नाइट के लिए स्पार्कलर और फायरवर्क्स एनिमेशन वाला कार्ड तुरंत तैयार करें।',
    },
  },
  {
    slug: 'australia-day',
    occasionId: 'australia-day',
    badge: 'Australia Day',
    title: 'Happy Australia Day Greeting Card Maker (Jan 26 Harbour) – CardTara',
    description:
      'Design bright Australia Day (Jan 26) greeting cards with Sydney Harbour gold & blue fireworks photography, Aussie wishes, and free PNG/GIF/PDF download.',
    h1: 'Happy Australia Day (26 Jan) Harbour Fireworks Card Studio',
    subtitle:
      'Celebrate January 26 across Sydney, Melbourne, Brisbane & Perth with sparkling harbour fireworks, coastal wishes, and animated exports.',
    keywords: [
      'happy australia day greeting card maker',
      'january 26 australia day ecard free',
      'sydney harbour fireworks card online',
      'printable australia day card pdf',
    ],
    highlights: [
      'Golden & cobalt blue Sydney Harbour fireworks night backdrop',
      'Live animated fireworks & Southern Cross starry effects',
      'Instant free downloads for WhatsApp Stories, print PDF & links',
    ],
    faqs: [
      {
        question: 'Can I customize Australia Day cards with my family photo?',
        answer:
          'Yes. Upload any beach or family photo locally in the Photo tab—your photo never leaves your device.',
      },
    ],
    hi: {
      badge: 'ऑस्ट्रेलिया डे (26 Jan)',
      title: 'ऑस्ट्रेलिया डे (Australia Day 26 Jan) कार्ड मेकर – CardTara',
      description: 'सिडनी हार्बर आतिशबाजी और गोल्ड-ब्लू थीम के साथ 26 जनवरी ऑस्ट्रेलिया डे का फ्री कार्ड बनाएं।',
      h1: 'हैप्पी ऑस्ट्रेलिया डे (26 Jan) हार्बर आतिशबाजी कार्ड स्टूडियो',
      subtitle: 'ऑस्ट्रेलिया में 26 जनवरी के जश्न के लिए सिडनी हार्बर फायरवर्क्स वाला डिजिटल कार्ड डाउनलोड करें।',
    },
  },
  {
    slug: 'anzac-day',
    occasionId: 'anzac-day',
    badge: 'ANZAC Day',
    title: 'ANZAC Day Dawn Remembrance Card Maker (April 25) – CardTara',
    description:
      'Create respectful ANZAC Day (25 April) tribute cards for Australia & New Zealand with ocean dawn light, red poppies, rosemary sprig & free PDF/PNG download.',
    h1: 'ANZAC Day (April 25) Dawn Tribute & Poppy Card Studio',
    subtitle:
      'Honour courage and sacrifice across Australia and New Zealand with serene coastal dawn light, Flanders poppies, and rosemary photography.',
    keywords: [
      'anzac day tribute card maker free',
      'april 25 lest we forget ecard australia nz',
      'anzac poppy rosemary printable card pdf',
      'anzac dawn service greeting card',
    ],
    highlights: [
      'Coastal dawn horizon with crimson Flanders poppies & rosemary sprig',
      'Respectful Lest We Forget typography and calm fallen petals effect',
      'Watermark-free PNG, JPG & printable PDF for schools and communities',
    ],
    faqs: [
      {
        question: 'Are ANZAC Day cards suitable for Australian & NZ school tributes?',
        answer:
          'Yes. Export clean, watermark-free PDFs or PNGs completely free for classrooms, families, and clubs.',
      },
    ],
    hi: {
      badge: 'ANZAC डे (25 अप्रैल)',
      title: 'ANZAC डे (April 25 Australia & NZ) ट्रिब्यूट कार्ड मेकर – CardTara',
      description: 'भोर के समंदर, लाल पॉपी और रोज़मेरी थीम के साथ ऑस्ट्रेलिया व न्यूज़ीलैंड ANZAC डे कार्ड फ्री बनाएं।',
      h1: 'ANZAC डे (25 April) डॉन रिमेंबरेंस कार्ड स्टूडियो',
      subtitle: 'ऑस्ट्रेलिया और न्यूज़ीलैंड के वीर सैनिकों के सम्मान में शांत भोर थीम वाला कार्ड डाउनलोड करें।',
    },
  },
  {
    slug: 'harmony-day',
    occasionId: 'harmony-day',
    badge: 'Harmony Day',
    title: 'Australia Harmony Day & Harmony Week Card Maker – CardTara',
    description:
      'Design warm orange Harmony Day greeting cards for Australian schools, workplaces & communities with golden lanterns, eucalyptus & free PDF/PNG export.',
    h1: 'Australia Harmony Day & Harmony Week Card Studio',
    subtitle:
      'Celebrate inclusiveness, respect, and belonging across Australian schools and teams with warm orange lantern & wattle photography.',
    keywords: [
      'harmony day greeting card maker australia',
      'harmony week orange card printable pdf',
      'everyone belongs school card free',
      'harmony day ecard online',
    ],
    highlights: [
      'Warm saffron-orange lanterns, golden wattle & eucalyptus photography',
      'Ideal for Australian classrooms, offices, and community events',
      'Free unlimited PNG, GIF & printable PDF exports with zero login',
    ],
    faqs: [
      {
        question: 'Can teachers print Harmony Day cards for classroom activities?',
        answer:
          'Yes. Create cards in Landscape, Square, or Portrait formats and download crisp printable PDFs free.',
      },
    ],
    hi: {
      badge: 'हार्मनी डे (ऑस्ट्रेलिया)',
      title: 'ऑस्ट्रेलिया हार्मनी डे (Harmony Day) ग्रीटिंग कार्ड मेकर – CardTara',
      description: 'नारंगी लालटेन और गोल्डन वैटल थीम के साथ ऑस्ट्रेलिया हार्मनी वीक के लिए फ्री कार्ड व PDF बनाएं।',
      h1: 'ऑस्ट्रेलिया हार्मनी डे व हार्मनी वीक कार्ड स्टूडियो',
      subtitle: 'स्कूल, ऑफिस और कम्युनिटी में एकता व सद्भाव का संदेश देने वाला हार्मनी डे कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'magh-mela-2027',
    occasionId: 'magh-mela-2027',
    badge: 'Magh Mela 2027',
    title: 'Prayagraj Magh Mela 2027 Greeting Card & Sangam Status Maker – CardTara',
    description:
      'Create Prayagraj Magh Mela 2027 greeting cards & WhatsApp status videos with 5 editable Triveni Sangam Sunrise, Ganga Aarti, Floating Diyas & Kalpavas photo templates, Hindi/English wishes & free GIF/PNG/PDF download.',
    h1: 'Prayagraj Magh Mela 2027 Card & Sangam Status Studio',
    subtitle:
      'Customize 5 devotional Triveni Sangam sunrise, evening Ganga Aarti, Mauni Amavasya deep daan, and Prayagraj tent city templates with your photo, name & Hindi/English wishes.',
    keywords: [
      'prayagraj magh mela 2027 wishes card',
      'magh mela 2027 greeting card maker free',
      'triveni sangam snan whatsapp status video',
      'mauni amavasya shahi snan wishes hindi',
      'magh mela prayagraj 2027 photo frame',
      'paush purnima maghi purnima card maker',
      'माघ मेला प्रयागराज 2027 शुभकामनाएं कार्ड',
      'त्रिवेणी संगम स्नान स्टेटस वीडियो',
    ],
    highlights: [
      '5 editable HD Prayagraj Sangam scenes: Sunrise Boats, Evening Ganga Aarti, Floating Diyas, Tent City Dusk & Maghi Purnima Shayari',
      'Built-in Hindi, Hinglish & English wishes for Paush Purnima, Makar Sankranti, Mauni Amavasya & Basant Panchami',
      'Add your family or Sangam yatra photo locally and export live WhatsApp GIF, Video, PNG or PDF without server upload',
    ],
    faqs: [
      {
        question: 'Can I make Prayagraj Magh Mela 2027 WhatsApp Status cards with my own photo?',
        answer:
          'Yes! Pick any of the 5 editable Magh Mela 2027 Sangam templates, upload your photo locally in the Photo Studio tab, enter your name, and download an HD Portrait, Story, Live GIF, or WebM status video free.',
      },
      {
        question: 'Does this studio include wishes for Mauni Amavasya, Paush Purnima & Maghi Purnima?',
        answer:
          'Yes. You get dedicated ready-made templates and Hindi/English/Hinglish wishes covering Triveni Sangam Snan, Ganga Aarti, Mauni Amavasya deep daan, Kalpavas, Basant Panchami, and Maghi Purnima.',
      },
      {
        question: 'Are photos or names uploaded to any server?',
        answer:
          'No. Everything renders 100% locally inside your browser—your family photos, text edits, and greeting downloads stay completely private.',
      },
    ],
    hi: {
      badge: 'माघ मेला प्रयागराज 2027',
      title: 'प्रयागराज माघ मेला 2027 ग्रीटिंग कार्ड व संगम स्टेटस मेकर – CardTara',
      description: 'त्रिवेणी संगम सूर्योदय, गंगा आरती, दीपदान और कल्पवास की 5 हाई-क्वालिटी एडिटेबल टेम्पलेट्स के साथ प्रयागराज माघ मेला 2027 कार्ड व व्हाट्सएप स्टेटस वीडियो फ्री बनाएं।',
      h1: 'प्रयागराज माघ मेला 2027 कार्ड व त्रिवेणी संगम स्टेटस स्टूडियो',
      subtitle: 'अपनी फोटो, नाम और हिंदी शायरी के साथ पौष पूर्णिमा, मकर संक्रांति, मौनी अमावस्या, बसंत पंचमी व माघी पूर्णिमा स्नान के लिए 5 सुंदर कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'kanwar-yatra',
    occasionId: 'kanwar-yatra',
    badge: 'Kanwar Yatra · Bol Bam',
    title: 'Kanwar Yatra & Bol Bam Status Card Maker (Haridwar Shravan) – CardTara',
    description:
      'Create Shravan Kanwar Yatra & Bol Bam greeting cards and WhatsApp status videos with Haridwar Har Ki Pauri sunrise, Ganga Jal Kalash & Shiva Trishul templates, Hindi shayari, your photo & free GIF/PNG download.',
    h1: 'Kanwar Yatra & Bol Bam Greeting Card Studio',
    subtitle:
      'Design personalized Haridwar Kanwar Yatra, Shravan Somwar & Bol Bam WhatsApp status cards with saffron Kanwar photography, Hindi wishes & your own photo.',
    keywords: [
      'kanwar yatra greeting card maker free',
      'bol bam whatsapp status video maker',
      'haridwar kanwar yatra photo frame',
      'shravan somwar bol bam shayari card',
      'कांवड़ यात्रा स्टेटस वीडियो मेकर',
      'बोल बम शुभकामनाएं फोटो कार्ड हिंदी',
    ],
    highlights: [
      '4 editable HD Kanwar Yatra scenes: Haridwar Sunrise Ghat, Ganga Jal Kalash & Rudraksha, Himalayan Trishul & Bol Bam 9:16 Story',
      'Built-in Hindi, Hinglish & English Bol Bam shayari and Har Har Mahadev wishes',
      'Upload your Kanwar yatra selfie locally and export WhatsApp Video, Live GIF, PNG or PDF without server upload',
    ],
    faqs: [
      {
        question: 'Can I make a Bol Bam Kanwar Yatra WhatsApp Status card with my photo?',
        answer:
          'Yes! Select any of the 4 Kanwar Yatra templates, add your photo locally in the Photo Studio tab, enter your name, and download an HD 9:16 Story image, Live GIF, or WebM status video free.',
      },
      {
        question: 'Does this include Hindi Bol Bam & Shravan Somwar wishes?',
        answer:
          'Yes. You get ready-to-use Hindi shayari, Hinglish WhatsApp wishes, and English blessings for Haridwar Kanwar Yatra and Jalabhishek.',
      },
    ],
    hi: {
      badge: 'कांवड़ यात्रा · बोल बम',
      title: 'कांवड़ यात्रा व बोल बम स्टेटस कार्ड मेकर (सावन स्पेशल) – CardTara',
      description: 'हरिद्वार हर की पौड़ी सूर्योदय, गंगाजल कलश व शिव त्रिशूल की HD टेम्पलेट्स के साथ कांवड़ यात्रा व बोल बम फोटो कार्ड व व्हाट्सएप स्टेटस वीडियो फ्री बनाएं।',
      h1: 'कांवड़ यात्रा व बोल बम ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'अपनी फोटो, नाम और बोल बम हिंदी शायरी के साथ सावन सोमवार व कांवड़ यात्रा के लिए सुंदर व्हाट्सएप स्टेटस व कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'janmashtami',
    occasionId: 'janmashtami',
    badge: 'Krishna Janmashtami 2027',
    title: 'Krishna Janmashtami 2027 Greeting Card & WhatsApp Status Maker – CardTara',
    description:
      'Create Happy Krishna Janmashtami 2027 (August 25, 2027) greeting cards & Dahi Handi WhatsApp status videos with Krishna flute, mor pankh jhula & makhan matki HD templates, Hindi wishes & your photo.',
    h1: 'Krishna Janmashtami 2027 Greeting Card Studio',
    subtitle:
      'Design personalized Shri Krishna Janmashtami 2027 cards and WhatsApp status videos with Bansuri, Mor Pankh Jhula & Dahi Handi art, Hindi shayari & your photo.',
    keywords: [
      'krishna janmashtami 2027 date',
      'janmashtami greeting card maker with photo',
      'dahi handi whatsapp status video maker',
      'happy krishna janmashtami wishes hindi',
      'श्री कृष्ण जन्माष्टमी 2027 फोटो कार्ड मेकर',
      'जन्माष्टमी शुभकामनाएं स्टेटस वीडियो',
    ],
    highlights: [
      'Original HD Janmashtami scenes: Krishna Bansuri & Mor Pankh Jhula, Dahi Handi Makhan Matki & 9:16 WhatsApp Story',
      'Complete 2027 date calendar (Wednesday, August 25, 2027) with Schema.org Event structured data',
      'Add your photo, custom recipient name & Hindi/Hinglish Krishna wishes — export PNG, Live GIF or WebM video free',
    ],
    faqs: [
      {
        question: 'When is Krishna Janmashtami in 2027?',
        answer:
          'Krishna Janmashtami in 2027 falls on Wednesday, August 25, 2027. You can create and download custom Janmashtami 2027 cards and WhatsApp status videos here for free.',
      },
      {
        question: 'Can I make a Janmashtami card with my child’s Krishna photo?',
        answer:
          'Yes! Open the Photo Studio tab inside the editor, upload any Krishna costume or family photo locally in your browser, and download HD PNG, Live GIF, or Story video instantly.',
      },
    ],
    hi: {
      badge: 'श्री कृष्ण जन्माष्टमी 2027',
      title: 'श्री कृष्ण जन्माष्टमी 2027 ग्रीटिंग कार्ड व फोटो स्टेटस मेकर – CardTara',
      description: '25 अगस्त 2027 को श्री कृष्ण जन्माष्टमी के लिए बांसुरी-मोरपंख झूला व दही हांडी की HD टेम्पलेट्स, अपनी फोटो और हिंदी शुभकामनाओं के साथ कार्ड व वीडियो फ्री बनाएं।',
      h1: 'श्री कृष्ण जन्माष्टमी 2027 ग्रीटिंग कार्ड स्टूडियो',
      subtitle: 'मोरपंख, बांसुरी झूला व मक्खन मटकी की असली तस्वीरों, हिंदी बधाई संदेश और अपनी फोटो के साथ जन्माष्टमी कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'dussehra',
    occasionId: 'dussehra',
    badge: 'Dussehra (Vijayadashami) 2027',
    title: 'Dussehra 2027 (Ravan Dahan) Greeting Card & Status Maker – CardTara',
    description:
      'Create Happy Dussehra & Vijayadashami 2027 (October 9, 2027) cards and Ravan Dahan WhatsApp status videos with dramatic 10-headed Ravana fireworks art, Hindi wishes & your photo.',
    h1: 'Dussehra & Ravan Dahan 2027 Greeting Card Studio',
    subtitle:
      'Celebrate Vijayadashami 2027 with dramatic Ravan Dahan fireworks photography, Victory Temple glow, Hindi Ramayana wishes & free PNG/GIF/Video download.',
    keywords: [
      'dussehra 2027 date',
      'ravan dahan greeting card maker',
      'vijayadashami whatsapp status video maker',
      'happy dussehra wishes hindi photo card',
      'दशहरा 2027 रावण दहन फोटो कार्ड मेकर',
      'विजयादशमी शुभकामनाएं हिंदी स्टेटस',
    ],
    highlights: [
      'Original Ravan Dahan dusk fireworks & Vijayadashami temple scenes with editable 9:16 WhatsApp Story layout',
      'Includes verified Dussehra 2027 date (Saturday, October 9, 2027) & Schema.org Event markup',
      'Built-in Hindi, Hinglish & English Vijayadashami wishes plus animated fireworks & diyas export',
    ],
    faqs: [
      {
        question: 'When is Dussehra (Vijayadashami) in 2027?',
        answer:
          'Dussehra / Vijayadashami in 2027 is on Saturday, October 9, 2027. Use the studio above to create Ravan Dahan cards and WhatsApp status videos in seconds.',
      },
      {
        question: 'Are Ravan Dahan greeting templates and fireworks animations included?',
        answer:
          'Yes! Choose the Ravan Dahan Dusk & Fireworks portrait or 9:16 Story template, personalize your greeting in Hindi or English, and export HD PNG, Live GIF, or WebM.',
      },
    ],
    hi: {
      badge: 'दशहरा · विजयादशमी 2027',
      title: 'दशहरा व रावण दहन 2027 ग्रीटिंग कार्ड व स्टेटस मेकर – CardTara',
      description: '9 अक्टूबर 2027 (दशहरा / विजयादशमी) के लिए रावण दहन आतिशबाजी की HD तस्वीरों, हिंदी शायरी व अपनी फोटो के साथ कार्ड व व्हाट्सएप स्टेटस वीडियो फ्री बनाएं।',
      h1: 'दशहरा व रावण दहन 2027 ग्रीटिंग कार्ड स्टूडियो',
      subtitle: '10 सिर वाले रावण दहन, विजयादशमी आतिशबाजी और हिंदी शुभकामनाओं के साथ अपना कस्टम दशहरा कार्ड व वीडियो अभी बनाएं।',
    },
  },
  {
    slug: 'karva-chauth',
    occasionId: 'karva-chauth',
    badge: 'Karva Chauth 2027',
    title: 'Karva Chauth 2027 Greeting Card, Moon Wish & Status Maker – CardTara',
    description:
      'Create Happy Karva Chauth 2027 (October 18, 2027) greeting cards with full moon & decorated chalni sieve, brass pooja thali HD photos, Hindi shayari, spouse photo frame & free GIF/PNG.',
    h1: 'Karva Chauth 2027 Greeting Card & Moon Wish Studio',
    subtitle:
      'Design romantic Karva Chauth 2027 wishes for husband or wife with full moon & chalni photography, royal pooja thali art, Hindi shayari & your photo.',
    keywords: [
      'karwa chauth 2027 date',
      'karva chauth greeting card maker with photo',
      'karwa chauth moon wishes card hindi',
      'karwa chauth whatsapp status video maker',
      'करवा चौथ 2027 फोटो कार्ड मेकर हिंदी',
      'करवा चौथ चांद शायरी स्टेटस',
    ],
    highlights: [
      'Original Karva Chauth photography: Starlit Moon & Floral Chalni plus Royal Brass Pooja Thali & Velvet Diyas',
      'Verified Karva Chauth 2027 date (Monday, October 18, 2027) with Schema.org Event data',
      'Add couple photo in a heart or circle frame with Hindi, Hinglish & English romantic shayari',
    ],
    faqs: [
      {
        question: 'When is Karva Chauth in 2027?',
        answer:
          'Karva Chauth in 2027 falls on Monday, October 18, 2027. Design romantic moonrise greeting cards and 9:16 WhatsApp status videos free in your browser.',
      },
      {
        question: 'Can I add our couple photo to the Karva Chauth card?',
        answer:
          'Yes! Open the Photo Studio tab, pick your photo locally (nothing is uploaded to any server), choose a heart or rounded frame, and download PNG, PDF, Live GIF, or video.',
      },
    ],
    hi: {
      badge: 'करवा चौथ 2027',
      title: 'करवा चौथ 2027 ग्रीटिंग कार्ड, चांद शायरी व फोटो स्टेटस मेकर – CardTara',
      description: '18 अक्टूबर 2027 को करवा चौथ के लिए चाँद-छलनी व पूजा थाली की HD तस्वीरों, कपल फोटो फ्रेम और हिंदी शायरी के साथ कार्ड व व्हाट्सएप स्टेटस वीडियो फ्री बनाएं।',
      h1: 'करवा चौथ 2027 ग्रीटिंग कार्ड व चांद बधाई स्टूडियो',
      subtitle: 'छलनी से चाँद व सजी पूजा थाली की असली तस्वीरों, अपनी कपल फोटो और रोमांटिक हिंदी शायरी के साथ करवा चौथ कार्ड तुरंत बनाएं।',
    },
  },
  {
    slug: 'kisan-diwas',
    occasionId: 'kisan-diwas',
    badge: 'Kisan Diwas · 23 Dec 2026',
    title: 'Kisan Diwas Greeting Card Maker & Poster Templates (23 Dec) – CardTara',
    description:
      'Create free Kisan Diwas (National Farmers’ Day, 23 December 2026) greeting cards, WhatsApp status posters & photo frames with 6 HD wheat field templates, Hindi shayari, English wishes & instant PNG/PDF download.',
    h1: 'Kisan Diwas (National Farmers’ Day) Greeting Card & Poster Maker',
    subtitle:
      'Design personalized 23 December Kisan Diwas greeting cards, Jai Jawan Jai Kisan posters & 9:16 WhatsApp status images with your name, photo, and Hindi or English wishes.',
    keywords: [
      'kisan diwas greeting card maker',
      'national farmers day card maker',
      'kisan diwas poster maker online free',
      'kisan diwas wishes in hindi',
      '23 december kisan diwas card',
      'jai jawan jai kisan greeting card',
      'farmers day india status maker',
      'kisan diwas photo frame download',
      'किसान दिवस ग्रीटिंग कार्ड मेकर',
      'राष्ट्रीय किसान दिवस पोस्टर कैसे बनाएं',
    ],
    highlights: [
      '6 ready-made Kisan Diwas HD templates: Golden Wheat Sunrise, Harvest Grain & Diya, Mustard Fields & Tractor, 9:16 WhatsApp Status & Tribute Poster',
      'Built-in Hindi, Hinglish & English Kisan Diwas wishes, shayari, and Chaudhary Charan Singh birth anniversary tribute text',
      'Add your photo & name 100% locally in your browser — download crisp HD PNG, JPG, PDF, or animated Live GIF free with no watermark',
      'Covers Portrait, Square, Landscape Poster & 9:16 WhatsApp Story/Reels formats ready to share immediately',
    ],
    faqs: [
      {
        question: 'When is Kisan Diwas (National Farmers’ Day) celebrated in India?',
        answer:
          'Kisan Diwas (National Farmers’ Day) is celebrated every year on 23 December in India to honor the birth anniversary of former Prime Minister Chaudhary Charan Singh and salute the tireless contribution of farmers across the nation.',
      },
      {
        question: 'Can I make a Kisan Diwas poster or greeting card with my photo and name?',
        answer:
          'Yes! Pick any of the 6 free Kisan Diwas templates, add your photo in the Photo Studio tab, enter your name or custom Hindi/English greeting, and download an HD PNG, PDF, Live GIF, or WebM status video instantly.',
      },
      {
        question: 'Are Hindi Kisan Diwas wishes and shayari included?',
        answer:
          'Yes. The editor includes ready-to-use Hindi shayari, formal tribute messages, Hinglish WhatsApp status lines, and English greetings featuring Jai Jawan, Jai Kisan.',
      },
      {
        question: 'Is there any watermark or signup required to download?',
        answer:
          'No. All Kisan Diwas greeting cards, posters, and status downloads are 100% free with zero signup and zero server upload — everything runs privately inside your browser.',
      },
      {
        question: 'Which formats work best for WhatsApp Status and Instagram Reels?',
        answer:
          'Choose the 9:16 Story aspect ratio for WhatsApp Status and Instagram Reels, Square (1:1) for Facebook/Instagram feed posts, Portrait (4:5) for greeting cards, or Landscape (16:9) for school/office tribute banners.',
      },
    ],
    hi: {
      badge: 'राष्ट्रीय किसान दिवस · 23 दिसंबर',
      title: 'किसान दिवस ग्रीटिंग कार्ड, पोस्टर व फोटो स्टेटस मेकर (23 दिसंबर) – CardTara',
      description: '23 दिसंबर राष्ट्रीय किसान दिवस (चौधरी चरण सिंह जयंती) के लिए सुनहरे गेहूं व सरसों के खेतों की 6 HD टेम्पलेट्स, अपनी फोटो, नाम व हिंदी शायरी के साथ फ्री कार्ड और व्हाट्सएप स्टेटस बनाएं।',
      h1: 'किसान दिवस (23 दिसंबर) ग्रीटिंग कार्ड व पोस्टर मेकर',
      subtitle: 'जय जवान, जय किसान! अपनी फोटो, नाम और हिंदी/अंग्रेजी शुभकामनाओं के साथ 23 दिसंबर किसान दिवस के लिए HD पोस्टर, ग्रीटिंग कार्ड व 9:16 व्हाट्सएप स्टेटस फ्री बनाएं।',
    },
  },
];

export function getOccasionSeoPage(slug: string): OccasionSeoPage | undefined {
  return GREETING_OCCASION_PAGES.find((p) => p.slug === slug);
}
