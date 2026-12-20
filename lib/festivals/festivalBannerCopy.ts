import type { Language } from '@/lib/i18n/languages';
import { GREETING_OCCASION_PAGES, getLocalizedOccasionSeo } from '@/data/greetingOccasionPages';
import type { FestivalEventWindow } from './upcomingFestival';

export interface FestivalBannerStrings {
  comingSoonBadge: string;
  celebrationBadge: string;
  comingSoonHeadline: (festival: string, days: number) => string;
  comingSoonBody: (festival: string, days: number) => string;
  celebrationHeadline: (festival: string) => string;
  celebrationBody: (festival: string) => string;
  comingSoonCta: string;
  celebrationCta: string;
  calendarCta: string;
  daysLabel: string;
  hoursLabel: string;
  minsLabel: string;
  secsLabel: string;
  endsInLabel: string;
  teamLabel: string;
}

export const FESTIVAL_BANNER_COPY: Record<Language, FestivalBannerStrings> = {
  en: {
    comingSoonBadge: 'Upcoming Festival · Coming Soon',
    celebrationBadge: 'Celebration Day · Today',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `Get Ready! ${f} is Tomorrow` : `Get Ready! ${f} in ${d} Days`,
    comingSoonBody: (f, d) =>
      `✨ From the CardTara × PDFTara team: ${f} is just ${d} ${d === 1 ? 'day' : 'days'} away! Design personalized photo cards and animated wishes for your loved ones now.`,
    celebrationHeadline: (f) => `Happy ${f}!`,
    celebrationBody: (f) =>
      `🎉 From the entire CardTara × PDFTara family, warmest congratulations and joyful wishes to you and your loved ones on ${f}!`,
    comingSoonCta: 'Create Free Card',
    celebrationCta: '🎁 Claim Free Celebration Card',
    calendarCta: 'View Festival Guide',
    daysLabel: 'Days',
    hoursLabel: 'Hrs',
    minsLabel: 'Min',
    secsLabel: 'Sec',
    endsInLabel: 'Celebration live for',
    teamLabel: 'CardTara × PDFTara Team',
  },
  hi: {
    comingSoonBadge: 'आने वाला त्योहार · उल्टी गिनती',
    celebrationBadge: 'शुभ उत्सव दिवस · आज',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `✨ तैयार हो जाइए! कल है ${f}` : `✨ तैयार हो जाइए! ${f} में बस ${d} दिन बाकी`,
    comingSoonBody: (f, d) =>
      `CardTara × PDFTara टीम की ओर से अग्रिम बधाई! ${f} आने में बस ${d} दिन बाकी हैं। अपनों के लिए अभी से खास फोटो कार्ड और वीडियो शुभकामनाएं तैयार करें।`,
    celebrationHeadline: (f) => `🎉 ${f} की हार्दिक शुभकामनाएं!`,
    celebrationBody: (f) =>
      `CardTara × PDFTara परिवार की ओर से आपको और आपके पूरे परिवार को ${f} की ढेरों बधाई व हार्दिक शुभकामनाएं!`,
    comingSoonCta: '✨ फ्री कार्ड अभी बनाएं',
    celebrationCta: '🎁 अपना फ्री सेलिब्रेशन कार्ड लें',
    calendarCta: 'तिथि व गाइड देखें',
    daysLabel: 'दिन',
    hoursLabel: 'घंटे',
    minsLabel: 'मिनट',
    secsLabel: 'सेकंड',
    endsInLabel: 'उत्सव शेष समय',
    teamLabel: 'CardTara × PDFTara परिवार',
  },
  es: {
    comingSoonBadge: 'Próxima Celebración · Muy Pronto',
    celebrationBadge: 'Día de Celebración · Hoy',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `¡Prepárate! Mañana es ${f}` : `¡Prepárate! Faltan ${d} días para ${f}`,
    comingSoonBody: (f, d) =>
      `✨ De parte del equipo CardTara × PDFTara: ¡solo faltan ${d} días para ${f}! Prepara tarjetas personalizadas con foto para tus seres queridos.`,
    celebrationHeadline: (f) => `🎉 ¡Feliz ${f}!`,
    celebrationBody: (f) =>
      `¡De parte de toda la familia CardTara × PDFTara, les deseamos muchas felicidades y alegría en ${f}!`,
    comingSoonCta: 'Crear Tarjeta Gratis',
    celebrationCta: '🎁 Reclama tu Tarjeta Gratis',
    calendarCta: 'Ver Guía del Festival',
    daysLabel: 'Días',
    hoursLabel: 'Hrs',
    minsLabel: 'Min',
    secsLabel: 'Seg',
    endsInLabel: 'Celebración activa',
    teamLabel: 'Equipo CardTara × PDFTara',
  },
  pt: {
    comingSoonBadge: 'Próxima Celebração · Em Breve',
    celebrationBadge: 'Dia de Celebração · Hoje',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `Prepare-se! Amanhã é ${f}` : `Prepare-se! Faltam ${d} dias para ${f}`,
    comingSoonBody: (f, d) =>
      `✨ Da equipe CardTara × PDFTara: faltam apenas ${d} dias para ${f}! Crie cartões com foto e mensagens especiais para sua família agora.`,
    celebrationHeadline: (f) => `🎉 Feliz ${f}!`,
    celebrationBody: (f) =>
      `Toda a família CardTara × PDFTara deseja parabéns, paz e muita alegria para você e sua família neste ${f}!`,
    comingSoonCta: 'Criar Cartão Grátis',
    celebrationCta: '🎁 Resgatar Cartão Grátis',
    calendarCta: 'Ver Guia',
    daysLabel: 'Dias',
    hoursLabel: 'Hrs',
    minsLabel: 'Min',
    secsLabel: 'Seg',
    endsInLabel: 'Celebração ativa',
    teamLabel: 'Equipe CardTara × PDFTara',
  },
  id: {
    comingSoonBadge: 'Perayaan Mendatang · Segera Hadir',
    celebrationBadge: 'Hari Perayaan · Hari Ini',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `Bersiaplah! Besok adalah ${f}` : `Bersiaplah! ${d} Hari Lagi Menuju ${f}`,
    comingSoonBody: (f, d) =>
      `✨ Dari tim CardTara × PDFTara: ${f} tinggal ${d} hari lagi! Buat kartu ucapan spesial dengan foto untuk orang tercinta sekarang.`,
    celebrationHeadline: (f) => `🎉 Selamat ${f}!`,
    celebrationBody: (f) =>
      `Dari seluruh keluarga besar CardTara × PDFTara, kami mengucapkan selamat merayakan ${f} penuh kebahagiaan bersama keluarga!`,
    comingSoonCta: 'Buat Kartu Gratis',
    celebrationCta: '🎁 Ambil Kartu Perayaan Gratis',
    calendarCta: 'Lihat Panduan',
    daysLabel: 'Hari',
    hoursLabel: 'Jam',
    minsLabel: 'Mnt',
    secsLabel: 'Dtk',
    endsInLabel: 'Berakhir dalam',
    teamLabel: 'Tim CardTara × PDFTara',
  },
  ja: {
    comingSoonBadge: 'まもなく開催 · カウントダウン',
    celebrationBadge: 'お祝いの日 · 本日',
    comingSoonHeadline: (f, d) => `✨ 準備はいいですか？${f}まであと${d}日`,
    comingSoonBody: (f, d) =>
      `CardTara × PDFTara チームより：${f}まであと${d}日です！大切な方へ写真入りのお祝いカードを今すぐ作成しましょう。`,
    celebrationHeadline: (f) => `🎉 ${f} おめでとうございます！`,
    celebrationBody: (f) =>
      `CardTara × PDFTara チーム一同より、あなたとご家族に${f}の温かいお祝いと幸せをお届けします！`,
    comingSoonCta: '無料カードを作成',
    celebrationCta: '🎁 無料お祝いカードを受け取る',
    calendarCta: '詳細を見る',
    daysLabel: '日',
    hoursLabel: '時間',
    minsLabel: '分',
    secsLabel: '秒',
    endsInLabel: 'お祝い終了まで',
    teamLabel: 'CardTara × PDFTara チーム',
  },
  zh: {
    comingSoonBadge: '即将到来 · 节日倒计时',
    celebrationBadge: '欢庆时刻 · 今日',
    comingSoonHeadline: (f, d) => `✨ 准备好迎接吧！距离 ${f} 仅剩 ${d} 天`,
    comingSoonBody: (f, d) =>
      `来自 CardTara × PDFTara 团队的祝福：距离 ${f} 只剩 ${d} 天啦！现在就为亲友制作专属照片贺卡与祝福视频吧。`,
    celebrationHeadline: (f) => `🎉 祝您 ${f} 快乐！`,
    celebrationBody: (f) =>
      `CardTara × PDFTara 全体团队衷心祝贺您和您的家人 ${f} 幸福安康、喜乐满堂！`,
    comingSoonCta: '立即免费制作贺卡',
    celebrationCta: '🎁 领取免费节日贺卡',
    calendarCta: '查看节日详情',
    daysLabel: '天',
    hoursLabel: '时',
    minsLabel: '分',
    secsLabel: '秒',
    endsInLabel: '庆祝倒计时',
    teamLabel: 'CardTara × PDFTara 团队',
  },
  fr: {
    comingSoonBadge: 'Fête à Venir · Compte à Rebours',
    celebrationBadge: 'Jour de Fête · Aujourd’hui',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `Préparez-vous ! ${f} est demain` : `Préparez-vous ! ${f} dans ${d} jours`,
    comingSoonBody: (f, d) =>
      `✨ L’équipe CardTara × PDFTara vous souhaite de belles préparations : ${f} arrive dans ${d} jours ! Créez votre carte photo personnalisée dès maintenant.`,
    celebrationHeadline: (f) => `🎉 Joyeux ${f} !`,
    celebrationBody: (f) =>
      `Toute la famille CardTara × PDFTara vous adresse ses plus chaleureuses félicitations et vœux de bonheur pour ${f} !`,
    comingSoonCta: 'Créer une Carte Gratuite',
    celebrationCta: '🎁 Obtenir ma Carte Gratuite',
    calendarCta: 'Voir le Guide',
    daysLabel: 'Jours',
    hoursLabel: 'H',
    minsLabel: 'Min',
    secsLabel: 'Sec',
    endsInLabel: 'Fin de célébration',
    teamLabel: 'Équipe CardTara × PDFTara',
  },
  de: {
    comingSoonBadge: 'Bevorstehendes Fest · Countdown',
    celebrationBadge: 'Festtag · Heute',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `Macht euch bereit! Morgen ist ${f}` : `Macht euch bereit! Noch ${d} Tage bis ${f}`,
    comingSoonBody: (f, d) =>
      `✨ Vom CardTara × PDFTara Team: In nur ${d} Tagen ist ${f}! Gestalten Sie jetzt persönliche Fotogrußkarten für Ihre Liebsten.`,
    celebrationHeadline: (f) => `🎉 Frohes ${f}!`,
    celebrationBody: (f) =>
      `Die gesamte CardTara × PDFTara Familie gratuliert Ihnen und Ihren Liebsten herzlich zu ${f} und wünscht viel Freude!`,
    comingSoonCta: 'Kostenlose Karte erstellen',
    celebrationCta: '🎁 Gratis-Festtagskarte sichern',
    calendarCta: 'Details ansehen',
    daysLabel: 'Tage',
    hoursLabel: 'Std',
    minsLabel: 'Min',
    secsLabel: 'Sek',
    endsInLabel: 'Feier aktiv für',
    teamLabel: 'CardTara × PDFTara Team',
  },
  ar: {
    comingSoonBadge: 'مناسبة قادمة · العد التنازلي',
    celebrationBadge: 'يوم الاحتفال · اليوم',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `استعدوا! غداً ${f}` : `استعدوا! يتبقى ${d} أيام على ${f}`,
    comingSoonBody: (f, d) =>
      `✨ من فريق CardTara × PDFTara: لم يتبقَ سوى ${d} أيام على ${f}! صمّم بطاقة تهنئة بالصور لأحبائك من الآن مجاناً.`,
    celebrationHeadline: (f) => `🎉 كل عام وأنتم بخير بمناسبة ${f}!`,
    celebrationBody: (f) =>
      `من عائلة CardTara × PDFTara، نرسل لكم ولعائلتكم أحر التهاني وأطيب التمنيات بمناسبة ${f}!`,
    comingSoonCta: 'أنشئ بطاقتك مجاناً',
    celebrationCta: '🎁 احصل على بطاقة الاحتفال مجاناً',
    calendarCta: 'عرض التفاصيل',
    daysLabel: 'أيام',
    hoursLabel: 'ساعة',
    minsLabel: 'دقيقة',
    secsLabel: 'ثانية',
    endsInLabel: 'ينتهي الاحتفال خلال',
    teamLabel: 'فريق CardTara × PDFTara',
  },
  it: {
    comingSoonBadge: 'Festa in Arrivo · Conto alla Rovescia',
    celebrationBadge: 'Giorno di Festa · Oggi',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `Preparati! Domani è ${f}` : `Preparati! Mancano ${d} giorni a ${f}`,
    comingSoonBody: (f, d) =>
      `✨ Dal team CardTara × PDFTara: mancano solo ${d} giorni a ${f}! Crea subito biglietti personalizzati con foto per chi ami.`,
    celebrationHeadline: (f) => `🎉 Buon ${f}!`,
    celebrationBody: (f) =>
      `Tutta la famiglia CardTara × PDFTara augura a te e ai tuoi cari tanta felicità e auguri sinceri per ${f}!`,
    comingSoonCta: 'Crea Biglietto Gratis',
    celebrationCta: '🎁 Richiedi il Tuo Biglietto Gratis',
    calendarCta: 'Scopri di più',
    daysLabel: 'Giorni',
    hoursLabel: 'Ore',
    minsLabel: 'Min',
    secsLabel: 'Sec',
    endsInLabel: 'Festa attiva per',
    teamLabel: 'Team CardTara × PDFTara',
  },
  ru: {
    comingSoonBadge: 'Скоро праздник · Обратный отсчёт',
    celebrationBadge: 'День праздника · Сегодня',
    comingSoonHeadline: (f, d) =>
      d === 1 ? `Готовьтесь! Завтра ${f}` : `Готовьтесь! До ${f} осталось ${d} дн.`,
    comingSoonBody: (f, d) =>
      `✨ От команды CardTara × PDFTara: до праздника ${f} всего ${d} дн.! Создайте персональную открытку с фото для близких уже сейчас.`,
    celebrationHeadline: (f) => `🎉 С праздником ${f}!`,
    celebrationBody: (f) =>
      `Вся команда CardTara × PDFTara от души поздравляет вас и ваших близких с праздником ${f}!`,
    comingSoonCta: 'Создать открытку бесплатно',
    celebrationCta: '🎁 Получить бесплатную открытку',
    calendarCta: 'Подробнее',
    daysLabel: 'Дни',
    hoursLabel: 'Час',
    minsLabel: 'Мин',
    secsLabel: 'Сек',
    endsInLabel: 'До конца праздника',
    teamLabel: 'Команда CardTara × PDFTara',
  },
};

export function getLocalizedFestivalName(event: FestivalEventWindow, lang: Language): string {
  if (lang === 'hi') return event.titleHi;
  if (lang === 'en') return event.titleEn;

  if (!event.isSnan && event.cardSlug) {
    const seoPage = GREETING_OCCASION_PAGES.find((p) => p.slug === event.cardSlug);
    if (seoPage) {
      return getLocalizedOccasionSeo(seoPage, lang).badge;
    }
  }
  return event.titleEn;
}
