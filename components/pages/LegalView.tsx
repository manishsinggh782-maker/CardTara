import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { LEGAL_HEADINGS } from '@/lib/i18n/pageCopy';
import { JsonLd } from '@/components/common/JsonLd';

type LegalDocType = 'privacy-policy' | 'terms' | 'disclaimer' | 'accessibility';

interface LegalViewProps {
  type: LegalDocType;
  lang: Language;
  useLangPrefix?: boolean;
}

const LOCALIZED_LEGAL_SUMMARY: Partial<
  Record<
    Language,
    {
      privacy: string;
      terms: string;
      disclaimer: string;
      accessibility: string;
    }
  >
> = {
  hi: {
    privacy:
      'CardTara 100% ब्राउज़र-आधारित प्राइवेसी-फर्स्ट प्लेटफॉर्म है। आपके टेक्स्ट, फ़ोटो, वर्कशीट और रंग भरने की कलाकृतियाँ सीधे आपके डिवाइस में प्रोसेस होती हैं और हमारे सर्वर पर अपलोड नहीं होतीं। Google AdSense और कुकी विकल्पों का विवरण नीचे दिया गया है।',
    terms:
      'CardTara के सभी 27 मुफ्त ऑनलाइन टूल्स बिना लॉगिन उपलब्ध हैं। कृपया इन टूल्स का उपयोग कानूनी और ज़िम्मेदार तरीके से करें।',
    disclaimer:
      'सभी टूल्स, वर्कशीट, ऑडियो स्पीकर क्लीनर और वर्चुअल सिम्युलेटर केवल रचनात्मक, शैक्षणिक और जानकारी के उद्देश्य से दिए गए हैं।',
    accessibility:
      'CardTara सभी उपयोगकर्ताओं के लिए कीबोर्ड नेविगेशन, स्क्रीन रीडर और उच्च कंट्रास्ट डिज़ाइन का समर्थन करता है।',
  },
  es: {
    privacy:
      'CardTara procesa tus textos, fotos, fichas educativas y dibujos 100% en tu navegador sin subir archivos a nuestros servidores. Consulta abajo los detalles sobre almacenamiento local, privacidad infantil y publicidad de Google AdSense.',
    terms:
      'Al usar las 27 herramientas gratuitas de CardTara, aceptas hacerlo de forma responsable y conforme a la ley.',
    disclaimer:
      'Las herramientas educativas, hojas de trabajo, el limpiador de altavoces por audio y los simuladores se ofrecen tal cual para fines creativos e informativos.',
    accessibility:
      'CardTara está diseñado con navegación por teclado, alto contraste y etiquetas accesibles para lectores de pantalla.',
  },
  pt: {
    privacy:
      'A CardTara processa textos, fotos, atividades escolares e desenhos 100% no seu navegador, sem enviar arquivos para servidores externos. Veja abaixo as divulgações de armazenamento local e Google AdSense.',
    terms:
      'Ao utilizar as 27 ferramentas gratuitas da CardTara, você concorda em usá-las de maneira ética e responsável.',
    disclaimer:
      'Ferramentas educativas, gabaritos, áudio para alto-falante e simuladores são fornecidos para uso criativo e informativo.',
    accessibility:
      'A CardTara oferece navegação por teclado, alto contraste e suporte para leitores de tela em todas as páginas.',
  },
  id: {
    privacy:
      'CardTara memproses teks, foto, lembar kerja guru, dan gambar mewarnai 100% di browser Anda tanpa unggahan ke server. Detail penyimpanan lokal, privasi anak, dan Google AdSense dijelaskan di bawah ini.',
    terms:
      'Dengan menggunakan 27 alat gratis di CardTara, Anda setuju untuk menggunakannya secara wajar dan sah.',
    disclaimer:
      'Semua alat, kunci jawaban lembar kerja, pembersih speaker audio, dan simulator disediakan untuk keperluan kreatif dan edukasi.',
    accessibility:
      'CardTara mendukung navigasi keyboard penuh, kontras warna jelas, dan pembaca layar.',
  },
  ja: {
    privacy:
      'CardTaraはテキスト変換、写真処理、ワークシート作成、塗り絵データをすべてブラウザ内でローカル処理し、サーバーに送信しません。Google AdSenseの広告Cookieとオプトアウト方法については以下をご確認ください。',
    terms:
      'CardTaraの27種類の無料ブラウザツールを責任を持って適法にご利用いただくための利用規約です。',
    disclaimer:
      '教材ワークシート、スピーカー水抜き音声ツール、速度シミュレーター等の利用に関する重要な免責事項です。',
    accessibility:
      'CardTaraはキーボード操作、スクリーンリーダー、高コントラスト配色に対応しています。',
  },
  zh: {
    privacy:
      'CardTara 所有 27 款创意与教学工具均在您的浏览器本地运行，绝不将您的文本、照片、练习纸或画作上传至服务器。下方详细说明了本地存储、儿童隐私与 Google AdSense 广告政策。',
    terms:
      '使用 CardTara 提供的免费在线工具即表示您同意合法、负责任地使用本平台。',
    disclaimer:
      '教学练习纸答案、扬声器排水音频及虚拟速度模拟等工具仅作创意与信息参考用途。',
    accessibility:
      'CardTara 致力于提供完整的键盘导航、高对比度主题与无障碍阅读支持。',
  },
  fr: {
    privacy:
      'CardTara traite vos textes, photos, fiches pédagogiques et coloriages à 100 % dans votre navigateur sans envoi sur serveur. Les informations sur le stockage local, la protection des mineurs et Google AdSense figurent ci-dessous.',
    terms:
      'L’utilisation des 27 outils gratuits de CardTara implique un usage légal, respectueux et responsable.',
    disclaimer:
      'Les fiches éducatives, l’outil audio de nettoyage de haut-parleur et les simulateurs sont fournis à titre créatif et informatif.',
    accessibility:
      'CardTara prend en charge la navigation au clavier, le contraste élevé et les lecteurs d’écran.',
  },
  de: {
    privacy:
      'CardTara verarbeitet Texte, Fotos, Arbeitsblätter und Malvorlagen zu 100 % lokal in Ihrem Browser ohne Server-Upload. Details zu lokalem Speicher, Jugendschutz und Google AdSense finden Sie nachfolgend.',
    terms:
      'Die Nutzung aller 27 kostenlosen Browser-Tools von CardTara setzt eine verantwortungsvolle und rechtmäßige Verwendung voraus.',
    disclaimer:
      'Arbeitsblätter, Lösungsschlüssel, Lautsprecher-Reinigungstöne und Simulatoren dienen ausschließlich kreativen und informativen Zwecken.',
    accessibility:
      'CardTara unterstützt vollständige Tastaturnavigation, hohe Kontraste und Screenreader.',
  },
  ar: {
    privacy:
      'تقوم منصة CardTara بمعالجة النصوص والصور وأوراق العمل والتلوين محلياً بنسبة 100% داخل متصفحك دون رفعها إلى أي خادم. تجد أدناه تفاصيل التخزين المحلي وخصوصية الأطفال وإعلانات Google AdSense.',
    terms:
      'باستخدام أدوات CardTara المجانية البالغ عددها 27 أداة، فإنك توافق على الاستخدام المسؤول والقانوني.',
    disclaimer:
      'يتم تقديم أوراق العمل التعليمية ومفاتيح الإجابات وأداة تنظيف السماعة والمحاكاة للأغراض الإبداعية والمعرفية فقط.',
    accessibility:
      'تدعم CardTara التنقل الكامل بلوحة المفاتيح وتباين الألوان العالي وقارئات الشاشة.',
  },
  it: {
    privacy:
      'CardTara elabora testi, foto, schede didattiche e disegni al 100% nel tuo browser senza caricamenti su server. Di seguito trovi tutti i dettagli su archiviazione locale, tutela dei minori e Google AdSense.',
    terms:
      'Utilizzando i 27 strumenti gratuiti di CardTara, accetti un uso legale e responsabile del servizio.',
    disclaimer:
      'Schede didattiche, soluzioni, audio per la pulizia degli altoparlanti e simulatori sono forniti a scopo creativo e informativo.',
    accessibility:
      'CardTara supporta la navigazione da tastiera, il contrasto elevato e i lettori di schermo.',
  },
  ru: {
    privacy:
      'CardTara обрабатывает тексты, фото, рабочие листы и раскраски на 100% локально в вашем браузере без отправки на сервер. Ниже приведены сведения о локальном хранилище, защите детей и рекламе Google AdSense.',
    terms:
      'Используя 27 бесплатных онлайн-инструментов CardTara, вы соглашаетесь соблюдать правила ответственного и законного использования.',
    disclaimer:
      'Учебные листы, ответы, звуковая очистка динамика и симуляторы предоставляются исключительно в творческих и ознакомительных целях.',
    accessibility:
      'CardTara поддерживает полную навигацию с клавиатуры, высокий контраст и программы чтения с экрана.',
  },
};

export function LegalView({ type, lang, useLangPrefix = false }: LegalViewProps) {
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);
  const canonicalPath = getLocalizedHref(lang, type, lang !== 'en');
  const headings = LEGAL_HEADINGS[lang] ?? LEGAL_HEADINGS.en;
  const localizedSummary = LOCALIZED_LEGAL_SUMMARY[lang];

  if (type === 'privacy-policy') {
    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: headings.privacyTitle,
            url: `${SITE_CONFIG.url}${canonicalPath}`,
            inLanguage: lang,
            publisher: {
              '@type': 'Organization',
              name: `${SITE_CONFIG.name} (${SITE_CONFIG.parentBrand})`,
              url: SITE_CONFIG.url,
            },
          }}
        />

        <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <h1 className="font-display text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-white">
            {headings.privacyTitle}
          </h1>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Last updated: December 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.domain}) · Operated under {SITE_CONFIG.parentBrand}
          </p>
          {localizedSummary?.privacy && (
            <p className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-sm leading-relaxed text-zinc-700 dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-zinc-200">
              {localizedSummary.privacy}
            </p>
          )}
        </header>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.privacySections[0]}
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.name} ({SITE_CONFIG.domain}) operates on a client-side, zero-server-upload architecture across all 27 creative, educational, and utility tools. Text conversions, emoji lookups, greeting card rendering, photo cropping and filtering, Teacher Worksheet generation, Digital Coloring Studio photo-to-line-art conversion, AI Privacy Scrubber PII redaction, word puzzle generation, nickname generation, and speaker tone checks run 100% locally inside your web browser.
            </p>
            <p className="mt-2">
              Photos, coloring uploads, printable worksheets, microphone checks, webcam previews, and text inputs are processed strictly inside your browser memory and are never uploaded to or stored on {SITE_CONFIG.name} servers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.privacySections[1]}
            </h2>
            <p className="mt-2">
              To remember your theme preference, Favorites, Recently Used items, Recent Searches, Teacher Worksheet drafts (<code className="font-mono text-xs">cardtara_saved_worksheets_v1</code>), Digital Coloring artworks (via browser IndexedDB), Greeting Card drafts (via IndexedDB), and Virtual Car Speed Simulator high scores across sessions, {SITE_CONFIG.name} stores data locally on your device. You can inspect and purge stored browser data anytime via our{' '}
              <Link href={href('cookies-policy')} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                Cookies &amp; Local Storage Policy
              </Link>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.privacySections[2]}
            </h2>
            <p className="mt-2">
              Standard web hosting servers may temporarily process technical request logs (such as IP address, browser user-agent, and requested URL) to keep the site reliable and protect against abuse.
            </p>
            <p className="mt-2">
              <strong>Google AdSense &amp; Third-Party Advertising:</strong> When advertising is enabled, third-party vendors, including Google, use cookies (including the DoubleClick / advertising cookies) and similar device identifiers to serve ads based on a user&apos;s prior visits to this website or other websites on the Internet. Google&apos;s use of advertising cookies enables it and its partners to serve ads to visitors based on their visit to {SITE_CONFIG.domain} and/or other sites on the Internet.
            </p>
            <p className="mt-2">
              Visitors may opt out of personalized advertising by visiting{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Google Ads Settings
              </a>
              , reviewing{' '}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                How Google uses advertising technologies
              </a>
              , or opting out via{' '}
              <a
                href="https://optout.aboutads.info"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                www.aboutads.info
              </a>{' '}
              (US) and{' '}
              <a
                href="https://www.youronlinechoices.eu"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                www.youronlinechoices.eu
              </a>{' '}
              (EEA/UK).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              Children&apos;s &amp; Educational Privacy (COPPA &amp; GDPR-K)
            </h2>
            <p className="mt-2">
              Because {SITE_CONFIG.name} includes creative and classroom utilities such as the Digital Coloring Book Studio, Word Puzzle Games, and Teacher Worksheet Maker, we do not require registration, login accounts, names, or email addresses to use any tool, and we do not knowingly collect personally identifiable information from children under 13 (or the applicable digital consent age in your jurisdiction). Any coloring pages or worksheets created are saved strictly inside the local browser on the user&apos;s own device. If you believe personal data was inadvertently shared with us via email, please contact <span className="font-mono">{SITE_CONFIG.privacyEmail}</span> so we can promptly delete it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.privacySections[3]}
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.name} links to parent brand{' '}
              <a
                href={SITE_CONFIG.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {SITE_CONFIG.parentBrand}
              </a>{' '}
              and may link to external reference sites or display ads served by authorized advertising partners. External websites operate under their own privacy policies and cookie practices.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.privacySections[4]}
            </h2>
            <p className="mt-2">
              Because {SITE_CONFIG.name} does not maintain user accounts, centralized databases of user text inputs, or personal behavioral profiles, you retain direct control over your data on your device. Under applicable laws such as the EU/UK GDPR and California CCPA/CPRA, you have the right to clear local browser storage at any time, opt out of personalized advertising, or submit privacy inquiries directly to us.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.privacySections[5]}
            </h2>
            <p className="mt-2">
              For privacy inquiries, data deletion questions, or compliance requests, please email{' '}
              <a
                href={`mailto:${SITE_CONFIG.privacyEmail}`}
                className="font-mono font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {SITE_CONFIG.privacyEmail}
              </a>{' '}
              or visit our{' '}
              <Link href={href('contact')} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                Contact Page
              </Link>.
            </p>
          </section>
        </div>
      </article>
    );
  }

  if (type === 'terms') {
    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: headings.termsTitle,
            url: `${SITE_CONFIG.url}${canonicalPath}`,
            inLanguage: lang,
          }}
        />

        <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <h1 className="font-display text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-white">
            {headings.termsTitle}
          </h1>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Last updated: December 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.domain}) · {SITE_CONFIG.parentBrand}
          </p>
          {localizedSummary?.terms && (
            <p className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-sm leading-relaxed text-zinc-700 dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-zinc-200">
              {localizedSummary.terms}
            </p>
          )}
        </header>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.termsSections[0]}
            </h2>
            <p className="mt-2">
              By accessing {SITE_CONFIG.domain}, you agree to use {SITE_CONFIG.name}&apos;s 27 browser utilities—including emoji/symbol finders, fancy text converters, Teacher Worksheet Maker, Digital Coloring Book Studio, greeting cards, and hardware testers—lawfully and responsibly. You must not use generated text, invisible characters, greeting card links, or nicknames to harass others, distribute spam, impersonate individuals, infringe third-party rights, or circumvent platform safety systems.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.termsSections[1]}
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.name}&apos;s interface, source code, brand mark, original illustrations, and documentation belong to {SITE_CONFIG.name} / {SITE_CONFIG.parentBrand}. Standard Unicode glyphs and emojis belong to the Unicode Standard / respective OS font vendors. You retain full ownership of the custom worksheets, greeting cards, social bios, email signatures, and coloring exports you create using our tools for personal, classroom, or commercial projects, subject to compliance with applicable laws.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.termsSections[2]}
            </h2>
            <p className="mt-2">
              All tools are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without warranties of uninterrupted uptime, universal font rendering across legacy devices, audio speaker liquid removal results, or username availability on external games or social networks.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.termsSections[3]}
            </h2>
            <p className="mt-2">
              To the maximum extent permitted by applicable law, {SITE_CONFIG.name} and {SITE_CONFIG.parentBrand} are not liable for any indirect, incidental, special, or consequential damages arising from your use of these client-side utilities, printed worksheets, audio playback tools, or external websites.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.termsSections[4]}
            </h2>
            <p className="mt-2">
              We may revise these Terms of Use as we add new tools or update compliance disclosures. Questions regarding these terms may be sent to{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-mono font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {SITE_CONFIG.contactEmail}
              </a>{' '}
              or via our{' '}
              <Link href={href('contact')} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                Contact Page
              </Link>.
            </p>
          </section>
        </div>
      </article>
    );
  }

  if (type === 'disclaimer') {
    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: headings.disclaimerTitle,
            url: `${SITE_CONFIG.url}${canonicalPath}`,
            inLanguage: lang,
          }}
        />

        <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <h1 className="font-display text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-white">
            {headings.disclaimerTitle}
          </h1>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Last updated: December 2026 · {headings.disclaimerSubtitle}
          </p>
          {localizedSummary?.disclaimer && (
            <p className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-sm leading-relaxed text-zinc-700 dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-zinc-200">
              {localizedSummary.disclaimer}
            </p>
          )}
        </header>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.disclaimerSections[0]}
            </h2>
            <p className="mt-2">
              All 27 tools on {SITE_CONFIG.name} are provided for informational, creative, educational, and entertainment purposes on an &ldquo;as-is&rdquo; basis without warranties of any kind.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              Educational Worksheets, Answer Keys &amp; Coloring Assets
            </h2>
            <p className="mt-2">
              Our Teacher Worksheet Maker, Word Puzzle Games, and Digital Coloring Book Studio generate printable exercises and automated answer keys in your browser. Teachers, tutors, and parents are encouraged to review generated problems, spelling lists, and answer keys before classroom distribution or grading.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              Speaker Cleaner (165Hz Water Eject) &amp; Hardware Tests
            </h2>
            <p className="mt-2">
              The Speaker Cleaner generates browser-based 165Hz low-frequency audio tones via the HTML5 Web Audio API. Always use moderate volume, keep speakers away from your ears, and stop playback immediately if you notice distortion. {SITE_CONFIG.name} does not guarantee liquid removal or repair of water-damaged hardware. Similarly, the Mic, Webcam, Keyboard, and Dead Pixel tests reflect what your browser reports and do not constitute certified hardware diagnostics.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.disclaimerSections[1]}
            </h2>
            <p className="mt-2">
              How emojis, heart symbols, fancy Unicode fonts, and invisible characters appear or render depends on your operating system, browser, installed fonts, and the formatting policies of third-party apps, which may change without notice.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.disclaimerSections[2]}
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.name} does not query live game or social media databases and cannot guarantee that any generated nickname, handle, or display name is available or accepted by external platforms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.disclaimerSections[3]}
            </h2>
            <p className="mt-2">
              The Virtual Car Speed Test is strictly an interactive browser entertainment simulation. It does not measure actual vehicle speed, never accesses GPS or hardware sensors, and must never be used while driving or operating any vehicle.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {headings.disclaimerSections[4]}
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.name} is an independent creative platform under {SITE_CONFIG.parentBrand} and has no affiliation, endorsement, or sponsorship with Google, Meta, Instagram, WhatsApp, Discord, LinkedIn, X (Twitter), Roblox, Free Fire (Garena), PUBG, BGMI, Minecraft, Fortnite, Valorant, Microsoft, or Apple unless explicitly stated. All product names, logos, and trademarks belong to their respective owners.
            </p>
          </section>
        </div>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: headings.accessibilityTitle,
          url: `${SITE_CONFIG.url}${canonicalPath}`,
          inLanguage: lang,
        }}
      />

      <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <h1 className="font-display text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-white">
          {headings.accessibilityTitle}
        </h1>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Last updated: December 2026 · {headings.accessibilitySubtitle}
        </p>
        {localizedSummary?.accessibility && (
          <p className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 text-sm leading-relaxed text-zinc-700 dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-zinc-200">
            {localizedSummary.accessibility}
          </p>
        )}
      </header>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            {headings.accessibilitySections[0]}
          </h2>
          <p className="mt-2">
            Every navigation link, dropdown, filter tab, copy button, and interactive control supports full keyboard navigation. Use <kbd className="rounded border px-1.5 py-0.5 font-mono text-xs">Ctrl/Cmd + K</kbd> to open global search, arrow keys to navigate results, <kbd className="rounded border px-1.5 py-0.5 font-mono text-xs">Enter</kbd> to select, and <kbd className="rounded border px-1.5 py-0.5 font-mono text-xs">Esc</kbd> to close modals.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            {headings.accessibilitySections[1]}
          </h2>
          <p className="mt-2">
            {SITE_CONFIG.name} uses semantic HTML landmarks, descriptive button labels, ARIA live toast announcements when items are copied, RTL layout support for Arabic (<code className="font-mono text-xs">dir=&quot;rtl&quot;</code>), and visible focus outlines across light and dark themes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            {headings.accessibilitySections[2]}
          </h2>
          <p className="mt-2">
            Colors are tuned for accessible contrast in both Light and Dark modes, layouts adapt cleanly when browser text size is zoomed, and transitions respect the <code className="font-mono text-xs">prefers-reduced-motion</code> operating system setting.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
            {headings.accessibilitySections[3]}
          </h2>
          <p className="mt-2">
            If you encounter an accessibility barrier on any page, please contact{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-mono font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {SITE_CONFIG.contactEmail}
            </a>{' '}
            or reach out via our{' '}
            <Link href={href('contact')} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              Contact Page
            </Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
