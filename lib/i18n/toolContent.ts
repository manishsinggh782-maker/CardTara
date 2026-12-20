import { ToolSlug } from '@/lib/config/site';
import { Language } from './languages';
import { LOCALIZED_TOOL_ABOUT } from './localizedToolAbout';
import { LOCALIZED_TOOL_SECTIONS } from './localizedToolSections';

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolPageContent {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  shortDesc: string;
  about: string;
  howToUse: string[];
  features: string[];
  benefits: string[];
  helpfulInfo: string;
  faqs: ToolFAQ[];
  relatedSlugs: ToolSlug[];
}

type ToolLocalizedMap = Record<Language, ToolPageContent>;

const EN_CONTENT: Record<ToolSlug, ToolPageContent> = {
  'heart-symbols': {
    seoTitle: 'Heart Symbols Copy & Paste (Free) ♡ ♥ ❤️ – CardTara',
    seoDescription:
      'Copy free red, pink, black, broken, and aesthetic heart symbols in 1 click. Browse meanings, winged combos, and Unicode hearts with no login.',
    h1: 'Heart Symbols Copy & Paste',
    shortDesc:
      'Browse colored hearts, delicate outline glyphs, winged decorations, and curated heart combinations with one-click copying.',
    about:
      'Heart symbols are among the most expressive and widely searched Unicode characters across the internet, bridging classic typographic glyphs like ♡, ♥, ❥, and ❦ with modern colored emoji hearts such as ❤️, 🩷, 🩵, 🖤, 🤍, 💔, and ❤️‍🔥. Whether you are personalizing an Instagram bio, formatting a tender WhatsApp status, crafting a YouTube comment, setting up a Discord server role, or writing a digital greeting card, choosing the exact heart style changes the entire visual mood of your message.\n\nThe CardTara Heart Symbols library organizes 14 curated collections alongside clear meaning notes, color symbolism explanations, and decorative winged combinations like ʚ♡ɞ or ღ. Unlike clunky symbol lists full of broken characters, every glyph on CardTara is tested for broad compatibility across iOS, Android, macOS, and Windows.\n\nEverything runs 100% client-side inside your browser with zero sign-up, zero app downloads, and instant clipboard copying. You can filter by color or theme, save your favorite heart symbols locally in LocalStorage, inspect your recently copied picks, or assemble custom combinations inside the interactive composer bar before pasting them anywhere online.',
    howToUse: [
      'Browse all symbols or filter by color and aesthetic using the category tabs above the symbol grid.',
      'Use the instant keyword search bar to find specific heart styles such as outline, broken, sparkles, pink, or winged hearts.',
      'Click any heart symbol or decorative combination card to copy it straight to your clipboard in one click.',
      'Tap the bookmark heart icon on any card to save your top picks inside the browser Favorites list for faster access.',
      'Switch on the Custom Heart Composer bar to combine multiple hearts, brackets, and stars before copying as one string.',
      'Click Random Heart whenever you want quick inspiration for a social caption, username, or greeting card.',
    ],
    features: [
      '14 curated heart collections covering outline, colored emoji, broken, sparkling, cute, and vintage typographic glyphs',
      'Instant client-side keyword search across symbol names, colors, Unicode labels, and aesthetic tags',
      'Switchable Grid and List views displaying clear meaning and usage notes for every heart symbol',
      'Interactive Custom Heart Composer bar plus one-click Random Heart inspiration picker',
      'Private browser-based Favorites and Recently Used history stored safely in LocalStorage',
      '100% free access across desktop and mobile browsers without registration or watermarks',
    ],
    benefits: [
      'Saves valuable time hunting through hidden character maps for rare outline hearts like ღ, ❥, and 𖹭.',
      'Clearly separates plain-text Unicode hearts (♡, ♥) that inherit font colors from full-color emoji hearts.',
      'Delivers crisp, copy-ready formatting for Instagram, TikTok, Discord, WhatsApp, X, Notion, and email.',
      'Protects privacy by keeping your saved favorites and copy history entirely on your own device.',
    ],
    helpfulInfo:
      'Plain-text Unicode hearts such as ♡, ♥, ❥, and ❦ inherit your surrounding text color and render reliably inside minimalist bios, usernames, and Markdown notes. Newer emoji hearts including 🩷 (Pink Heart), 🩵 (Light Blue Heart), and 🩶 (Grey Heart) depend on Unicode 15.0 support in your operating system emoji font. If a recent emoji appears as an empty box on an older device, updating your OS or choosing classic ♥ / ❤️ glyphs solves it immediately.',
    faqs: [
      {
        question: 'Why does ♡ look monochrome black or white while ❤️ renders red?',
        answer:
          '♡ (U+2661) and ♥ (U+2665) are classic text-style Unicode characters that adapt to your document font color, whereas ❤️ pairs U+2764 with an emoji variation selector so devices draw it as a colored icon.',
      },
      {
        question: 'Can I paste these heart symbols into Instagram, TikTok, and WhatsApp bios?',
        answer:
          'Yes. Standard outline hearts, colored emoji hearts, and winged text decorations like ʚ♡ɞ paste cleanly into Instagram, TikTok, Discord, WhatsApp, Facebook, and X profiles.',
      },
      {
        question: 'What do different colored heart emojis typically symbolize?',
        answer:
          'Red (❤️) conveys romance and love, white (🤍) signals purity or aesthetic minimalism, black (🖤) suits edgy or dark humor themes, pink (🩷) feels warm and playful, and broken (💔) expresses heartbreak.',
      },
      {
        question: 'How do I combine multiple heart symbols with stars or brackets?',
        answer:
          'Use the Custom Heart Composer bar above the grid to queue multiple symbols in sequence, preview the combined string, and copy the entire decoration in one click.',
      },
      {
        question: 'Why does a newer heart like 🩷 or 🩵 show as a rectangle on an older device?',
        answer:
          'Pink, Light Blue, and Grey hearts were introduced in Unicode 15.0. Devices running older Android, Windows, or iOS versions that have not received that emoji font update fall back to a placeholder box.',
      },
      {
        question: 'Are my favorited heart symbols uploaded to any server?',
        answer:
          'No. Your Favorites and Recently Used items are stored locally in your web browser via LocalStorage and never leave your device.',
      },
    ],
    relatedSlugs: ['aesthetic-symbols', 'emojis', 'instagram-bio-maker', 'kaomoji'],
  },
  emojis: {
    seoTitle: 'Emoji Copy & Paste (Free) 😊 Search & Copy Online – CardTara',
    seoDescription:
      'Search and copy free emojis in 1 click across 14 categories with Unicode codes, meanings, and multi-emoji combos. No signup needed.',
    h1: 'Emoji Explorer & Picker',
    shortDesc:
      'Search emojis by name, mood, or Unicode code point across 14 organized categories and build multi-emoji combinations locally.',
    about:
      'The CardTara Emoji Explorer & Picker is built for desktop creators, mobile users, social media managers, and developers who want to find and copy the exact emoji in seconds instead of scrolling endlessly through tiny on-screen keyboards. Covering 14 structured categories—from Smileys & Emotion, People, Animals, and Food to Travel, Activities, Technology, Symbols, and Country Flags—our picker makes visual communication fast and organized.\n\nEvery emoji entry displays its official Unicode name, hexadecimal code point (such as U+1F525 for 🔥), searchable English keywords, and a concise meaning note so you understand tone and context across platforms. Whether you are scheduling Instagram captions, formatting newsletter subject lines, annotating Notion dashboards, or selecting UI icons for web projects, you can search by keyword, mood, or raw U+ code point.\n\nCardTara also includes an optional Multi-Emoji Tray Mode so you can queue several emojis together into custom reaction strings or trending combinations before copying everything in one click. All searches, favorites, and copy history run privately inside your browser.',
    howToUse: [
      'Type any emotion, object, animal, country name, or hexadecimal code point (like U+1F525) in the instant search box.',
      'Click any of the 14 category tabs—such as Smileys, Gestures, Food, Objects, or Flags—to browse curated groups.',
      'Click a single emoji tile to copy it immediately to your clipboard with instant visual confirmation.',
      'Enable Multi-Emoji Tray Mode in the toolbar whenever you want to line up multiple emojis before pressing Copy Tray.',
      'Open any emoji card details to inspect its official Unicode name, hex code point, and usage notes.',
      'Bookmark your most-used reactions with Favorites so they appear across your CardTara workspace.',
    ],
    features: [
      '14 full emoji categories spanning Smileys, People, Animals, Food, Travel, Activities, Objects, Symbols, and Flags',
      'Zero-latency client-side keyword and Unicode hex code point search engine',
      'Interactive Multi-Emoji Composer Tray and curated trending emoji combinations',
      'Built-in Unicode code point and official CLDR-style meaning inspector for designers and writers',
      'One-click clipboard copy with automatic LocalStorage Favorites and Recently Used tracking',
      'Clean responsive layout optimized for Windows, macOS, Chromebook, iPhone, and Android browsers',
    ],
    benefits: [
      'Dramatically faster than built-in Windows (Win + .) or macOS emoji popups when searching by keyword.',
      'Streamlines social media scheduling, YouTube titles, email marketing headlines, and UX copywriting.',
      'Eliminates copy-paste mistakes by letting you assemble and review multi-emoji strings in one tray.',
      'Works instantly with zero account creation, browser extensions, or software installs.',
    ],
    helpfulInfo:
      'Emoji artwork varies slightly across Apple iOS/macOS, Google Android, Microsoft Windows, and X because every platform renders the shared Unicode standard using its own color emoji font. The underlying character code stays identical when you paste it, though regional flag artwork on some Windows browsers may fall back to two-letter ISO country codes.',
    faqs: [
      {
        question: 'Do emojis copied from CardTara work on both desktop and mobile apps?',
        answer:
          'Yes. CardTara writes standard Unicode text characters to your clipboard, so copied emojis paste cleanly into Instagram, WhatsApp, Discord, Slack, Google Docs, Word, and email clients.',
      },
      {
        question: 'How do I copy several emojis together in one string?',
        answer:
          'Toggle on Multi-Emoji Tray Mode in the toolbar, click each emoji you want in order, and then press Copy Tray to copy the complete sequence at once.',
      },
      {
        question: 'Why do country flags sometimes display as two letters on Windows?',
        answer:
          'Many browsers on desktop Windows omit color country flag glyphs by default and instead show two-letter Regional Indicator ISO codes such as US, UK, CA, or IN.',
      },
      {
        question: 'Can I search for an emoji using its Unicode code point?',
        answer:
          'Yes. Entering a code point like U+1F680 or 1F680 directly in the search bar locates the matching emoji (🚀) immediately.',
      },
      {
        question: 'Why does the same emoji look slightly different on iPhone vs Android?',
        answer:
          'Unicode defines the meaning and code point of an emoji, while Apple, Google, Samsung, and Microsoft each design their own visual artwork style.',
      },
      {
        question: 'Are copied emojis free to use in commercial blogs, newsletters, and videos?',
        answer:
          'Standard Unicode text characters copied into emails, websites, and captions are free to use; only platform-specific trademarked artwork files have separate redistribution licenses if exported as standalone images.',
      },
    ],
    relatedSlugs: ['heart-symbols', 'kaomoji', 'aesthetic-symbols', 'instagram-bio-maker'],
  },
  'aesthetic-symbols': {
    seoTitle: 'Aesthetic Symbols Copy & Paste (Free) ✧ ✿ ⋆｡°✩ – CardTara',
    seoDescription:
      'Copy free aesthetic stars, moons, sparkles, flowers, text dividers, and cute symbols in 1 click for Instagram, TikTok, Discord & Notion.',
    h1: 'Aesthetic Symbols & Dividers',
    shortDesc:
      'Curated stars, crescent moons, delicate flowers, text frames, sparkles, and horizontal dividers ready for one-click copying.',
    about:
      'Aesthetic symbols transform plain social media bios, Notion pages, Discord channel lists, and digital notes into balanced, visually memorable layouts without needing graphic design software. CardTara brings together 13 thoughtfully organized collections—including delicate stars (✦, ✧, ✩), crescent moons, botanical flowers (✿, ❀), butterflies, sparkles (⋆｡°✩), vintage typographic fleurons (❦, ❧), Japanese corner brackets (『 』, 【 】), ribbon accents, and horizontal line dividers.\n\nInstead of digging through messy single-page symbol dumps full of broken boxes, you can filter by category, search by aesthetic mood, and preview clean pairings side by side. For writers, students, and community admins organizing Discord announcements, TikTok descriptions, Pinterest boards, YouTube chapters, or aesthetic study notes, clean text dividers and minimalist bullets establish hierarchy in seconds.\n\nOur built-in Symbol Combiner bar lets you stack stars, moons, ribbons, and text brackets into custom aesthetic headers and copy the finished border in a single click. Every symbol relies on standard cross-platform Unicode text encoding, runs completely free in your browser, and saves locally in your Favorites for instant reuse across devices.',
    howToUse: [
      'Choose one of the 13 curated collections such as Star symbols, Divider symbols, Flower symbols, or Vintage fleurons.',
      'Use the search bar to locate specific motifs like sparkles, moon, crown, bracket, music, or cute borders.',
      'Click any symbol tile or horizontal divider to copy it straight to your clipboard.',
      'Open the Symbol Combiner bar to string together stars, text frames, and accents into custom headers.',
      'Tap Random Symbol when you want quick creative inspiration for a profile name or Notion callout.',
      'Save your go-to dividers and bullets to Favorites so they are always one click away.',
    ],
    features: [
      '13 themed collections covering Stars, Moons, Flowers, Sparkles, Dividers, Japanese Brackets, and Fleurons',
      'Interactive Symbol Combiner bar to craft custom title frames and aesthetic headers',
      'One-click copy for full horizontal line dividers such as ─── ⋆⋅☆⋅⋆ ───',
      'Random Symbol discovery and instant keyword filtering across tags and names',
      'LocalStorage Favorites and Recently Used strip synced privately across CardTara',
      'Light and dark mode optimized previews so fine-line symbols remain crisp while browsing',
    ],
    benefits: [
      'Creates immediate visual structure inside plain-text Instagram bios, YouTube descriptions, and Notion notes.',
      'Upgrades ordinary bullet lists with refined Unicode glyphs like ✦, ◈, ❦, and ▸.',
      'Works seamlessly across mobile keyboards and desktop browsers with zero font installation.',
      'Keeps decorative accents lightweight, fast-loading, and consistent across devices.',
    ],
    helpfulInfo:
      'Highly obscure or archaic Unicode blocks can occasionally render as blank tofu boxes on older operating systems. Classic geometric stars (★, ✦, ✧), fleurons (❦), line-drawing characters (─), and CJK brackets (『 』, 【 】) provide the widest compatibility across iOS, Android, macOS, and Windows.',
    faqs: [
      {
        question: 'Which aesthetic symbols look cleanest for section dividers and headings?',
        answer:
          'Line dividers such as ─── ⋆⋅☆⋅⋆ ─── and lenticular brackets like 【 Section 】 align reliably across almost all mobile screens and social feeds.',
      },
      {
        question: 'Can I paste aesthetic symbols into Notion, Obsidian, and Google Docs?',
        answer:
          'Yes. Because these decorations are pure Unicode text characters, they paste directly into Notion headers, Obsidian Markdown notes, Google Docs, and spreadsheets.',
      },
      {
        question: 'Will decorative symbol chains affect accessibility or screen readers?',
        answer:
          'Screen readers announce Unicode character names aloud, so keeping aesthetic dividers concise and placing symbols sparingly around key labels keeps profiles pleasant for everyone.',
      },
      {
        question: 'Why do some delicate sparkle symbols shift alignment slightly between apps?',
        answer:
          'Proportional UI fonts have slightly different glyph widths on iOS, Android, and desktop browsers; simple brackets and symmetric stars retain the tightest alignment.',
      },
      {
        question: 'How do I frame text inside aesthetic brackets like 『 Title 』?',
        answer:
          'Copy the matching bracket pair or use our Symbol Combiner bar to wrap your heading with stars, moons, or corner brackets before pasting.',
      },
      {
        question: 'Are aesthetic symbols free to use on brand pages and creator profiles?',
        answer:
          'Yes. All Unicode symbols on CardTara are free for personal bios, creator channels, newsletters, and brand profiles.',
      },
    ],
    relatedSlugs: ['heart-symbols', 'instagram-bio-maker', 'fancy-text', 'unicode-symbols'],
  },
  'fancy-text': {
    seoTitle: 'Fancy Text Generator (Free) – Copy & Paste Fonts – CardTara',
    seoDescription:
      'Convert plain text into 25+ free fancy Unicode fonts (Bold, Cursive, Small Caps, Glitch) with 1-click copy for Instagram, Discord & X.',
    h1: 'Fancy Text Generator',
    shortDesc:
      'Type once and preview 25 real Unicode text transformations live—from clean Bold and Small Caps to Cursive, Circled, and Glitch effects.',
    about:
      'Many popular social platforms—including Instagram bios, Discord display names, TikTok profiles, X posts, YouTube comments, and WhatsApp statuses—do not provide native bold, italic, or script formatting buttons. The CardTara Fancy Text Generator solves this cleanly by mapping standard letters and numbers onto official Unicode Mathematical Alphanumeric, Enclosed Alphanumeric, Fullwidth, Small Caps, and Combining Diacritic code points.\n\nBecause the generated output consists of genuine copyable Unicode characters rather than static images or downloadable font packages, your styled text keeps its distinct look wherever you paste it. Type your headline, display name, or favorite quote once and immediately preview 25 distinct text transformations—spanning clean Sans Serif Bold, Classic Serif Italic, Cursive Script, Gothic Fraktur, Double-Struck, Monospace, Circled Bubbles, Squared Tiles, Upside-Down flipped lettering, and Zalgo Glitch effects.\n\nYou can filter styles by Typography, Decorated, or Effects, watch live word and character counters, save your signature fonts in private LocalStorage Favorites, or export all 25 styled variations together as a clean .txt file directly inside your browser.',
    howToUse: [
      'Type or paste any phrase, name, or short bio into the main text input box at the top of the page.',
      'Preview all 25 live Unicode font cards updating instantaneously as you type.',
      'Filter the list by All, Typography, Decorated, or Effects to focus on the exact aesthetic you need.',
      'Click Copy on any individual style card to send that Unicode string straight to your clipboard.',
      'Press Download .txt to export all generated variations or bookmark favorite styles with the heart toggle.',
      'Paste the copied fancy text directly into Instagram, Discord, WhatsApp, TikTok, X, or YouTube.',
    ],
    features: [
      '25 live Unicode font styles including Bold, Italic, Script, Cursive, Fraktur, Double Struck, Small Caps, Superscript, Circled, Upside-Down, and Glitch',
      'Instant category filters separating readable Typography from Decorated frames and visual Effects',
      'Live character and word counter plus one-click Clear, Sample, and Copy All controls',
      'Download all 25 transformed outputs as a clean local .txt file for future reference',
      'Zero external requests—100% browser-based transformation using official Unicode code blocks',
      'Local Favorites saving so your signature bio font stays pinned across visits',
    ],
    benefits: [
      'Adds clear typographic hierarchy (bold headers, italic quotes, small-caps labels) in plain-text social bios.',
      'Requires zero font installs on either your device or your audience’s phone.',
      'Updates keystroke-by-keystroke with no server lag or daily usage limits.',
      'Helps content creators brand consistent headings across Instagram, Discord, and newsletters.',
    ],
    helpfulInfo:
      'Unicode Mathematical and Enclosed Alphanumeric blocks primarily cover unaccented Latin letters (A–Z, a–z) and digits (0–9). Accented letters, non-Latin scripts, and certain symbols stay in their standard form. Keep in mind that screen readers pronounce Mathematical Alphanumeric symbols letter by letter—using fancy text for short headlines or display names while keeping longer sentences in regular text keeps content accessible.',
    faqs: [
      {
        question: 'How do copied fancy fonts work without installing a font file?',
        answer:
          'CardTara converts regular ASCII characters into separate, pre-defined Unicode characters (such as Mathematical Bold or Script blocks) that every modern operating system already includes in system fonts.',
      },
      {
        question: 'Why do accented characters or non-English scripts remain normal?',
        answer:
          'The Unicode standard only maps unaccented A–Z, a–z, and basic digits into styled mathematical blocks, so characters outside that set pass through unchanged.',
      },
      {
        question: 'Can I use fancy Unicode fonts in usernames and handles?',
        answer:
          'Most social platforms allow Unicode styles inside Display Names, bios, and captions, while strict @handles and gaming logins typically allow only standard ASCII letters, numbers, and underscores.',
      },
      {
        question: 'Is fancy text readable by screen readers and search engines?',
        answer:
          'Screen readers often spell out Mathematical Unicode glyphs individually, and search engines do not index them as regular keywords, so use fancy fonts for visual accents rather than entire paragraphs.',
      },
      {
        question: 'How do I create bold italics or small caps for an Instagram caption?',
        answer:
          'Type your hook line into the generator, copy the Sans Bold Italic or Small Caps card, and paste that headline directly at the top of your Instagram caption.',
      },
      {
        question: 'Does the Fancy Text Generator store the text I type?',
        answer:
          'No. Everything runs locally in your browser memory—no text input is ever transmitted to or saved on CardTara servers.',
      },
    ],
    relatedSlugs: ['gaming-nicknames', 'instagram-bio-maker', 'discord-name-generator', 'aesthetic-symbols'],
  },
  'gaming-nicknames': {
    seoTitle: 'Gaming Nickname Generator (Free) – Pro Name Symbols',
    seoDescription:
      'Generate free stylish gaming nicknames with symbols for Free Fire, BGMI, PUBG, Valorant, Roblox & Fortnite. Instant 1-click copy online.',
    h1: 'Gaming Nickname Generator',
    shortDesc:
      'Build custom gamer tags and stylish clan names tailored for Free Fire, PUBG, BGMI, Roblox, Minecraft, Fortnite, and Valorant.',
    about:
      'A memorable gamer tag or esports clan name sets the tone before the match even begins—whether you compete in tactical shooters, mobile battle royales, or multiplayer sandbox worlds. CardTara’s Gaming Nickname Generator helps players craft original handles tailored for Free Fire, BGMI, PUBG Mobile, Valorant, Roblox, Minecraft, Fortnite, and general gaming communities in seconds without repeating generic cliches.\n\nYou can start with your own first name, clan tag, or favorite word—or leave the input box empty to brainstorm completely fresh combinations from scratch. Choose across 8 game-focused presets, 11 distinct personality modes (including Pro, Sweat, Cute, Dark, Minimal, Anime-inspired, and Cool), plus Short, Medium, and Long character length controls. Players who want standout visual flair can layer optional clan prefixes, suffixes, and decorative Unicode symbol brackets like ꧁༒♛ Name ♛༒꧂ or keep things strictly ASCII-clean.\n\nEvery click generates instant tag variations inside your browser with one-click clipboard copy, session history tracking, and private LocalStorage Favorites so your entire squad can coordinate matching names effortlessly.',
    howToUse: [
      'Optionally type your preferred base word, initials, or handle in the Name input box (or leave it empty for random concepts).',
      'Pick your target Game Category such as Free Fire, BGMI, PUBG, Valorant, Roblox, Minecraft, or Fortnite.',
      'Choose a Style Tone (Pro, Cute, Dark, Minimal, Anime, Tryhard, etc.) and desired Length preset.',
      'Optionally add a custom Clan Prefix, Suffix, or decorative Symbol Frame around your nickname.',
      'Click Generate or Regenerate to create a fresh batch of stylized gamer tags.',
      'Click Copy next to any favorite name or bookmark it inside LocalStorage Favorites while testing in game.',
    ],
    features: [
      '8 tailored game presets: Free Fire, PUBG, BGMI, Roblox, Minecraft, Fortnite, Valorant, and General Gaming',
      '11 style modes plus Short, Medium, and Long character-length controls',
      'Optional clan prefix, suffix, and decorative Unicode bracket/crown framing',
      'Built-in ASCII vs Unicode compatibility guidance for strict username filters',
      'Session history log and instant one-click copy + browser Favorites storage',
      'Unlimited free regenerations with no account or app download required',
    ],
    benefits: [
      'Eliminates hours of trial-and-error when popular single-word handles are already claimed.',
      'Matches strict ASCII rules for Minecraft/Roblox alongside ornate Unicode styles for Free Fire/BGMI.',
      'Lets whole esports clans coordinate matching prefixes, symbols, and formatting consistently.',
      'Runs instantaneously in your browser whenever you need a smurf, alt, or tournament tag.',
    ],
    helpfulInfo:
      'All generated names are creative suggestions only—CardTara does not query live game server databases and cannot guarantee that any nickname is available or passes a specific title’s profanity/character filter. Games like Free Fire and BGMI generally accept decorative Unicode brackets, whereas Valorant, Roblox, and Minecraft restrict account usernames primarily to letters, numbers, and underscores.',
    faqs: [
      {
        question: 'Can CardTara confirm if a nickname is available in Free Fire or Valorant?',
        answer:
          'No. Availability depends entirely on each game’s live player registry. CardTara creates stylized ideas locally, which you can paste directly into the game’s rename screen to verify.',
      },
      {
        question: 'Why do fancy symbols work in Free Fire and BGMI but fail in Minecraft or Roblox?',
        answer:
          'Free Fire and BGMI allow extended Unicode symbols in profile nicknames, while Minecraft, Roblox, and Riot IDs enforce strict ASCII rules allowing only standard letters, numbers, and underscores.',
      },
      {
        question: 'How do I put invisible space inside a Free Fire or BGMI nickname?',
        answer:
          'Pair your generated gamer tag with a Hangul Filler (U+3164) character from our Invisible Text tool if the game trims ordinary spacebar spaces.',
      },
      {
        question: 'Can I generate matching clan names for my entire squad?',
        answer:
          'Yes. Enter your shared clan abbreviation in the Prefix box, choose a consistent Style Tone, and generate matching tags for each teammate.',
      },
      {
        question: 'Will special Unicode symbols make my name show boxes inside older games?',
        answer:
          'Games with custom bitmap fonts occasionally cannot draw rare Unicode glyphs. If a symbol renders as a question mark or box in game, switch to our Minimal or Pro clean styles.',
      },
      {
        question: 'Is this nickname generator completely free with unlimited tries?',
        answer:
          'Yes. You can regenerate as many gaming nicknames and symbol combinations as you want for free with zero daily caps.',
      },
    ],
    relatedSlugs: ['discord-name-generator', 'roblox-nickname-generator', 'fancy-text', 'aesthetic-symbols'],
  },
  kaomoji: {
    seoTitle: 'Kaomoji Copy & Paste (Free) – Japanese Text Faces',
    seoDescription:
      'Copy free Japanese kaomoji text emoticons (shrug, hug, happy, love, cute, angry) in 1 click across 15 mood categories. No app needed.',
    h1: 'Kaomoji Japanese Emoticons',
    shortDesc:
      'Express nuanced emotions with classic and cute Japanese text emoticons—ready to copy across 15 expressive mood collections.',
    about:
      'Kaomoji (literally translated as "face mark" in Japanese) are expressive horizontal text emoticons crafted carefully from everyday punctuation, parentheses, Japanese Katakana characters, and geometric Unicode symbols. Unlike sideways Western emoticons such as :) or :-D that require tilting your head, kaomoji are designed to read upright at a glance—delivering unmistakable personality in classics like the ¯\\_(ツ)_/¯ shrug, warm (づ｡◕‿‿◕｡)づ hugs, cheerful (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧ sparkles, and dramatic table flips.\n\nCardTara organizes hundreds of curated Japanese emoticons across 15 expressive mood collections: Happy, Sad, Cute, Love, Angry, Crying, Surprised, Sleepy, Funny, Animals, Hug, Dance, Shrug, Excited, and Confused. Every text face copies cleanly in one click, making it effortless to react naturally in Discord servers, Twitch chats, Reddit discussions, code comments, emails, or minimalist social bios.\n\nYou can also search by emotion or keyword, open our Kaomoji Scene Combiner bar to decorate emoticons with stars or hearts, roll Random Kaomoji for instant inspiration, and store your signature faces privately inside browser Favorites.',
    howToUse: [
      'Pick one of the 15 emotion tabs—such as Happy, Cute, Love, Hug, Shrug, or Animals—above the collection.',
      'Type an expression, emotion, or animal in the search bar to filter matching Japanese text faces immediately.',
      'Click any kaomoji card to copy the complete emoticon straight to your clipboard.',
      'Try the Kaomoji Scene Combiner bar to pair faces with sparkles, hearts, or dividers into a custom reaction.',
      'Press Random Kaomoji whenever you want a surprising, expressive face for a chat reply.',
      'Save your go-to shrugs, hugs, and animal emoticons to browser Favorites for one-click access anytime.',
    ],
    features: [
      '15 detailed emotion categories covering Happy, Cute, Love, Hug, Dance, Shrug, Sleepy, Angry, Animals, and more',
      'Interactive Kaomoji Scene Combiner bar for decorating emoticons with stars, sparkles, and hearts',
      'Instant keyword search plus Random Kaomoji inspiration generator',
      'Clean monospace-friendly display so every eye, mouth, and arm character aligns clearly',
      'Zero external dependencies—works in every chat app, email client, terminal, and plain-text editor',
      'LocalStorage Favorites and Recently Used tracking stored strictly on your device',
    ],
    benefits: [
      'Communicates subtle sarcasm, warmth, shyness, or excitement that flat graphical emojis cannot match.',
      'Renders cleanly even inside code comments, terminal logs, Markdown docs, and minimalist bios.',
      'Never depends on emoji font versions—works anywhere standard text is supported.',
      'Eliminates needing a Japanese IME keyboard installed just to type (ツ) or ◕.',
    ],
    helpfulInfo:
      'Because kaomoji combine glyphs from Latin punctuation, Katakana, Greek, and CJK symbol sets, character widths vary slightly between proportional sans-serif mobile fonts and desktop monospace fonts. Also remember that in Markdown chat apps like Discord or Reddit, a single backslash before an underscore gets escaped—CardTara includes safe copy tips right inside the FAQ.',
    faqs: [
      {
        question: 'What is the main difference between kaomoji and graphic emojis?',
        answer:
          'Graphic emojis (like 😊) are single-character pictures drawn by your device font, whereas kaomoji (like (◕‿◕)) are multi-character text faces built from punctuation and script symbols.',
      },
      {
        question: 'Why does ¯\\_(ツ)_/¯ sometimes lose its left arm in Discord or Reddit?',
        answer:
          'Discord and Reddit parse Markdown, where a single backslash acts as an escape character. Typing or pasting three backslashes (¯\\\\\\_(ツ)_/¯) or wrapping the shrug in backticks preserves the arm cleanly.',
      },
      {
        question: 'Do I need a Japanese keyboard installed to paste kaomoji?',
        answer:
          'No. Clicking any kaomoji on CardTara copies the exact Unicode characters to your clipboard so you can paste them on any English or international keyboard.',
      },
      {
        question: 'Are kaomoji supported in WhatsApp, Instagram, and X?',
        answer:
          'Yes. Since kaomoji are plain Unicode text strings, they paste directly into WhatsApp chats, Instagram captions and bios, X posts, and YouTube comments.',
      },
      {
        question: 'Why do a few kaomoji look slightly wider or narrower across phones?',
        answer:
          'Different operating systems bundle slightly different fallback fonts for CJK and Katakana characters, which can subtly alter spacing between arms and eyes.',
      },
      {
        question: 'Can I save my favorite kaomoji for fast replies?',
        answer:
          'Yes. Tap the favorite toggle on any card to store it privately in your browser LocalStorage and view it anytime in your Saved strip or Favorites page.',
      },
    ],
    relatedSlugs: ['emojis', 'heart-symbols', 'aesthetic-symbols', 'discord-name-generator'],
  },
  'invisible-text': {
    seoTitle: 'Invisible Text Copy & Paste (Free) – Blank Unicode Space',
    seoDescription:
      'Copy free invisible blank Unicode text (U+3164, U+2800, U+200B) with exact character count for Instagram bio spacing, Discord & forms.',
    h1: 'Invisible Text & Blank Character Generator',
    shortDesc:
      'Generate exact-length invisible Unicode strings using Hangul Filler, Braille Pattern Blank, or Zero Width Space characters.',
    about:
      'Standard spacebar characters and blank empty lines are routinely stripped, collapsed, or trimmed automatically by social media bio editors, online web forms, and text parsers. CardTara’s Invisible Text & Blank Character Generator solves this frustration cleanly using legitimate, standards-compliant blank Unicode code points—most notably Hangul Filler (U+3164), Braille Pattern Blank (U+2800), Zero Width Space (U+200B), Em Space, and Non-Breaking Space (U+00A0).\n\nBecause these special characters behave like valid non-empty text glyphs while remaining visually transparent on screen, creators, editors, and designers rely on them to maintain crisp vertical spacing in multi-line Instagram bios, keep section headers cleanly centered, test typography line wrapping, or format structured spacing across Discord channels and digital notes.\n\nUnlike confusing single-button blank sites where you have to guess what actually landed on your clipboard, CardTara offers 8 clearly documented Unicode whitespace methods, a custom 1-to-500 character length generator, live character and word counters, a built-in verification test box, and a Show Markers preview toggle (␣) so you always copy the exact invisible string needed.',
    howToUse: [
      'Select your preferred invisible Unicode method—Hangul Filler (U+3164) or Braille Pattern Blank (U+2800) work best for visible line spacing.',
      'Choose a quick preset length (1, 5, 10, or 25 characters) or enter any custom number between 1 and 500.',
      'Toggle Show Markers (␣) if you want to visually verify the exact count and position of characters in the preview box.',
      'Click Copy Invisible Text to place the clean blank string onto your clipboard in one click.',
      'Optionally test pasting into the built-in Verification Scratchpad box to confirm it behaves as expected.',
      'Paste directly into your Instagram bio line break, Discord channel, or Notion note.',
    ],
    features: [
      '8 distinct blank and whitespace Unicode options with official code points and behavior notes',
      'Exact character-count generator supporting anywhere from 1 to 500 invisible characters',
      'Optional Show Markers (␣) preview toggle so invisible strings are easy to inspect and count',
      'Live character & word metrics plus a quick Test Paste box to verify clipboard output',
      'Clear compatibility notes explaining the difference between zero-width and fixed-width blanks',
      '100% browser-based execution with zero tracking or unnecessary popups',
    ],
    benefits: [
      'Preserves intentional blank lines inside Instagram bios without relying on ugly periods (.) or dashes (-).',
      'Lets typography designers and developers test zero-width joiners and non-breaking spaces effortlessly.',
      'Eliminates trial-and-error by telling you the exact Unicode code point and length copied.',
      'Works instantly across desktop browsers, iPhone, and Android with zero downloads.',
    ],
    helpfulInfo:
      'Social networks and messaging apps update their validation filters periodically. Some platforms strip Zero Width Spaces (U+200B) or disallow completely blank usernames to prevent impersonation and keep moderation clear. Always follow each platform’s terms of service and use invisible characters responsibly for layout spacing and formatting rather than spamming or bypassing safety rules.',
    faqs: [
      {
        question: 'Which invisible character works best for blank line breaks in Instagram bios?',
        answer:
          'Braille Pattern Blank (U+2800) or Hangul Filler (U+3164) placed alone on an empty line usually prevents Instagram from collapsing vertical line breaks.',
      },
      {
        question: 'What is the difference between Hangul Filler (U+3164) and Zero Width Space (U+200B)?',
        answer:
          'Hangul Filler (U+3164) occupies visible horizontal space like a letter, whereas Zero Width Space (U+200B) occupies zero visual width and is mainly treated as a word-wrap hint.',
      },
      {
        question: 'Why does a regular spacebar space disappear in HTML or social bios?',
        answer:
          'Web browsers and form processors collapse consecutive ASCII spaces (U+0020) and trim leading or trailing blank lines automatically.',
      },
      {
        question: 'Can I copy invisible text with an exact number of blank characters?',
        answer:
          'Yes. Enter any count from 1 to 500 in the length box (or tap a preset) and CardTara generates that exact character count immediately.',
      },
      {
        question: 'How do I check if my invisible text actually copied to the clipboard?',
        answer:
          'Paste into our Verification box or toggle Show Markers on CardTara to confirm the exact count of blank Unicode characters.',
      },
      {
        question: 'Are invisible Unicode characters allowed in game names or Discord?',
        answer:
          'Policies vary by app and server. Some games permit Hangul Filler for spacing between words, while others block blank-only usernames altogether.',
      },
    ],
    relatedSlugs: ['instagram-bio-maker', 'unicode-symbols', 'aesthetic-symbols', 'fancy-text'],
  },
  'arrows-signs': {
    seoTitle: 'Arrow Symbols Copy & Paste (Free) → ➤ ✓ – CardTara',
    seoDescription:
      'Copy free arrow symbols (→ ➔ ➤ ↳), check marks (✓ ✔), crosses (✕), and pointers in 1 click for Docs, Sheets, slides, and social captions.',
    h1: 'Arrows & Signs Copy & Paste',
    shortDesc:
      'Clean directional arrows, check marks, cross marks, mathematical operators, pointers, and triangles ready for documents and UI notes.',
    about:
      'Directional arrows and clean visual status signs help readers scan checklists, product release notes, feature comparisons, slide decks, spreadsheets, and social captions at a glance. Instead of typing rough two-character ASCII shortcuts like -> or => that break visual polish, CardTara (part of PDFTara) brings together 14 well-structured collections of crisp Unicode arrows, checklist signs, and pointers ready for instant one-click copying.\n\nExplore straight directional arrows (→, ←, ↑, ↓, ↔), sleek UI arrowheads (➔, ➤, ▸), curved reply and loop arrows (↳, ↺, ↻), stylized feathered arrows (➳, ➸), check marks (✓, ✔), cross marks (✕, ✖), warning indicators, and geometric pointer triangles. Teachers, product managers, Notion template creators, Excel analysts, UI copywriters, and newsletter authors can pull clean monochrome signs in seconds without switching fonts.\n\nYou can also assemble multi-step sequences—such as Draft → Review → Publish ✓—inside our Quick Sequence Bar, search by direction or meaning, and keep your most-used signs saved privately in browser Favorites across sessions.',
    howToUse: [
      'Select one of the 14 focused categories such as Right Arrows, Curved Arrows, Check Marks, Crosses, or Pointers.',
      'Search by direction, shape, or use case (for example "return", "check", "bullet", or "double") to narrow results fast.',
      'Click any arrow or status sign card to copy it straight to your clipboard.',
      'Use the Quick Bar composer to assemble arrow workflows or comparison indicators before copying once.',
      'Save high-frequency symbols like ✓, ✕, →, and ➤ to Favorites for instant repeat use across documents.',
    ],
    features: [
      '14 distinct collections covering directional arrows, curved loops, pointers, triangles, check marks, and cross marks',
      'Clean monochrome Unicode glyphs alongside clear status indicators for checklists and tables',
      'Interactive Quick Sequence Bar for building step-by-step caption flows',
      'Instant keyword search and one-click clipboard copy feedback',
      'Works reliably inside Google Sheets, Excel, Notion, PowerPoint, Figma, WhatsApp, and code editors',
      'Browser-local Favorites and Recently Used history with zero sign-up required',
    ],
    benefits: [
      'Replaces rough ASCII dashes and angle brackets with balanced typographic arrows.',
      'Makes Google Sheets trackers, product comparison tables, and SOP docs dramatically easier to scan.',
      'Saves time hunting through special-character menus inside Word, Docs, or Keynote.',
      'Keeps visual formatting consistent without inserting heavy image icons.',
    ],
    helpfulInfo:
      'Avoid mixing emoji-style colored arrows (such as ➡️) with plain-text Unicode arrows (such as → or ➤) inside the same bullet list or spreadsheet column if you want uniform icon sizing and monochrome text color inheritance. Plain-text Unicode arrows follow your exact font weight and color seamlessly.',
    faqs: [
      {
        question: 'Which arrow symbols look sharpest for bullet lists and slide decks?',
        answer:
          '→ (U+2192), ➤ (U+27A4), and ▸ (U+25B8) render cleanly at both small body sizes and large presentation headings across macOS, Windows, and mobile screens.',
      },
      {
        question: 'Can I paste check marks ✓ and cross marks ✕ directly into Excel or Google Sheets?',
        answer:
          'Yes. Standard text symbols like ✓ (U+2713), ✔ (U+2714), and ✕ (U+2715) behave like normal text inside spreadsheet cells, conditional formatting, and formulas.',
      },
      {
        question: 'Why does ➡️ look like a blue button while → stays monochrome?',
        answer:
          '➡️ includes an emoji variation selector that triggers colored OS emoji artwork, whereas → is a plain-text Unicode glyph that adopts your document font color.',
      },
      {
        question: 'What is the best symbol for showing nested sub-items or replies?',
        answer:
          '↳ (Downwards Arrow with Tip Rightwards, U+21B3) is the classic typographic glyph for sub-bullets, nested replies, and breadcrumbs.',
      },
      {
        question: 'Do these arrows work in email subject lines and YouTube descriptions?',
        answer:
          'Yes. Standard directional arrows and check marks display reliably across Gmail, Outlook, Apple Mail, YouTube descriptions, and LinkedIn posts.',
      },
      {
        question: 'Are copied symbols guaranteed not to break plain-text Markdown files?',
        answer:
          'Yes. Standard Unicode arrows and check marks do not conflict with Markdown syntax and paste safely into READMEs and Notion pages.',
      },
    ],
    relatedSlugs: ['unicode-symbols', 'aesthetic-symbols', 'emojis', 'heart-symbols'],
  },
  'unicode-symbols': {
    seoTitle: 'Unicode Symbols Copy & Paste (Free) – Code Points & HTML',
    seoDescription:
      'Search and copy free math, currency, zodiac, chess, music & technical Unicode symbols with U+ code points and HTML entities in 1 click.',
    h1: 'Unicode Symbols Explorer',
    shortDesc:
      'Search technical, mathematical, currency, chess, zodiac, music, and geometric characters with full Unicode code points and HTML entities.',
    about:
      'Built specifically for writers, STEM students, UI/UX designers, and web developers, the CardTara Unicode Symbols Explorer serves as a fast, clutter-free special character reference library. Across 10 specialized categories—Mathematics (∑, ∞, √, ≠, ≈, ±), Global Currency ($, £, €, ₹, ¥, ₩, ₿), Technical & Keyboard Keys (⌘, ⌥, ⌃, ⇧), Zodiac, Weather, Chess, Music Notes, Religious/Cultural, Geometric Shapes, and Miscellaneous Signs—you can track down rare glyphs in seconds without opening bulky desktop character maps.\n\nUnlike basic copy-paste websites that omit developer metadata, CardTara pairs every symbol card with its official Unicode name, hexadecimal code point (U+XXXX), and web-safe HTML entity (such as &infin;, &euro;, or &times;). Whether you are formatting science papers, building multi-currency pricing tables, documenting macOS keyboard shortcuts, or authoring HTML templates, every technical detail sits cleanly in one place.\n\nClick any entry to copy the raw Unicode glyph immediately, open the Character Inspector to grab the U+ code point or HTML entity, and bookmark daily symbols inside private browser Favorites.',
    howToUse: [
      'Filter across the 10 reference categories—such as Math, Currency, Technical, Zodiac, Chess, or Music—to focus your browse.',
      'Search by symbol keyword, mathematical name, currency code, or U+ code point inside the top search box.',
      'Click any symbol card to copy the raw Unicode glyph immediately to your clipboard.',
      'Press Inspect on any entry to examine its full Unicode Code Point and HTML Entity reference.',
      'Use one-click buttons inside the inspector to copy either the U+XXXX code or the &entity; string for HTML/CSS code.',
      'Bookmark your daily reference symbols to Favorites so they stay accessible across CardTara.',
    ],
    features: [
      '10 comprehensive categories: Math, Currency, Technical, Cultural, Zodiac, Weather, Chess, Music, Geometric, and Miscellaneous',
      'Built-in Character Inspector displaying exact Unicode Code Point (U+XXXX) and HTML Entity (&name;)',
      'Instant one-click copy for raw characters, Unicode codes, and web-safe HTML entities',
      'Search across symbol meanings, mathematical terms, and currency names with zero latency',
      'Clean dark and light theme rendering for checking monochrome glyph legibility',
      'Persistent browser-local Favorites and Recently Used strip for repeat engineering or writing tasks',
    ],
    benefits: [
      'Eliminates searching through multiple tabs to verify currency signs (₹, £, €, ₿) or math operators (∑, ∫, ≈).',
      'Gives front-end developers accurate HTML entities and Unicode escape references in one place.',
      'Accelerates documentation for macOS/Windows shortcuts (⌘, ⌥, ⇧) and technical user guides.',
      'Runs privately offline-ready in your browser once loaded without clutter or logins.',
    ],
    helpfulInfo:
      'Whether a specialized Unicode symbol renders crisply—and whether an icon like ☀️ or ♟️ renders monochrome or in color—depends on the fallback fonts installed on the viewer’s operating system. Stick to widely supported Basic Multilingual Plane characters (U+0000 to U+FFFF) for maximum cross-platform reliability.',
    faqs: [
      {
        question: 'What is a Unicode code point (like U+221E) used for?',
        answer:
          'A code point is the unique hexadecimal ID assigned to every character in the Unicode standard. Developers use it in CSS content rules (\\221E), JavaScript escapes (\\u221E), and font debugging.',
      },
      {
        question: 'When should I copy an HTML entity instead of the raw symbol?',
        answer:
          'Use an HTML entity like &euro;, &infin;, or &copy; inside raw HTML templates or legacy CMS editors when you want character safety independent of file encoding, though UTF-8 documents support raw Unicode symbols directly too.',
      },
      {
        question: 'Why do macOS and Windows sometimes draw the same symbol slightly differently?',
        answer:
          'If your primary web font lacks a specialized symbol, the browser falls back to OS symbol fonts (Apple Symbols on macOS vs Segoe UI Symbol on Windows), producing subtle visual variations.',
      },
      {
        question: 'How do I type Apple Command (⌘) or Option (⌥) symbols in documentation?',
        answer:
          'Open the Technical category in CardTara’s Unicode Explorer and click ⌘, ⌥, ⇧, or ⌃ to copy them directly into Notion, Google Docs, or Markdown.',
      },
      {
        question: 'Are major global currency symbols like ₹, £, €, ¥, and ₿ included?',
        answer:
          'Yes. The Currency category includes US dollar, British pound (£), Euro (€), Indian Rupee (₹), Japanese Yen (¥), Korean Won (₩), Bitcoin (₿), and more.',
      },
      {
        question: 'Does this Unicode Explorer cost anything or limit daily copies?',
        answer:
          'No. Every category, inspector detail, HTML entity, and copy button on CardTara is 100% free with unlimited usage.',
      },
    ],
    relatedSlugs: ['keyboard-symbols', 'arrows-signs', 'aesthetic-symbols', 'fancy-text'],
  },
  'instagram-bio-maker': {
    seoTitle: 'Instagram Bio Maker (Free) – Stylish Templates & Fonts',
    seoDescription:
      'Create free aesthetic Instagram bios with 13 templates, live 150-character counter, fancy fonts, dividers & emojis. Ready to copy & paste.',
    h1: 'Instagram Bio Maker',
    shortDesc:
      'Design formatted Instagram bios with curated templates, live 150-character profile preview, fancy fonts, dividers, and emoji inserts.',
    about:
      'Your Instagram bio acts as the digital storefront of your entire profile—giving new visitors an immediate snapshot of your niche, personality, credentials, and link call-to-action within just 150 characters or fewer. Crafting a clean multi-line layout directly inside the narrow mobile Edit Profile screen can quickly become frustrating when line breaks collapse or strict character counts truncate your closing prompt.\n\nThe CardTara Instagram Bio Maker brings every profile formatting essential together inside one calm, distraction-free studio. Browse ready-to-edit templates spanning 13 popular niches—including Creator, Personal, Business, Minimal, Aesthetic, Fitness, Travel, Developer, Photography, Student, and Motivation—or draft a completely original layout from scratch.\n\nAs you edit, our live Instagram profile card mockup tracks your exact 150-character budget in real time. You can transform top headlines using the integrated Quick Fancy Text converter, insert curated emojis, hearts, and aesthetic line dividers directly at your cursor position, cycle fresh templates with Randomize, and store multiple seasonal bio drafts locally inside your browser Favorites.',
    howToUse: [
      'Browse the 13 niche templates and click Load on any layout—or press Randomize to cycle through bio ideas quickly.',
      'Edit the text directly in the Bio Editor while watching the live 150-character progress indicator.',
      'Place your cursor where you want flair and click any Emoji, Heart, Aesthetic Symbol, or Divider insert.',
      'Convert selected lines or headings with the Quick Fancy Text styling drawer to add bold or small-caps contrast.',
      'Review the realistic mobile-style Profile Card Preview to ensure alignment and line breaks look clean.',
      'Click Copy Bio to copy your complete formatted bio and paste it straight into Instagram Edit Profile.',
    ],
    features: [
      '13 niche-specific Instagram bio templates with instant Load and Randomize controls',
      'Live Instagram-style profile card preview paired with a real-time 150-character budget tracker',
      'Integrated Emoji, Heart, Aesthetic Symbol, Horizontal Divider, and Fancy Text drawers',
      'Smart cursor insertion so accents and icons land exactly where you are typing',
      'Browser-local Favorites saving so you can store seasonal or promotional bio variations',
      '100% private client-side editing—zero Instagram login or password ever requested',
    ],
    benefits: [
      'Prevents embarrassing bio cut-offs and awkward line wraps before updating your live profile.',
      'Consolidates bio templates, Unicode fonts, dividers, and emojis in one tab instead of five.',
      'Helps creators, small shops, and coaches highlight value propositions and link CTAs clearly.',
      'Makes seasonal bio refreshes (launches, holidays, travel) effortless to swap in seconds.',
    ],
    helpfulInfo:
      'Instagram caps profile bios at strictly 150 characters, counting every letter, punctuation mark, space, line break, and emoji (and certain multi-code-point emojis count as 2 characters). CardTara is an independent creative utility and is not affiliated with, endorsed by, or connected to Instagram or Meta Platforms, Inc.',
    faqs: [
      {
        question: 'How do I preserve clean empty line breaks inside my Instagram bio?',
        answer:
          'Paste your formatted bio directly from CardTara. If Instagram still collapses an intentional blank line between sections, place a Braille Pattern Blank (U+2800) character from our Invisible Text tool on that empty line.',
      },
      {
        question: 'Does the 150-character limit include emojis, spaces, and fancy Unicode fonts?',
        answer:
          'Yes. Every letter, space, symbol, line break, and fancy font glyph counts toward Instagram’s 150-character limit, and complex compound emojis can count as two.',
      },
      {
        question: 'Can I center my Instagram bio lines cleanly?',
        answer:
          'Because Instagram left-aligns bios on most screens, the cleanest way to create balanced centered spacing is inserting Hangul Filler (U+3164) characters before short lines and checking on mobile.',
      },
      {
        question: 'Are fancy fonts safe to use in an Instagram business bio?',
        answer:
          'Using bold or small-caps Unicode text for a short top tagline looks sharp, while keeping key searchable words (like your city or profession) in normal text ensures Instagram search and screen readers understand them.',
      },
      {
        question: 'Does CardTara require my Instagram username or login?',
        answer:
          'Never. You build and copy your bio completely offline-style inside your browser without connecting any social account.',
      },
      {
        question: 'Can I save multiple Instagram bio drafts for different campaigns?',
        answer:
          'Yes. Click Save Favorite on any custom draft to keep it stored privately in your browser’s LocalStorage list for future launches.',
      },
    ],
    relatedSlugs: ['fancy-text', 'aesthetic-symbols', 'heart-symbols', 'invisible-text'],
  },
  'discord-name-generator': {
    seoTitle: 'Discord Name Generator (Free) – Stylish Display Names',
    seoDescription:
      'Generate free aesthetic Discord display names and server nicknames with Unicode fonts, symbols & live chat preview. Copy in 1 click.',
    h1: 'Discord Name Generator',
    shortDesc:
      'Create stylish Discord display names, cute server nicknames, and symbol-framed profile tags with instant live preview.',
    about:
      'On Discord, every profile has two completely separate identity layers: your permanent @username handle (which is strictly limited to lowercase ASCII letters, numbers, underscores, and periods) and your flexible Global Display Name or per-server Nickname—where stylish Unicode fonts, stars, kaomoji accents, and aesthetic brackets truly make your profile stand out across busy community channels.\n\nThe CardTara Discord Name Generator helps gamers, server moderators, streamers, anime fans, and community members design memorable Display Names and server nicknames in seconds without manual symbol hunting. Enter your preferred alias, initials, or handle idea—or leave it blank for inspiration—and pick from 8 curated Discord vibes: Stylish, Gaming, Cute, Dark, Funny, Minimal, Unicode, and Symbol Combo.\n\nEach generated batch gives you clean, chat-safe combinations designed to stay within Discord’s 32-character display limit without unreadable tall glitches. Click any candidate to preview how it actually looks inside our live Discord chat-header card alongside an avatar and timestamp, copy your top choice in one click, or save favorites privately in LocalStorage.',
    howToUse: [
      'Type your base name, nickname idea, or clan word into the input field (or generate random inspirations).',
      'Pick one of 8 targeted Discord vibes: Stylish, Gaming, Cute, Dark, Funny, Minimal, Unicode, or Symbol Combo.',
      'Click Generate to create a fresh batch of stylized Discord display names and symbol-framed tags.',
      'Click any generated result to preview how it renders inside the live Discord Chat Header mock card.',
      'Press Copy to copy your favorite name in one click and paste it into Discord Display Name or Server Nickname.',
      'Bookmark standout options to browser Favorites so you can switch server identities anytime.',
    ],
    features: [
      '8 dedicated Discord naming styles covering Stylish, Gaming, Cute, Dark, Minimal, and Symbol Combos',
      'Interactive live Discord chat-style Display Name preview card',
      'One-click clipboard copy plus unlimited instant regeneration',
      'Helpful rule guide separating Discord @usernames from Display Names and Server Nicknames',
      'Client-side LocalStorage Favorites saving across your CardTara session',
      'Clean formatting engineered to avoid overly tall glitches that clutter chat feeds',
    ],
    benefits: [
      'Helps your profile stand out cleanly across busy community servers without unreadability.',
      'Generates balanced prefix/suffix frames around your existing handle in seconds.',
      'Saves mods and server owners time theming staff or event nicknames consistently.',
      'Completely free with zero Discord OAuth login or account permissions required.',
    ],
    helpfulInfo:
      'Discord @usernames may contain only lowercase letters (a–z), numbers (0–9), underscores (_), and periods (.). To use decorative stars, kaomoji, or fancy Unicode fonts, always paste your generated style into your Global Display Name or a specific Server Nickname (up to 32 characters). CardTara does not check live Discord handle availability and is not affiliated with Discord Inc.',
    faqs: [
      {
        question: 'Where on Discord can I paste fancy fonts and Unicode symbols?',
        answer:
          'You can paste Unicode fonts, hearts, stars, and brackets into your Global Display Name, per-server Nicknames, Bio, and server channel names—just keep your unique @username in plain ASCII.',
      },
      {
        question: 'What is the maximum length for a Discord Display Name or Server Nickname?',
        answer:
          'Discord allows up to 32 characters for both Global Display Names and per-server Nicknames.',
      },
      {
        question: 'Are generated Discord names guaranteed to be unique or available?',
        answer:
          'Display Names and Server Nicknames do not have to be unique on Discord, so you can use any generated design right away. Only @username availability is verified inside Discord.',
      },
      {
        question: 'Can I set a different nickname for different Discord servers?',
        answer:
          'Yes. Right-click your profile or open Edit Server Profile inside any server that permits nickname changes to paste a server-specific look.',
      },
      {
        question: 'Why should I avoid heavy Zalgo glitch text in Discord nicknames?',
        answer:
          'Extreme stacking diacritics can overlap chat messages above or below yours, and many server moderators automatically kick or rename overly tall glitch nicknames.',
      },
      {
        question: 'Is this tool connected to Discord or does it ask for my account?',
        answer:
          'No. CardTara runs locally in your browser with zero Discord login, API connection, or affiliation with Discord Inc.',
      },
    ],
    relatedSlugs: ['gaming-nicknames', 'fancy-text', 'kaomoji', 'roblox-nickname-generator'],
  },
  'roblox-nickname-generator': {
    seoTitle: 'Roblox Nickname Generator (Free) – 3–20 Char Ideas',
    seoDescription:
      'Generate free cute, cool, aesthetic & short Roblox display name and username ideas within 3–20 character rules. Instant 1-click copy.',
    h1: 'Roblox Nickname Generator',
    shortDesc:
      'Discover clean, memorable Roblox display name and username ideas formatted to fit Roblox’s 3–20 character limits.',
    about:
      'Choosing a catchy Roblox username or Display Name that reads cleanly above your avatar, stands out on leaderboards, follows Roblox’s strict character formatting rules, and is not already claimed by millions of existing players can easily turn into endless trial and error. CardTara’s free Roblox Nickname Generator eliminates blank-screen guesswork by assembling fresh, rule-compliant combinations in seconds.\n\nType in a favorite word, color, hobby, or initials—or keep the field empty for original randomized themes—and choose across 7 focused style categories: Cute, Gaming, Funny, Aesthetic, Cool, Short (under 10 characters), and Random Mix. Every generated suggestion is automatically formatted within Roblox’s 3-to-20-character window using clean letters, numbers, and single-underscore rules so you never waste time fixing rejected special characters.\n\nExplore 10 varied options with every click, copy top picks straight to your clipboard, bookmark backups inside your browser’s LocalStorage Favorites while testing inside the Roblox app, and regenerate unlimited ideas for main profiles, roleplay Display Names, or alt accounts.',
    howToUse: [
      'Optionally type a short word, animal, color, or initials into the Base Word input box.',
      'Select one of 7 style categories: Cute, Gaming, Funny, Aesthetic, Cool, Short (<10 chars), or Random.',
      'Click Generate Names to produce 10 Roblox-friendly username and display name ideas instantly.',
      'Tap Copy next to any candidate or save multiple contenders to browser Favorites with the heart icon.',
      'Paste your top choice directly into Roblox Account Info (for Display Name) or Signup/Rename screen to confirm availability.',
    ],
    features: [
      '7 specialized Roblox styles including Short (<10 chars), Cute, Aesthetic, Funny, and Gaming',
      'Automatic 3–20 character compliance and clean single-underscore formatting',
      'Instant batch generation producing 10 fresh ideas per click',
      'Clear explanation separating unique @usernames from flexible Roblox Display Names',
      'Zero-signup local Favorites list so you can save backup name ideas',
      'Clean mobile and desktop usability for quick copy-and-paste into the Roblox app',
    ],
    benefits: [
      'Saves hours of "This username is already in use" trial-and-error during account setup.',
      'Produces short, memorable tags that read neatly in leaderboards and overhead avatar labels.',
      'Generates ideas for both permanent @usernames and free-to-change 7-day Display Names.',
      '100% free unlimited brainstorming with zero Robux or account connection needed.',
    ],
    helpfulInfo:
      'Roblox usernames must be 3 to 20 characters long, may contain only standard letters, numbers, and at most one underscore (never at the very start or end), and must pass Roblox’s automated community safety filter. Display Names also allow up to 20 characters and do not have to be unique. CardTara cannot check live Roblox database availability and is not affiliated with Roblox Corporation.',
    faqs: [
      {
        question: 'What is the difference between a Roblox Username and a Roblox Display Name?',
        answer:
          'Your @username is your unique account login identifier (costing Robux to change later), whereas your Display Name appears in chat and above your avatar, is free to change every 7 days, and does not have to be unique.',
      },
      {
        question: 'Can I paste fancy Unicode fonts or heart symbols into a Roblox username?',
        answer:
          'No. Roblox restricts usernames and Display Names primarily to standard Latin letters, numbers, and (for usernames) a single underscore—fancy Unicode glyphs are blocked.',
      },
      {
        question: 'Does CardTara verify whether a generated Roblox name is currently available?',
        answer:
          'No. CardTara operates locally in your browser and cannot query Roblox servers, so you must test final availability inside Roblox’s account or signup form.',
      },
      {
        question: 'How many underscores are allowed in a Roblox @username?',
        answer:
          'Roblox permits at most one underscore (_) inside a username, and it cannot be placed as the first or last character.',
      },
      {
        question: 'Can I get short Roblox names under 10 characters?',
        answer:
          'Yes. Choose the Short style option to prioritize compact 4-to-9-character combinations that stand out on player lists.',
      },
      {
        question: 'Is CardTara affiliated with Roblox Corporation?',
        answer:
          'No. CardTara is an independent online tool website and has no affiliation with or endorsement from Roblox Corporation.',
      },
    ],
    relatedSlugs: ['gaming-nicknames', 'discord-name-generator', 'fancy-text', 'emojis'],
  },
  'car-speed-test': {
    seoTitle: 'Virtual Car Speed Test (Free) – Online Speed Simulator',
    seoDescription:
      'Play a free browser virtual speedometer simulator with KM/H & MPH gauge, 0–100 sprint timing, and reaction test. Entertainment only.',
    h1: 'Virtual Car Speed Test Simulator',
    shortDesc:
      'Test your virtual acceleration, braking, and reaction reflexes on an interactive digital speedometer. Purely a browser entertainment simulation.',
    about:
      'The CardTara Virtual Car Speed Test Simulator is a responsive browser-based digital instrument cluster built purely for entertainment, reflex practice, and exploring interactive speed conversions between kilometers per hour (KM/H) and miles per hour (MPH). Powered by smooth 60fps animation physics running directly in JavaScript inside your browser, the dashboard gauge responds immediately as you press virtual throttle or brake pedals.\n\nSwitch seamlessly between sweeping analog dial needles and sharp tabular-numeral digital readouts, monitor virtual engine RPM and automatic gear transitions, or pick preset cruise speeds to practice feathering throttle control. Competitive players can also test themselves across two built-in interactive mini games: a timed 0–100 KM/H (or 0–60 MPH) Virtual Acceleration Sprint and a Green-Light Reaction Launch test—complete with optional synthesized Web Audio engine sound effects.\n\nImportant transparency: this simulator never reads GPS, motion sensors, or real-world car telemetry. Every personal-best sprint and reaction record stays stored privately inside your own browser via LocalStorage with zero downloads required.',
    howToUse: [
      'Click Start Simulator to power up the virtual speedometer instrument cluster.',
      'Hold the Accelerate pedal button (or press Space / Up Arrow on desktop) to climb through virtual gears.',
      'Hold Brake (or press Down Arrow / B) to decelerate smoothly, or release throttle to coast.',
      'Toggle between KM/H and MPH anytime to inspect speed equivalence and scale limits.',
      'Try the 0–100 Sprint Challenge or Green-Light Reaction Test to beat your personal best browser times.',
      'Optionally toggle the mute button to hear synthesized Web Audio engine pitch respond to virtual RPM.',
    ],
    features: [
      'Responsive analog needle gauge paired with crisp tabular-numeral digital readout and virtual RPM/gear bar',
      'Built-in 0–100 KM/H (0–60 MPH) Virtual Sprint Timer and Green-Light Reaction Reflex game',
      'Instant KM/H and MPH unit conversion toggle plus cruise-target speed presets',
      'Dual desktop keyboard controls (Space, Arrows, B, R) and mobile touch pedal buttons',
      'Optional pure-browser Web Audio synthesized engine sound with instant mute control',
      'Private LocalStorage saving for your personal best sprint and reaction times',
    ],
    benefits: [
      'Delivers zero-install, lag-free dashboard entertainment directly in Chrome, Safari, Firefox, or Edge.',
      'Provides a hands-on way to practice reaction timing and visualize KM/H vs MPH equivalents.',
      'Respects complete user privacy—never requests GPS location, motion sensors, or permissions.',
      'Works equally smoothly on laptop trackpads, gaming keyboards, tablets, and mobile phones.',
    ],
    helpfulInfo:
      'Virtual speed simulator for entertainment and reflex practice only. This browser tool does not measure your real vehicle or walking speed, does not access GPS, and never reads motion sensors or car telemetry. Never interact with phones or browser simulators while driving, and never attempt speed tests on public roads.',
    faqs: [
      {
        question: 'Does this speedometer test measure my real car or phone speed via GPS?',
        answer:
          'No. This is strictly a virtual physics simulation running inside your browser for entertainment. It never accesses GPS, accelerometers, or real vehicle telemetry.',
      },
      {
        question: 'What keyboard shortcuts work on desktop computers?',
        answer:
          'Once started, hold Space or the Up Arrow key to accelerate, hold Down Arrow or B to brake, and press R at any time to reset speed and timers.',
      },
      {
        question: 'How do you convert between KM/H and MPH accurately?',
        answer:
          '1 mile per hour equals approximately 1.60934 kilometers per hour—so 60 MPH is roughly 96.6 KM/H, and 100 KM/H equals about 62.1 MPH.',
      },
      {
        question: 'Does the simulator work offline or on mobile phones without installing an app?',
        answer:
          'Yes. Touch and hold the on-screen Accelerate and Brake pedal controls directly inside your mobile browser with zero app installation.',
      },
      {
        question: 'How is the reaction test calculated?',
        answer:
          'After pressing Start Reaction Test, wait through a randomized countdown until the light turns green, then accelerate as quickly as possible to record your millisecond reflex score.',
      },
      {
        question: 'Where are my best sprint and reaction scores stored?',
        answer:
          'Your personal best times are stored locally in your web browser using LocalStorage and are never uploaded to any external leaderboard.',
      },
    ],
    relatedSlugs: ['emojis', 'gaming-nicknames', 'unicode-symbols', 'fancy-text'],
  },
  'keyboard-symbols': {
    seoTitle: 'Em Dash (—), Degree (°), Trademark (™) Copy & Paste Free',
    seoDescription:
      'Copy em dash (—), en dash (–), degree (°), trademark (™ ® ©), pound (£), euro (€), and fractions free in 1 click with Win & Mac shortcuts.',
    h1: 'Em Dash, Degree, Trademark & Currency Symbols',
    shortDesc:
      'One-click copy for hard-to-type keyboard symbols including em dash (—), degree (°), trademark (™ © ®), currency signs (£ € ¢), fractions, and HTML entities.',
    about:
      'Modern slim laptops, compact US/UK keyboards, and mobile keypads hide many of the everyday punctuation, unit, legal, and currency glyphs writers, students, editors, and online sellers need daily—especially the editorial em dash (—), range en dash (–), temperature degree sign (°), trademark (™), registered trademark (®), copyright (©), British pound sterling (£), Euro (€), section/pilcrow marks (§, ¶), and clean typographic fractions (½, ¾).\n\nInstead of memorizing four-digit Windows Alt codes on laptops that lack a numeric keypad—or hunting through nested "Insert Special Character" popups inside Word and Google Docs—CardTara puts every essential US, UK, Canadian, and international keyboard character in one fast, clean lookup grid.\n\nTap any pinned shortcut on our Quick-Copy Essentials bar at the top to copy instantly, filter by category, enable Composer Mode to combine phrases such as 72°F or Brand™ © 2026, or grab exact HTML entities (&mdash;, &deg;, &trade;, &pound;) alongside Windows Alt and macOS Option keyboard shortcuts printed right on each card.',
    howToUse: [
      'Use the Pinned Quick-Copy Essentials bar at the top for instant 1-click copying of Em Dash (—), En Dash (–), Degree (°), Trademark (™), Copyright (©), and Pound (£).',
      'Filter by category—Dashes & Punctuation, Degree & Units, Trademark & Legal, Currency, or Fractions—to explore related glyphs.',
      'Click any symbol card to copy the character directly to your clipboard, or press Copy HTML for &mdash;-style entity codes.',
      'Turn on Multi-Symbol Scratchpad / Composer Mode to assemble strings such as 2020–2026, 98.6°F, or Brand™ before copying once.',
      'Check the Windows Alt-code and macOS Option-key badges shown on each card if you want to learn native shortcuts.',
      'Save the keyboard symbols you use daily to Favorites so they stay accessible across every device.',
    ],
    features: [
      'Pinned Quick-Copy Essentials strip featuring Em Dash (—), En Dash (–), Degree (°), Trademark (™), Registered (®), Copyright (©), and Pound (£)',
      'Dedicated Windows Alt-code and macOS Option-key shortcut badges displayed right on every card',
      'One-click HTML Entity (&mdash;, &ndash;, &deg;, &trade;, &pound;) and Unicode code point copy actions',
      'Built-in Multi-Symbol Scratchpad for chaining measurements, dates, prices, and legal footers',
      'Clean coverage of fractions (½, ¼, ¾, ⅓, ⅔), section/pilcrow signs (§, ¶), and currency marks (£, €, $, ¢, ₹)',
      'Fast, distraction-free browser execution tailored for writers, editors, students, and store owners',
    ],
    benefits: [
      'Eliminates needing a full desktop numpad to enter Alt+0151 or Alt+0176 on Windows laptops.',
      'Improves editorial polish across blog posts, Substack newsletters, academic essays, and resumes.',
      'Streamlines Shopify, Amazon, and Etsy product listings requiring degree units, fractions, and trademark marks.',
      'Works reliably everywhere—Microsoft Word, Google Docs, Notion, Slack, email, and social captions.',
    ],
    helpfulInfo:
      'In American AP and editorial style, an em dash (—) sets off parenthetical pauses or attribution, whereas an en dash (–) connects numeric and date ranges such as pages 10–25 or Monday–Friday. Every glyph in this tool uses standard Latin-1 or General Punctuation Unicode code points with near-universal rendering across Windows, macOS, iOS, Android, and Linux.',
    faqs: [
      {
        question: 'What is the exact difference between an Em Dash (—), En Dash (–), and Hyphen (-)?',
        answer:
          'A hyphen (-) joins compound words like "well-known", an en dash (–, U+2013) indicates number or date ranges like 2020–2026, and an em dash (—, U+2014) marks a strong sentence break or pause.',
      },
      {
        question: 'How do I type the degree symbol (°) or em dash (—) on a laptop without a number pad?',
        answer:
          'On a Mac press Option + Shift + 8 for ° or Option + Shift + Hyphen for —. On Windows laptops lacking a dedicated numpad, clicking the symbol right here on CardTara is the fastest one-click method.',
      },
      {
        question: 'When should businesses use ™ versus ®?',
        answer:
          '™ (Trademark) may be used with unregistered brand names, logos, or slogans, whereas ® (Registered Trademark) is legally reserved for marks officially registered with an office like the USPTO, CIPO, or UKIPO.',
      },
      {
        question: 'Are spaces supposed to go around an em dash (—)?',
        answer:
          'Book publishers and Chicago style typically omit spaces around em dashes (word—word), whereas AP news style and many blogs prefer spaces (word — word). CardTara lets you paste whichever style your guide requires.',
      },
      {
        question: 'Can I copy HTML entities like &mdash; and &deg; for web development?',
        answer:
          'Yes. Each card includes a one-click Copy HTML action alongside the raw character and Unicode U+ code point.',
      },
      {
        question: 'Do these symbols work safely in Microsoft Word, Google Docs, and Shopify titles?',
        answer:
          'Yes. Standard Unicode punctuation, fractions, currency signs, and trademark glyphs paste cleanly into Word, Google Docs, Shopify, Amazon, and HTML templates.',
      },
    ],
    relatedSlugs: ['unicode-symbols', 'arrows-signs', 'case-converter', 'fancy-text'],
  },
  'case-converter': {
    seoTitle: 'Free Text Case Converter & Space Cleaner Online – CardTara',
    seoDescription:
      'Convert text free between UPPERCASE, lowercase, Title Case, Sentence case, camelCase & strip extra spaces or line breaks instantly online.',
    h1: 'Text Case Converter & Space Cleaner',
    shortDesc:
      'Transform capitalization between Sentence case, Title Case, UPPERCASE, lowercase, and developer cases—plus clean extra spaces and track live word counts.',
    about:
      'Whether you accidentally typed three paragraphs with Caps Lock left on, copied jagged multi-line excerpts out of a PDF report, or need properly formatted Title Case headlines for a blog post, email campaign, or YouTube title, manually retyping text wastes valuable time. The CardTara Text Case Converter & Space Cleaner fixes capitalization, spacing, and line formatting in a single click right inside your browser.\n\nTransform any passage instantaneously across 11 essential modes: Sentence case, smart editorial Title Case, UPPERCASE, lowercase, Capitalize Words, aLtErNaTiNg cAsE, InVeRsE cAsE, plus software developer formats camelCase, PascalCase, snake_case, and kebab-case. Alongside case conversion, built-in cleanup tools strip extra double spaces, collapse unwanted PDF line breaks into smooth paragraphs, remove duplicate lines, and sort lists alphabetically A–Z.\n\nLive tabular-numeral counters track Characters, Characters without Spaces, Words, Sentences, Lines, and Estimated Reading Time with every keystroke. Everything executes 100% locally in client-side JavaScript so confidential essays, resumes, code snippets, and emails never leave your device.',
    howToUse: [
      'Type or paste your text into the main editor area—or click Load Sample to preview transformations right away.',
      'Select any capitalization button such as Sentence case, Smart Title Case, UPPERCASE, lowercase, camelCase, snake_case, or kebab-case.',
      'Use Text Cleanup actions—Remove Extra Spaces, Remove Line Breaks, Remove Duplicate Lines, or Sort A–Z—to tidy messy copied text.',
      'Check the live metrics bar above or below the editor for real-time Character, Word, Sentence, Line, and Reading Time counts.',
      'Use Undo at any time if you want to revert your previous transformation step.',
      'Press Copy Text to copy the cleaned result immediately, or click Download .txt to save a plain text copy.',
    ],
    features: [
      '11 instant case transformations: Sentence case, Title Case, UPPERCASE, lowercase, Capitalize, Alternating, Inverse, camelCase, PascalCase, snake_case, and kebab-case',
      'Smart Text Cleaners for Remove Extra Spaces, Remove Line Breaks, Deduplicate Lines, and Alphabetical Sort A–Z',
      'Live tabular-numeral statistics tracking Characters, No-Space Characters, Words, Sentences, Lines, and Reading Time',
      'Live preview strip below the editor showing side-by-side variations before you even click',
      'One-step Undo history plus instant Copy and Download .txt export controls',
      '100% client-side JavaScript processing—confidential emails, code snippets, and essays stay private',
    ],
    benefits: [
      'Rescues accidental Caps Lock typing or ALL-CAPS spreadsheet columns in one second without retyping.',
      'Smooths out jagged line breaks copied from PDF documents, academic papers, and legal contracts.',
      'Prepares blog headlines, SEO titles, and YouTube titles using clean editorial Title Case.',
      'Speeds up developer refactoring when converting labels into snake_case, camelCase, or kebab-case.',
    ],
    helpfulInfo:
      'Smart Title Case automatically keeps minor English articles, coordinating conjunctions, and short prepositions (such as a, an, and, the, in, of, on, to, for) lowercase unless they appear as the very first or last word of a headline—matching major US, UK, and Canadian style guides.',
    faqs: [
      {
        question: 'Does the Text Case Converter upload my text or documents to a server?',
        answer:
          'No. Every capitalization conversion, space cleanup, and word count runs purely in JavaScript inside your browser, keeping sensitive emails, resumes, and essays completely private.',
      },
      {
        question: 'How does Remove Line Breaks fix paragraphs copied from a PDF?',
        answer:
          'PDF files often insert hard newline breaks at the end of every visual line. Clicking Remove Line Breaks merges broken lines into smooth, single-spaced paragraphs ready for Google Docs or Word.',
      },
      {
        question: 'What is the difference between Smart Title Case and Capitalize Each Word?',
        answer:
          'Capitalize Each Word uppercases the first letter of every single word ("The Best Tools Of The Year"), whereas Smart Title Case keeps minor connecting words lowercase ("The Best Tools of the Year").',
      },
      {
        question: 'Can programmers convert variable names into camelCase, snake_case, or kebab-case?',
        answer:
          'Yes. Simply paste words or labels—even separated by spaces or underscores—and click camelCase, PascalCase, snake_case, or kebab-case to reformat them immediately.',
      },
      {
        question: 'How accurate are the live word, character, and reading-time counters?',
        answer:
          'Counters recalculate on every keystroke using standard whitespace word boundaries and a typical 200-words-per-minute silent reading pace.',
      },
      {
        question: 'Is there any word or character limit on how much text I can convert?',
        answer:
          'No hard artificial limit is enforced—because everything runs locally in your browser memory, you can format short tweets or multi-page essays smoothly.',
      },
    ],
    relatedSlugs: ['fancy-text', 'keyboard-symbols', 'instagram-bio-maker', 'invisible-text'],
  },
  'greeting-card-maker': {
    seoTitle: 'Free Online Greeting & Surprise Card Maker (2027 Wishes & PNG) – CardTara',
    seoDescription:
      'Create interactive digital greeting cards for New Year 2027, Black Friday, Birthday, Christmas, and Diwali free. Tap-to-open envelope, share link & PNG download.',
    h1: 'Greeting & Surprise Card Maker',
    shortDesc:
      'Design animated tap-to-open digital greeting cards for New Year 2027, Black Friday VIP offers, Birthdays, Christmas, and Diwali with shareable links and 1080×1350 PNG download.',
    about:
      'Sending a memorable greeting online should feel warm, interactive, and effortless—without forcing you or your recipient to create an account, install an app, or fight clunky design software. The CardTara Greeting & Surprise Card Maker turns any message into an interactive animated envelope ("Tap to open →") paired with festive particle celebrations like Fireworks, Confetti, Hearts, and Snow.\n\nDesigned for both evergreen celebrations (Birthdays, Anniversaries, Love Notes, Thank You cards) and high-traffic global seasons (New Year 2027, Black Friday VIP deals, Christmas, and Diwali), our studio organizes three focused tabs: Info, Messages, and Design. Choose from 100+ curated wishes with instant recipient-name personalization, switch across 9 free visual themes, or attach a sticker, personal photo, or secret gift/coupon link inside the card.\n\nBecause your greeting is encoded straight into a compact URL-safe link (?c=...) inside your browser, zero database storage or sign-up is required. Recipients open your exact animated envelope directly in any mobile or desktop browser, and you can export any card as a crisp 1080×1350 high-resolution PNG image in one click.',
    howToUse: [
      'Pick an occasion preset at the top—New Year 2027, Black Friday, Christmas, Diwali, Birthday, Love, or Thank You—to apply matching colors and celebration effects.',
      'In the Info tab, enter the recipient’s name, an optional badge or year (such as 2027 or VIP50), your sender name, and choose Text, Image, or Link / Gift Code.',
      'Open the Messages tab to browse 100+ categorized wishes, toggle recipient name personalization, and click any wish or press Shuffle Wish.',
      'Switch to the Design tab to choose from 9 free card themes, Editorial Serif / Modern Sans / Classic Mono typography, and Confetti, Fireworks, Hearts, or Snow effects.',
      'Preview the closed Envelope and Opened Card live on the left, then click Generate & Copy Card Link to share on WhatsApp, Instagram, SMS, or email.',
      'Press Download PNG anytime to save a crisp 1080×1350 printable or story-ready image copy—including local uploaded photos.',
    ],
    features: [
      'Interactive animated Envelope ("Tap to open →") that flips smoothly into a celebratory surprise card',
      'Built-in celebration effects (Confetti, Fireworks, Hearts, Snow) respecting reduced-motion accessibility settings',
      '100+ curated wishes across New Year 2027, Black Friday, Birthday, Funny, Love, Festive, and Thank You categories',
      '9 free card themes (Classic Rose, New Year Gold, Black Friday, Winter Snow, Dark Noir, Cute Pastel, Anime Pop, Spiritual Glow, Minimal Clean)',
      'Zero-account shareable URL links (?c=...) encoding card design cleanly with XSS-safe external link sanitization',
      'One-click high-resolution 1080×1350 PNG card export supporting built-in stickers and local uploaded photos',
    ],
    benefits: [
      'Saves hours compared to complicated graphic editors when sending holiday, birthday, or VIP customer cards.',
      'Requires zero registration, zero passwords, and zero backend uploads—your message link works immediately anywhere.',
      'Supports Black Friday & holiday promo codes via the Secret Link / Gift Code reveal box inside the card.',
      'Looks sharp on both mobile and desktop screens with full dark mode and accessible keyboard controls.',
    ],
    helpfulInfo:
      'When you click Generate & Copy Card Link, your recipient name, badge, message, theme, font, celebration effect, sticker, and safe https:// link are encoded directly inside the shareable URL—so anyone opening the link sees the animated envelope without signing in. Local gallery photos you upload stay completely private on your device and render straight into your downloaded 1080×1350 PNG image.',
    faqs: [
      {
        question: 'Is the CardTara Greeting & Surprise Card Maker completely free with no sign-up?',
        answer:
          'Yes. All 9 card themes, 100+ curated wishes, celebration animations, shareable links, and 1080×1350 PNG downloads are 100% free in your browser with zero account required.',
      },
      {
        question: 'How do shareable surprise card links work without a database or login?',
        answer:
          'Your card settings and message are compactly encoded into the ?c= parameter of the URL inside your browser. When a friend opens the link, their browser decodes it locally and shows the interactive Tap-to-Open envelope.',
      },
      {
        question: 'Can I upload a personal photo onto my greeting card?',
        answer:
          'Yes. Choose the Image surprise type in the Info tab to upload a local photo for high-resolution PNG export, or pick any built-in sticker or https:// image URL so it travels inside your shareable link.',
      },
      {
        question: 'Can businesses use this for Black Friday VIP deals or New Year 2027 customer cards?',
        answer:
          'Yes. Select the Black Friday or New Year preset and use the Link / Gift Code surprise type to hide a VIP promo code or store URL inside the animated envelope.',
      },
      {
        question: 'What size is the downloaded PNG card image?',
        answer:
          'Cards export as crisp 1080×1350 portrait PNG images—ideal for WhatsApp Status, Instagram posts, Pinterest, printing, or direct messaging.',
      },
      {
        question: 'Are external links inside Link / Gift Code cards checked for safety?',
        answer:
          'Yes. Only standard http:// and https:// web URLs become clickable external buttons (with rel="noopener noreferrer"), while plain coupon codes display as safe copy-ready text.',
      },
    ],
    relatedSlugs: ['heart-symbols', 'emojis', 'fancy-text', 'instagram-bio-maker'],
  },
  'speaker-cleaner': {
    seoTitle: 'Fix My Speakers (Free) 🔊 Water Eject & Dust Cleaner – CardTara',
    seoDescription:
      'Fix muffled phone speakers in 1 click. Eject water droplets and shake out dust using 165Hz sound waves and sub-bass audio pulses. 100% free online tool.',
    h1: 'Speaker Cleaner & Water Ejector',
    shortDesc:
      'Eject water from phone speakers and shake out dust with 165Hz acoustic pressure waves, sub-bass pulses, and stereo channel sound check.',
    about:
      'Dropping your smartphone in a sink, puddle, shower, or swimming pool is one of the most common tech accidents, and even IP68 water-resistant phones like modern iPhones, Samsung Galaxy devices, Google Pixels, and Xiaomi handsets often suffer from severely muffled, crackling, or whisper-quiet sound immediately afterwards. Surface water droplets easily get trapped behind the micro-mesh speaker grill, surface tension holding them tight against the speaker diaphragm so sound cannot travel freely.\n\nRather than poking delicate speaker screens with needles, using hot hair dryers that melt internal waterproof adhesives, or placing your phone in dry rice bags that introduce fine starch dust, acoustic expulsion is the safest and most effective solution. The CardTara Speaker Cleaner and Water Ejector generates specialized 165Hz acoustic pressure waves—the exact physical resonance frequency utilized by smartwatches and professional audio engineers to create high-velocity air displacement that pushes trapped water droplets outward through the speaker ports.\n\nFeaturing 5 specialized operating modes—including 165Hz Water Ejection, 120Hz–440Hz Dust Sweeps, 75Hz Deep Sub-Bass Blasts, custom frequency tone generation (20Hz–20,000Hz), and Left/Right stereo channel isolation diagnostics—this tool operates 100% inside your web browser via standard Web Audio API. There are no app store downloads, no invasive permissions, and no ads blocking your screen during an emergency. Simply disconnect headphones, turn your device volume to 100%, tilt the speaker downwards at a 45-degree angle, and run two to three 30-second cycles to restore crystal-clear, distortion-free audio.',
    howToUse: [
      'Disconnect any connected Bluetooth headphones, AirPods, or external audio speakers.',
      'Turn your device volume all the way up to 100% / Maximum for peak acoustic air pressure.',
      'Tilt your smartphone with the speaker grill facing downwards at a 45-degree angle over a paper towel.',
      'Choose the Water Ejector (165Hz) or Dust & Lint Shaker (120Hz–440Hz) mode depending on your issue.',
      'Click "Start Ejection Sound" and let the 30-second acoustic pulse cycle run completely.',
      'Gently tap or shake the phone to free dislodged moisture and run the Stereo L/R Sound Check to confirm clarity.',
    ],
    features: [
      'Pure 165Hz sinusoidal acoustic wave tuned to overcome surface tension of trapped water droplets',
      'Dynamic 120Hz to 440Hz sweeping frequency shaker that vibrates micro-dust and lint out of speaker mesh',
      '75Hz deep sub-bass blast for high acoustic chamber displacement in bottom speaker and earpieces',
      'Precision manual tone generator covering 20 Hz to 20,000 Hz with instant frequency presets',
      'Stereo Left/Right channel isolation tester to confirm balanced audio output after cleaning',
      '100% client-side Web Audio API that works completely offline with zero installation or sign-up',
    ],
    benefits: [
      'Eliminates the danger of puncturing waterproof speaker membranes with needles, toothpicks, or Q-tips.',
      'Avoids thermal damage caused by hot blow dryers that soften internal gaskets and screen adhesives.',
      'Prevents fine starch powder from uncooked rice bags from getting stuck inside charging ports and speaker grilles.',
      'Restores clear phone call audio, loud speakerphone volume, and crisp music playback in under two minutes.',
    ],
    helpfulInfo:
      'For best results after liquid exposure, keep your phone turned on but mute all notification vibrations. Do not connect a charging cable until the USB port and speaker grill are completely dry. If the phone was dropped in salt water, chlorinated pool water, or sugary drinks, wipe the exterior gently with a clean, slightly damp fresh-water cloth first before running the sound ejector, as dried sugar and salt crystals can stiffen speaker membranes.',
    faqs: [
      {
        question: 'How does sound eject water from a phone speaker?',
        answer:
          'The speaker cone physically vibrates back and forth. Emitting a low-frequency 165Hz sine wave pushes and pulls air rapidly through the speaker grill, breaking the water droplet surface tension and forcing liquid out through the ports.',
      },
      {
        question: 'Is this frequency safe for my phone speakers?',
        answer:
          'Yes. The 165Hz frequency operates well within the safe operational acoustic range of modern smartphone loudspeakers. However, avoid holding the speaker directly against your ear while playing at maximum volume.',
      },
      {
        question: 'Why is putting a wet phone in rice not recommended?',
        answer:
          'Rice absorbs ambient moisture very slowly and releases fine starch dust that enters ports, clogging speaker mesh and headphone jacks. Acoustic ejection combined with airflow and gentle warmth is far faster and cleaner.',
      },
      {
        question: 'How many times should I run the cleaning cycle?',
        answer:
          'Running two to three 30-second cycles is usually sufficient to expel trapped water. Shake the phone gently between cycles to help droplets escape, then test with the Stereo L/R sound check.',
      },
      {
        question: 'Does this tool work on iPhones, Samsung, and other Android devices?',
        answer:
          'Yes. Because it uses standard HTML5 Web Audio API, it works seamlessly on Safari (iOS), Google Chrome, Firefox, Samsung Internet, and modern laptop/tablet browsers.',
      },
      {
        question: 'What should I do if my speaker still sounds muffled after 3 cycles?',
        answer:
          'Leave the phone upright in a well-ventilated dry area for 15-30 minutes so remaining microscopic humidity evaporates naturally, then run the Dust Shaker or 165Hz mode one more time.',
      },
    ],
    relatedSlugs: ['car-speed-test', 'case-converter', 'keyboard-symbols', 'greeting-card-maker'],
  },
  'ai-privacy-scrubber': {
    seoTitle: 'AI Prompt Privacy Scrubber & PII Redactor (Free) – CardTara',
    seoDescription:
      'Redact emails, SSNs, UK NI numbers, phone numbers, credit cards & API keys offline before pasting into ChatGPT, Claude, or Gemini.',
    h1: 'AI Prompt & Text Privacy Scrubber',
    shortDesc:
      'Mask sensitive PII—emails, US SSNs, UK NI numbers, phones, cards, IPs & API keys—100% offline before using AI chats.',
    about:
      'Millions of professionals across the US, UK, Canada, and globally paste support tickets, contracts, code snippets, and HR notes into ChatGPT, Claude, or Gemini every day—often accidentally leaking client emails, phone numbers, US Social Security Numbers, UK National Insurance numbers, credit card digits, server IPs, or secret API keys. CardTara’s AI Prompt & Text Privacy Scrubber automatically detects and masks sensitive PII inside your browser before a single character ever leaves your device.\n\nUnlike cloud redaction APIs that upload your sensitive text to third-party servers, this utility executes 100% locally in JavaScript using deterministic pattern rules. You can switch between indexed placeholders like [EMAIL_1] and [PHONE_1] (so AI models still understand context without knowing real names or numbers), solid ███ blocks, or partial masks, and even add custom company names, client names, or internal project codenames to the custom redaction blocklist.\n\nIt also includes an optional Hidden Formatting & Smart Quote Cleaner that replaces curly quotes, non-breaking spaces, and zero-width characters often copied from PDFs or Word documents—leaving you with clean, privacy-safe prompts ready to copy or download as a .txt file.',
    howToUse: [
      'Paste your draft email, support log, code snippet, or document text into the input panel.',
      'Toggle which sensitive categories to scrub: Emails, US/UK/CA Phones, SSN/UK NI, Cards, IPs, API Keys, or URLs.',
      'Add any extra client names, brand terms, or internal IDs in the custom blocklist separated by commas.',
      'Choose your masking style: Indexed Tokens ([EMAIL_1]), Solid Redaction Bars (███), or Partial Masking.',
      'Review the highlighted diff preview to verify every sensitive value was masked accurately.',
      'Click Copy Clean Prompt or Download .txt before pasting safely into your AI workspace.',
    ],
    features: [
      '100% offline browser execution—zero server requests, logs, or third-party uploads',
      'Detects US SSNs, UK National Insurance numbers, US/UK/CA phones, UK/CA postcodes, IPs & API keys',
      'Indexed placeholder mode ([EMAIL_1], [CLIENT_1]) preserves AI prompt context without leaking data',
      'Custom blocklist input for company names, employee names, or confidential project keywords',
      'Optional cleaner to normalize curly quotes, non-breaking spaces, and hidden zero-width characters',
      'Live diff view highlighting redacted tokens and exact count summary per category',
    ],
    benefits: [
      'Prevents accidental compliance violations and NDA leaks when summarizing work documents with AI.',
      'Keeps client emails, financial card numbers, and private keys completely off external servers.',
      'Saves manual find-and-replace time with instant multi-pattern detection and one-click copy.',
      'Eliminates hidden PDF/Word characters that waste LLM tokens or break prompt formatting.',
    ],
    helpfulInfo:
      'Pattern-based redaction runs deterministically inside your browser and catches standard structured formats (emails, SSN/NI formats, cards, bearer/API keys, IPv4 addresses, and US/UK/CA phone & postcode patterns). Always review the visual diff output once before sharing highly regulated legal, medical (HIPAA), or financial records, and add organization-specific names to the custom blocklist.',
    faqs: [
      {
        question: 'Does this AI Privacy Scrubber send my text to any server or AI model?',
        answer:
          'No. Every regex check and text replacement runs strictly client-side in your browser memory. Nothing you paste is transmitted, stored, or logged externally.',
      },
      {
        question: 'Why use indexed tokens like [EMAIL_1] instead of black bars?',
        answer:
          'Indexed tokens help ChatGPT or Claude follow relationships in your text (for instance knowing [EMAIL_1] replied to [EMAIL_2]) while keeping real identities hidden.',
      },
      {
        question: 'Does it support UK, US, and Canadian formats?',
        answer:
          'Yes. It detects US SSNs, UK National Insurance numbers, North American +1 phone numbers, UK mobile/landline formats, Canadian postal codes, and UK postcodes.',
      },
      {
        question: 'Can I redact custom client or company names?',
        answer:
          'Yes. Enter comma-separated names or terms in the Custom Redact List field and the scrubber masks every occurrence automatically.',
      },
      {
        question: 'What does the Smart Quote & Hidden Character cleaner do?',
        answer:
          'It converts curly quotes (“ ” ‘ ’) to standard straight quotes, turns non-breaking spaces into normal spaces, and strips invisible zero-width characters.',
      },
      {
        question: 'Can I download the scrubbed output for audit or team sharing?',
        answer:
          'Yes. Click Download .txt to save the redacted prompt locally or use Copy Clean Prompt to copy straight to your clipboard.',
      },
    ],
    relatedSlugs: ['case-converter', 'invisible-text', 'keyboard-symbols', 'linkedin-x-formatter'],
  },
  'discord-timestamp-generator': {
    seoTitle: 'Discord Timestamp Generator & Countdown Maker – CardTara',
    seoDescription:
      'Convert any EST, PST, GMT, or local date into live Discord <t:unix:R> timestamps & countdowns with spoiler announcement builder.',
    h1: 'Discord Timestamp & Message Builder',
    shortDesc:
      'Convert any EST, PST, GMT, or local time into live <t:unix:R> Discord countdowns and formatted spoiler announcements.',
    about:
      'Coordinating game raids, community streams, Twitch drops, or server events across US Eastern (EST), Pacific (PST), UK (GMT/BST), Canadian, and Asian timezones often leads to confusion when members read static times. CardTara’s Discord Timestamp & Message Builder converts any date, time, and IANA timezone into dynamic Discord Unix codes like <t:1798761600:R> that automatically render in every reader’s own local clock inside Discord.\n\nInstead of calculating Unix epoch seconds manually or guessing flags, you can pick an event preset (+15 min, +1 hr, Tonight 8 PM, Tomorrow, Weekend), select the host timezone (New York EST, Chicago CST, Los Angeles PST, London GMT, Toronto, Vancouver, UTC, IST, or Tokyo), and immediately see live previews for all seven Discord formats—Short Time (:t), Long Time (:T), Short Date (:d), Long Date (:D), Full Date & Time (:f), Weekday Full (:F), and Relative Countdown (:R).\n\nAlongside single-click timestamp codes, the built-in Discord Announcement & Spoiler Composer lets server mods combine headings, bold text, live timestamps, and ||spoiler|| blocks with an authentic dark Discord message preview.',
    howToUse: [
      'Select your target date and time or click a quick preset such as +1 Hour or Tonight 8:00 PM.',
      'Choose the event host timezone (Local, New York EST/EDT, Los Angeles PST/PDT, London GMT/BST, Toronto, or UTC).',
      'Inspect all 7 generated Discord syntax codes and their real-time rendered output.',
      'Click Copy on any timestamp format (such as <t:...:R> for a live countdown) to copy it immediately.',
      'Optionally use the Announcement Composer tab to build a complete server message with ||spoilers|| and bold headers.',
      'Paste the copied code directly into any Discord channel, embed, bio, or event description.',
    ],
    features: [
      'All 7 official Discord timestamp formats (:t, :T, :d, :D, :f, :F, and live countdown :R)',
      'Built-in IANA timezone selector covering US, UK, Canada, Europe, India, and Japan with DST support',
      'Quick schedule presets (+15 min, +1 hr, Tonight 8 PM, Tomorrow, Next Weekend)',
      'Live Unix epoch timestamp inspector with one-click copy',
      'Integrated Discord Announcement & Spoiler (||text||) Markdown composer with dark chat preview',
      '100% browser-based with automatic local time zone detection',
    ],
    benefits: [
      'Eliminates timezone math errors across international Discord gaming and creator communities.',
      'Displays automatic relative countdowns like "in 2 hours" or "3 days ago" for every member.',
      'Speeds up mod announcements by combining timestamps, markdown headings, and spoiler tags in one view.',
      'Works on Discord Desktop, Web, iOS, and Android channels, threads, and server bios.',
    ],
    helpfulInfo:
      'Discord timestamps use standard Unix seconds wrapped as <t:SECONDS:STYLE>. Note that the relative countdown (:R) ticks automatically inside Discord’s client UI for every viewer according to their device system clock. Make sure the host timezone matches the region where your event was announced so Daylight Saving Time (EST vs EDT, GMT vs BST) converts accurately.',
    faqs: [
      {
        question: 'How do Discord timestamps show each user’s local timezone?',
        answer:
          'Discord reads the universal Unix epoch number inside <t:1798761600:F> and renders it automatically using each member’s local device timezone and 12h/24h preference.',
      },
      {
        question: 'Which Discord code creates a live countdown timer?',
        answer:
          'Use the :R (Relative Time) format—for example <t:1798761600:R>. Discord displays "in 45 minutes" or "in 2 days" and updates dynamically.',
      },
      {
        question: 'Can I convert an EST or GMT schedule into Discord time from another country?',
        answer:
          'Yes. Pick America/New_York (EST/EDT) or Europe/London (GMT/BST) in the timezone dropdown before copying so the generated Unix timestamp matches that exact region.',
      },
      {
        question: 'Do Discord timestamps work in server bios and About Me sections?',
        answer:
          'Yes, Discord renders <t:...> timestamps inside messages, embeds, forum posts, and user About Me / server descriptions.',
      },
      {
        question: 'How do I hide text behind a Discord spoiler tag?',
        answer:
          'Wrap any secret text with double vertical bars like ||secret spoiler||, or use the Announcement Composer toggle built into this tool.',
      },
      {
        question: 'Does this tool require connecting my Discord account?',
        answer:
          'No login or Discord bot permission is needed. Everything generates cleanly in your browser for instant copy and paste.',
      },
    ],
    relatedSlugs: ['discord-name-generator', 'fancy-text', 'invisible-text', 'gaming-nicknames'],
  },
  'linkedin-x-formatter': {
    seoTitle: 'LinkedIn & X Post Formatter + See More Fold Preview – CardTara',
    seoDescription:
      'Format LinkedIn & X posts with Unicode bold & italic, preserve blank lines, and preview the exact 210-character See More fold.',
    h1: 'LinkedIn & X Post Formatter & Fold Preview',
    shortDesc:
      'Apply Unicode bold, italic & monospace highlights, lock blank lines, and preview the exact 210-char LinkedIn See More fold.',
    about:
      'LinkedIn and X (Twitter) do not provide native rich-text formatting buttons for bold headlines, italic emphasis, or clean paragraph spacing—yet formatting determines whether busy readers stop scrolling or keep moving. CardTara’s LinkedIn & X Post Formatter lets creators, founders, recruiters, and marketers style selected words with real Unicode Bold, Italic, Bold-Italic, and Monospace characters while previewing the exact cut-off point before publishing.\n\nMost people do not realize LinkedIn collapses posts around the 210-character mark (or after line 3–4 on mobile) behind a "...see more" link. Our live LinkedIn Fold Preview visually highlights your hook above the fold so you can tighten your opening two sentences and maximize click-throughs.\n\nThe tool also preserves clean blank lines using invisible Unicode Braille spacing (U+2800) so LinkedIn or X does not collapse empty spacing, includes one-click bullet/arrow inserts and proven opening hook templates, and tracks X’s 280-character limit live alongside desktop and mobile feed cards.',
    howToUse: [
      'Write or paste your LinkedIn update, thread opener, or X post in the editor.',
      'Highlight any phrase and click Bold, Italic, Bold Italic, or Mono to convert just that selection.',
      'Insert clean Unicode bullets (•, ▸, ✓, →) or pick a proven hook template to kick off your post.',
      'Toggle Blank Line Spacer (U+2800) if LinkedIn collapses your empty paragraph gaps.',
      'Check the LinkedIn 210-character "...see more" fold preview and X 280-character counter on the right.',
      'Click Copy Formatted Post and paste straight into LinkedIn, X, Threads, or Facebook.',
    ],
    features: [
      'Selective Unicode Bold, Italic, Bold-Italic, and Monospace formatting on highlighted words',
      'Accurate LinkedIn 210-character "...see more" fold simulator for hooks',
      'X (Twitter) 280-character live progress meter and dark/light post preview',
      'Blank line preservation using U+2800 spacing so social feeds keep paragraph breathing room',
      'One-click clean bullet points, numbered indicators, and viral hook starters',
      'Client-side draft editing with zero sign-up or LinkedIn account permissions',
    ],
    benefits: [
      'Stops the scroll with scannable bold subheadings and strong above-the-fold hooks.',
      'Prevents awkward mid-sentence cutoffs right before the "...see more" button on LinkedIn mobile.',
      'Saves reformatting time when repurposing newsletters or threads across LinkedIn and X.',
      'Keeps drafts completely private inside your own browser.',
    ],
    helpfulInfo:
      'Because Unicode Bold and Italic characters come from the Mathematical Alphanumeric Symbols block, they render cleanly across modern iOS, Android, macOS, and Windows devices—though screen readers may read styled characters individually. For maximum accessibility and SEO clarity, keep Unicode styling focused on short emphasis words, headings, and key metrics rather than entire long paragraphs.',
    faqs: [
      {
        question: 'Where does LinkedIn cut off a post with "...see more"?',
        answer:
          'On mobile and desktop feeds, LinkedIn typically truncates standard text posts around 210 characters or roughly 3 lines. Keeping your core hook inside that zone increases post expansion.',
      },
      {
        question: 'Can I make only one or two words bold instead of the whole post?',
        answer:
          'Yes. Highlight just the words you want to emphasize inside the editor and click Bold, Italic, or Bold Italic to transform only your selection.',
      },
      {
        question: 'Why do blank lines disappear when I paste into LinkedIn?',
        answer:
          'LinkedIn strips multiple empty newlines automatically. Enabling Blank Line Locking inserts an invisible U+2800 character on empty lines so your visual spacing stays intact.',
      },
      {
        question: 'Does this formatter also work for X (Twitter) and Instagram captions?',
        answer:
          'Yes. Standard Unicode bold, italic, and bullet glyphs work seamlessly across X/Twitter, Instagram, Facebook, Threads, and YouTube community posts.',
      },
      {
        question: 'Should I use fancy Unicode fonts for my entire LinkedIn post?',
        answer:
          'It is best to style only headings, key numbers, or short callouts. Screen readers parse mathematical Unicode symbols differently from plain letters, and short emphasis looks far cleaner.',
      },
      {
        question: 'Do I need to connect my LinkedIn or X account to use this tool?',
        answer:
          'No. Everything runs locally in your browser with instant copy-to-clipboard.',
      },
    ],
    relatedSlugs: ['fancy-text', 'case-converter', 'instagram-bio-maker', 'ai-privacy-scrubber'],
  },
  'email-signature-generator': {
    seoTitle: 'Free Email Signature Generator (No Watermark) – CardTara',
    seoDescription:
      'Create clean, no-watermark HTML email signatures for Gmail, Outlook & Apple Mail in seconds with one-click rich copy & HTML download.',
    h1: 'Free Email Signature Generator (No Watermark)',
    shortDesc:
      'Build crisp, watermark-free HTML signatures for Gmail, Outlook, and Apple Mail with one-click rich copy or .html export.',
    about:
      'Most "free" email signature builders force you to create an account, lock colors behind paid plans, or inject an unsightly "Created with..." promotional banner under your name. CardTara’s Free Email Signature Generator creates sleek, business-ready HTML email signatures with zero watermarks, zero sign-ups, and clean table-based inline CSS built specifically for Gmail, Microsoft Outlook, and Apple Mail.\n\nChoose between four proven executive layouts—Accent Bar, Clean Minimal, Executive Card, and Compact Inline—pick an accent color swatch or custom hex tone, and enter your full name, role, company, email, phone (US/UK/CA friendly), website, LinkedIn URL, and optional photo or logo URL.\n\nWhen ready, click Copy for Gmail / Outlook to copy true formatted rich HTML directly to your clipboard (ready to paste straight into Gmail’s Signature box without raw code appearing), or copy and download the clean .html source file for Apple Mail and company templates.',
    howToUse: [
      'Choose one of the 4 professional layouts: Accent Bar, Minimal, Executive, or Compact.',
      'Enter your Name, Job Title, Company, Phone, Email, Website, and optional LinkedIn or Avatar image URL.',
      'Select an accent brand color swatch that matches your company palette.',
      'Preview your live email signature in the light email-client preview window.',
      'Click Copy for Gmail / Outlook to copy formatted rich HTML straight to your clipboard.',
      'Paste directly into Gmail Settings → Signature, Outlook Signatures, or download the .html file.',
    ],
    features: [
      '100% watermark-free—no hidden branding links, badges, or forced backlinks',
      '4 responsive email-safe table layouts tested for Gmail, Outlook, and Apple Mail',
      'Rich HTML Clipboard copy (text/html) so pasting into Gmail preserves exact colors and links',
      'Raw HTML source copy and standalone .html file download',
      'Custom accent colors, clickable mailto/tel/https links, and optional headshot/logo support',
      'Zero sign-up and 100% local browser processing—your contact details are never stored on servers',
    ],
    benefits: [
      'Makes freelancers, startups, and teams look polished on every client email without monthly SaaS fees.',
      'Eliminates messy CSS breakdowns inside Outlook desktop and mobile mail apps.',
      'Saves hours compared to hand-coding nested HTML tables and inline styles.',
      'Keeps personal phone numbers and work emails off third-party marketing databases.',
    ],
    helpfulInfo:
      'For best compatibility in Gmail and Outlook, keep avatar/logo images hosted on a fast HTTPS URL (such as your company website) at roughly 72×72 px or 120×120 px square. When pasting into Gmail Settings → See all settings → General → Signature, simply use Ctrl+V / Cmd+V after clicking Copy for Gmail / Outlook.',
    faqs: [
      {
        question: 'Is there any watermark or "Made with CardTara" link in the signature?',
        answer:
          'Never. Your generated HTML signature contains zero watermarks, tracking pixels, or hidden promotional links.',
      },
      {
        question: 'How do I paste the signature into Gmail without showing raw HTML code?',
        answer:
          'Click the Copy for Gmail / Outlook button—it copies rich formatted text/html to your clipboard. Then click inside Gmail’s signature editor box and press Ctrl+V or Cmd+V.',
      },
      {
        question: 'Does it work with Microsoft Outlook and Apple Mail?',
        answer:
          'Yes. The signature uses classic inline-styled HTML tables so Outlook desktop, Outlook Web, and Apple Mail render borders, spacing, and clickable links reliably.',
      },
      {
        question: 'Can I add my own company logo or headshot?',
        answer:
          'Yes. Paste any public HTTPS image URL into the Avatar / Logo URL field to preview it cleanly alongside your contact details.',
      },
      {
        question: 'Are my email address and phone number uploaded to a server?',
        answer:
          'No. All signature generation happens strictly in your browser with zero accounts or database storage.',
      },
      {
        question: 'Can I download the raw HTML file for my team or website?',
        answer:
          'Yes. Use Copy HTML Code or Download .html anytime to save or inspect the clean standalone markup.',
      },
    ],
    relatedSlugs: ['linkedin-x-formatter', 'ai-privacy-scrubber', 'case-converter', 'keyboard-symbols'],
  },
  'mic-webcam-tester': {
    seoTitle: 'Online Mic & Webcam Tester (Zoom & Google Meet Check) – CardTara',
    seoDescription:
      'Test your webcam resolution, frame rate, and microphone audio levels privately in your browser with a 6-second voice playback check.',
    h1: 'Pre-Call Mic & Webcam Tester',
    shortDesc:
      'Verify webcam resolution & framing, check live microphone dB meters, and record a quick 6-second voice playback before calls.',
    about:
      'Nothing derails an important Zoom, Microsoft Teams, or Google Meet interview faster than discovering your camera selected the wrong lens or your microphone is muted. CardTara’s Pre-Call Mic & Webcam Tester gives you a fast, 100% local hardware check directly inside your browser so you can confirm lighting, framing, audio clarity, and device selection before joining any meeting.\n\nOnce you grant temporary browser permission, the tool enumerates connected cameras and microphones, displays live video width, height, and frame-rate info, and includes Mirror Flip and Rule-of-Thirds grid overlays to help center your face. Below the video, a real-time Web Audio API level meter shows live RMS and peak microphone responsiveness so you can see immediately if your mic is picking up crisp speech or clipping too loud.\n\nBest of all, the 6-Second Voice Check records a short local audio clip right in memory so you can listen back to how your microphone actually sounds to colleagues—with zero cloud uploads.',
    howToUse: [
      'Click Start Camera & Mic Test and allow browser access when prompted.',
      'Select your preferred camera or external USB/Bluetooth microphone from the device dropdowns.',
      'Toggle Mirror View or the Framing Grid overlay to verify eye-level positioning and lighting.',
      'Speak at normal volume and confirm the live dB audio meter moves cleanly into the green zone.',
      'Click Record 6s Voice Check, read a quick sentence, and play it back to hear real mic clarity.',
      'Click Stop All Devices when finished to immediately release your camera and microphone.',
    ],
    features: [
      '100% private local MediaStream & Web Audio API testing—zero video or audio leaves your computer',
      'Instant device switcher for multiple webcams, laptops, and external USB microphones',
      'Live video resolution & frame rate readout (e.g., 1280×720 / 1920×1080)',
      'Mirror video toggle, Rule-of-Thirds alignment grid, and optional PNG framing snapshot',
      'Real-time RMS & peak microphone level meter to spot muted mics or distortion',
      'Built-in 6-second voice loop recorder for fast pre-call sound checks',
    ],
    benefits: [
      'Prevents awkward "Can you hear me?" delays on job interviews and client calls.',
      'Confirms whether Bluetooth earbuds or an external mic are actually active instead of the laptop mic.',
      'Checks background lighting and camera angle cleanly before opening Zoom, Teams, or Meet.',
      'Requires no software install, extensions, or account login.',
    ],
    helpfulInfo:
      'Your browser handles camera and microphone permissions locally for security. If another app (such as Zoom or OBS) already holds exclusive lock on your webcam on Windows, close or release that app first. All streams and temporary 6-second playback buffers are destroyed immediately when you click Stop All Devices or close the tab.',
    faqs: [
      {
        question: 'Is my webcam video or microphone audio ever recorded to a server?',
        answer:
          'Never. Both the live camera preview and the 6-second voice playback clip run entirely in your browser’s local memory with zero network uploads.',
      },
      {
        question: 'Why does the browser ask for camera and mic permission?',
        answer:
          'Modern browsers block websites from accessing hardware until you explicitly click Allow. You can revoke permission anytime via the address bar lock icon.',
      },
      {
        question: 'What if I only want to test my microphone or only my webcam?',
        answer:
          'You can test either Audio Only, Video Only, or Both together right from the launch controls.',
      },
      {
        question: 'Why does my webcam look darker or lower resolution than expected?',
        answer:
          'Laptop sensors automatically drop frame rate or sharpness in dim rooms. Try facing a window or desk lamp and verify your selected camera in the device menu.',
      },
      {
        question: 'Can I switch between AirPods/headset mics and my laptop microphone?',
        answer:
          'Yes. Once granted permission, use the Microphone dropdown to compare input devices and see live dB meter response for each.',
      },
      {
        question: 'Does this work for Zoom, Microsoft Teams, and Google Meet prep?',
        answer:
          'Yes. Confirming crisp audio and clean framing here ensures the exact same physical devices are ready when you join your call.',
      },
    ],
    relatedSlugs: ['dead-pixel-screen-test', 'keyboard-tester', 'speaker-cleaner', 'ai-privacy-scrubber'],
  },
  'dead-pixel-screen-test': {
    seoTitle: 'Dead Pixel Test, Backlight Bleed & Hz Checker – CardTara',
    seoDescription:
      'Check monitors, laptops & phones for dead or stuck pixels, IPS backlight bleed, gradient banding & live screen refresh rate (Hz) fullscreen.',
    h1: 'Dead Pixel, Screen Bleed & Hz Checker',
    shortDesc:
      'Inspect any monitor, laptop, or phone fullscreen for dead/stuck pixels, backlight bleed, uniformity, and live refresh rate (Hz).',
    about:
      'Buying a new gaming monitor, MacBook, Windows laptop, or smartphone? Checking the panel for manufacturing defects during your return window can save hundreds of dollars. CardTara’s Dead Pixel, Screen Bleed & Hz Checker transforms your browser into a clean, distraction-free fullscreen display diagnostic suite in one click.\n\nAlong with live panel telemetry—detected screen resolution, viewport dimensions, device pixel ratio (DPR), color depth, and an active requestAnimationFrame refresh rate (Hz) counter that detects 60Hz, 120Hz, 144Hz, or 240Hz output—you can launch pure fullscreen solid patterns in Red, Green, Blue, Pure White, Pure Black, 50% Uniformity Gray, and Smooth Banding Gradients.\n\nUse the Pure Black screen in a dim room to evaluate IPS glow or edge backlight bleed, cycle Pure Red/Green/Blue subpixel channels to spot stubborn dark dead pixels or bright stuck subpixels, and hide the floating HUD with H or a single click so nothing blocks corner inspection.',
    howToUse: [
      'Check your automatically detected resolution, DPR, color depth, and live measured refresh rate (Hz) on the dashboard.',
      'Wipe any surface dust gently off your monitor or phone glass so dust specks are not mistaken for dead pixels.',
      'Click Launch Fullscreen Screen Test or pick any test pattern card directly.',
      'Use Left/Right arrow keys, click the screen, or tap Next to cycle Black, White, Red, Green, Blue, Gray, and Gradient.',
      'Press H (or click Hide Controls) to inspect every edge and corner with zero on-screen UI.',
      'Press Esc anytime to return to the results checklist and inspection guide.',
    ],
    features: [
      'Live requestAnimationFrame refresh rate (Hz) estimator to verify 60Hz/120Hz/144Hz/240Hz display modes',
      'Instant system display specs: screen resolution, pixel ratio, and bit depth',
      '7 essential fullscreen diagnostic patterns: Pure Black, White, Red, Green, Blue, 50% Gray, Gradient',
      'One-key HUD hide mode (H) for unobstructed corner and edge pixel inspection',
      'Keyboard (← / → / H / Esc) and touch swipe/tap navigation across desktop & mobile',
      'Interactive inspection checklist for dead pixels, stuck subpixels, IPS glow, and banding',
    ],
    benefits: [
      'Helps verify brand-new monitors, TVs, and refurbished laptops before store return deadlines expire.',
      'Detects mismatched Windows/macOS refresh settings when a 144Hz display accidentally runs at 60Hz.',
      'Spot-checks backlight bleed and OLED uniformity cleanly without downloading proprietary test apps.',
      'Works across desktop monitors, ultrawides, MacBooks, tablets, and phones.',
    ],
    helpfulInfo:
      'A dead pixel usually remains completely black across White, Red, Green, and Blue screens, whereas a stuck subpixel stays lit in one primary color (e.g., green or red) on a Pure Black background. For accurate backlight bleed checks, dim your room lights and lower camera/ambient glare while viewing the Pure Black screen. Note that browsers report scaled CSS resolution times Device Pixel Ratio—on HiDPI Retina displays, physical panel resolution equals CSS width × DPR.',
    faqs: [
      {
        question: 'What is the difference between a dead pixel and a stuck pixel?',
        answer:
          'A dead pixel receives no power and appears as a tiny permanent black dot on White, Red, Green, and Blue screens. A stuck pixel stays locked on a color like red, green, or blue even on a Pure Black screen.',
      },
      {
        question: 'How does the live Refresh Rate (Hz) checker work?',
        answer:
          'It measures frame intervals over requestAnimationFrame directly in your browser to estimate whether your active display output is running at 60Hz, 120Hz, 144Hz, or higher.',
      },
      {
        question: 'Why does my 144Hz monitor show 60Hz here?',
        answer:
          'Check your OS display settings, browser hardware acceleration, or power-saving/battery mode—macOS Low Power mode or laptop battery profiles often cap refresh rates to 60Hz.',
      },
      {
        question: 'How do I test for backlight bleed or IPS glow?',
        answer:
          'Launch Fullscreen mode on the Pure Black pattern inside a dark room and hide the HUD controls (press H). Look for bright uneven patches leaking near the bezel edges.',
      },
      {
        question: 'Could a tiny dark spot just be dust?',
        answer:
          'Yes! Always wipe the screen gently with a dry microfiber cloth before testing. Real dead pixels remain sharp and never shift angle when you move your head.',
      },
      {
        question: 'Can this tool run on smartphones and tablets?',
        answer:
          'Yes. Tap any color pattern on iPhone, iPad, or Android browsers and tap to cycle patterns or exit.',
      },
    ],
    relatedSlugs: ['keyboard-tester', 'mic-webcam-tester', 'speaker-cleaner', 'car-speed-test'],
  },
  'keyboard-tester': {
    seoTitle: 'Online Keyboard Tester, NKRO Ghosting & Key Chatter – CardTara',
    seoDescription:
      'Test every keyboard key online, switch Windows/Mac layouts, check simultaneous NKRO anti-ghosting, and detect double-click key chatter.',
    h1: 'Keyboard Key & Ghosting Tester',
    shortDesc:
      'Test every key, switch Windows/Mac layouts, check simultaneous multi-key rollover (NKRO), and catch mechanical switch chatter.',
    about:
      'Whether you just spilled coffee near your laptop keyboard, bought a new mechanical keyboard, or notice double letters appearing while typing, CardTara’s Keyboard Key & Ghosting Tester verifies every physical switch instantly in your browser. As you press keys, each virtual keycap illuminates live while depressed and stays marked green once tested—making it effortless to spot dead keys across the entire ANSI layout.\n\nUnlike basic key checkers, this tool includes three hardware diagnostics in one clean workspace: a Windows vs. Mac keycap switcher (Ctrl/Win/Alt vs. Control/Option/Command), a simultaneous Anti-Ghosting / N-Key Rollover (NKRO) counter showing how many keys your keyboard registers at the exact same moment, and an automatic Key Chatter detector that flags mechanical switches firing duplicate keystrokes under 35 milliseconds.\n\nAn event inspector stream logs real JavaScript key names, hardware key codes (e.g., KeyA, Space, MetaLeft), and millisecond repeat gaps so gamers, typists, and repair technicians get precise hardware feedback with zero downloads.',
    howToUse: [
      'Choose Windows/PC or Mac keyboard labels using the layout toggle above the virtual keyboard.',
      'Press every key across the function row, numbers, letters, modifiers, and arrows; tested keys stay marked green.',
      'Hold multiple keys simultaneously (for example Q+W+E+R+Space) to test your keyboard’s NKRO anti-ghosting limit.',
      'Type rapidly on suspect keys to check the Key Chatter alert counter for switches double-typing under 35ms.',
      'Inspect the live event stream on the right for exact event.key, event.code, and timing details.',
      'Click Reset Test anytime to clear green marks and re-test another keyboard.',
    ],
    features: [
      'Full interactive QWERTY layout covering F1–F12, numbers, letters, modifiers, and arrow keys',
      'Windows / Mac keycap label toggle (Win/Alt vs Command/Option)',
      'Simultaneous multi-key press & Peak NKRO anti-ghosting counter',
      'Built-in <35ms mechanical switch Key Chatter (double-click) detector',
      'Live key event log displaying event.key, event.code, and millisecond interval',
      '100% private client-side testing—keystrokes stay in browser memory only',
    ],
    benefits: [
      'Quickly identifies unresponsive laptop keys after spills, dust buildup, or ribbon cable repairs.',
      'Verifies whether a gaming keyboard supports true 6-key or full N-key rollover (NKRO).',
      'Pinpoints faulty mechanical switches causing frustrating "ttyping" double letters before swapping switches.',
      'Requires zero software installation on school, office, or borrowed computers.',
    ],
    helpfulInfo:
      'Note that operating systems reserve certain global shortcuts at the OS level—for example, Fn keys on laptops are hardware-internal and do not emit browser events, PrintScreen/Cmd+Tab may trigger system actions, and macOS browsers may treat Meta/Command combinations specially. Hold multiple letter keys together to accurately measure N-Key Rollover inside the browser.',
    faqs: [
      {
        question: 'How do I test keyboard ghosting or N-Key Rollover (NKRO)?',
        answer:
          'Press and hold 6 or more keys simultaneously (like A, S, D, F, J, K, L, Space). Watch the Simultaneous Active & Peak NKRO counter to verify every key lights up without dropping inputs.',
      },
      {
        question: 'What is keyboard key chatter and how does this tool detect it?',
        answer:
          'Key chatter happens when a worn mechanical switch bounces electrically, registering two strokes from a single press. Any consecutive repeat under 35ms (excluding OS auto-repeat) increments the Chatter Flag counter.',
      },
      {
        question: 'Why does the Fn key not light up on my laptop?',
        answer:
          'On most laptops, the Fn key is handled internally by the keyboard firmware controller to alter F-keys and never sends an operating-system keycode to browsers.',
      },
      {
        question: 'Does this support Mac Command and Option keys?',
        answer:
          'Yes. Toggle the Mac layout switch at the top to view Control, Option (⌥), and Command (⌘) labels and test left/right modifier codes.',
      },
      {
        question: 'Are any keystrokes I press recorded or sent anywhere?',
        answer:
          'No. Key events are handled strictly in ephemeral React state inside your browser tab and disappear as soon as you reset or close the page.',
      },
      {
        question: 'Can I test an external Bluetooth or USB keyboard on my laptop?',
        answer:
          'Yes. Simply connect your USB or Bluetooth keyboard and type normally—the browser responds to whichever physical keyboard sends input.',
      },
    ],
    relatedSlugs: ['dead-pixel-screen-test', 'mic-webcam-tester', 'keyboard-symbols', 'car-speed-test'],
  },
  'word-puzzle-games': {
    seoTitle: 'Word Puzzle Games Online (Free) – Wordle, Quordle & Hangman – CardTara',
    seoDescription:
      'Play 5 free word puzzle games online: Wordle Unlimited, Dordle, Quordle, Hangman, and Word Scramble with local stats, daily challenges, hints, and sound effects.',
    h1: 'Word Puzzle Games Suite',
    shortDesc:
      'Play 5 premium word puzzle games including Wordle, Dordle, Quordle, Hangman, and Word Scramble with streaks and achievements.',
    about:
      'Challenge your vocabulary and puzzle-solving skills with the CardTara Word Puzzle Games suite—featuring 5 fully playable modern word games in one distraction-free interface: Wordle Unlimited, Dordle (2 words simultaneously), Quordle (4 words simultaneously), Hangman, and Word Scramble. Designed with a gorgeous dark gaming theme, smooth animations, sound effects, and zero server uploads, this suite runs 100% in your browser.\n\nEnjoy daily challenge modes, adjustable Easy, Medium, and Hard difficulty levels, hint systems, streaks, achievements, and an advanced statistics dashboard that tracks your win percentage, average guesses, and player level locally via LocalStorage.',
    howToUse: [
      'Select your favorite word puzzle game from the hub: Wordle, Dordle, Quordle, Hangman, or Word Scramble.',
      'Use the on-screen QWERTY keyboard or your physical keyboard to make guesses and solve the hidden words.',
      'Watch key color feedback update in real-time: Green for correct positions, Yellow for present letters, and Gray for absent letters.',
      'Track your current streak, XP, and unlockable badges in the Statistics and Achievements dashboard.',
      'Switch on Daily Challenge mode or Timed mode for extra competition.',
    ],
    features: [
      '5 fully playable games: Wordle Unlimited, Dordle, Quordle, Hangman, and Word Scramble',
      'Interactive physical keyboard and touch-friendly on-screen QWERTY keyboard with live color feedback',
      'Daily challenge mode with date-based seeded puzzles for all players',
      'Adjustable Easy, Medium, and Hard difficulty levels plus limited hint system',
      'Web Audio API sound effects toggle for chimes, correct keys, and error buzzes',
      'Comprehensive stats dashboard tracking wins, losses, win %, streaks, XP, and player level',
      '100% free browser gameplay with local LocalStorage persistence and shareable emoji grids',
    ],
    benefits: [
      'Provides endless replayability with unlimited puzzles and daily challenges across 5 distinct game modes.',
      'Sharpen vocabulary and spelling skills with zero ads, registrations, or paywalls.',
      'Saves your progress, statistics, and badges privately on your own device.',
    ],
    helpfulInfo:
      'All puzzles are validated locally against curated word dictionaries in your browser. Share your daily results with friends using the one-click emoji grid copier.',
    faqs: [
      {
        question: 'Are these word puzzle games free to play without an account?',
        answer: 'Yes! All 5 games are 100% free with unlimited plays and daily challenges, requiring no login or account.',
      },
      {
        question: 'How does the Daily Challenge mode work?',
        answer: 'Daily Challenge mode generates a synchronized daily puzzle based on the current calendar date so all players worldwide solve the same word each day.',
      },
      {
        question: 'Can I play using my physical keyboard?',
        answer: 'Yes, both physical keyboard typing and touch screen taps on the on-screen keyboard are fully supported.',
      },
    ],
    relatedSlugs: ['emojis', 'fancy-text', 'case-converter', 'gaming-nicknames'],
  },
  'digital-coloring-book': {
    seoTitle: 'Free Online Coloring Book (42 Pages & Photo Converter) – CardTara',
    seoDescription:
      'Color 42 free printable templates (animals, mandalas, space, kawaii) or convert photos to coloring pages. Features 120+ colors, watercolor brush, inside-lines lock & PDF.',
    h1: 'Digital Coloring Book – Free Online Coloring Studio',
    shortDesc:
      'Color 42 original printable templates or convert any uploaded photo into crisp black-and-white outlines with 120+ colors, pro brushes, and inside-lines protection.',
    about:
      'Create vibrant artwork right inside your browser with the CardTara Digital Coloring Book Studio—no accounts, downloads, or external uploads required. Start immediately with 42 original black-and-white vector coloring templates across Animals, Vehicles & Space, Fantasy, Nature, Mindfulness Mandalas, and Special & Kawaii themes, or upload your own JPG, PNG, or WEBP picture to transform photos into printable coloring pages locally on your device.\n\nColor freely using your mouse, stylus, or finger with Marker, Watercolor, Crayon, or Neon Glow brushes—and turn on Inside Lines Guard to automatically keep freehand strokes neatly inside shape borders. Switch on 2x/4x/8x Mandala Symmetry for mesmerizing radial art, pick colors anywhere with the Eyedropper, or use Tap Fill Paint Bucket to fill regions in one tap. Choose from 120+ curated swatches (including inclusive Skin & Portrait tones, Pastels, Nature, and Vibrant palettes) plus 10 paper backgrounds, save locally in IndexedDB, print A4 sheets, or export PNG, JPG, WebP, and A4 PDF files.',
    howToUse: [
      'Pick one of the 42 built-in coloring templates (Animals, Mandalas, Space Rocket, Kawaii Treats, Fantasy) OR click Upload Your Own Image to import a JPG, PNG, or WEBP photo.',
      'For uploaded photos, crop, rotate, resize, and fine-tune conversion style (Simple, Detailed, or Kids Coloring) with outline thickness and background cleanup sliders.',
      'Color with Tap Fill (Paint Bucket) in one click, or switch to Hand Brush (Marker, Watercolor, Crayon, or Neon Glow) with optional Stay-Inside-Lines Guard and 2x/4x/8x Mandala Symmetry.',
      'Browse the 120-swatch Color Studio (Vibrant, Pastel, Skin Tones, Nature, Pop & Ink), use the canvas Eyedropper or custom color wheel, and adjust paper tones or brush size.',
      'Save locally to My Saved Artwork (IndexedDB), open Print Sheet for A4 printing, share via Web Share, or download PNG, Transparent PNG, JPG, WebP, or printable A4 PDF.',
    ],
    features: [
      '42 original crawlable vector SVG templates across Animals, Vehicles & Space, Fantasy, Nature, Mindfulness Mandalas, and Kawaii Food',
      'Local browser-only Photo-to-Coloring-Page converter with Crop, Rotate, Simple/Detailed/Kids presets, and live before-and-after preview',
      'Smart Inside-Lines Guard: clips freehand mouse & touch brush strokes neatly inside shape outlines so color never spills accidentally',
      '4 artistic brush engines (Marker, Watercolor, Crayon, Neon Glow), 2x/4x/8x Mandala Symmetry drawing, Eraser, and instant Canvas Eyedropper',
      '120+ curated swatches organized across Vibrant, Pastel, Inclusive Skin Tones, Nature & Ocean, and Pop/Metallic palettes + 10 paper backgrounds',
      'High-resolution PNG (white or transparent), JPG, WebP, and client-side A4 Portrait/Landscape PDF downloads + native Print Sheet',
      'IndexedDB browser-local artwork storage with open, rename, and delete management plus keyboard shortcuts (B, F, E, I, Ctrl+Z/Y)',
    ],
    benefits: [
      '100% private browser processing: uploaded family photos and portraits never leave your device or touch any external server.',
      'Friendly for international users of all ages—from kids learning with Inside-Lines Guard and inclusive skin tones to adults unwinding with 8x Mandala Symmetry.',
      'Download or print crisp A4 coloring pages anytime with zero watermarks, zero sign-ups, and zero subscriptions.',
    ],
    helpfulInfo:
      'Turn on Inside Lines: ON in the toolbar whenever you want smooth finger or mouse coloring that never crosses borders, or try 8x Mandala Symmetry with the Neon Glow brush on Lotus Mandala for stunning glowing art. Saved projects remain stored privately inside your browser IndexedDB storage.',
    faqs: [
      {
        question: 'Are my uploaded photos sent to a server when converting to a coloring page?',
        answer:
          'No. All cropping, rotating, edge detection, line smoothing, coloring, and PDF generation run 100% locally in your browser using HTML5 Canvas. Your images never leave your device.',
      },
      {
        question: 'Can I color by hand using my mouse, finger, or stylus as well as tap-to-fill?',
        answer:
          'Yes! Switch anytime between Hand Brush (smooth mouse/touch drawing that stays underneath black outlines), Eraser, and Tap Fill Paint Bucket.',
      },
      {
        question: 'What image formats and file sizes can I upload?',
        answer:
          'You can upload JPG, JPEG, PNG, and WEBP images up to 15 MB from your desktop computer or mobile gallery.',
      },
      {
        question: 'How do I print or download my coloring page as a PDF?',
        answer:
          'Click Print in the editor toolbar to open the A4 Portrait/Landscape print sheet, or click Download to save a high-resolution PNG (white or transparent background), JPG, or printable A4 PDF.',
      },
      {
        question: 'Where is my saved coloring artwork stored?',
        answer:
          'Your saved coloring progress and custom outlines are stored privately inside your browser IndexedDB database under My Saved Artwork, where you can reopen, rename, or delete them anytime.',
      },
      {
        question: 'Why does a busy photo sometimes produce extra background lines?',
        answer:
          'Algorithmic browser edge detection traces contrast changes across the photo. Choose the Simple Coloring or Kids Coloring preset, crop closer to your subject, and raise Background Cleanup or Noise Reduction for cleaner coloring regions.',
      },
    ],
    relatedSlugs: ['greeting-card-maker', 'emojis', 'aesthetic-symbols', 'word-puzzle-games'],
  },
  'teacher-worksheet-maker': {
    seoTitle: 'Free Printable Worksheet Generator (Math, Tracing & Puzzles PDF) – CardTara',
    seoDescription:
      'Generate custom printable worksheets in A4 & US Letter PDF with answer keys: Math drills, analog clocks, custom name tracing, cursive, Hindi practice & word search.',
    h1: 'Teacher Print & Worksheet Studio – Free Printable Generator',
    shortDesc:
      'Create custom A4 & US Letter printable math sheets, dotted name tracing, cursive writing, Hindi अभ्यास, word search grids, kids sudoku, and mazes with answer keys.',
    about:
      'CardTara Teacher Print & Worksheet Studio empowers teachers, tutors, and homeschooling parents to design crisp, classroom-ready worksheets right inside the browser—with zero logins, zero watermarks, and instant answer keys.\n\nChoose from five specialized generators: Math Worksheets Pro (Addition, Subtraction, Multiplication, Division, Missing Numbers, Visual Fractions, Times Tables, and Analog Clock reading), Custom Name & Handwriting Tracing (4-line, 3-line, Cursive, Numbers, and Hindi Swar/Vyanjan dotted guides), English & Phonics Builders, Hindi Practice Sheets (स्वर, व्यंजन, मात्रा अभ्यास, शब्द मिलान, विलोम शब्द), and Printable Logic Puzzles (Word Search grids, 4×4/6×6 Kids Sudoku, solvable Mazes, and Number Pyramids). Switch seamlessly between A4 (Global) and US Letter paper sizes, customize your school or teacher header, preview answer keys live, and export single sheets or randomized 3-to-10-page multi-page PDF packs with matching answer keys.',
    howToUse: [
      'Pick a generator tab (Math, Name & Tracing, English & Vocab, Hindi Practice, or Puzzle Maker) or load one of the 12 starter templates.',
      'Adjust difficulty, question count, or type custom names, spelling words, or themed vocabulary lists.',
      'Select Global A4 or US Letter paper size, Portrait or Landscape orientation, border frame, and optional School/Teacher Name.',
      'Click Preview Answer Key to inspect solutions live, click Regenerate Set for fresh randomized numbers/grids, or Save to keep in your browser library.',
      'Click Print for clean border-free browser printing, PNG for a crisp sheet image, Download PDF, or build a 3–10 page randomized PDF homework packet in one click.',
    ],
    features: [
      'Math Worksheets Pro: Stacked or horizontal arithmetic, Missing Number algebra, Visual Fraction pies, Times Tables, and SVG Analog Clocks with instant Answer Keys',
      'Custom Name & Handwriting Tracing: Type any child name, words, cursive script, or Hindi Swar/Vyanjan onto 4-line, 3-line, or box-grid dotted practice sheets',
      'English & Vocabulary Builder: Missing Vowels, Word Scramble, Rhyming Match, Sight-Word Sentences, and custom teacher spelling lists',
      'Hindi Practice Worksheets (हिंदी कार्यपत्रक): स्वर, व्यंजन, मात्रा अभ्यास (अक्षर जोड़), शब्द मिलान, and विलोम शब्द with answer keys',
      'Printable Puzzle Studio: Auto-generated Word Search grids (space, animals, science, custom words), valid 4×4 & 6×6 Kids Sudoku, solvable DFS Mazes, and Number Pyramids',
      'Global A4 & US Letter Support (Portrait/Landscape) + Multi-Page Homework Packet PDF Exporter with optional Teacher Answer Keys',
      '100% private browser-local generation and localStorage Saved Library with zero watermarks or account prompts',
    ],
    benefits: [
      'Save hours of weekly lesson prep by generating fresh, randomized homework packets with matching answer keys in seconds.',
      'Built for international classrooms and homeschoolers: supports both A4 (India/Europe/Asia) and US Letter (North America) paper geometry cleanly.',
      'Works completely offline inside your browser—custom student names and class word lists never touch an external server.',
    ],
    helpfulInfo:
      'Use the Multi-Page Worksheet Pack builder at the bottom of the left controls to generate 3, 5, 8, or 10 distinct randomized practice pages plus matching Teacher Answer Keys inside a single downloadable PDF.',
    faqs: [
      {
        question: 'Can I create custom name tracing sheets for my child or students?',
        answer:
          'Yes! Open the Name & Tracing tab, select Custom Name / Words, type one or more student names, and choose 4-Line or 3-Line dotted ruling. Your custom printable tracing page updates live.',
      },
      {
        question: 'Does the generator create matching Teacher Answer Keys automatically?',
        answer:
          'Yes. Every Math, English, Hindi, and Puzzle worksheet (including Word Search highlights, Sudoku digits, and red Maze solution paths) includes a live Preview Answer Key toggle and optional Answer Key pages in PDF exports.',
      },
      {
        question: 'Are both A4 and US Letter paper sizes supported?',
        answer:
          'Yes. Switch anytime between A4 (global standard) and US Letter (North America), in both Portrait and Landscape orientations, inside Paper & Header Settings.',
      },
      {
        question: 'How does the Multi-Page Worksheet Pack PDF export work?',
        answer:
          'Select 3, 5, 8, or 10 pages in the Multi-Page Worksheet Pack panel and click Download Pack. The studio generates distinct randomized problem sets and appends their matching Answer Key pages into one clean PDF right in your browser.',
      },
      {
        question: 'Are student names or custom school headers uploaded to any server?',
        answer:
          'No. All worksheet generation, canvas rendering, localStorage saving, and PDF creation run 100% locally inside your web browser.',
      },
    ],
    relatedSlugs: ['digital-coloring-book', 'word-puzzle-games', 'case-converter', 'greeting-card-maker'],
  },
  'dragon-name-generator': {
    seoTitle: 'Dragon Name Generator – Free Fire, Ice, Shadow & Fantasy Names – CardTara',
    seoDescription:
      'Generate unique dragon names with elemental themes (Fire, Ice, Shadow, Storm, Ancient, Eastern), tone filters, meanings, and title epithets. 1-click copy, zero login.',
    h1: 'Dragon Name Generator',
    shortDesc:
      'Create epic dragon names with elemental roots, lore meanings, and royal titles for stories, D&D, and games.',
    about:
      'Whether you are naming an ancient wyrm for a Dungeons & Dragons campaign, writing a high-fantasy novel, or creating a fierce guild mascot, the CardTara Dragon Name Generator blends authentic phonetic roots with elemental lore to craft memorable names in seconds.\n\nFilter across six distinct lineages—Fire, Ice, Shadow, Storm, Ancient Valyrian-style, and Eastern Celestial—alongside Fierce, Noble, or Mystic tones. Toggle legendary title epithets on or off, generate up to 20 names at a time, save your favorites locally in your browser, or export the full list as a clean text file with zero sign-up.',
    howToUse: [
      'Choose an elemental lineage (Fire, Ice, Shadow, Storm, Ancient, Eastern, or All).',
      'Select your preferred tone (Fierce, Noble, or Mystic) and toggle Title Epithets on or off.',
      'Pick how many dragon names to generate at once (6 to 20) and click Generate Names.',
      'Click Copy next to any name or use Save .txt to export the entire batch.',
    ],
    features: [
      '6 elemental dragon lineages with custom phonetic prefix/suffix rules',
      'Pronounceable meanings and optional royal dragon epithets',
      'Batch generation (6, 8, 12, or 20 names) with 1-click Copy All & .txt export',
      '100% browser-side generation with zero database or registration required',
    ],
    benefits: [
      'Instant inspiration for fantasy authors, tabletop RPG Dungeon Masters, and gamers.',
      'Avoid repetitive AI clichés with curated linguistic root pairings.',
      'Save shortlisted dragon names privately inside your device Favorites.',
    ],
    helpfulInfo:
      'Turn off "Include Title Epithet" when you need short, punchy single-word dragon names for usernames or clan tags.',
    faqs: [
      {
        question: 'Can I use these generated dragon names in books or D&D games?',
        answer:
          'Yes! All dragon names generated on CardTara are free to use for novels, tabletop RPG campaigns, YouTube channels, and gaming profiles.',
      },
      {
        question: 'Does the generator show name meanings?',
        answer:
          'Yes. Every generated dragon name card displays its elemental origin, tone, and lore meaning.',
      },
      {
        question: 'Can I generate short single-word dragon names?',
        answer:
          'Yes—simply uncheck "Include Title Epithet" to display crisp single-word dragon names without titles.',
      },
    ],
    relatedSlugs: ['warriors-name-generator', 'horse-name-generator', 'gaming-nicknames', 'fancy-text'],
  },
  'random-state-generator': {
    seoTitle: 'Random US State Generator – Pick from All 50 States & Capitals – CardTara',
    seoDescription:
      'Pick random US states from all 50 states with Northeast, Midwest, South & West filters, state capitals, admission years, and No-Repeat Deck Mode.',
    h1: 'Random US State Generator',
    shortDesc:
      'Draw 1 to 10 random US states by region with state capitals, nicknames, admission years, and No-Repeat mode.',
    about:
      'CardTara’s Random US State Generator lets teachers, trivia hosts, road-trip planners, and geography students pick random states from an accurate 50-state directory in one click.\n\nFilter by US Census region (Northeast, Midwest, South, or West), draw 1 to 10 states at a time, and turn on No-Repeat Mode to cycle through all 50 states cleanly for classroom quizzes, sweepstakes, or 50-state challenges without duplicates.',
    howToUse: [
      'Pick All regions or filter to Northeast, Midwest, South, or West.',
      'Choose how many states to draw (1, 3, 5, or 10) and toggle No-Repeat Mode if needed.',
      'Click Pick Random State to reveal the state, 2-letter postal code, capital city, and admission year.',
      'Use Reset Pool anytime to shuffle all 50 states back into the deck.',
    ],
    features: [
      'Complete 50-state directory with 2-letter USPS codes, state capitals, and nicknames',
      'Region filters (Northeast, Midwest, South, West) for targeted quizzes',
      'Built-in No-Repeat Deck Mode tracking remaining states cleanly',
      '1-click Copy and browser-local Favorites support with zero login',
    ],
    benefits: [
      'Ideal for US geography quizzes, school flashcards, travel bucket lists, and drawing challenges.',
      'Zero duplicate draws during trivia rounds when No-Repeat Mode is active.',
      'Works fast offline on desktop and mobile classrooms.',
    ],
    helpfulInfo:
      'Use No-Repeat Mode with "Pick 1 State" during live classroom trivia so every student gets a unique state without repeats.',
    faqs: [
      {
        question: 'Are all 50 US states included?',
        answer:
          'Yes. All 50 states from Alabama to Wyoming are included with official capitals, USPS abbreviations, nicknames, and admission years.',
      },
      {
        question: 'How does No-Repeat Mode work?',
        answer:
          'No-Repeat Mode remembers which states you already drew in the current session and only resets once all states in the selected region are drawn or you click Reset Pool.',
      },
      {
        question: 'Can I pick states from just one US region?',
        answer:
          'Yes—tap Northeast, Midwest, South, or West to narrow your random draw to that region.',
      },
    ],
    relatedSlugs: ['random-object-generator', 'random-birthday-generator', 'teacher-worksheet-maker', 'random-celebrity-generator'],
  },
  'warriors-name-generator': {
    seoTitle: 'Warriors Name Generator – Clan Cats & Fantasy Warrior Names – CardTara',
    seoDescription:
      'Create authentic Warrior Cats clan names (ThunderClan, RiverClan, WindClan, ShadowClan, SkyClan) with -kit, -paw, -star ranks plus Fantasy RPG warrior names.',
    h1: 'Warriors Name Generator',
    shortDesc:
      'Generate Warrior Cats clan names (-kit, -paw, -star) across all five clans plus epic Fantasy RPG warrior names.',
    about:
      'Inspired by forest clan traditions and heroic RPG sagas, the CardTara Warriors Name Generator helps writers, roleplayers, and tabletop gamers invent authentic warrior names in a single click.\n\nChoose any of the five iconic clans—ThunderClan, RiverClan, WindClan, ShadowClan, or SkyClan—and select a rank (-kit, -paw apprentice, full warrior, or -star leader), or switch directly into Fantasy RPG mode for armored swordsmen and Norse-inspired heroes.',
    howToUse: [
      'Select a clan (ThunderClan, RiverClan, WindClan, ShadowClan, SkyClan) or Fantasy RPG mode.',
      'For clan cats, pick the character rank: Warrior, Apprentice (-paw), Kit (-kit), or Leader (-star).',
      'Select 6 to 16 names per batch and click Generate Warriors.',
      'Copy individual names, save favorites, or click Copy All for character sheets.',
    ],
    features: [
      'Clan-accurate nature prefixes paired with classic warrior suffixes',
      'Rank suffix switcher supporting -kit, -paw, standard warrior, and -star leader names',
      'Dedicated Fantasy RPG warrior mode for D&D, Elden Ring, and MMO characters',
      'Character trait prompts generated alongside each name for instant backstory hooks',
    ],
    benefits: [
      'Create entire clan rosters for fanfiction, Discord roleplay, and writing projects in seconds.',
      '100% browser-based—zero accounts, logins, or limits.',
    ],
    helpfulInfo:
      'Switch between ranks (-kit → -paw → Warrior → -star) to watch your character name evolve across story arcs.',
    faqs: [
      {
        question: 'How do clan ranks affect the generated name?',
        answer:
          'Choosing Kit appends -kit, Apprentice appends -paw, Leader appends -star, and Warrior pairs your clan prefix with traditional nature suffixes like -heart, -claw, or -pelt.',
      },
      {
        question: 'Does it work for D&D or Skyrim warrior characters too?',
        answer:
          'Yes! Click the Fantasy RPG tab to generate heroic first-and-epithet warrior names like Kaelen Ironshield or Astrid Dawnblade.',
      },
    ],
    relatedSlugs: ['dragon-name-generator', 'horse-name-generator', 'gaming-nicknames', 'discord-name-generator'],
  },
  'random-object-generator': {
    seoTitle: 'Random Object Generator – Pictionary, Drawing & Story Prompts – CardTara',
    seoDescription:
      'Pick random everyday, kitchen, tech, nature, drawing, and vintage objects with Easy/Medium/Hard difficulty filters for Pictionary, art warmups, and improv.',
    h1: 'Random Object Generator',
    shortDesc:
      'Generate random objects across Everyday, Pictionary, Kitchen, Tech, Nature, and Vintage categories with hints.',
    about:
      'Stuck on what to sketch next, running a Pictionary game night, or practicing improv storytelling? CardTara’s Random Object Generator draws from a hand-curated library of real physical objects across six clear categories.\n\nFilter by Easy, Medium, or Hard difficulty for classroom drawing games, pick 1 to 12 items at once, and read helpful descriptive hints—all running offline in your browser with zero setup.',
    howToUse: [
      'Filter by category (Everyday, Drawing & Pictionary, Kitchen & Food, Tech & Tools, Nature, or Quirky & Vintage).',
      'Choose Easy, Medium, or Hard difficulty and select how many objects to draw.',
      'Click Generate Objects to get fresh prompts, then Copy or Favorite your favorites.',
    ],
    features: [
      'Over 120 hand-picked visual objects with clues for sketching and charades',
      'Six practical categories plus Easy, Medium, and Hard difficulty toggles',
      'Draw 1, 3, 6, or 12 objects simultaneously with 1-click Copy All',
      'Clean mobile-ready cards running 100% offline in your browser',
    ],
    benefits: [
      'Great for Pictionary, charades, still-life drawing challenges, and creative writing warmups.',
      'Teachers can pick Easy everyday objects for ESL vocabulary or classroom games.',
    ],
    helpfulInfo:
      'Draw 3 objects at once as a "3-Item Story Challenge" where writers or improv actors must weave all three items into one scene.',
    faqs: [
      {
        question: 'Is this good for Pictionary and classroom drawing games?',
        answer:
          'Yes! Select the "Drawing & Pictionary" category and Easy or Medium difficulty for immediately recognizable visual objects.',
      },
      {
        question: 'Can I copy all generated objects at once?',
        answer:
          'Yes—click Copy All in the top toolbar to copy the whole list separated by commas.',
      },
    ],
    relatedSlugs: ['random-state-generator', 'random-celebrity-generator', 'word-puzzle-games', 'digital-coloring-book'],
  },
  'random-pokemon-generator': {
    seoTitle: 'Random Pokemon Generator – Gen 1–9 Team Randomizer & Type Filter – CardTara',
    seoDescription:
      'Generate random Pokemon species or a balanced 6-Pokemon party across Generations 1–9 filtered by Region, Element Type, and Rarity tier.',
    h1: 'Random Pokemon Generator',
    shortDesc:
      'Roll a single random creature or a full 6-slot team across Regions (Kanto–Paldea), Element Types, and Rarity tiers.',
    about:
      'Planning a fresh Nuzlocke run, randomized draft battle, drawing challenge, or casual trivia night? CardTara’s Random Pokemon Generator draws from an instant offline Pokédex roster spanning all nine core regions from Kanto through Paldea.\n\nFilter by specific Region, any Element Type (Fire, Water, Dragon, Fairy, Steel, etc.), and Rarity tier (Starter, Classic, Pseudo-Legendary, Legendary, or Mythical), then generate 1, 3, or a full 6-member party in one click.',
    howToUse: [
      'Filter by Region (All Regions, Kanto through Paldea), Element Type, or Rarity tier.',
      'Choose Single Pick (1), Trio (3), or Full Party (6).',
      'Click Generate Team to roll a fresh party showing Pokédex number, types, and Base Stat Total.',
      'Click Copy Team to copy all 6 slots to your clipboard cleanly.',
    ],
    features: [
      'Curated multi-generation species roster spanning Kanto, Johto, Hoenn, Sinnoh, Unova, Kalos, Alola, Galar & Paldea',
      'Region, Type, and Rarity filters (Starter, Pseudo-Legendary, Legendary, Mythical)',
      'Instant Base Stat Total (BST) and dual-type readout on clean fast cards',
      '1-click Copy Team and Favorites support with zero external image lag',
    ],
    benefits: [
      'Lightning-fast party randomization for fan challenges, art prompts, and tabletop RPGs.',
      'Zero copyrighted hotlinks or slow external APIs—works completely offline.',
    ],
    helpfulInfo:
      'CardTara is an independent fan utility tool and is not affiliated with Nintendo, Creatures, or Game Freak.',
    faqs: [
      {
        question: 'Can I generate a full 6-slot team at once?',
        answer:
          'Yes! Select "Full Party (6)" in Team Size and click Generate Team to build a complete 6-member roster.',
      },
      {
        question: 'Can I filter by Legendary or Starter only?',
        answer:
          'Yes—use the Tier / Rarity dropdown to narrow the pool to Starter, Classic, Pseudo-Legendary, Legendary, or Mythical species.',
      },
    ],
    relatedSlugs: ['dragon-name-generator', 'warriors-name-generator', 'gaming-nicknames', 'random-object-generator'],
  },
  'random-birthday-generator': {
    seoTitle: 'Random Birthday Generator – Date of Birth, Zodiac & Birthstone – CardTara',
    seoDescription:
      'Generate random birthdays and birth dates with custom year ranges, Gen Z/Millennial presets, ISO/US/UK formats, Western & Chinese Zodiac, and birthstone.',
    h1: 'Random Birthday Generator',
    shortDesc:
      'Generate random birth dates with custom year bounds, ISO/US/UK date formats, age, weekday, and zodiac signs.',
    about:
      'Need realistic character birthdays for novel profiles, QA test data, math statistics classrooms, or astrology icebreakers? CardTara’s Random Birthday Generator creates valid calendar dates (including accurate leap-year February 29 handling) between any Start Year and End Year.\n\nEach generated birthday automatically calculates the exact Day of the Week, current Age, Western Zodiac sign, Chinese Zodiac animal, monthly Birthstone, Season, and formatted ISO / US / UK strings ready to copy.',
    howToUse: [
      'Set your Start Year and End Year (or tap a quick Gen Z, Millennial, or Gen X preset).',
      'Optionally lock a specific Birth Month or leave it on Any Month.',
      'Select how many birthdays to generate (1 to 12) and click Generate Birthdays.',
      'Copy any individual birthday or click Copy All for batch lists.',
    ],
    features: [
      'Custom Start Year and End Year range with exact calendar day-count validation',
      'Automatic Western Zodiac, Chinese Zodiac animal, Birthstone, Weekday, and Season calculation',
      'Simultaneous display of Long Format, ISO (YYYY-MM-DD), US (MM/DD/YYYY), and UK (DD/MM/YYYY)',
      '100% browser-side generation with zero server tracking',
    ],
    benefits: [
      'Saves time for fiction writers building detailed OC character bios and RPG sheets.',
      'Gives software testers valid, properly formatted synthetic birth dates in seconds.',
    ],
    helpfulInfo:
      'Never use real personal dates when testing public software; generated random dates are strictly synthetic.',
    faqs: [
      {
        question: 'Does the generator handle leap years accurately?',
        answer:
          'Yes! Each month’s maximum day count is calculated for the exact generated year so invalid dates like February 30 never appear.',
      },
      {
        question: 'What date formats are shown?',
        answer:
          'Every card displays Long English format (e.g., March 14, 2001), ISO 8601 (YYYY-MM-DD), US (MM/DD/YYYY), and UK/India (DD/MM/YYYY).',
      },
    ],
    relatedSlugs: ['random-state-generator', 'random-celebrity-generator', 'discord-timestamp-generator', 'case-converter'],
  },
  'random-celebrity-generator': {
    seoTitle: 'Random Celebrity Generator – Famous Actors, Musicians & Athletes – CardTara',
    seoDescription:
      'Pick random global celebrities across Actors, Musicians, Athletes, Scientists, and Authors with Era filters and quick facts for charades & trivia.',
    h1: 'Random Celebrity Generator',
    shortDesc:
      'Draw random famous actors, musicians, athletes, scientists, and icons filtered by profession and historical era.',
    about:
      'Hosting celebrity charades, Heads Up, trivia night, or looking for an inspiring historical or pop-culture figure for a creative writing assignment? CardTara’s Random Celebrity Generator picks from a curated global roster of household names.\n\nFilter across Actors & Film, Musicians, Athletes, Science & Tech pioneers, and Authors & Icons, plus filter by Contemporary, Modern Classic, or Historical eras—with nationality and "Known For" context included on every card.',
    howToUse: [
      'Select a profession filter (All, Actors & Film, Musicians, Athletes, Science & Tech, or Authors & Icons).',
      'Pick an Era filter (Contemporary, Modern Classic, or Historical) and choose 1, 4, or 8 results.',
      'Click Generate Celebrity and copy or bookmark any result instantly.',
    ],
    features: [
      'Curated global roster spanning Hollywood, Bollywood, music, sports, science, and literature',
      'Profession and Era filters tailored for party games, trivia, and classroom prompts',
      'Clean factual "Known For" summary and nationality on every card',
      'Fast offline performance with zero external API keys or sign-ups',
    ],
    benefits: [
      'Instant prompts for charades, 20 Questions, trivia quizzes, and debate clubs.',
      'Clean AdSense-friendly card design that loads instantaneously on mobile data.',
    ],
    helpfulInfo:
      'Try drawing 1 Historical figure and 1 Contemporary artist together for creative "what if they met" classroom writing essays.',
    faqs: [
      {
        question: 'Can I filter only Athletes or Musicians?',
        answer:
          'Yes! Tap any profession tab—Actors & Film, Musicians, Athletes, Science & Tech, or Authors & Icons—to narrow the random draw.',
      },
      {
        question: 'Does this work for party games like Charades or Heads Up?',
        answer:
          'Yes. Set Quantity to "1 Person" and tap Generate Celebrity to pass quick, recognizable prompts around the room.',
      },
    ],
    relatedSlugs: ['random-object-generator', 'random-birthday-generator', 'random-state-generator', 'word-puzzle-games'],
  },
  'horse-name-generator': {
    seoTitle: 'Horse Name Generator – Racehorse, Western, Show & Pony Names – CardTara',
    seoDescription:
      'Generate unforgettable horse names across Racehorse, Western & Ranch, Show & Dressage, Cute Pony, and Fantasy Warhorse styles with coat suggestions.',
    h1: 'Horse Name Generator',
    shortDesc:
      'Generate authentic names for racehorses, ranch steeds, show jumpers, cute ponies, and fantasy warhorses.',
    about:
      'Naming a new barn arrival, a Star Stable or Red Dead Redemption mount, or a prized racehorse in a story? The CardTara Horse Name Generator provides carefully styled horse and pony names matched to five equestrian traditions.\n\nFilter by Racehorse (Thoroughbred track style), Western & Ranch, Show & Dressage, Cute Pony, or Fantasy & Warhorse—each paired with classic coat color suggestions such as Bay, Palomino, Dapple Gray, or Chestnut.',
    howToUse: [
      'Choose a naming style (All, Racehorse, Western & Ranch, Show & Dressage, Cute Pony, or Fantasy & Warhorse).',
      'Select 6, 8, or 12 names per batch and click Generate Horse Names.',
      'Click Copy next to your favorite name or save it to your local Favorites strip.',
    ],
    features: [
      'Five equestrian styles spanning real stables, tracks, and fantasy games',
      'Coat color suggestions (Bay, Chestnut, Dapple Gray, Palomino, Roan) paired with every name',
      'Batch selector (6, 8, or 12 names) with 1-click Copy and Copy All',
      'Works 100% offline in your browser with zero accounts',
    ],
    benefits: [
      'Find charming pony names, regal dressage titles, or rugged cowboy horse names in seconds.',
      'Ideal for equestrians, novelists, Star Stable, Red Dead Online, and Sims Horse Ranch players.',
    ],
    helpfulInfo:
      'Combine a Show & Dressage registered title with a short Cute Pony barn name—real show horses often use both.',
    faqs: [
      {
        question: 'Are these good for games like Red Dead Online and Star Stable?',
        answer:
          'Yes! Use Western & Ranch for rugged frontier mounts, or Cute Pony and Fantasy & Warhorse for Star Stable and fantasy RPG steeds.',
      },
      {
        question: 'Can I copy multiple horse names at once?',
        answer:
          'Yes—click Copy All to copy every generated horse name in the current list with one tap.',
      },
    ],
    relatedSlugs: ['dragon-name-generator', 'warriors-name-generator', 'gaming-nicknames', 'roblox-nickname-generator'],
  },
  'height-comparison': {
    seoTitle: 'Height Comparison Tool – Visual Chart (ft/in & cm) – CardTara',
    seoDescription:
      'Compare heights side by side visually in feet, inches, and cm. Add up to 8 people or objects, view exact height differences, and download crisp PNG charts free.',
    h1: 'Visual Height Comparison Chart',
    shortDesc:
      'Compare people, couples, family members, or everyday objects side-by-side in ft/in & cm with an instant scale chart.',
    about:
      'Whether you are comparing partner height differences, visualizing characters for a novel or webcomic, checking growth milestones for kids, or sizing furniture and doorframes, the CardTara Visual Height Comparison Chart renders accurate proportional silhouettes on a calibrated dual-unit scale.\n\nEnter heights seamlessly in either feet and inches (ft/in) or centimeters (cm)—every change updates live across the grid, calculates exact vertical differences down to 0.1 cm and 0.1 inches, and supports up to 8 silhouettes simultaneously.\n\nChoose standing male, female, youth, or reference objects like standard doorframes, basketball hoops, and sedans, switch highlight colors, reorder positions, and export a crisp watermark-free 1600×960 PNG comparison chart directly from your browser.',
    howToUse: [
      'Click any person card or Add Person to enter a custom name, silhouette style, and color.',
      'Enter height in ft/in or cm (or drag the live slider) to watch the scaled silhouette update immediately.',
      'Load quick presets like Average Couple, Family of 4, or NBA Star vs Average, then download a crisp PNG chart.',
    ],
    features: [
      'Simultaneous dual-unit calibrated grid displaying both feet/inches (ft/in) and centimeters (cm)',
      'Up to 8 customizable silhouettes side-by-side (Adult Male, Adult Female, Child/Youth, plus Reference Objects)',
      'Exact head-level marker lines, tallest-to-shortest difference calculator, and average group height readout',
      'Instant high-resolution PNG image export and 1-click text summary copy—100% browser private',
    ],
    benefits: [
      'Visualize couple height gaps (e.g., 5 ft 10 in vs 5 ft 4 in) instantly before photos or character design.',
      'Switch effortlessly between US Imperial (ft/in) and Metric (cm) without manual conversion math.',
      'Compare human heights directly against real-world benchmarks like a 6′8″ doorframe or 10 ft hoop.',
    ],
    helpfulInfo:
      'To quickly check classic couple height gaps or character lineups, load a quick preset or toggle the unit mode on any card between cm and ft/in without losing precision.',
    faqs: [
      {
        question: 'How accurate is the CardTara Visual Height Comparison Chart?',
        answer:
          'All silhouettes and ruler grid lines scale proportionally from 0 cm to the tallest selected item using exact 1 inch = 2.54 cm math, ensuring millimeter-accurate visual alignment across up to 8 entries.',
      },
      {
        question: 'Can I compare feet/inches and centimeters at the same time?',
        answer:
          'Yes! Each person can be edited in either ft/in or cm, while the live calibrated chart displays both imperial feet/inches and metric centimeters on opposite ruler axes simultaneously.',
      },
      {
        question: 'Can I save or download my height comparison chart as an image?',
        answer:
          'Yes—click Download PNG Chart to render and save a clean, high-resolution 1600×960 comparison graphic right inside your browser with zero sign-up or watermarks.',
      },
      {
        question: 'What are the most popular height comparisons people check?',
        answer:
          'Popular comparisons include 5′10″ vs 5′4″ couples, 6′0″ vs 5′2″, NBA players against average adults, parents with growing children, and fictional characters for writers and artists.',
      },
    ],
    relatedSlugs: ['case-converter', 'car-speed-test', 'teacher-worksheet-maker', 'greeting-card-maker'],
  },
  'bold-text-generator': {
    seoTitle: 'Bold Text Generator (Copy & Paste) – Italic, LinkedIn & IG',
    seoDescription:
      'Free bold & italic text generator to copy and paste on LinkedIn, Instagram, Facebook & WhatsApp. Includes Hindi, Urdu & Arabic bold modes, selective styling & PNG cards.',
    h1: 'Bold & Italic Text Generator (Copy & Paste)',
    shortDesc:
      'Generate clean Unicode bold, italic, bold italic, and multi-script text (English, Hindi, Urdu & Arabic) with live LinkedIn & Instagram previews, selective word styling, rich HTML copy, and HD PNG export.',
    about:
      'Whether you want to make a LinkedIn hook stand out before the 210-character "See more" fold, style a clean Instagram bio, highlight a WhatsApp announcement, or create crisp bold headlines in Hindi, Urdu, or Arabic, the CardTara Bold Text Generator gives you every working option in one fast, clutter-free workspace.\n\nUnlike basic Unicode converters or ad-heavy tools like older YayText clones, CardTara combines 29+ instant copy-and-paste styles with genuine power features people come back for daily: a Selective Word Styler that lets you bold or italicize only highlighted words inside a full post, an integrated Italic Text Generator and Bold Italic font family, live previews for LinkedIn posts, Instagram bios (150-char counter), WhatsApp chats, and X/Twitter (280-char counter), plus one-click Undo and plain-text reset.\n\nMost competitors silently fail when you type Devanagari (Hindi), Urdu, or Arabic because the Unicode standard only provides mathematical bold letters for English (A–Z, a–z) and digits (0–9). CardTara solves that honestly and practically: when our smart script detector spots Hindi, Urdu, or Arabic input, it unlocks working native options including WhatsApp/Telegram *bold* syntax, true font-weight:700 Rich HTML copy for Google Docs, Word, and Gmail, authentic Arabic/Urdu Kashida (ـ) elongation, editorial headline frames, and a watermark-free HD Bold Text PNG Card generator with full RTL rendering.',
    howToUse: [
      'Type or paste any text (English, Hindi, Urdu, or Arabic) into the main editor—or click a quick sample preset to test immediately.',
      'To style just one word or hook instead of the whole post, highlight that phrase in the editor and click Bold Sans, Bold Serif, Italic, Bold Italic, Underline, or Strikethrough.',
      'Filter the 29+ generated bold text font cards by Bold, Italic, Bold + Italic, Decorated, Hindi / Urdu / Arabic, or Platform Markup.',
      'Switch the Live Platform Preview between LinkedIn (210-char fold indicator), Instagram Bio (150-char limit), WhatsApp, and X to verify readability before posting.',
      'For Hindi, Urdu, or Arabic text where Unicode bold glyphs do not exist, copy the WhatsApp *bold* markup, press Rich Bold Copy for Docs/Word/Gmail, apply Kashida emphasis, or export a crisp PNG bold text image.',
      'Click Copy on any card—or save your go-to fonts to browser Favorites for instant one-click reuse anytime.',
    ],
    features: [
      '29+ copy-and-paste styles: Sans-Serif Bold, Serif Bold, Italic Text Generator, Bold Italic, Bold Cursive, Gothic Fraktur, Double-Struck, Underline, Strikethrough, and Dark Bubble badges',
      'Selective Word-Level Styler: highlight any single phrase inside a LinkedIn post or caption to bold or italicize only those words while keeping the rest readable',
      'True Hindi, Urdu & Arabic Bold Solutions: automatic script detection, native WhatsApp/Telegram *bold*, true Rich HTML bold copy (Docs/Word/Gmail), Kashida (ـ) elongation, and RTL-safe decorative frames',
      'Live Social Previews: real-time LinkedIn feed preview with 210-character "See more" fold line, Instagram Bio preview with 150-char counter, WhatsApp chat bubble, and X/Twitter counter',
      'HD Bold Text PNG Card Studio: download watermark-free, high-DPI text graphics supporting English, Hindi (Devanagari), Urdu & Arabic RTL fonts in Light, Dark, or Indigo themes',
      'Fast, private, ad-light YayText alternative with local Favorites, Undo/Reset, Copy All, .txt export, and zero sign-up',
    ],
    benefits: [
      'Boosts scroll-stopping readability on LinkedIn hooks, Instagram bios, Facebook captions, and YouTube comments without losing paragraph structure.',
      'Eliminates confusion around Hindi, Urdu, and Arabic bold text by giving real working alternatives (WhatsApp markup, Rich HTML copy, Kashida, and PNG export) in one place.',
      'Saves creators and marketers time by combining a bold text generator, italic text generator, fancy font previewer, and social mockup checker into a single screen.',
      'Runs 100% client-side in your browser so drafts, business announcements, and personal messages never leave your device.',
    ],
    helpfulInfo:
      'Tip for LinkedIn & Accessibility: Avoid converting an entire paragraph into Unicode bold text, because screen readers read mathematical bold letters individually and excessive styling hurts readability. Instead, highlight only your 4–8 word opening hook or key bullet labels using our Selective Word Styler. For Hindi (Devanagari), Urdu, and Arabic posts, use WhatsApp *bold* syntax, Rich HTML copy for emails/documents, Kashida (ـ) emphasis, or download an HD PNG bold card for Instagram Stories and LinkedIn carousels.',
    faqs: [
      {
        question: 'How do I copy and paste bold text on LinkedIn and Instagram?',
        answer:
          'Type your headline or caption into the editor, choose Bold (Sans-Serif) or Bold (Serif), click Copy, and paste it directly into your LinkedIn post or Instagram bio. Use the Selective Word Styler to bold only your hook so the rest of the post remains crisp and easy to read.',
      },
      {
        question: 'Why does Unicode bold text not change Hindi, Urdu, or Arabic letters?',
        answer:
          'The Unicode standard only defines mathematical bold and italic code points for English letters (A–Z, a–z) and digits (0–9). It does not include mathematical bold glyphs for Devanagari (Hindi), Urdu, or Arabic. CardTara automatically detects those scripts and offers working solutions: native WhatsApp/Telegram *bold*, true Rich HTML bold copy for Google Docs/Word/Gmail, authentic Arabic/Urdu Kashida (ـ) emphasis, decorative headline frames, and HD PNG graphic export.',
      },
      {
        question: 'Does this tool also work as an italic text generator and bold italic font maker?',
        answer:
          'Yes! Switch to the Italic or Bold + Italic tabs to generate Serif Italic, Sans-Serif Italic, Serif Bold Italic, Sans-Serif Bold Italic, Bold Cursive, and native WhatsApp/Markdown _italic_ syntax.',
      },
      {
        question: 'How is CardTara different from YayText or basic font generators?',
        answer:
          'CardTara gives you instant YayText-style Unicode bold and italic fonts with zero clutter, plus selective word-by-word styling, live LinkedIn 210-char fold and Instagram 150-char bio previews, multi-script Hindi/Urdu/Arabic bold tools, Rich HTML copy, and an HD PNG text card exporter—all 100% free in your browser.',
      },
      {
        question: 'Should I bold my entire LinkedIn post or only key phrases?',
        answer:
          'Only bold short hooks, section headers, or 2–5 key words. Full paragraphs in mathematical bold characters are harder to scan on mobile, break search indexing on some apps, and are less accessible for screen-reader users.',
      },
    ],
    relatedSlugs: ['fancy-text', 'linkedin-x-formatter', 'instagram-bio-maker', 'case-converter'],
  },
};

// Localized overrides for key headings & SEO metadata in Hindi, Spanish, Portuguese, and Indonesian
const LOCALIZED_META: Partial<
  Record<
    Exclude<Language, 'en'>,
    Partial<Record<ToolSlug, { seoTitle: string; seoDescription: string; h1: string; shortDesc: string }>>
  >
> = {
  hi: {
    'heart-symbols': {
      seoTitle: 'मुफ्त हार्ट सिंबल कॉपी और पेस्ट – CardTara',
      seoDescription: 'लाल, गुलाबी, सफेद, काले, टूटे और एस्थेटिक हार्ट सिंबल एक क्लिक में कॉपी करें। अर्थ और कॉम्बिनेशन देखें।',
      h1: 'हार्ट सिंबल कॉपी और पेस्ट',
      shortDesc: 'रंगीन दिल, आउटलाइन सिंबल, सजावटी हार्ट और कॉम्बिनेशन एक क्लिक में कॉपी करें।',
    },
    emojis: {
      seoTitle: 'मुफ्त इमोजी कॉपी और पेस्ट 😊 खोजें और 1-क्लिक कॉपी करें – CardTara',
      seoDescription: '14 श्रेणियों में यूनिकोड कोड, अर्थ और कीवर्ड के साथ मुफ्त इमोजी खोजें और 1 क्लिक में कॉपी करें।',
      h1: 'इमोजी एक्सप्लोरर और पिकर',
      shortDesc: 'नाम, मूड या यूनिकोड से इमोजी खोजें और एक क्लिक में कॉपी करें।',
    },
    'aesthetic-symbols': {
      seoTitle: 'मुफ्त एस्थेटिक सिंबल कॉपी और पेस्ट ✧ ✿ – CardTara',
      seoDescription: 'बायो, यूजरनेम और नोट्स के लिए सुंदर तारे, चांद, फूल, स्पार्कल और डिवाइडर सिंबल 1 क्लिक में कॉपी करें।',
      h1: 'एस्थेटिक सिंबल और डिवाइडर',
      shortDesc: 'बायो और कैप्शन के लिए सुंदर तारे, फूल, स्पार्कल और लाइन डिवाइडर।',
    },
    'fancy-text': {
      seoTitle: 'मुफ्त फैंसी टेक्स्ट जेनरेटर – 25+ स्टाइलिश यूनिकोड फ़ॉन्ट',
      seoDescription: 'सामान्य टेक्स्ट को तुरंत 25+ स्टाइलिश यूनिकोड फ़ॉन्ट (बोल्ड, कर्सिव, स्मॉल कैप्स) में बदलें और कॉपी करें।',
      h1: 'फैंसी टेक्स्ट जेनरेटर',
      shortDesc: 'अपना टेक्स्ट लिखें और 25 स्टाइलिश यूनिकोड फ़ॉन्ट तुरंत कॉपी करें।',
    },
    'gaming-nicknames': {
      seoTitle: 'मुफ्त गेमिंग निकनेम जेनरेटर – Free Fire, BGMI व PUBG नाम',
      seoDescription: 'Free Fire, PUBG, BGMI, Roblox, Minecraft और Valorant के लिए कस्टम स्टाइलिश गेमिंग नाम बनाएं और कॉपी करें।',
      h1: 'गेमिंग निकनेम जेनरेटर',
      shortDesc: 'Free Fire, BGMI, PUBG और अन्य गेम्स के लिए अनोखे गेमिंग नाम बनाएं।',
    },
    kaomoji: {
      seoTitle: 'मुफ्त काओमोजी कॉपी और पेस्ट (づ｡◕‿‿◕｡)づ जापानी इमोटिकॉन',
      seoDescription: 'खुशी, प्यार, गले लगाने, जानवर और शृग सहित 15 मूड श्रेणियों में जापानी काओमोजी 1 क्लिक में कॉपी करें।',
      h1: 'काओमोजी जापानी इमोटिकॉन',
      shortDesc: 'हर मूड के लिए क्लासिक और क्यूट जापानी टेक्स्ट फेस एक क्लिक में कॉपी करें।',
    },
    'invisible-text': {
      seoTitle: 'मुफ्त इनविजिबल टेक्स्ट जेनरेटर – खाली स्पेस कॉपी करें',
      seoDescription: 'सही कैरेक्टर काउंट के साथ खाली यूनिकोड टेक्स्ट (U+3164, U+2800) बनाएं और फ्री फायर या बायो में कॉपी करें।',
      h1: 'इनविजिबल और ब्लैंक टेक्स्ट जेनरेटर',
      shortDesc: 'साफ स्पेसिंग और बायो फॉर्मेटिंग के लिए खाली यूनिकोड कैरेक्टर कॉपी करें।',
    },
    'arrows-signs': {
      seoTitle: 'मुफ्त तीर और चिह्न कॉपी पेस्ट ➔ ✓ – CardTara',
      seoDescription: 'दाएं, बाएं, घुमावदार और सजावटी तीर, चेक मार्क और संकेत एक क्लिक में कॉपी करें।',
      h1: 'तीर और संकेत कॉपी और पेस्ट',
      shortDesc: 'दस्तावेजों और कैप्शन के लिए साफ तीर, चेक मार्क और प्रतीक।',
    },
    'unicode-symbols': {
      seoTitle: 'मुफ्त यूनिकोड सिंबल एक्सप्लोरर व HTML एंटिटी कॉपी टूल',
      seoDescription: 'गणित, मुद्रा, तकनीकी, राशि, शतरंज और संगीत के यूनिकोड चिह्न कोड पॉइंट और HTML एंटिटी के साथ कॉपी करें।',
      h1: 'यूनिकोड सिंबल एक्सप्लोरर',
      shortDesc: 'कोड पॉइंट और HTML एंटिटी के साथ सैकड़ों यूनिकोड चिह्न खोजें और कॉपी करें।',
    },
    'instagram-bio-maker': {
      seoTitle: 'मुफ्त इंस्टाग्राम बायो मेकर – स्टाइलिश बायो और फ़ॉन्ट',
      seoDescription: '13 टेम्पलेट, 150-कैरेक्टर लाइव प्रीव्यू, फैंसी टेक्स्ट और डिवाइडर के साथ इंस्टाग्राम बायो बनाएं और कॉपी करें।',
      h1: 'इंस्टाग्राम बायो मेकर',
      shortDesc: 'टेम्पलेट, लाइव प्रोफ़ाइल प्रीव्यू और स्टाइलिश फ़ॉन्ट के साथ आकर्षक बायो तैयार करें।',
    },
    'discord-name-generator': {
      seoTitle: 'मुफ्त डिस्कॉर्ड नेम जेनरेटर – स्टाइलिश यूजरनेम आइडियाज',
      seoDescription: 'यूनिकोड फ़ॉन्ट और सिंबल कॉम्बिनेशन के साथ कूल डिस्कॉर्ड डिस्प्ले नेम और निकनेम बनाएं।',
      h1: 'डिस्कॉर्ड नेम जेनरेटर',
      shortDesc: 'डिस्कॉर्ड सर्वर और प्रोफ़ाइल के लिए स्टाइलिश डिस्प्ले नेम बनाएं।',
    },
    'roblox-nickname-generator': {
      seoTitle: 'मुफ्त रोब्लॉक्स निकनेम जेनरेटर – कूल डिस्प्ले नेम आइडियाज',
      seoDescription: 'रोब्लॉक्स के नियमों के अनुसार क्यूट, कूल, फनी और शॉर्ट डिस्प्ले नेम आइडियाज तुरंत बनाएं।',
      h1: 'रोब्लॉक्स निकनेम जेनरेटर',
      shortDesc: 'रोब्लॉक्स की कैरेक्टर सीमा के भीतर यादगार और क्रिएटिव नाम खोजें।',
    },
    'car-speed-test': {
      seoTitle: 'वर्चुअल कार स्पीड टेस्ट – स्पीडोमीटर सिम्युलेटर',
      seoDescription: 'केवल मनोरंजन के लिए ब्राउज़र आधारित वर्चुअल स्पीडोमीटर सिम्युलेटर, KM/H और MPH स्विच व रिएक्शन टेस्ट।',
      h1: 'वर्चुअल कार स्पीड टेस्ट सिम्युलेटर',
      shortDesc: 'ब्राउज़र में वर्चुअल स्पीडोमीटर और 0–100 चैलेंज आज़माएं। केवल मनोरंजन सिम्युलेशन।',
    },
    'keyboard-symbols': {
      seoTitle: 'एम डैश (—), डिग्री (°), ट्रेडमार्क (™) और करेंसी सिंबल कॉपी पेस्ट – CardTara',
      seoDescription: 'एम डैश (—), एन डैश (–), डिग्री (°), ट्रेडमार्क (™ ® ©), पाउंड (£), यूरो (€) और भिन्न एक क्लिक में कॉपी करें।',
      h1: 'एम डैश, डिग्री, ट्रेडमार्क और करेंसी सिंबल',
      shortDesc: 'एम डैश (—), डिग्री (°), कॉपीराइट (© ™ ®), करेंसी (£ € ₹) और HTML एंटिटी एक क्लिक में कॉपी करें।',
    },
    'case-converter': {
      seoTitle: 'टेक्स्ट केस कन्वर्टर और स्पेस क्लीनर – UPPERCASE, Title Case, Sentence Case',
      seoDescription: 'टेक्स्ट को Sentence case, Title Case, UPPERCASE, lowercase में बदलें और अतिरिक्त स्पेस या लाइन ब्रेक हटाएं।',
      h1: 'टेक्स्ट केस कन्वर्टर और स्पेस क्लीनर',
      shortDesc: 'अपरकेस, लोअरकेस, टाइटल केस बदलें, अतिरिक्त स्पेस साफ करें और लाइव शब्द गिनती देखें।',
    },
    'greeting-card-maker': {
      seoTitle: 'मुफ्त ऑनलाइन ग्रीटिंग और सरप्राइज कार्ड मेकर (2027, जन्मदिन, दिवाली) – CardTara',
      seoDescription:
        'नया साल 2027, जन्मदिन, ब्लैक फ्राइडे, दिवाली और क्रिसमस के लिए एनिमेटेड ग्रीटिंग कार्ड मुफ्त बनाएं। शेयर करने योग्य लिंक और PNG डाउनलोड।',
      h1: 'ग्रीटिंग और सरप्राइज कार्ड मेकर',
      shortDesc:
        'नया साल 2027, जन्मदिन, दिवाली, क्रिसमस और VIP ऑफ़र के लिए एनिमेटेड लिफाफा कार्ड, 100+ विशेज और 1080×1350 PNG कार्ड बनाएं।',
    },
    'speaker-cleaner': {
      seoTitle: 'मुफ्त स्पीकर क्लीनर 🔊 फोन स्पीकर से पानी और धूल निकालें (165Hz) – CardTara',
      seoDescription:
        'मोबाइल स्पीकर में पानी चला गया या आवाज धीमी हो गई? 165Hz ध्वनि तरंगों से तुरंत पानी बाहर निकालें और धूल साफ करें। 100% मुफ्त ऑनलाइन टूल।',
      h1: 'स्पीकर क्लीनर और वाटर इजेक्टर',
      shortDesc:
        '165Hz ध्वनि तरंगों, डीप बास और स्टीरियो साउंड टेस्ट से फोन स्पीकर से पानी और धूल बाहर निकालें।',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'मुफ्त AI प्रॉम्प्ट प्राइवेसी स्क्रबर और PII रिडैक्टर – CardTara',
      seoDescription:
        'ChatGPT या Claude में पेस्ट करने से पहले ईमेल, फोन नंबर, कार्ड, IP और API कुंजी 100% ऑफलाइन छिपाएं और टेक्स्ट साफ करें।',
      h1: 'AI प्रॉम्प्ट और टेक्स्ट प्राइवेसी स्क्रबर',
      shortDesc:
        'ChatGPT/Claude के लिए संवेदनशील ईमेल, फोन, कार्ड, SSN, IP और API कुंजी ब्राउज़र में ही सुरक्षित मास्क करें।',
    },
    'discord-timestamp-generator': {
      seoTitle: 'मुफ्त डिस्कॉर्ड टाइमस्टैम्प और काउंटडाउन जेनरेटर – CardTara',
      seoDescription:
        'EST, PST, GMT या लोकल समय को तुरंत लाइव <t:unix:R> डिस्कॉर्ड काउंटडाउन और स्पॉइलर अनाउंसमेंट में बदलें।',
      h1: 'डिस्कॉर्ड टाइमस्टैम्प और मैसेज बिल्डर',
      shortDesc:
        'किसी भी समय और टाइमज़ोन को लाइव <t:unix:R> डिस्कॉर्ड काउंटडाउन और स्पॉइलर संदेश में बदलें।',
    },
    'linkedin-x-formatter': {
      seoTitle: 'मुफ्त LinkedIn और X पोस्ट फॉर्मेटर व See More प्रीव्यू – CardTara',
      seoDescription:
        'LinkedIn और X पोस्ट को बोल्ड-इटैलिक करें, खाली लाइन सुरक्षित रखें और 210-अक्षर See More प्रीव्यू लाइव देखें।',
      h1: 'LinkedIn और X पोस्ट फॉर्मेटर',
      shortDesc:
        'चुनिंदा शब्दों को बोल्ड/इटैलिक करें, खाली लाइनें बचाएं और LinkedIn का 210-अक्षर See More फोल्ड देखें।',
    },
    'email-signature-generator': {
      seoTitle: 'मुफ्त ईमेल सिग्नेचर जेनरेटर (बिना वॉटरमार्क) – CardTara',
      seoDescription:
        'Gmail, Outlook और Apple Mail के लिए बिना किसी वॉटरमार्क के साफ HTML ईमेल सिग्नेचर 1 क्लिक में बनाएं और कॉपी करें।',
      h1: 'मुफ्त ईमेल सिग्नेचर मेकर (No Watermark)',
      shortDesc:
        'Gmail, Outlook और Apple Mail के लिए बिना वॉटरमार्क वाला रिच HTML ईमेल सिग्नेचर तुरंत तैयार करें।',
    },
    'mic-webcam-tester': {
      seoTitle: 'ऑनलाइन माइक और वेबकैम टेस्टर (Zoom व Meet चेक) – CardTara',
      seoDescription:
        'मीटिंग से पहले ब्राउज़र में वेबकैम रेज़ोल्यूशन, लाइव माइक dB मीटर और 6-सेकंड वॉइस प्लेबैक टेस्ट करें। 100% प्राइवेट।',
      h1: 'प्री-कॉल माइक और वेबकैम टेस्टर',
      shortDesc:
        'ज़ूम या मीट कॉल से पहले कैमरा फ्रेमिंग, लाइव माइक dB लेवल और 6 सेकंड वॉइस रिकॉर्डिंग चेक करें।',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'डेड पिक्सल स्क्रीन टेस्ट, बैकलाइट ब्लीड और Hz चेकर – CardTara',
      seoDescription:
        'फुलस्क्रीन RGB पैटर्न से डेड पिक्सल, स्टक पिक्सल, बैकलाइट ब्लीड और लाइव मॉनिटर रिफ्रेश रेट (Hz) मुफ्त जांचें।',
      h1: 'डेड पिक्सल, स्क्रीन ब्लीड और Hz चेकर',
      shortDesc:
        'मॉनिटर, लैपटॉप और फोन स्क्रीन पर डेड पिक्सल, IPS ग्लो, बैकलाइट ब्लीड और लाइव Hz जांचें।',
    },
    'keyboard-tester': {
      seoTitle: 'ऑनलाइन कीबोर्ड टेस्टर, NKRO घोस्टिंग और की चैटर चेक – CardTara',
      seoDescription:
        'ब्राउज़र में हर की टेस्ट करें, Windows/Mac लेआउट बदलें, NKRO एंटी-घोस्टिंग और डबल-क्लिक की चैटर जांचें।',
      h1: 'कीबोर्ड की और घोस्टिंग टेस्टर',
      shortDesc:
        'हर बटन टेस्ट करें, Windows/Mac लेआउट स्विच करें, NKRO और मैकेनिकल की चैटर चेक करें।',
    },
    'digital-coloring-book': {
      seoTitle: 'ऑनलाइन कलरिंग बुक – फोटो से कलरिंग पेज बनाएं (फ्री) – CardTara',
      seoDescription:
        '24 रेडी टेम्पलेट्स या अपनी फोटो अपलोड करके ब्राउज़र में कलरिंग पेज बनाएं। हाथ और माउस से कलर करें, प्रिंट करें और PNG/PDF डाउनलोड करें।',
      h1: 'डिजिटल कलरिंग बुक – मुफ्त ऑनलाइन कलरिंग स्टूडियो',
      shortDesc:
        '24 टेम्पलेट्स रंगें या अपनी फोटो को कलरिंग पेज में बदलें। माउस और टच ब्रश से कलर करें और PDF/PNG डाउनलोड करें।',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'मुफ्त वर्कशीट जनरेटर – गणित, हिंदी, नाम ट्रेसिंग और पज़ल PDF – CardTara',
      seoDescription:
        'शिक्षकों और अभिभावकों के लिए A4/Letter प्रिंटेबल वर्कशीट: गणित, घड़ी, कस्टम नाम ट्रेसिंग, हिंदी मात्रा अभ्यास, वर्ड सर्च और सुडोकू उत्तर कुंजी सहित डाउनलोड करें।',
      h1: 'टीचर प्रिंट और वर्कशीट स्टूडियो – मुफ्त वर्कशीट मेकर',
      shortDesc:
        'गणित, बच्चों के नाम ट्रेसिंग, हिंदी स्वर-मात्रा अभ्यास और वर्ड सर्च/मेज़ की प्रिंटेबल A4 PDF वर्कशीट बनाएं।',
    },
    'word-puzzle-games': {
      seoTitle: 'मुफ्त वर्ड पज़ल गेम्स – Wordle, Quordle, क्रॉसवर्ड और हैंगमैन – CardTara',
      seoDescription:
        'बिना लॉगिन के ब्राउज़र में असीमित Wordle, Quordle, वर्ड सर्च, क्रॉसवर्ड और हैंगमैन खेलें। डेली चैलेंज और प्रैक्टिस मोड के साथ मुफ्त।',
      h1: 'वर्ड पज़ल गेम्स स्टूडियो (Wordle, क्रॉसवर्ड व हैंगमैन)',
      shortDesc:
        'बिना सीमा के Wordle, Quordle, वर्ड सर्च, हैंगमैन और क्रॉसवर्ड सीधे ब्राउज़र में खेलें।',
    },
    'dragon-name-generator': {
      seoTitle: 'मुफ्त ड्रैगन नेम जेनरेटर – Fire, Ice और फैंटेसी नाम – CardTara',
      seoDescription: 'कहानियों, RPG और गेम्स के लिए फायर, आइस, शैडो और स्टॉर्म थीम वाले अनोखे ड्रैगन नाम व अर्थ बनाएं।',
      h1: 'ड्रैगन नेम जेनरेटर',
      shortDesc: 'फायर, आइस, शैडो और प्राचीन थीम के साथ शक्तिशाली ड्रैगन नाम और उनके अर्थ सेकंडों में बनाएं।',
    },
    'random-state-generator': {
      seoTitle: 'रैंडम यूएस स्टेट जेनरेटर – सभी 50 अमेरिकी राज्य व राजधानियाँ – CardTara',
      seoDescription: 'सभी 50 अमेरिकी राज्यों में से रीजन फ़िल्टर, राजधानी, कोड और नो-रिपीट मोड के साथ रैंडम राज्य चुनें।',
      h1: 'रैंडम यूएस स्टेट जेनरेटर',
      shortDesc: 'रीजन फ़िल्टर, राजधानी और नो-रिपीट मोड के साथ 50 अमेरिकी राज्यों में से तुरंत रैंडम चुनें।',
    },
    'warriors-name-generator': {
      seoTitle: 'वॉरियर्स नेम जेनरेटर – क्लैन और फैंटेसी योद्धा नाम – CardTara',
      seoDescription: 'ThunderClan, RiverClan, WindClan व ShadowClan (-kit, -paw, -star) और RPG योद्धाओं के नाम बनाएं।',
      h1: 'वॉरियर्स नेम जेनरेटर',
      shortDesc: 'पांचों क्लैन रैंकों और फैंटेसी RPG योद्धाओं के लिए तुरंत कस्टम नाम तैयार करें।',
    },
    'random-object-generator': {
      seoTitle: 'रैंडम ऑब्जेक्ट जेनरेटर – ड्राइंग, पिक्शनरी और प्रॉम्प्ट – CardTara',
      seoDescription: 'ड्राइंग, पिक्शनरी और क्रिएटिव राइटिंग के लिए रोज़मर्रा, किचन, टेक और नेचर ऑब्जेक्ट चुनें।',
      h1: 'रैंडम ऑब्जेक्ट जेनरेटर',
      shortDesc: 'ड्राइंग और क्लास गेम्स के लिए कठिनाई स्तर और श्रेणी के साथ रैंडम वस्तुएँ चुनें।',
    },
    'random-pokemon-generator': {
      seoTitle: 'रैंडम पोकेमॉन जेनरेटर – Gen 1–9 टीम बिल्डर और फ़िल्टर – CardTara',
      seoDescription: 'रीजन, टाइप और रेयरिटी के आधार पर रैंडम पोकेमॉन या 6-स्लॉट टीम एक क्लिक में बनाएं।',
      h1: 'रैंडम पोकेमॉन जेनरेटर',
      shortDesc: 'रीजन, एलिमेंट टाइप और रेयरिटी के अनुसार 1 से 6 पोकेमॉन टीम तुरंत तैयार करें।',
    },
    'random-birthday-generator': {
      seoTitle: 'रैंडम बर्थडे जेनरेटर – जन्मतिथि, राशि और बर्थस्टोन – CardTara',
      seoDescription: 'कस्टम वर्ष सीमा, ISO/US/UK फॉर्मेट, उम्र, राशि और बर्थस्टोन के साथ रैंडम जन्मतिथि बनाएं।',
      h1: 'रैंडम बर्थडे जेनरेटर',
      shortDesc: 'उम्र, दिन, राशि और बर्थस्टोन की पूरी जानकारी के साथ रैंडम जन्मतिथि जनरेट करें।',
    },
    'random-celebrity-generator': {
      seoTitle: 'रैंडम सेलिब्रिटी जेनरेटर – एक्टर, सिंगर, खिलाड़ी और वैज्ञानिक – CardTara',
      seoDescription: 'पेशे और युग के अनुसार प्रसिद्ध कलाकार, गायक, खिलाड़ी और वैज्ञानिकों को रैंडम चुनें।',
      h1: 'रैंडम सेलिब्रिटी जेनरेटर',
      shortDesc: 'शराड्स और क्विज़ के लिए पेशे और दौर के अनुसार प्रसिद्ध हस्तियों को रैंडम चुनें।',
    },
    'horse-name-generator': {
      seoTitle: 'हॉर्स नेम जेनरेटर – रेसहॉर्स, वेस्टर्न, शो और पोनी नाम – CardTara',
      seoDescription: 'रेसहॉर्स, वेस्टर्न रैंच, शो ड्रेसाज, क्यूट पोनी और फैंटेसी घोड़ों के नाम व कोट सुझाव पाएं।',
      h1: 'हॉर्स नेम जेनरेटर',
      shortDesc: 'रेसहॉर्स, वेस्टर्न, क्यूट पोनी और फैंटेसी घोड़ों के लिए सैकड़ों यादगार नाम बनाएं।',
    },
    'height-comparison': {
      seoTitle: 'हाइट कंपैरिजन टूल – लंबाई तुलना चार्ट (फीट, इंच और सेमी) – CardTara',
      seoDescription: 'दो या 8 लोगों की लंबाई फीट, इंच और सेंटीमीटर में साथ रखकर तुलना करें। लाइव स्केल चार्ट और PNG डाउनलोड करें।',
      h1: 'विजुअल हाइट कंपैरिजन चार्ट',
      shortDesc: 'फीट/इंच और सेमी स्केल पर 8 लोगों या वस्तुओं की लंबाई का सटीक अंतर देखें और PNG चार्ट डाउनलोड करें।',
    },
    'bold-text-generator': {
      seoTitle: 'बोल्ड टेक्स्ट जेनरेटर (Copy & Paste) – हिंदी, उर्दू, अरबी व इटैलिक',
      seoDescription: 'मुफ्त बोल्ड और इटैलिक टेक्स्ट जेनरेटर। LinkedIn, Instagram और WhatsApp के लिए कॉपी-पेस्ट करें—हिंदी बोल्ड PNG, *WhatsApp बोल्ड* और Rich HTML सपोर्ट सहित।',
      h1: 'बोल्ड और इटैलिक टेक्स्ट जेनरेटर (Copy & Paste)',
      shortDesc: 'इंग्लिश Unicode बोल्ड/इटैलिक, हिंदी *WhatsApp बोल्ड*, Rich HTML कॉपी और HD PNG कार्ड तुरंत बनाएं।',
    },
  },
  es: {
    'heart-symbols': {
      seoTitle: 'Símbolos de Corazón Gratis para Copiar y Pegar – CardTara',
      seoDescription: 'Copia corazones rojos, rosas, blancos, negros, rotos y aesthetic en un clic. Descubre su significado en CardTara.',
      h1: 'Símbolos de Corazón para Copiar y Pegar',
      shortDesc: 'Explora corazones de colores, contornos minimalistas, adornos y combinaciones listas para copiar.',
    },
    emojis: {
      seoTitle: 'Copiar y Pegar Emojis Gratis 😊 Buscar y Copiar – CardTara',
      seoDescription: 'Busca y copia emojis gratis en 1 clic en 14 categorías con códigos Unicode, significados y combinaciones en CardTara.',
      h1: 'Explorador y Selector de Emojis',
      shortDesc: 'Encuentra emojis por nombre, estado de ánimo o código Unicode en 14 categorías.',
    },
    'aesthetic-symbols': {
      seoTitle: 'Símbolos Aesthetic Gratis para Copiar y Pegar ✧ ✿ – CardTara',
      seoDescription: 'Copia estrellas, lunas, flores, mariposas, brillos y separadores aesthetic gratis para tus bios y notas.',
      h1: 'Símbolos Aesthetic y Separadores',
      shortDesc: 'Colecciones seleccionadas de estrellas, flores, marcos de texto y líneas divisorias.',
    },
    'fancy-text': {
      seoTitle: 'Generador de Texto Elegante Gratis – +25 Fuentes Unicode',
      seoDescription: 'Convierte texto normal gratis en más de 25 estilos Unicode: negrita, cursiva, gótica, versalitas y burbujas.',
      h1: 'Generador de Texto Elegante',
      shortDesc: 'Escribe una vez y previsualiza 25 transformaciones Unicode al instante.',
    },
    'gaming-nicknames': {
      seoTitle: 'Generador de Apodos Gaming Gratis – Free Fire, PUBG y Más',
      seoDescription: 'Crea apodos y nombres con símbolos gratis para Free Fire, PUBG, BGMI, Roblox, Minecraft, Fortnite y Valorant.',
      h1: 'Generador de Apodos Gaming',
      shortDesc: 'Genera etiquetas y nombres de clan personalizados para tus juegos favoritos.',
    },
    kaomoji: {
      seoTitle: 'Kaomoji Gratis para Copiar y Pegar – Emoticonos Japoneses',
      seoDescription: 'Copia emoticonos kaomoji japoneses gratis en 15 categorías: feliz, amor, abrazo, animales, enojo y más.',
      h1: 'Colección de Kaomoji Japoneses',
      shortDesc: 'Expresa cada emoción con emoticonos japoneses de texto en un clic.',
    },
    'invisible-text': {
      seoTitle: 'Generador de Texto Invisible Gratis – Espacios Unicode',
      seoDescription: 'Genera y copia caracteres Unicode invisibles gratis (U+3164, U+2800, U+200B) con contador exacto.',
      h1: 'Generador de Texto Invisible y en Blanco',
      shortDesc: 'Copia caracteres Unicode en blanco para saltos de línea y espaciado limpio.',
    },
    'arrows-signs': {
      seoTitle: 'Flechas y Signos Gratis para Copiar y Pegar – CardTara',
      seoDescription: 'Copia flechas rectas, curvas y decorativas, marcas de verificación y signos en un clic.',
      h1: 'Flechas y Signos para Copiar y Pegar',
      shortDesc: 'Flechas direccionales, punteros y signos claros para documentos y redes.',
    },
    'unicode-symbols': {
      seoTitle: 'Explorador de Símbolos Unicode Gratis para Copiar',
      seoDescription: 'Explora símbolos matemáticos, de moneda, técnicos, zodiaco y música gratis con código Unicode y entidad HTML.',
      h1: 'Explorador de Símbolos Unicode',
      shortDesc: 'Inspecciona puntos de código, entidades HTML y símbolos técnicos al instante.',
    },
    'instagram-bio-maker': {
      seoTitle: 'Creador de Bio para Instagram Gratis – Plantillas y Fuentes',
      seoDescription: 'Diseña bios para Instagram gratis con 13 plantillas, vista previa de 150 caracteres, fuentes elegantes y separadores.',
      h1: 'Creador de Bio para Instagram',
      shortDesc: 'Crea biografías atractivas con plantillas, fuentes Unicode y contador en tiempo real.',
    },
    'discord-name-generator': {
      seoTitle: 'Generador de Nombres para Discord Gratis – Ideas con Estilo',
      seoDescription: 'Genera nombres visibles y apodos estéticos gratis para Discord con fuentes Unicode y símbolos.',
      h1: 'Generador de Nombres para Discord',
      shortDesc: 'Diseña nombres visibles creativos y etiquetas para tu perfil de Discord.',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Generador de Apodos para Roblox Gratis – Ideas de Nombres',
      seoDescription: 'Encuentra ideas gratis de nombres lindos, divertidos, aesthetic y cortos compatibles con los límites de Roblox.',
      h1: 'Generador de Apodos para Roblox',
      shortDesc: 'Ideas de nombres creativos adaptadas al límite de 3 a 20 caracteres de Roblox.',
    },
    'car-speed-test': {
      seoTitle: 'Test de Velocidad Virtual – Simulador de Velocímetro',
      seoDescription: 'Simulador virtual de velocímetro en el navegador con KM/H y MPH, retos 0–100 y prueba de reacción. Solo entretenimiento.',
      h1: 'Simulador Virtual de Velocímetro',
      shortDesc: 'Pon a prueba tus reflejos virtuales con nuestro tablero digital interactivo. Solo entretenimiento.',
    },
    'keyboard-symbols': {
      seoTitle: 'Raya (—), Grado (°), Marca Registrada (™) y Monedas para Copiar – CardTara',
      seoDescription: 'Copia raya (—), semirraya (–), signo de grado (°), marca (™ ® ©), libra (£), euro (€) y fracciones en un clic.',
      h1: 'Raya, Grado, Marca Registrada y Monedas',
      shortDesc: 'Copia en un clic símbolos clave de teclado: raya (—), grado (°), copyright (© ™ ®), monedas y fracciones.',
    },
    'case-converter': {
      seoTitle: 'Conversor de Mayúsculas y Limpiador de Texto Gratis – CardTara',
      seoDescription: 'Convierte texto entre MAYÚSCULAS, minúsculas, Tipo Título, Tipo Oración y elimina espacios o saltos de línea extra.',
      h1: 'Conversor de Mayúsculas y Limpiador de Texto',
      shortDesc: 'Transforma mayúsculas y minúsculas, limpia espacios sobrantes y cuenta palabras en tiempo real.',
    },
    'greeting-card-maker': {
      seoTitle: 'Creador de Tarjetas Digitales y Sorpresas Gratis (2027) – CardTara',
      seoDescription:
        'Crea tarjetas digitales animadas gratis para Año Nuevo 2027, Black Friday, Cumpleaños y Navidad con enlace compartible y descarga PNG.',
      h1: 'Creador de Tarjetas y Sorpresas',
      shortDesc:
        'Diseña sobres animados para Año Nuevo 2027, Black Friday, cumpleaños y fiestas con +100 deseos y exportación PNG 1080×1350.',
    },
    'speaker-cleaner': {
      seoTitle: 'Limpiador de Altavoces Gratis 🔊 Expulsar Agua y Polvo (165Hz) – CardTara',
      seoDescription:
        '¿Altavoz del móvil mojado o con sonido distorsionado? Expulsa agua y polvo al instante con ondas de 165Hz y pulsos subgraves. 100% gratis en el navegador.',
      h1: 'Limpiador de Altavoces y Expulsor de Agua',
      shortDesc:
        'Expulsa agua y polvo del altavoz del móvil con ondas de 165Hz, pulsos de graves y prueba de canales estéreo.',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'Limpiador de Privacidad para IA y Anonimizador PII Gratis – CardTara',
      seoDescription:
        'Oculta correos, teléfonos, tarjetas, SSN/NI, IPs y claves API sin conexión antes de pegar texto en ChatGPT, Claude o Gemini.',
      h1: 'Anonimizador de Texto y Privacidad IA',
      shortDesc:
        'Enmascara correos, teléfonos, tarjetas, IPs y claves API 100% offline antes de usar chats de IA.',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Generador de Timestamp Discord y Cuenta Regresiva Gratis – CardTara',
      seoDescription:
        'Convierte cualquier hora EST, PST, GMT o local en códigos <t:unix:R> dinámicos para Discord con constructor de anuncios y spoilers.',
      h1: 'Generador de Timestamp y Anuncios Discord',
      shortDesc:
        'Convierte fechas y zonas horarias en cuentas regresivas <t:unix:R> y mensajes con spoilers para Discord.',
    },
    'linkedin-x-formatter': {
      seoTitle: 'Formateador para LinkedIn y X + Vista Previa Ver Más – CardTara',
      seoDescription:
        'Aplica negrita y cursiva Unicode en LinkedIn y X, conserva saltos en blanco y previsualiza el corte de 210 caracteres.',
      h1: 'Formateador de Posts para LinkedIn y X',
      shortDesc:
        'Estiliza texto en negrita y cursiva Unicode, protege espacios y revisa el límite de 210 caracteres.',
    },
    'email-signature-generator': {
      seoTitle: 'Generador de Firma de Correo Gratis (Sin Marca de Agua) – CardTara',
      seoDescription:
        'Crea firmas HTML limpias para Gmail, Outlook y Apple Mail sin marcas de agua, con copia enriquecida en un clic y descarga .html.',
      h1: 'Creador de Firmas de Correo (Sin Marca)',
      shortDesc:
        'Diseña firmas HTML profesionales para Gmail, Outlook y Apple Mail sin marcas ni registros.',
    },
    'mic-webcam-tester': {
      seoTitle: 'Probar Micrófono y Webcam Online (Zoom y Meet) – CardTara',
      seoDescription:
        'Comprueba resolución de webcam, encuadre, nivel dB del micrófono en vivo y graba 6 segundos de prueba local sin subir nada.',
      h1: 'Probador de Micrófono y Webcam Pre-Llamada',
      shortDesc:
        'Verifica tu cámara HD, medidor de voz dB en tiempo real y grabación de prueba de 6s en tu navegador.',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'Test de Píxeles Muertos, Fugas de Luz y Hz Gratis – CardTara',
      seoDescription:
        'Prueba tu monitor, portátil o móvil a pantalla completa para detectar píxeles muertos, fugas de luz y tasa de refresco Hz en vivo.',
      h1: 'Test de Píxeles Muertos, Pantalla y Hz',
      shortDesc:
        'Detecta píxeles muertos o atascados, fugas de luz IPS, banding y frecuencia Hz en pantalla completa.',
    },
    'keyboard-tester': {
      seoTitle: 'Probador de Teclado Online, Ghosting NKRO y Chatter – CardTara',
      seoDescription:
        'Comprueba todas las teclas online, alterna diseño Windows/Mac, mide pulsaciones simultáneas NKRO y detecta doble clic accidental.',
      h1: 'Probador de Teclado, NKRO y Ghosting',
      shortDesc:
        'Prueba teclas atascadas, diseño Windows/Mac, antighosting NKRO y fallos de doble pulsación.',
    },
    'digital-coloring-book': {
      seoTitle: 'Libro de Colorear Online Gratis – Convierte Fotos y Pinta – CardTara',
      seoDescription:
        'Colorea 24 plantillas gratis o convierte tus fotos en páginas para colorear en el navegador. Pinta con pincel o relleno y descarga PNG, JPG o PDF A4.',
      h1: 'Libro de Colorear Digital – Estudio Creativo Online Gratis',
      shortDesc:
        'Colorea 24 diseños SVG o transforma tus fotos en láminas para pintar a mano, imprimir o descargar en PDF.',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'Generador de Fichas Escolares PDF Gratis (Matemáticas y Caligrafía) – CardTara',
      seoDescription:
        'Crea fichas imprimibles A4/Carta con respuestas: matemáticas, relojes, caligrafía de nombres personalizados, vocabulario, sopas de letras y laberintos.',
      h1: 'Estudio de Fichas Imprimibles para Maestros y Familias',
      shortDesc:
        'Genera ejercicios de matemáticas, caligrafía con nombres, sopas de letras, sudoku y laberintos en PDF sin marcas.',
    },
    'word-puzzle-games': {
      seoTitle: 'Juegos de Palabras Gratis – Wordle, Quordle, Crucigramas y Ahorcado – CardTara',
      seoDescription:
        'Juega Wordle ilimitado, Quordle, Sopa de Letras, Crucigramas y el Ahorcado gratis en tu navegador con modos Diario y Práctica sin registro.',
      h1: 'Suite de Juegos de Palabras y Acertijos',
      shortDesc:
        'Wordle ilimitado, Quordle, Sopa de Letras, Crucigramas y Ahorcado directamente en tu navegador.',
    },
    'dragon-name-generator': {
      seoTitle: 'Generador de Nombres de Dragones – Fuego, Hielo y Fantasía – CardTara',
      seoDescription: 'Crea nombres épicos de dragones por elemento y tono con significados y títulos reales.',
      h1: 'Generador de Nombres de Dragones',
      shortDesc: 'Genera nombres de dragones de fuego, hielo, sombra y fantasía con un clic.',
    },
    'random-state-generator': {
      seoTitle: 'Generador Aleatorio de Estados de EE. UU. (50 Estados) – CardTara',
      seoDescription: 'Sortea entre los 50 estados de EE. UU. por región con capitales, apodos y modo sin repetición.',
      h1: 'Generador de Estados Aleatorios (EE. UU.)',
      shortDesc: 'Elige de 1 a 10 estados estadounidenses al azar por región con su capital y abreviatura.',
    },
    'warriors-name-generator': {
      seoTitle: 'Generador de Nombres de Guerreros y Clanes – CardTara',
      seoDescription: 'Genera nombres de clanes (-kit, -paw, -star) y nombres de guerreros RPG de fantasía gratis.',
      h1: 'Generador de Nombres de Guerreros',
      shortDesc: 'Crea nombres auténticos de clanes felinos y héroes guerreros para RPG o historias.',
    },
    'random-object-generator': {
      seoTitle: 'Generador de Objetos Aleatorios – Dibujo y Pictionary – CardTara',
      seoDescription: 'Genera objetos cotidianos, de cocina, tecnología y naturaleza con dificultad para dibujar o escribir.',
      h1: 'Generador de Objetos Aleatorios',
      shortDesc: 'Ideas rápidas de objetos al azar con pistas y dificultad para Pictionary y creatividad.',
    },
    'random-pokemon-generator': {
      seoTitle: 'Generador Aleatorio de Pokémon (Gen 1–9 y Equipos) – CardTara',
      seoDescription: 'Elige Pokémon aleatorios o equipos de 6 por región, tipo elemental y rareza sin registro.',
      h1: 'Generador Aleatorio de Pokémon',
      shortDesc: 'Arma equipos aleatorios de 1 a 6 especies filtrando por región, tipo y nivel.',
    },
    'random-birthday-generator': {
      seoTitle: 'Generador de Cumpleaños Aleatorios – Fecha, Edad y Zodíaco – CardTara',
      seoDescription: 'Crea fechas de nacimiento aleatorias con formato ISO/US/UK, signo zodiacal y piedra natal.',
      h1: 'Generador de Cumpleaños Aleatorios',
      shortDesc: 'Genera fechas de nacimiento válidas con edad, día de la semana y signo del zodíaco.',
    },
    'random-celebrity-generator': {
      seoTitle: 'Generador de Celebridades Aleatorias – Cine, Música y Deportes – CardTara',
      seoDescription: 'Sortea actores, músicos, deportistas, científicos y autores famosos por época y profesión.',
      h1: 'Generador de Celebridades Aleatorias',
      shortDesc: 'Descubre personajes famosos al azar por profesión y época para trivias y charadas.',
    },
    'horse-name-generator': {
      seoTitle: 'Generador de Nombres de Caballos – Carreras, Ponis y Fantasía – CardTara',
      seoDescription: 'Crea nombres para caballos de carreras, rancho, doma, ponis tiernos y corceles de fantasía.',
      h1: 'Generador de Nombres de Caballos',
      shortDesc: 'Ideas elegantes, del oeste, tiernas y fantásticas para nombrar cualquier caballo o poni.',
    },
    'height-comparison': {
      seoTitle: 'Comparador de Estaturas Visual – Pies, Pulgadas y cm – CardTara',
      seoDescription: 'Compara alturas lado a lado en cm y pies/pulgadas con siluetas proporcionadas y descarga el gráfico PNG gratis.',
      h1: 'Comparador Visual de Alturas',
      shortDesc: 'Compara la estatura de hasta 8 personas u objetos en pies, pulgadas y centímetros al instante.',
    },
    'bold-text-generator': {
      seoTitle: 'Generador de Texto en Negrita y Cursiva (Copiar y Pegar) – CardTara',
      seoDescription: 'Genera texto en negrita, cursiva y negrita cursiva para copiar y pegar en LinkedIn, Instagram, WhatsApp y Docs. Gratis y con vista previa.',
      h1: 'Generador de Texto en Negrita y Cursiva',
      shortDesc: 'Convierte texto a negrita Unicode, cursiva, formato WhatsApp *negrita* y tarjetas PNG para LinkedIn e Instagram.',
    },
  },
  pt: {
    'heart-symbols': {
      seoTitle: 'Símbolos de Coração Grátis para Copiar e Colar – CardTara',
      seoDescription: 'Copie corações vermelhos, rosas, brancos, pretos, partidos e aesthetic com um clique na CardTara.',
      h1: 'Símbolos de Coração para Copiar e Colar',
      shortDesc: 'Explore corações coloridos, contornos minimalistas, enfeites e combinações prontas para copiar.',
    },
    emojis: {
      seoTitle: 'Copiar e Colar Emojis Grátis 😊 Buscar e Copiar – CardTara',
      seoDescription: 'Pesquise e copie emojis grátis com um clique em 14 categorias com código Unicode, significados e combinações.',
      h1: 'Explorador e Seletor de Emojis',
      shortDesc: 'Encontre emojis por nome, humor ou código Unicode em 14 categorias.',
    },
    'aesthetic-symbols': {
      seoTitle: 'Símbolos Aesthetic Grátis para Copiar e Colar ✧ ✿ – CardTara',
      seoDescription: 'Copie estrelas, luas, flores, borboletas, brilhos e divisores aesthetic grátis para bios e notas.',
      h1: 'Símbolos Aesthetic e Divisores',
      shortDesc: 'Coleções de estrelas, flores, molduras de texto e linhas divisórias.',
    },
    'fancy-text': {
      seoTitle: 'Gerador de Texto Estiloso Grátis – +25 Fontes Unicode',
      seoDescription: 'Transforme texto comum grátis em mais de 25 estilos Unicode: negrito, cursivo, gótico, versalete e glitch.',
      h1: 'Gerador de Texto Estiloso',
      shortDesc: 'Digite uma vez e visualize 25 transformações Unicode ao vivo.',
    },
    'gaming-nicknames': {
      seoTitle: 'Gerador de Nicks Grátis para Jogos – Free Fire, PUBG e Mais',
      seoDescription: 'Crie nicks personalizados grátis para Free Fire, PUBG, BGMI, Roblox, Minecraft, Fortnite e Valorant.',
      h1: 'Gerador de Nicks para Jogos',
      shortDesc: 'Monte apelidos e nomes de clã estilosos para seus jogos favoritos.',
    },
    kaomoji: {
      seoTitle: 'Kaomoji Grátis para Copiar e Colar – Emoticons Japoneses',
      seoDescription: 'Copie emoticons kaomoji grátis em 15 categorias: feliz, amor, abraço, animais, bravo e muito mais.',
      h1: 'Coleção de Kaomoji Japoneses',
      shortDesc: 'Expresse cada emoção com carinhas de texto japonesas em um clique.',
    },
    'invisible-text': {
      seoTitle: 'Gerador de Texto Invisível Grátis – Espaço Unicode',
      seoDescription: 'Gere e copie caracteres Unicode invisíveis grátis (U+3164, U+2800, U+200B) com contador exato.',
      h1: 'Gerador de Texto Invisível e em Branco',
      shortDesc: 'Copie caracteres em branco para quebras de linha e espaçamento limpo.',
    },
    'arrows-signs': {
      seoTitle: 'Setas e Sinais Grátis para Copiar e Colar – CardTara',
      seoDescription: 'Copie setas direcionais, curvas e decorativas, marcas de seleção e sinais em um clique.',
      h1: 'Setas e Sinais para Copiar e Colar',
      shortDesc: 'Setas limpas, ponteiros e sinais gráficos para documentos e redes sociais.',
    },
    'unicode-symbols': {
      seoTitle: 'Explorador de Símbolos Unicode Grátis para Copiar',
      seoDescription: 'Explore símbolos matemáticos, moedas, técnicos, zodíaco e música grátis com código Unicode e entidade HTML.',
      h1: 'Explorador de Símbolos Unicode',
      shortDesc: 'Consulte pontos de código, entidades HTML e símbolos técnicos rapidamente.',
    },
    'instagram-bio-maker': {
      seoTitle: 'Criador de Bio para Instagram Grátis – Modelos e Fontes',
      seoDescription: 'Crie bios para Instagram grátis com 13 modelos, prévia de 150 caracteres, fontes estilosas e divisores.',
      h1: 'Criador de Bio para Instagram',
      shortDesc: 'Monte biografias organizadas com modelos prontos, fontes e contador ao vivo.',
    },
    'discord-name-generator': {
      seoTitle: 'Gerador de Nomes para Discord Grátis – Ideias Estilosas',
      seoDescription: 'Gere nomes de exibição e apelidos aesthetic grátis para Discord com fontes Unicode e símbolos.',
      h1: 'Gerador de Nomes para Discord',
      shortDesc: 'Crie nomes de exibição criativos e tags com símbolos para o Discord.',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Gerador de Apelidos para Roblox Grátis – Ideias de Nomes',
      seoDescription: 'Encontre ideias grátis de nicks fofos, engraçados, aesthetic e curtos dentro do limite do Roblox.',
      h1: 'Gerador de Apelidos para Roblox',
      shortDesc: 'Ideias criativas dentro do limite de 3 a 20 caracteres do Roblox.',
    },
    'car-speed-test': {
      seoTitle: 'Teste de Velocidade Virtual – Simulador de Velocímetro',
      seoDescription: 'Simulador virtual de velocímetro no navegador com KM/H e MPH, desafios 0–100 e teste de reação. Apenas entretenimento.',
      h1: 'Simulador Virtual de Velocímetro',
      shortDesc: 'Teste sua aceleração virtual e reflexos em um painel digital interativo. Apenas simulação.',
    },
    'keyboard-symbols': {
      seoTitle: 'Travessão (—), Grau (°), Marca (™) e Moedas para Copiar – CardTara',
      seoDescription: 'Copie travessão (—), meia-risca (–), símbolo de grau (°), marca (™ ® ©), libra (£), euro (€) e frações com um clique.',
      h1: 'Travessão, Grau, Marca Registrada e Moedas',
      shortDesc: 'Copie símbolos essenciais de teclado como travessão (—), grau (°), copyright (© ™ ®) e moedas em um clique.',
    },
    'case-converter': {
      seoTitle: 'Conversor de Maiúsculas e Limpador de Texto Grátis – CardTara',
      seoDescription: 'Converta texto entre MAIÚSCULAS, minúsculas, Título, Frase e remova espaços extras ou quebras de linha.',
      h1: 'Conversor de Maiúsculas e Limpador de Texto',
      shortDesc: 'Altere maiúsculas e minúsculas, limpe espaços extras e acompanhe a contagem de palavras ao vivo.',
    },
    'greeting-card-maker': {
      seoTitle: 'Criador de Cartões Digitais e Surpresas Grátis (2027) – CardTara',
      seoDescription:
        'Crie cartões virtuais animados grátis para Ano Novo 2027, Black Friday, Aniversário e Natal com link compartilhável e download em PNG.',
      h1: 'Criador de Cartões e Surpresas',
      shortDesc:
        'Monte envelopes animados para Ano Novo 2027, Black Friday, aniversário e festas com +100 mensagens e download PNG 1080×1350.',
    },
    'speaker-cleaner': {
      seoTitle: 'Limpar Alto-Falante Grátis 🔊 Ejetar Água e Poeira (165Hz) – CardTara',
      seoDescription:
        'Celular caiu na água ou som abafado? Ejete água e poeira do alto-falante com ondas sonoras de 165Hz e pulsos graves. 100% grátis no navegador.',
      h1: 'Limpador de Alto-Falante e Ejetor de Água',
      shortDesc:
        'Ejete água e limpe poeira dos alto-falantes do celular com ondas de 165Hz, pulsos graves e teste estéreo.',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'Anonimizador de Prompts IA e Redator PII Grátis – CardTara',
      seoDescription:
        'Oculte e-mails, telefones, cartões, SSN/NI, IPs e chaves API offline no navegador antes de colar no ChatGPT, Claude ou Gemini.',
      h1: 'Anonimizador de Texto e Privacidade IA',
      shortDesc:
        'Mascarar dados sensíveis (e-mails, telefones, cartões, IPs e chaves API) 100% offline antes de usar IA.',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Gerador de Timestamp Discord e Contagem Regressiva – CardTara',
      seoDescription:
        'Converta horários EST, PST, GMT ou locais em códigos <t:unix:R> ao vivo para Discord com construtor de anúncios e spoilers.',
      h1: 'Gerador de Timestamp e Mensagens Discord',
      shortDesc:
        'Converta qualquer horário em contagens regressivas <t:unix:R> e anúncios com spoilers no Discord.',
    },
    'linkedin-x-formatter': {
      seoTitle: 'Formatador de Texto LinkedIn e X + Prévia Ver Mais – CardTara',
      seoDescription:
        'Aplique negrito e itálico Unicode no LinkedIn e X, proteja linhas em branco e veja a prévia exata de 210 caracteres.',
      h1: 'Formatador de Posts para LinkedIn e X',
      shortDesc:
        'Estilize negrito e itálico Unicode, preserve espaços em branco e confira o corte de 210 caracteres.',
    },
    'email-signature-generator': {
      seoTitle: 'Gerador de Assinatura de E-mail Grátis (Sem Marca) – CardTara',
      seoDescription:
        'Crie assinaturas HTML profissionais para Gmail, Outlook e Apple Mail sem marca d’água, com cópia rica em 1 clique e download .html.',
      h1: 'Gerador de Assinatura de E-mail Grátis',
      shortDesc:
        'Monte assinaturas HTML limpas para Gmail, Outlook e Apple Mail sem marca d’água ou cadastro.',
    },
    'mic-webcam-tester': {
      seoTitle: 'Testar Microfone e Webcam Online (Zoom e Meet) – CardTara',
      seoDescription:
        'Verifique resolução da webcam, enquadramento, medidor dB ao vivo e grave 6 segundos de áudio local antes de entrar na chamada.',
      h1: 'Testador de Microfone e Webcam Pré-Chamada',
      shortDesc:
        'Teste câmera HD, nível dB do microfone ao vivo e gravação de 6s direto no seu navegador.',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'Teste de Pixel Morto, Vazamento de Luz e Hz Grátis – CardTara',
      seoDescription:
        'Teste monitores, notebooks e celulares em tela cheia para achar pixels mortos ou travados, vazamento de luz IPS e taxa Hz ao vivo.',
      h1: 'Teste de Pixel Morto, Tela e Hz',
      shortDesc:
        'Inspecione pixels mortos, vazamento de luz, uniformidade e frequência Hz real em tela cheia.',
    },
    'keyboard-tester': {
      seoTitle: 'Testador de Teclado Online, Ghosting NKRO e Chatter – CardTara',
      seoDescription:
        'Teste todas as teclas online, alterne layout Windows/Mac, confira teclas simultâneas NKRO e detecte clique duplo mecânico.',
      h1: 'Testador de Teclado, NKRO e Ghosting',
      shortDesc:
        'Verifique teclas travadas, layout Windows/Mac, antighosting NKRO e falhas de duplo clique.',
    },
    'digital-coloring-book': {
      seoTitle: 'Livro de Colorir Online Grátis – Converta Fotos e Pinte – CardTara',
      seoDescription:
        'Pinte 24 desenhos prontos ou transforme suas fotos em páginas para colorir no navegador. Use pincel manual ou balde de tinta e baixe PNG, JPG ou PDF A4.',
      h1: 'Livro de Colorir Digital – Estúdio de Pintura Grátis',
      shortDesc:
        'Colora 24 modelos grátis ou converta fotos enviadas em desenhos para pintar à mão, imprimir e baixar em PDF.',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'Gerador de Atividades Escolares PDF Grátis (Matemática e Caligrafia) – CardTara',
      seoDescription:
        'Crie folhas de atividades A4/Carta com gabarito: matemática, relógios, caligrafia com nome personalizado, caça-palavras, sudoku e labirintos.',
      h1: 'Estúdio de Atividades Imprimíveis para Professores e Pais',
      shortDesc:
        'Gere exercícios de matemática, caligrafia pontilhada com nomes, caça-palavras e labirintos em PDF sem marca d’água.',
    },
    'word-puzzle-games': {
      seoTitle: 'Jogos de Palavras Grátis – Wordle, Quordle, Cruzadas e Forca – CardTara',
      seoDescription:
        'Jogue Wordle ilimitado, Quordle, Caça-Palavras, Palavras Cruzadas e Jogo da Forca grátis no navegador nos modos Diário e Prática.',
      h1: 'Suíte de Jogos de Palavras e Quebra-Cabeças',
      shortDesc:
        'Wordle sem limites, Quordle, Caça-Palavras, Palavras Cruzadas e Forca direto no navegador.',
    },
    'dragon-name-generator': {
      seoTitle: 'Gerador de Nomes de Dragões – Fogo, Gelo e Fantasia – CardTara',
      seoDescription: 'Crie nomes épicos de dragões por elemento, tom e significado para livros e RPG.',
      h1: 'Gerador de Nomes de Dragões',
      shortDesc: 'Gere nomes de dragões de fogo, gelo, sombra e fantasia em um clique.',
    },
    'random-state-generator': {
      seoTitle: 'Gerador Aleatório de Estados dos EUA (50 Estados) – CardTara',
      seoDescription: 'Sorteie entre os 50 estados americanos por região com capital, sigla e modo sem repetição.',
      h1: 'Gerador de Estados Aleatórios (EUA)',
      shortDesc: 'Sorteie de 1 a 10 estados dos EUA por região com capital e ano de admissão.',
    },
    'warriors-name-generator': {
      seoTitle: 'Gerador de Nomes de Guerreiros e Clãs – CardTara',
      seoDescription: 'Gere nomes de clãs guerreiros (-kit, -paw, -star) e heróis de RPG em segundos.',
      h1: 'Gerador de Nomes de Guerreiros',
      shortDesc: 'Nomes autênticos para clãs guerreiros e personagens de RPG medieval.',
    },
    'random-object-generator': {
      seoTitle: 'Gerador de Objetos Aleatórios – Desenho e Pictionary – CardTara',
      seoDescription: 'Sorteie objetos do dia a dia, cozinha, tecnologia e natureza com dicas e dificuldade.',
      h1: 'Gerador de Objetos Aleatórios',
      shortDesc: 'Objetos sorteados para jogos de desenho, redação criativa e desafios.',
    },
    'random-pokemon-generator': {
      seoTitle: 'Gerador Aleatório de Pokémon (Gen 1–9 e Equipes) – CardTara',
      seoDescription: 'Sorteie Pokémon ou monte equipes de 6 por região, tipo elemental e raridade offline.',
      h1: 'Gerador Aleatório de Pokémon',
      shortDesc: 'Crie times aleatórios de 1 a 6 Pokémon filtrados por região e tipo.',
    },
    'random-birthday-generator': {
      seoTitle: 'Gerador de Aniversário Aleatório – Data, Signo e Pedra – CardTara',
      seoDescription: 'Gere datas de nascimento aleatórias com formatos ISO/EUA/BR, signos e idade atual.',
      h1: 'Gerador de Aniversário Aleatório',
      shortDesc: 'Datas de nascimento aleatórias completas com zodíaco, idade e pedra natal.',
    },
    'random-celebrity-generator': {
      seoTitle: 'Gerador de Celebridades Aleatórias – Atores, Música e Esportes – CardTara',
      seoDescription: 'Sorteie celebridades globais por profissão e época para jogos e quiz.',
      h1: 'Gerador de Celebridades Aleatórias',
      shortDesc: 'Descubra artistas, atletas e cientistas famosos ao acaso por categoria.',
    },
    'horse-name-generator': {
      seoTitle: 'Gerador de Nomes de Cavalos – Corrida, Rancho e Pôneis – CardTara',
      seoDescription: 'Crie nomes criativos para cavalos de corrida, fazenda, pôneis e montarias fantásticas.',
      h1: 'Gerador de Nomes de Cavalos',
      shortDesc: 'Nomes de cavalos para hipismo, estilo faroeste, pôneis e jogos de fantasia.',
    },
    'height-comparison': {
      seoTitle: 'Comparador de Altura Visual – Pés, Polegadas e cm – CardTara',
      seoDescription: 'Compare alturas lado a lado em cm e pés/polegadas com silhuetas em escala real e baixe o gráfico PNG.',
      h1: 'Comparador Visual de Alturas',
      shortDesc: 'Compare a altura de até 8 pessoas ou objetos em pés, polegadas e centímetros em segundos.',
    },
    'bold-text-generator': {
      seoTitle: 'Gerador de Texto em Negrito e Itálico (Copiar e Colar) – CardTara',
      seoDescription: 'Crie texto em negrito, itálico e negrito itálico para copiar e colar no LinkedIn, Instagram e WhatsApp com prévia ao vivo.',
      h1: 'Gerador de Texto em Negrito e Itálico',
      shortDesc: 'Transforme frases em negrito Unicode, itálico, *negrito* para WhatsApp e imagens PNG em HD.',
    },
  },
  id: {
    'heart-symbols': {
      seoTitle: 'Simbol Hati Gratis Salin dan Tempel – CardTara',
      seoDescription: 'Salin simbol hati merah, pink, putih, hitam, patah hati, dan estetik dalam satu klik di CardTara.',
      h1: 'Simbol Hati Salin & Tempel',
      shortDesc: 'Jelajahi hati berwarna, garis minimalis, dekorasi sayap, dan kombinasi siap salin.',
    },
    emojis: {
      seoTitle: 'Salin dan Tempel Emoji Gratis 😊 Cari & Salin – CardTara',
      seoDescription: 'Cari dan salin emoji gratis 1 klik dalam 14 kategori lengkap dengan kode Unicode, arti, dan kombinasi di CardTara.',
      h1: 'Penjelajah & Pemilih Emoji',
      shortDesc: 'Temukan emoji berdasarkan nama, suasana hati, atau kode Unicode dalam 14 kategori.',
    },
    'aesthetic-symbols': {
      seoTitle: 'Simbol Estetik Gratis Salin dan Tempel ✧ ✿ – CardTara',
      seoDescription: 'Salin simbol bintang, bulan, bunga, kupu-kupu, kilau, dan garis pemisah estetik gratis untuk bio dan catatan.',
      h1: 'Simbol Estetik & Pemisah Teks',
      shortDesc: 'Koleksi bintang, bunga, bingkai teks, dan garis pembatas yang rapi.',
    },
    'fancy-text': {
      seoTitle: 'Generator Teks Keren Gratis – 25+ Font Unicode Bergaya',
      seoDescription: 'Ubah teks biasa gratis menjadi 25+ gaya font Unicode: tebal, miring, kursif, gotik, huruf kecil kapital, dan glitch.',
      h1: 'Generator Teks Keren',
      shortDesc: 'Ketik sekali dan lihat pratinjau 25 gaya teks Unicode secara langsung.',
    },
    'gaming-nicknames': {
      seoTitle: 'Generator Nickname Game Gratis – Free Fire, PUBG, ML',
      seoDescription: 'Buat nickname game keren gratis untuk Free Fire, PUBG, BGMI, Roblox, Minecraft, Fortnite, dan Valorant.',
      h1: 'Generator Nickname Game',
      shortDesc: 'Rancang tag pemain dan nama klan bergaya untuk game favorit Anda.',
    },
    kaomoji: {
      seoTitle: 'Kaomoji Gratis Salin dan Tempel – Emotikon Jepang Lucu',
      seoDescription: 'Salin emotikon teks Jepang kaomoji gratis dalam 15 kategori emosi: senang, cinta, peluk, hewan, hingga marah.',
      h1: 'Koleksi Kaomoji Jepang',
      shortDesc: 'Ekspresikan emosi dengan emotikon teks Jepang klasik dalam satu klik.',
    },
    'invisible-text': {
      seoTitle: 'Generator Teks Kosong Gratis – Salin Spasi Unicode',
      seoDescription: 'Buat dan salin karakter Unicode kosong gratis (U+3164, U+2800, U+200B) dengan penghitung karakter akurat.',
      h1: 'Generator Teks Kosong & Tak Terlihat',
      shortDesc: 'Salin karakter spasi Unicode untuk baris kosong di bio dan tata letak bersih.',
    },
    'arrows-signs': {
      seoTitle: 'Panah dan Simbol Gratis Salin dan Tempel – CardTara',
      seoDescription: 'Salin panah kanan, kiri, lengkung, dekoratif, tanda centang, silang, dan simbol peringatan dalam 1 klik.',
      h1: 'Panah & Tanda Salin & Tempel',
      shortDesc: 'Panah arah, penunjuk, dan tanda daftar yang rapi untuk dokumen dan media sosial.',
    },
    'unicode-symbols': {
      seoTitle: 'Penjelajah & Alat Salin Simbol Unicode Gratis',
      seoDescription: 'Jelajahi simbol matematika, mata uang, teknis, zodiak, catur, dan musik gratis beserta kode titik Unicode & HTML.',
      h1: 'Penjelajah Simbol Unicode',
      shortDesc: 'Periksa kode titik Unicode, entitas HTML, dan simbol teknis secara instan.',
    },
    'instagram-bio-maker': {
      seoTitle: 'Pembuat Bio Instagram Gratis – Template & Font Keren',
      seoDescription: 'Rancang bio Instagram gratis dengan 13 template, pratinjau 150 karakter, konverter font keren, dan pembatas.',
      h1: 'Pembuat Bio Instagram',
      shortDesc: 'Buat bio profil rapi dengan template, font Unicode, dan penghitung 150 karakter.',
    },
    'discord-name-generator': {
      seoTitle: 'Generator Nama Discord Gratis – Ide Username Keren',
      seoDescription: 'Buat nama tampilan dan julukan server Discord estetik gratis dengan font Unicode serta kombinasi simbol.',
      h1: 'Generator Nama Discord',
      shortDesc: 'Rancang nama tampilan kreatif dan tag profil untuk server Discord.',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Generator Nickname Roblox Gratis – Ide Nama Tampilan',
      seoDescription: 'Temukan ide nama Roblox lucu, keren, estetik, dan singkat gratis yang sesuai batas karakter Roblox.',
      h1: 'Generator Nickname Roblox',
      shortDesc: 'Ide nama kreatif yang mengikuti batas 3–20 karakter Roblox.',
    },
    'car-speed-test': {
      seoTitle: 'Tes Kecepatan Mobil Virtual – Simulator Speedometer',
      seoDescription: 'Simulator speedometer mobil virtual berbasis browser dengan KM/H & MPH, tantangan 0–100, dan tes reaksi. Hanya hiburan.',
      h1: 'Simulator Tes Kecepatan Mobil Virtual',
      shortDesc: 'Uji akselerasi virtual dan waktu reaksi Anda di dasbor digital interaktif. Hanya simulasi hiburan.',
    },
    'keyboard-symbols': {
      seoTitle: 'Simbol Em Dash (—), Derajat (°), Merek (™) & Mata Uang Salin Tempel – CardTara',
      seoDescription: 'Salin em dash (—), en dash (–), simbol derajat (°), merek dagang (™ ® ©), pound (£), euro (€), dan pecahan dalam satu klik.',
      h1: 'Simbol Em Dash, Derajat, Merek & Mata Uang',
      shortDesc: 'Salin simbol keyboard penting seperti em dash (—), derajat (°), hak cipta (© ™ ®), dan mata uang dalam satu klik.',
    },
    'case-converter': {
      seoTitle: 'Pengubah Huruf Besar Kecil & Pembersih Spasi Teks Gratis – CardTara',
      seoDescription: 'Ubah teks ke HURUF BESAR, huruf kecil, Title Case, Sentence case, serta hapus spasi berlebih dan baris kosong.',
      h1: 'Pengubah Huruf & Pembersih Spasi Teks',
      shortDesc: 'Ubah format huruf kapital, bersihkan spasi ganda, dan hitung kata serta karakter secara langsung.',
    },
    'greeting-card-maker': {
      seoTitle: 'Pembuat Kartu Ucapan & Kejutan Digital Gratis (2027) – CardTara',
      seoDescription:
        'Buat kartu ucapan digital animasi gratis untuk Tahun Baru 2027, Black Friday, Ulang Tahun, dan Natal lengkap dengan link berbagi & unduh PNG.',
      h1: 'Pembuat Kartu Ucapan & Kejutan',
      shortDesc:
        'Rancang amplop interaktif Tahun Baru 2027, Black Friday, ulang tahun, dan hari raya dengan 100+ ucapan serta ekspor PNG 1080×1350.',
    },
    'speaker-cleaner': {
      seoTitle: 'Pembersih Speaker HP Gratis 🔊 Keluarkan Air & Debu (165Hz) – CardTara',
      seoDescription:
        'Speaker HP kemasukan air atau suara cempreng? Keluarkan air dan bersihkan debu seketika dengan gelombang suara 165Hz. 100% gratis di browser.',
      h1: 'Pembersih Speaker & Pengeluar Air HP',
      shortDesc:
        'Keluarkan air dari speaker HP dan bersihkan debu dengan gelombang tekanan akustik 165Hz serta tes suara stereo.',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'Pembersih Privasi Prompt AI & Redaktor PII Gratis – CardTara',
      seoDescription:
        'Sembunyikan email, nomor HP, kartu kredit, SSN/NI, IP & API key secara offline sebelum menempel teks ke ChatGPT atau Claude.',
      h1: 'Pembersih Privasi Prompt AI (PII Redactor)',
      shortDesc:
        'Masking email, nomor HP, kartu, IP & kunci API secara 100% offline sebelum dikirim ke chatbot AI.',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Generator Timestamp Discord & Hitung Mundur Gratis – CardTara',
      seoDescription:
        'Ubah jadwal EST, PST, GMT atau waktu lokal menjadi kode hitung mundur <t:unix:R> Discord beserta pembuat pesan spoiler.',
      h1: 'Generator Timestamp & Pengumuman Discord',
      shortDesc:
        'Konversi tanggal & zona waktu menjadi hitung mundur <t:unix:R> dan pesan spoiler Discord secara instan.',
    },
    'linkedin-x-formatter': {
      seoTitle: 'Pemformat Teks LinkedIn & X + Pratinjau See More – CardTara',
      seoDescription:
        'Format teks tebal & miring Unicode untuk LinkedIn dan X, jaga baris kosong tetap rapi, dan cek batas 210 karakter See More.',
      h1: 'Pemformat Postingan LinkedIn & X',
      shortDesc:
        'Ubah teks pilihan menjadi tebal/miring Unicode, kunci spasi kosong & cek batas lipatan 210 karakter.',
    },
    'email-signature-generator': {
      seoTitle: 'Pembuat Tanda Tangan Email Gratis (Tanpa Watermark) – CardTara',
      seoDescription:
        'Buat tanda tangan HTML rapi untuk Gmail, Outlook & Apple Mail tanpa watermark dengan salin kaya 1-klik dan unduh file .html.',
      h1: 'Pembuat Tanda Tangan Email Gratis (No Watermark)',
      shortDesc:
        'Rancang signature HTML profesional untuk Gmail, Outlook & Apple Mail tanpa watermark atau daftar.',
    },
    'mic-webcam-tester': {
      seoTitle: 'Tes Mikrofon & Webcam Online (Cek Zoom & Meet) – CardTara',
      seoDescription:
        'Cek resolusi kamera webcam, level dB mikrofon langsung, dan rekam suara 6 detik secara lokal di browser sebelum meeting online.',
      h1: 'Tes Mikrofon & Webcam Sebelum Panggilan',
      shortDesc:
        'Pastikan kamera HD, meteran suara dB langsung & pemutaran rekaman 6 detik berfungsi mulus di browser.',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'Tes Dead Pixel Layar, Backlight Bleed & Cek Hz – CardTara',
      seoDescription:
        'Uji layar monitor, laptop & HP dalam layar penuh untuk mencari dead pixel, stuck pixel, backlight bleed & cek refresh rate Hz.',
      h1: 'Tes Dead Pixel, Layar & Refresh Rate Hz',
      shortDesc:
        'Deteksi dead pixel, IPS glow, backlight bleed & kecepatan refresh layar Hz secara layar penuh.',
    },
    'keyboard-tester': {
      seoTitle: 'Tes Keyboard Online, Ghosting NKRO & Key Chatter – CardTara',
      seoDescription:
        'Uji semua tombol keyboard online, ganti tata letak Windows/Mac, cek anti-ghosting NKRO & deteksi klik ganda tombol mekanik.',
      h1: 'Tes Tombol Keyboard & Anti-Ghosting',
      shortDesc:
        'Cek tombol macet, tata letak Windows/Mac, jumlah NKRO simultan & deteksi key chatter di browser.',
    },
    'digital-coloring-book': {
      seoTitle: 'Buku Mewarnai Online Gratis – Ubah Foto Jadi Gambar – CardTara',
      seoDescription:
        'Warnai 24 template gratis atau ubah foto sendiri menjadi halaman mewarnai langsung di browser. Warnai pakai kuas tangan atau tap fill, lalu unduh PNG/PDF.',
      h1: 'Buku Mewarnai Digital – Studio Mewarnai Online Gratis',
      shortDesc:
        'Warnai 24 template siap pakai atau ubah foto jadi sketsa hitam-putih, cetak A4, dan ekspor PNG/JPG/PDF.',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'Generator Lembar Kerja Siswa & Anak PDF Gratis (Matematika & Menulis) – CardTara',
      seoDescription:
        'Buat soal matematika, membaca jam, latihan menebalkan nama anak, kosakata, cari kata, sudoku & labirin dalam PDF A4/Letter lengkap dengan kunci jawaban.',
      h1: 'Studio Cetak Lembar Kerja Guru & Orang Tua Gratis',
      shortDesc:
        'Buat soal matematika, garis menebalkan nama anak, cari kata, dan teka-teki cetak A4 PDF tanpa watermark.',
    },
    'word-puzzle-games': {
      seoTitle: 'Game Tebak Kata Gratis – Wordle, Quordle, TTS & Algojo – CardTara',
      seoDescription:
        'Mainkan Wordle tanpa batas, Quordle, Cari Kata, Teka-Teki Silang, dan Hangman gratis di browser tanpa daftar dengan mode Harian & Latihan.',
      h1: 'Studio Game Teka-Teki Kata Gratis',
      shortDesc:
        'Wordle tanpa batas, Quordle, Cari Kata, Teka-Teki Silang, dan Hangman langsung di browser.',
    },
    'dragon-name-generator': {
      seoTitle: 'Generator Nama Naga Gratis – Api, Es & Fantasi – CardTara',
      seoDescription: 'Buat nama naga epik beserta arti dan julukan berdasarkan elemen Api, Es, Bayangan & Badai.',
      h1: 'Generator Nama Naga',
      shortDesc: 'Buat nama naga fantasi lengkap dengan makna dan gelar dalam satu klik.',
    },
    'random-state-generator': {
      seoTitle: 'Generator Negara Bagian AS Acak (50 Negara Bagian) – CardTara',
      seoDescription: 'Pilih negara bagian AS secara acak dengan filter wilayah, ibu kota, dan mode tanpa pengulangan.',
      h1: 'Generator Negara Bagian AS Acak',
      shortDesc: 'Acak 1 hingga 10 negara bagian Amerika lengkap dengan ibu kota dan kode pos.',
    },
    'warriors-name-generator': {
      seoTitle: 'Generator Nama Prajurit & Klan Gratis – CardTara',
      seoDescription: 'Buat nama klan prajurit (-kit, -paw, -star) serta nama kesatria RPG fantasi secara instan.',
      h1: 'Generator Nama Prajurit (Warriors)',
      shortDesc: 'Temukan nama klan dan prajurit fantasi unik untuk cerita dan game RPG.',
    },
    'random-object-generator': {
      seoTitle: 'Generator Benda Acak – Tebak Gambar & Ide Menulis – CardTara',
      seoDescription: 'Pilih benda acak sehari-hari, dapur, teknologi, dan alam lengkap dengan tingkat kesulitan.',
      h1: 'Generator Benda Acak',
      shortDesc: 'Dapatkan ide benda acak untuk tebak gambar, sketsa, dan permainan kelas.',
    },
    'random-pokemon-generator': {
      seoTitle: 'Generator Pokemon Acak – Pembuat Tim Gen 1–9 – CardTara',
      seoDescription: 'Acak spesies atau tim 6 Pokemon berdasarkan wilayah, tipe elemen, dan kelangkaan.',
      h1: 'Generator Pokemon Acak',
      shortDesc: 'Bangun tim Pokemon acak 1 hingga 6 slot dengan filter wilayah dan tipe.',
    },
    'random-birthday-generator': {
      seoTitle: 'Generator Tanggal Lahir Acak – Zodiak & Batu Kelahiran – CardTara',
      seoDescription: 'Buat tanggal lahir acak dengan rentang tahun kustom, format ISO/US/UK, zodiak, dan usia.',
      h1: 'Generator Tanggal Lahir Acak',
      shortDesc: 'Hasilkan tanggal ulang tahun acak lengkap dengan hari, zodiak, dan batu lahir.',
    },
    'random-celebrity-generator': {
      seoTitle: 'Generator Selebriti Acak – Aktor, Musisi & Atlet – CardTara',
      seoDescription: 'Acak tokoh terkenal dunia berdasarkan profesi dan era untuk kuis dan tebak kata.',
      h1: 'Generator Selebriti Acak',
      shortDesc: 'Pilih artis, musisi, atlet, dan ilmuwan terkenal secara acak dalam satu klik.',
    },
    'horse-name-generator': {
      seoTitle: 'Generator Nama Kuda – Kuda Pacu, Poni & Fantasi – CardTara',
      seoDescription: 'Buat nama kuda pacu, koboi, poni lucu, dan kuda perang fantasi lengkap dengan warna bulu.',
      h1: 'Generator Nama Kuda',
      shortDesc: 'Ide nama keren dan elegan untuk kuda pacu, poni, dan tunggangan game.',
    },
    'height-comparison': {
      seoTitle: 'Alat Perbandingan Tinggi Badan Visual (cm & ft/in) – CardTara',
      seoDescription: 'Bandingkan tinggi badan hingga 8 orang atau objek berdampingan dalam cm dan kaki/inci serta unduh grafik PNG gratis.',
      h1: 'Grafik Perbandingan Tinggi Badan',
      shortDesc: 'Lihat selisih tinggi badan pasangan, keluarga, atau karakter secara visual dalam cm dan ft/in.',
    },
    'bold-text-generator': {
      seoTitle: 'Generator Teks Tebal & Miring (Salin & Tempel) – CardTara',
      seoDescription: 'Buat teks tebal, miring, dan tebal miring gratis untuk LinkedIn, Instagram, dan WhatsApp lengkap dengan pratinjau langsung dan PNG.',
      h1: 'Generator Teks Tebal & Miring',
      shortDesc: 'Ubah teks ke Unicode bold/italic, *bold* WhatsApp, HTML Rich Copy, dan gambar PNG HD gratis.',
    },
  },
  it: {
    'heart-symbols': {
      seoTitle: 'Simboli Cuore Gratis da Copiare e Incollare ♡ ♥ ❤️ – CardTara',
      seoDescription: 'Copia gratis cuori rossi, rosa, neri, bianchi, spezzati e aesthetic in un clic con significati e combo.',
      h1: 'Simboli Cuore Copia e Incolla',
      shortDesc: 'Esplora cuori colorati, contorni minimal, decorazioni con ali e combinazioni pronte da copiare.',
    },
    emojis: {
      seoTitle: 'Emoji Gratis da Copiare e Incollare 😊 Cerca Online – CardTara',
      seoDescription: 'Cerca e copia emoji gratis in 1 clic tra 14 categorie con codici Unicode, significati e combinazioni.',
      h1: 'Esploratore e Selettore Emoji',
      shortDesc: 'Trova emoji per nome, stato d’animo o codice Unicode in 14 categorie organizzate.',
    },
    'aesthetic-symbols': {
      seoTitle: 'Simboli Aesthetic Gratis da Copiare e Incollare ✧ ✿ – CardTara',
      seoDescription: 'Copia stelline, lune, fiori, farfalle, scintille e divisori di testo aesthetic gratis per bio e note.',
      h1: 'Simboli Aesthetic e Divisori',
      shortDesc: 'Collezioni curate di stelle, fiori, cornici di testo e linee divisorie.',
    },
    'fancy-text': {
      seoTitle: 'Generatore di Testo Elegante Gratis – 25+ Font Unicode – CardTara',
      seoDescription: 'Trasforma testo normale in oltre 25 stili Unicode gratis: grassetto, corsivo, gotico, maiuscoletto e glitch.',
      h1: 'Generatore di Testo Elegante',
      shortDesc: 'Scrivi una volta e visualizza subito 25 trasformazioni Unicode dal vivo.',
    },
    'gaming-nicknames': {
      seoTitle: 'Generatore Nomi Gaming Gratis – Fortnite, Valorant & Co. – CardTara',
      seoDescription: 'Crea nickname e tag clan con simboli gratis per Valorant, Fortnite, PUBG, Roblox, Minecraft e Free Fire.',
      h1: 'Generatore di Nomi Gaming',
      shortDesc: 'Genera tag giocatore e nomi clan personalizzati per i tuoi giochi preferiti.',
    },
    kaomoji: {
      seoTitle: 'Kaomoji Gratis da Copiare e Incollare – Emoticon Giapponesi – CardTara',
      seoDescription: 'Copia emoticon kaomoji giapponesi gratis in 15 categorie: felice, amore, abbraccio, animali e altro.',
      h1: 'Collezione di Kaomoji Giapponesi',
      shortDesc: 'Esprimi ogni emozione con faccine di testo giapponesi in un clic.',
    },
    'invisible-text': {
      seoTitle: 'Generatore Testo Invisibile Gratis – Spazi Unicode – CardTara',
      seoDescription: 'Genera e copia caratteri invisibili Unicode gratis (U+3164, U+2800, U+200B) con conteggio esatto.',
      h1: 'Generatore di Testo Invisibile e Vuoto',
      shortDesc: 'Copia spazi Unicode invisibili per andare a capo su Instagram e nomi vuoti.',
    },
    'arrows-signs': {
      seoTitle: 'Frecce e Segni Gratis da Copiare e Incollare – CardTara',
      seoDescription: 'Copia frecce dritte, curve, decorative, segni di spunta (✓ ✔) e simboli in un clic.',
      h1: 'Frecce e Segni Copia e Incolla',
      shortDesc: 'Frecce direzionali, puntatori e spunte ordinate per documenti e social.',
    },
    'unicode-symbols': {
      seoTitle: 'Esploratore Simboli Unicode Gratis & Entità HTML – CardTara',
      seoDescription: 'Sfoglia simboli matematici, valute, tecnici, zodiaco e musica gratis con codice Unicode ed entità HTML.',
      h1: 'Esploratore di Simboli Unicode',
      shortDesc: 'Consulta punti di codice Unicode, entità HTML e simboli tecnici all’istante.',
    },
    'instagram-bio-maker': {
      seoTitle: 'Creatore Bio Instagram Gratis – Modelli e Font Eleganti – CardTara',
      seoDescription: 'Crea bio Instagram gratis con 13 modelli, anteprima 150 caratteri, font eleganti e divisori.',
      h1: 'Creatore di Bio per Instagram',
      shortDesc: 'Progetta biografie ordinate con modelli pronti e contatore da 150 caratteri.',
    },
    'discord-name-generator': {
      seoTitle: 'Generatore Nomi Discord Gratis – Idee Aesthetic – CardTara',
      seoDescription: 'Genera nomi visualizzati e soprannomi aesthetic gratis per Discord con font Unicode e simboli.',
      h1: 'Generatore di Nomi per Discord',
      shortDesc: 'Crea nomi creativi e tag con simboli ottimizzati per il limite di 32 caratteri.',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Generatore Nickname Roblox Gratis – Idee Nomi – CardTara',
      seoDescription: 'Trova idee gratis per nomi carini, divertenti, aesthetic e brevi compatibili con Roblox.',
      h1: 'Generatore di Nickname per Roblox',
      shortDesc: 'Idee creative adatte al limite di 3–20 caratteri di Roblox.',
    },
    'car-speed-test': {
      seoTitle: 'Test Velocità Auto Virtuale – Simulatore Tachimetro – CardTara',
      seoDescription: 'Simulatore virtuale di tachimetro nel browser con KM/H e MPH, sfide 0–100 e test di reazione. Solo svago.',
      h1: 'Simulatore Virtuale di Tachimetro',
      shortDesc: 'Metti alla prova riflessi e accelerazione virtuale su un cruscotto interattivo.',
    },
    'keyboard-symbols': {
      seoTitle: 'Trattino Lungo (—), Gradi (°), Marchi (™ © ®) e Valute – CardTara',
      seoDescription: 'Copia trattino lungo (—), trattino medio (–), gradi (°), marchi (™ ® ©), sterlina (£), euro (€) e frazioni in 1 clic.',
      h1: 'Trattino Lungo, Gradi, Marchi e Valute',
      shortDesc: 'Copia in un clic i simboli mancanti sulla tastiera: trattino (—), gradi (°), copyright e valute.',
    },
    'case-converter': {
      seoTitle: 'Convertitore Maiuscole Minuscole & Pulitore Testo Gratis – CardTara',
      seoDescription: 'Converti testo in MAIUSCOLO, minuscolo, Titolo, Frase ed elimina spazi doppi o interruzioni extra gratis.',
      h1: 'Convertitore Maiuscole e Pulitore Testo',
      shortDesc: 'Trasforma il formato del testo, pulisci gli spazi extra e conta le parole in tempo reale.',
    },
    'greeting-card-maker': {
      seoTitle: 'Creatore Biglietti di Auguri Animati Gratis (2027) – CardTara',
      seoDescription: 'Crea biglietti animati gratis per Capodanno 2027, Compleanno e Feste con link condivisibile e download PNG.',
      h1: 'Creatore di Biglietti e Sorprese',
      shortDesc: 'Progetta buste animate con coriandoli o fuochi d’artificio, link diretto ed esportazione PNG 1080×1350.',
    },
    'speaker-cleaner': {
      seoTitle: 'Pulisci Altoparlante Gratis 🔊 Espellere Acqua e Polvere (165Hz) – CardTara',
      seoDescription: 'Telefono caduto in acqua o audio ovattato? Espelli acqua e polvere dall’altoparlante con onde a 165Hz gratis.',
      h1: 'Pulisci Altoparlante ed Espulsione Acqua',
      shortDesc: 'Libera lo speaker dello smartphone da acqua e polvere con onde acustiche a 165Hz e test stereo.',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'Anonimizzatore Privacy IA & Oscuramento PII Offline – CardTara',
      seoDescription: 'Nascondi email, telefoni, carte, IP e chiavi API offline nel browser prima di incollare su ChatGPT o Claude.',
      h1: 'Oscuramento Privacy Prompt IA (PII)',
      shortDesc: 'Maschera dati sensibili e chiavi API al 100% offline prima di inviare testo alle chat IA.',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Generatore Timestamp Discord & Conto alla Rovescia Gratis – CardTara',
      seoDescription: 'Converti date e fusi orari in codici dinamici <t:unix:R> per Discord con anteprima e spoiler.',
      h1: 'Generatore Timestamp e Annunci Discord',
      shortDesc: 'Crea conti alla rovescia <t:unix:R> automatici per ogni fuso orario e annunci con ||spoiler||.',
    },
    'linkedin-x-formatter': {
      seoTitle: 'Formattatore Testo LinkedIn e X + Anteprima Vedi Altro – CardTara',
      seoDescription: 'Applica grassetto e corsivo Unicode su LinkedIn e X, mantieni righe vuote e controlla la soglia di 210 caratteri.',
      h1: 'Formattatore Post LinkedIn e X',
      shortDesc: 'Evidenzia parole in grassetto/corsivo Unicode e verifica il taglio "...vedi altro" a 210 caratteri.',
    },
    'email-signature-generator': {
      seoTitle: 'Generatore Firma Email Gratis (Senza Watermark) – CardTara',
      seoDescription: 'Crea firme HTML professionali per Gmail, Outlook e Apple Mail senza filigrana, con copia in 1 clic e file .html.',
      h1: 'Creatore Firme Email Gratis (No Watermark)',
      shortDesc: 'Realizza firme HTML pulite per Gmail, Outlook e Apple Mail senza filigrane o iscrizioni.',
    },
    'mic-webcam-tester': {
      seoTitle: 'Test Microfono e Webcam Online (Controllo Zoom & Meet) – CardTara',
      seoDescription: 'Verifica risoluzione webcam, inquadratura, livello dB microfono e registra 6 secondi di prova locale senza upload.',
      h1: 'Test Microfono e Webcam Pre-Chiamata',
      shortDesc: 'Controlla fotocamera HD, misuratore dB in tempo reale e audio registrato per 6s nel browser.',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'Test Pixel Morti Schermo, Backlight Bleed & Hz Gratis – CardTara',
      seoDescription: 'Controlla monitor, laptop e telefoni a schermo intero per pixel morti o bloccati, aloni IPS e frequenza Hz reale.',
      h1: 'Test Pixel Morti, Schermo e Frequenza Hz',
      shortDesc: 'Ispeziona pixel difettosi, backlight bleed e refresh rate Hz a tutto schermo.',
    },
    'keyboard-tester': {
      seoTitle: 'Test Tastiera Online, Anti-Ghosting NKRO & Key Chatter – CardTara',
      seoDescription: 'Prova tutti i tasti online, cambia layout Windows/Mac, verifica NKRO simultaneo e rileva doppi clic meccanici.',
      h1: 'Test Tastiera, NKRO e Ghosting',
      shortDesc: 'Verifica tasti bloccati, layout Windows/Mac, antighosting NKRO e difetti di doppio tocco.',
    },
    'digital-coloring-book': {
      seoTitle: 'Libro da Colorare Online Gratis – Trasforma Foto e Disegni – CardTara',
      seoDescription: 'Colora 24 disegni pronti o trasforma le tue foto in pagine da colorare nel browser. Dipingi a mano con pennello o secchiello e scarica PDF A4 o PNG.',
      h1: 'Libro da Colorare Digitale – Studio Creativo Gratis',
      shortDesc: 'Colora 24 modelli originali o converti foto in disegni in bianco e nero da stampare o scaricare.',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'Generatore Schede Didattiche PDF Gratis (Matematica e Pregrafismo) – CardTara',
      seoDescription: 'Crea schede stampabili A4/Letter con soluzioni: esercizi di matematica, orologi, pregrafismo con nomi personalizzati, crucipuzzle e labirinti.',
      h1: 'Studio Schede Didattiche Stampabili per Insegnanti e Genitori',
      shortDesc: 'Genera schede di matematica, pregrafismo tratteggiato, crucipuzzle e sudoku per bambini in PDF.',
    },
    'word-puzzle-games': {
      seoTitle: 'Giochi di Parole Gratis – Wordle, Quordle, Cruciverba e Impiccato – CardTara',
      seoDescription:
        'Gioca gratis a Wordle illimitato, Quordle, Crucipuzzle, Cruciverba e L’Impiccato nel browser senza registrazione.',
      h1: 'Suite di Giochi di Parole ed Enigmistica',
      shortDesc:
        'Wordle illimitato, Quordle, Crucipuzzle, Cruciverba e Impiccato gratis nel browser.',
    },
    'dragon-name-generator': {
      seoTitle: 'Generatore di Nomi di Draghi – Fuoco, Ghiaccio e Fantasia – CardTara',
      seoDescription: 'Crea nomi epici per draghi con significato, elemento e titolo in un clic.',
      h1: 'Generatore di Nomi di Draghi',
      shortDesc: 'Genera nomi di draghi di fuoco, ghiaccio, ombra e fantasia con significato.',
    },
    'random-state-generator': {
      seoTitle: 'Generatore Casuale di Stati USA (Tutti i 50 Stati) – CardTara',
      seoDescription: 'Estrai stati americani casuali filtrati per regione con capitale e modalità senza ripetizioni.',
      h1: 'Generatore Casuale di Stati USA',
      shortDesc: 'Scegli da 1 a 10 stati USA a caso per regione con capitale e sigla.',
    },
    'warriors-name-generator': {
      seoTitle: 'Generatore di Nomi di Guerrieri e Clan – CardTara',
      seoDescription: 'Genera nomi di clan guerrieri (-kit, -paw, -star) e nomi di guerrieri RPG fantasy.',
      h1: 'Generatore di Nomi di Guerrieri',
      shortDesc: 'Nomi per clan di gatti guerrieri ed eroi fantasy pronti da copiare.',
    },
    'random-object-generator': {
      seoTitle: 'Generatore di Oggetti Casuali – Disegno e Pictionary – CardTara',
      seoDescription: 'Estrai oggetti quotidiani, di cucina, tecnologia e natura con indizi e difficoltà.',
      h1: 'Generatore di Oggetti Casuali',
      shortDesc: 'Spunti immediati di oggetti casuali per disegno, Pictionary e scrittura.',
    },
    'random-pokemon-generator': {
      seoTitle: 'Generatore Casuale di Pokémon (Squadre Gen 1–9) – CardTara',
      seoDescription: 'Crea Pokémon o squadre casuali da 6 filtrando per regione, tipo e rarità.',
      h1: 'Generatore Casuale di Pokémon',
      shortDesc: 'Genera da 1 a 6 Pokémon casuali per regione, tipo e categoria.',
    },
    'random-birthday-generator': {
      seoTitle: 'Generatore di Compleanni Casuali – Data e Segno Zodiacale – CardTara',
      seoDescription: 'Genera date di nascita casuali con formato ISO/US/UK, zodiaco e pietra natale.',
      h1: 'Generatore di Compleanni Casuali',
      shortDesc: 'Crea date di nascita valide con giorno, età e segno zodiacale.',
    },
    'random-celebrity-generator': {
      seoTitle: 'Generatore di Celebrità Casuali – Attori, Musica e Sport – CardTara',
      seoDescription: 'Estrai personaggi famosi per professione ed epoca per quiz e giochi di società.',
      h1: 'Generatore di Celebrità Casuali',
      shortDesc: 'Scegli a caso attori, musicisti, atleti e scienziati famosi.',
    },
    'horse-name-generator': {
      seoTitle: 'Generatore di Nomi di Cavalli – Corsa, Pony e Fantasy – CardTara',
      seoDescription: 'Crea nomi per cavalli da corsa, western, dressage, pony e destrieri fantasy.',
      h1: 'Generatore di Nomi di Cavalli',
      shortDesc: 'Idee originali per cavalli da corsa, western, pony e giochi.',
    },
    'height-comparison': {
      seoTitle: 'Confronto Altezza Visivo Online (cm e Piedi/Pollici) – CardTara',
      seoDescription: 'Confronta le altezze di più persone o oggetti fianco a fianco in cm e piedi/pollici e scarica il grafico PNG.',
      h1: 'Grafico di Confronto Altezza',
      shortDesc: 'Visualizza la differenza di statura fino a 8 persone con scala doppia in cm e ft/in.',
    },
    'bold-text-generator': {
      seoTitle: 'Generatore di Testo in Grassetto e Corsivo (Copia e Incolla)',
      seoDescription: 'Genera testo in grassetto, corsivo e grassetto corsivo per LinkedIn, Instagram e WhatsApp con anteprima live e download PNG.',
      h1: 'Generatore di Testo in Grassetto e Corsivo',
      shortDesc: 'Crea testo grassetto Unicode, corsivo, *grassetto* WhatsApp e grafica PNG HD in un clic.',
    },
  },
  ru: {
    'heart-symbols': {
      seoTitle: 'Символы сердечки бесплатно скопировать ♡ ♥ ❤️ – CardTara',
      seoDescription: 'Копируйте красные, розовые, чёрные, белые, разбитые и эстетичные сердечки в 1 клик. Без регистрации.',
      h1: 'Символы сердечки — копировать и вставить',
      shortDesc: 'Цветные эмодзи-сердца, минималистичные контуры, крылышки и красивые комбинации в 1 клик.',
    },
    emojis: {
      seoTitle: 'Эмодзи копировать и вставить бесплатно 😊 Поиск смайлов – CardTara',
      seoDescription: 'Ищите и копируйте бесплатные эмодзи в 1 клик по 14 категориям с кодами Unicode и подборкой комбинаций.',
      h1: 'Поиск и подборщик эмодзи',
      shortDesc: 'Находите нужные смайлики по названию, настроению или коду Unicode.',
    },
    'aesthetic-symbols': {
      seoTitle: 'Красивые символы для ника и био бесплатно ✧ ✿ – CardTara',
      seoDescription: 'Копируйте звёздочки, луны, цветочки, бабочек, искры и разделители текста бесплатно для шапки профиля.',
      h1: 'Эстетичные символы и разделители',
      shortDesc: 'Подборки звёзд, цветов, рамок и декоративных линий для красивого оформления текста.',
    },
    'fancy-text': {
      seoTitle: 'Генератор красивого текста и шрифтов онлайн бесплатно – CardTara',
      seoDescription: 'Превратите обычный текст в 25+ красивых шрифтов Unicode: жирный, курсив, готический, капитель и глитч.',
      h1: 'Генератор красивого текста',
      shortDesc: 'Введите фразу один раз и сразу примерьте 25 вариантов шрифтов Unicode.',
    },
    'gaming-nicknames': {
      seoTitle: 'Генератор игровых ников бесплатно – CS2, Valorant, PUBG – CardTara',
      seoDescription: 'Создавайте крутые игровые никнеймы и теги кланов с символами для Valorant, CS2, PUBG, Roblox и Minecraft.',
      h1: 'Генератор игровых никнеймов',
      shortDesc: 'Стильные ники и клановые теги с символами для популярных игр в один клик.',
    },
    kaomoji: {
      seoTitle: 'Каомодзи копировать и вставить – Японские смайлики – CardTara',
      seoDescription: 'Копируйте японские текстовые смайлики каомодзи бесплатно в 15 категориях: радость, любовь, объятия, котики.',
      h1: 'Коллекция японских каомодзи',
      shortDesc: 'Выражайте любые эмоции с помощью текстовых японских смайлов в один клик.',
    },
    'invisible-text': {
      seoTitle: 'Невидимый текст (пустой символ) скопировать бесплатно – CardTara',
      seoDescription: 'Создавайте и копируйте невидимые символы Unicode (U+3164, U+2800, U+200B) с точным счётчиком длины.',
      h1: 'Генератор невидимого текста и пустых строк',
      shortDesc: 'Копируйте пустые символы Unicode для отступов в Instagram и невидимых ников.',
    },
    'arrows-signs': {
      seoTitle: 'Стрелки, галочки (✓ ✔) и знаки скопировать бесплатно – CardTara',
      seoDescription: 'Копируйте прямые и изогнутые стрелки, галочки, крестики и указатели в один клик для любых документов.',
      h1: 'Стрелки и знаки — копировать и вставить',
      shortDesc: 'Аккуратные стрелки, указатели и галочки для презентаций, списков и соцсетей.',
    },
    'unicode-symbols': {
      seoTitle: 'Таблица символов Unicode и HTML-сущностей бесплатно – CardTara',
      seoDescription: 'Математические знаки, валюты, клавиши, зодиак и ноты с кодами U+ и HTML-сущностями в одном справочнике.',
      h1: 'Справочник символов Unicode',
      shortDesc: 'Быстрый поиск символов по категориям с просмотром U+ кода и HTML-сущности.',
    },
    'instagram-bio-maker': {
      seoTitle: 'Конструктор био (шапки профиля) Instagram бесплатно – CardTara',
      seoDescription: 'Оформите шапку профиля Instagram с 13 шаблонами, счётчиком на 150 символов, шрифтами и разделителями.',
      h1: 'Конструктор био для Instagram',
      shortDesc: 'Создавайте аккуратное описание профиля с шаблонами и счётчиком 150 символов.',
    },
    'discord-name-generator': {
      seoTitle: 'Генератор ников для Discord бесплатно – Красивые имена – CardTara',
      seoDescription: 'Генерируйте стильные и эстетичные отображаемые имена для Discord со шрифтами Unicode и рамками.',
      h1: 'Генератор ников для Discord',
      shortDesc: 'Стильные ники и теги для сервера Discord в пределах лимита 32 символа.',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Генератор ников для Roblox бесплатно – Идеи имен – CardTara',
      seoDescription: 'Подберите милые, смешные и короткие никнеймы для Roblox, подходящие под правила от 3 до 20 символов.',
      h1: 'Генератор ников для Roblox',
      shortDesc: 'Свежие идеи никнеймов с учётом ограничений длины от 3 до 20 символов в Roblox.',
    },
    'car-speed-test': {
      seoTitle: 'Виртуальный тест скорости – Симулятор спидометра – CardTara',
      seoDescription: 'Браузерный симулятор спидометра с переключением КМ/Ч и МИЛЬ/Ч, разгоном 0–100 и проверкой реакции.',
      h1: 'Виртуальный симулятор спидометра',
      shortDesc: 'Проверьте скорость реакции и виртуальный разгон на интерактивной приборной панели.',
    },
    'keyboard-symbols': {
      seoTitle: 'Длинное тире (—), градус (°), знаки ™ © ® и валюты – CardTara',
      seoDescription: 'Копируйте длинное тире (—), короткое тире (–), знак градуса (°), ™ © ®, валюты (£ € ₽) и дроби в 1 клик.',
      h1: 'Длинное тире, градус, копирайт и валюты',
      shortDesc: 'Копируйте в один клик редкие знаки клавиатуры: длинное тире (—), градус (°), ™ © ® и дроби.',
    },
    'case-converter': {
      seoTitle: 'Конвертер регистра текста и очистка пробелов онлайн – CardTara',
      seoDescription: 'Меняйте регистр на ЗАГЛАВНЫЕ, строчные, С Заглавной Буквы и удаляйте лишние пробелы и переносы строк.',
      h1: 'Конвертер регистра и очистка текста',
      shortDesc: 'Быстрая смена регистра, удаление лишних пробелов и подсчёт слов и символов.',
    },
    'greeting-card-maker': {
      seoTitle: 'Бесплатный конструктор открыток с анимацией (2027) – CardTara',
      seoDescription: 'Создавайте анимированные открытки на Новый год 2027 и день рождения со ссылкой для отправки и PNG-скачиванием.',
      h1: 'Конструктор поздравительных открыток',
      shortDesc: 'Создавайте интерактивные конверты с салютом и конфетти, ссылкой и экспортом PNG 1080×1350.',
    },
    'speaker-cleaner': {
      seoTitle: 'Очистка динамика телефона от воды и пыли (165 Гц) – CardTara',
      seoDescription: 'В телефон попала вода или хрипит звук? Выбейте воду и пыль из динамика волнами 165 Гц бесплатно в браузере.',
      h1: 'Очистка динамика от воды и пыли',
      shortDesc: 'Удалите влагу и пыль из динамика смартфона звуковыми волнами 165 Гц и проверьте стерео.',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'Скрытие личных данных для ChatGPT (PII Маскировка) – CardTara',
      seoDescription: 'Автоматически заменяйте email, телефоны, карты, IP и API-ключи офлайн перед отправкой текста в ChatGPT или Claude.',
      h1: 'AI-защита данных и очистка промптов',
      shortDesc: 'Безопасно скрывайте личные данные и токены 100% офлайн прямо в браузере.',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Генератор таймстемпов Discord и таймеров <t:unix:R> – CardTara',
      seoDescription: 'Конвертируйте дату и часовой пояс в динамический код <t:unix:R> для Discord с предпросмотром и спойлерами.',
      h1: 'Генератор таймстемпов и объявлений Discord',
      shortDesc: 'Создавайте автоматические отсчёты <t:unix:R> для любого часового пояса и тексты со спойлерами.',
    },
    'linkedin-x-formatter': {
      seoTitle: 'Форматирование постов LinkedIn и X + предпросмотр – CardTara',
      seoDescription: 'Добавляйте жирный и курсивный текст Unicode для LinkedIn и X, сохраняйте пустые строки и проверяйте 210 символов.',
      h1: 'Форматирование текста для LinkedIn и X',
      shortDesc: 'Выделяйте фразы жирным/курсивом Unicode и проверяйте срез «...ещё» на 210 символах.',
    },
    'email-signature-generator': {
      seoTitle: 'Генератор подписи для Email бесплатно (без водяных знаков) – CardTara',
      seoDescription: 'Создайте аккуратную HTML-подпись для Gmail, Outlook и Apple Mail без водяных знаков с копированием в 1 клик.',
      h1: 'Конструктор подписи для Email (без знаков)',
      shortDesc: '4 профессиональных шаблона HTML-подписи для Gmail и Outlook без регистрации и водяных знаков.',
    },
    'mic-webcam-tester': {
      seoTitle: 'Онлайн-тест микрофона и веб-камеры (Zoom и Meet) – CardTara',
      seoDescription: 'Проверьте разрешение камеры, уровень громкости микрофона в дБ и запишите 6-секундный тест голоса без загрузки в сеть.',
      h1: 'Тест микрофона и камеры перед звонком',
      shortDesc: 'Проверьте HD-камеру, шкалу громкости дБ и 6-секундную запись голоса локально в браузере.',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'Тест монитора на битые пиксели, засветку и Гц – CardTara',
      seoDescription: 'Проверьте экран на битые и застрявшие пиксели, засветы IPS и реальную частоту обновления (Гц) в полноэкранном режиме.',
      h1: 'Тест битых пикселей, засветов и Гц экрана',
      shortDesc: 'Полноэкранные заливки RGB, чёрный и серый экраны плюс живой измеритель герцовки (Гц).',
    },
    'keyboard-tester': {
      seoTitle: 'Онлайн-тест клавиатуры, Anti-Ghosting NKRO и дребезг – CardTara',
      seoDescription: 'Проверьте каждую клавишу, переключайте раскладку Windows/Mac, измерьте NKRO и найдите двойные срабатывания.',
      h1: 'Тест клавиш, NKRO и дребезга клавиатуры',
      shortDesc: 'Поиск залипших клавиш, проверка одновременных нажатий NKRO и двойного нажатия (<35 мс).',
    },
    'digital-coloring-book': {
      seoTitle: 'Онлайн-раскраска бесплатно – Раскраски из фото и шаблоны – CardTara',
      seoDescription: 'Раскрашивайте 24 шаблона или превращайте свои фото в контурные раскраски в браузере. Рисуйте кистью или заливкой, печатайте и скачивайте PNG/PDF.',
      h1: 'Цифровая книга-раскраска – Бесплатная студия онлайн',
      shortDesc: '24 готовые векторные раскраски и локальный конвертер фото в ч/б контуры для рисования и печати.',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'Генератор рабочих листов и прописей для печати PDF бесплатно – CardTara',
      seoDescription: 'Создавайте карточки по математике с ответами, прописи имён, поиск слов, судоку и лабиринты в формате A4 PDF без водяных знаков.',
      h1: 'Студия печатных рабочих листов для учителей и родителей',
      shortDesc: 'Примеры по математике, прописи по точкам, часики, поиск слов и лабиринты с ответами в PDF.',
    },
    'word-puzzle-games': {
      seoTitle: 'Игры в слова бесплатно – Wordle, Quordle, Кроссворд и Виселица – CardTara',
      seoDescription:
        'Играйте в безлимитный Wordle, Quordle, Поиск слов, Кроссворд и Виселицу прямо в браузере бесплатно и без регистрации.',
      h1: 'Набор словесных игр и головоломок',
      shortDesc:
        'Безлимитный Wordle, Quordle, Поиск слов, Кроссворд и Виселица в одном месте.',
    },
    'dragon-name-generator': {
      seoTitle: 'Генератор имён драконов – Огонь, Лёд и Фэнтези – CardTara',
      seoDescription: 'Создавайте эпические имена драконов по стихиям и тонам со значением и титулами.',
      h1: 'Генератор имён драконов',
      shortDesc: 'Имена огненных, ледяных, теневых и древних драконов в один клик.',
    },
    'random-state-generator': {
      seoTitle: 'Случайный штат США – Генератор из 50 штатов и столиц – CardTara',
      seoDescription: 'Выбирайте случайные штаты США по регионам со столицами и режимом без повторов.',
      h1: 'Генератор случайных штатов США',
      shortDesc: 'Выбор от 1 до 10 штатов США по регионам с указанием столицы и кода.',
    },
    'warriors-name-generator': {
      seoTitle: 'Генератор имён воинов и племён (Коты-воители и RPG) – CardTara',
      seoDescription: 'Создавайте имена племён (-kit, -paw, -star) и фэнтези-воинов онлайн бесплатно.',
      h1: 'Генератор имён воинов',
      shortDesc: 'Имена для лесных кланов и воинов фэнтези RPG с описанием черт.',
    },
    'random-object-generator': {
      seoTitle: 'Генератор случайных предметов – Рисование и Игры – CardTara',
      seoDescription: 'Случайные предметы быта, кухни, техники и природы с подсказками и сложностью.',
      h1: 'Генератор случайных предметов',
      shortDesc: 'Идеи предметов для скетчей, крокодила, Pictionary и историй.',
    },
    'random-pokemon-generator': {
      seoTitle: 'Случайный генератор Покемонов (Команды 1–9 поколений) – CardTara',
      seoDescription: 'Генерация случайных покемонов и команд из 6 слотов с фильтром по региону и типу.',
      h1: 'Генератор случайных Покемонов',
      shortDesc: 'Создайте команду из 1–6 покемонов с выбором региона, стихии и редкости.',
    },
    'random-birthday-generator': {
      seoTitle: 'Генератор случайных дней рождения – Дата и Зодиак – CardTara',
      seoDescription: 'Генерация случайных дат рождения в форматах ISO/US/UK со знаком зодиака и камнем.',
      h1: 'Генератор случайных дат рождения',
      shortDesc: 'Случайные дни рождения с возрастом, днём недели и знаком зодиака.',
    },
    'random-celebrity-generator': {
      seoTitle: 'Генератор случайных знаменитостей – Актёры, Музыка, Спорт – CardTara',
      seoDescription: 'Случайный выбор известных актёров, музыкантов, спортсменов и учёных по эпохам.',
      h1: 'Генератор случайных знаменитостей',
      shortDesc: 'Подбор известных личностей по профессии и эпохе для викторин.',
    },
    'horse-name-generator': {
      seoTitle: 'Генератор кличек лошадей – Скакуны, Пони и Фэнтези – CardTara',
      seoDescription: 'Создавайте имена для скаковых, вестерн, выездковых лошадей и милых пони.',
      h1: 'Генератор кличек лошадей',
      shortDesc: 'Подбор кличек для скакунов, пони, ранчо и фэнтези-коней.',
    },
    'height-comparison': {
      seoTitle: 'Сравнение роста онлайн – Визуальный график (см и футы) – CardTara',
      seoDescription: 'Сравнивайте рост людей и объектов рядом на точной шкале в см и футах/дюймах с экспортом в PNG.',
      h1: 'Визуальное сравнение роста',
      shortDesc: 'Сравните рост до 8 человек или предметов одновременно в см и футах.',
    },
    'bold-text-generator': {
      seoTitle: 'Генератор жирного текста и курсива (Копировать) – CardTara',
      seoDescription: 'Создавайте жирный, курсивный и жирный курсивный текст для LinkedIn, Instagram и WhatsApp с живым превью и экспортом в PNG.',
      h1: 'Генератор жирного текста и курсива',
      shortDesc: 'Unicode жирный и курсив, форматирование WhatsApp *жирный*, HTML-копирование и HD PNG.',
    },
  },
  ar: {
    'heart-symbols': {
      seoTitle: 'رموز قلوب مجانية للنسخ واللصق ♡ ♥ ❤️ – CardTara',
      seoDescription: 'انسخ قلوب حمراء، وردية، سوداء، بيضاء، مكسورة وجمالية بنقرة واحدة مع المعاني والتركيبات.',
      h1: 'رموز القلوب نسخ ولصق',
      shortDesc: 'قلوب ملونة، خطوط بسيطة، وزخارف أجنحة جاهزة للنسخ بنقرة واحدة.',
    },
    emojis: {
      seoTitle: 'رموز تعبيرية مجانية للنسخ واللصق 😊 بحث فوري – CardTara',
      seoDescription: 'ابحث عن الإيموجي وانسخه مجاناً بنقرة واحدة عبر 14 فئة مع أكواد يونيكود ومجموعات جاهزة.',
      h1: 'مستكشف ومحدد الرموز التعبيرية',
      shortDesc: 'اعثر على الإيموجي بالاسم أو الحالة المزاجية أو كود يونيكود في 14 فئة منظمة.',
    },
    'aesthetic-symbols': {
      seoTitle: 'رموز جمالية وفواصل نصوص مجانية ✧ ✿ – CardTara',
      seoDescription: 'انسخ نجوم، أقمار، أزهار، فراشات، بريق وفواصل نصوص جمالية مجاناً للسيرة الذاتية والملاحظات.',
      h1: 'رموز جمالية وفواصل نصوص',
      shortDesc: 'مجموعات مختارة من النجوم والزهور والرموز الجمالية والفواصل لتزيين السيرة الذاتية.',
    },
    'fancy-text': {
      seoTitle: 'مولد النصوص المزخرفة مجاناً – أكثر من 25 نمط خط يونيكود – CardTara',
      seoDescription: 'حوّل النص العادي إلى أكثر من 25 نمط يونيكود مجاناً: عريض، مائل، متصل، حروف صغيرة وتأثير جليتش.',
      h1: 'مولد النصوص المزخرفة',
      shortDesc: 'اكتب نصك وشاهد 25 تحويلاً مباشراً بخطوط يونيكود الحقيقية مع نسخ فوري.',
    },
    'gaming-nicknames': {
      seoTitle: 'مولد أسماء الألعاب مجاناً – فري فاير وببجي وروبلوكس – CardTara',
      seoDescription: 'أنشئ أسماء لاعبين وزخارف كلانات لـ فري فاير وببجي وفالورانت وروبلوكس وماينكرافت.',
      h1: 'مولد أسماء الألعاب وزخرفة النك نيم',
      shortDesc: 'أنشئ ألقاباً فريدة وزخارف كلان جاهزة لألعابك المفضلة بنقرة واحدة.',
    },
    kaomoji: {
      seoTitle: 'رموز كاواموجي يابانية للنسخ واللصق – إيموجي نصي – CardTara',
      seoDescription: 'انسخ تعبيرات كاواموجي يابانية مجاناً في 15 فئة: سعادة، حب، عناق، حيوانات، وغضب.',
      h1: 'رموز كاواموجي اليابانية',
      shortDesc: 'عبّر عن مشاعرك بتعبيرات وجه نصية يابانية لطيفة بنقرة واحدة.',
    },
    'invisible-text': {
      seoTitle: 'مولد النصوص غير المرئية والحروف الفارغة مجاناً – CardTara',
      seoDescription: 'أنشئ وانسخ رموز فارغة غير مرئية (U+3164, U+2800) مع عداد دقيق للأحرف.',
      h1: 'مولد النصوص غير المرئية والحروف الفارغة',
      shortDesc: 'انسخ مسافات يونيكود غير مرئية لفواصل أسطر انستغرام والأسماء المخفية.',
    },
    'arrows-signs': {
      seoTitle: 'رموز الأسهم وعلامات الصح للنسخ واللصق – CardTara',
      seoDescription: 'انسخ أسهم مستقيمة ومنحنية وعلامات صح (✓ ✔) وإشارات اتجاهية بنقرة واحدة.',
      h1: 'رموز الأسهم وعلامات الصح',
      shortDesc: 'أسهم اتجاهية ومؤشرات وعلامات صح منظمة للمستندات ومنشورات التواصل.',
    },
    'unicode-symbols': {
      seoTitle: 'مستكشف رموز يونيكود وكيانات HTML مجاناً – CardTara',
      seoDescription: 'تصفح رموز الرياضيات والعملات والأبراج والموسيقى مع كود U+ وكيانات HTML.',
      h1: 'مستكشف رموز يونيكود وكيانات HTML',
      shortDesc: 'دليل مرجعي شامل لنقاط كود يونيكود وكيانات HTML والرموز التقنية.',
    },
    'instagram-bio-maker': {
      seoTitle: 'صانع بايو انستغرام مجاناً – قوالب وخطوط أنيقة – CardTara',
      seoDescription: 'نسق سيرة ذاتية لانستغرام مع 13 قالباً، ومعاينة حية لـ 150 حرفاً وخطوط مزخرفة وفواصل.',
      h1: 'صانع السيرة الذاتية لانستغرام',
      shortDesc: 'صمم سيرة ذاتية منسقة بدقة مع قوالب جاهزة وعداد 150 حرفاً حياً.',
    },
    'discord-name-generator': {
      seoTitle: 'مولد أسماء ديسكورد مجاناً – أفكار نك نيم جمالية – CardTara',
      seoDescription: 'أنشئ أسماء عرض وألقاب مميزة لسيرفرات ديسكورد بخطوط يونيكود ورموز جميلة.',
      h1: 'مولد أسماء ديسكورد المزخرفة',
      shortDesc: 'أنشئ أسماء إبداعية وإطارات مميزة متوافقة مع حد 32 حرفاً في ديسكورد.',
    },
    'roblox-nickname-generator': {
      seoTitle: 'مولد أسماء روبلوكس مجاناً – أفكار نك نيم مقبولة – CardTara',
      seoDescription: 'اكتشف أفكار أسماء لطيفة وجذابة لروبلوكس متوافقة مع شروط 3 إلى 20 حرفاً.',
      h1: 'مولد أسماء وألقاب روبلوكس',
      shortDesc: 'أفكار نك نيم إبداعية مصممة وفق قواعد الأسماء في روبلوكس.',
    },
    'car-speed-test': {
      seoTitle: 'اختبار سرعة السيارة الافتراضي – محاكي عداد السرعة – CardTara',
      seoDescription: 'محاكي عداد سرعة تفاعلي في المتصفح مع تبديل كم/س وميل/س وتحدي 0–100 وسرعة رد الفعل.',
      h1: 'محاكي سرعة السيارة الافتراضي',
      shortDesc: 'اختبر زمن رد الفعل والتسارع الافتراضي عبر لوحة عدادات تفاعلية ممتعة.',
    },
    'keyboard-symbols': {
      seoTitle: 'شرطة Em (—) ورمز الدرجة (°) والعلامات التجارية والعملات – CardTara',
      seoDescription: 'انسخ الشرطة الطويلة (—)، رمز الدرجة (°)، العلامات التجارية (™ © ®)، الجنيه واليورو والكسور بنقرة واحدة.',
      h1: 'شرطة Em ورمز الدرجة والعلامات التجارية',
      shortDesc: 'نسخ بنقرة واحدة للرموز النادرة: الشرطة الطويلة (—)، الدرجة (°)، حقوق النشر والعملات.',
    },
    'case-converter': {
      seoTitle: 'محول حالة الأحرف ومنظف المسافات مجاناً – CardTara',
      seoDescription: 'حوّل النص إلى أحرف كبيرة أو صغيرة أو Title Case ونظف المسافات المزدوجة بنقرة واحدة.',
      h1: 'محول حالة الأحرف ومنظف المسافات',
      shortDesc: 'تحويل الحروف وتنظيف الفراغات وحساب الكلمات والأحرف في الوقت الفعلي.',
    },
    'greeting-card-maker': {
      seoTitle: 'صانع بطاقات التهنئة والمفاجآت المتحركة مجاناً (2027) – CardTara',
      seoDescription: 'أنشئ بطاقات رقمية متحركة لرأس السنة 2027 والأعياد مع رابط للمشاركة وتحميل PNG.',
      h1: 'صانع بطاقات التهنئة والمفاجآت الرقمية',
      shortDesc: 'صمم مظاريف تفاعلية مع ألعاب نارية وكونفيتي ورابط مشاركة وتصدير PNG عالي الدقة.',
    },
    'speaker-cleaner': {
      seoTitle: 'منظف مكبر الصوت مجاناً 🔊 إخراج الماء والغبار (165Hz) – CardTara',
      seoDescription: 'هل سقط هاتفك في الماء؟ تخلص من الماء والغبار عبر موجات صوتية 165 هرتز مجاناً في المتصفح.',
      h1: 'منظف مكبر الصوت وطارد الماء',
      shortDesc: 'تخلص من الرطوبة والغبار العالق في سماعة الهاتف بموجات 165 هرتز واختبار ستيريو.',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'أداة حماية الخصوصية ومسح البيانات من أوامر الذكاء الاصطناعي – CardTara',
      seoDescription: 'أخفِ البريد وأرقام الهواتف والبطاقات ومفاتيح API بأمان 100% دون اتصال قبل إرسالها لـ ChatGPT.',
      h1: 'أداة حماية الخصوصية ومسح البيانات من أوامر AI',
      shortDesc: 'تشفير وحجب البيانات الحساسة ومفاتيح API محلياً في المتصفح قبل إرسالها للذكاء الاصطناعي.',
    },
    'discord-timestamp-generator': {
      seoTitle: 'مولد التوقيت والعد التنازلي لديسكورد مجاناً <t:unix:R> – CardTara',
      seoDescription: 'حوّل التواريخ والمناطق الزمنية إلى كود ديناميكي <t:unix:R> لديسكورد مع معاينة ورسائل سبويلر.',
      h1: 'مولد التوقيت والعد التنازلي لديسكورد',
      shortDesc: 'أنشئ عدادات تنازلية تتكيف مع التوقيت المحلي لكل عضو ورسائل إعلانات مع ||spoiler||.',
    },
    'linkedin-x-formatter': {
      seoTitle: 'منسق نصوص لينكد إن وتويتر (X) + معاينة عرض المزيد – CardTara',
      seoDescription: 'طبّق الخط العريض والمائل على لينكد إن وX، واحتفظ بالأسطر الفارغة وتحقق من حد 210 أحرف.',
      h1: 'منسق نصوص لينكد إن وتويتر (X)',
      shortDesc: 'تنسيق الخط العريض والمائل عبر يونيكود ومعاينة موضع زر "...عرض المزيد" عند 210 أحرف.',
    },
    'email-signature-generator': {
      seoTitle: 'مولد توقيع البريد الإلكتروني HTML مجاناً (بدون علامة مائية) – CardTara',
      seoDescription: 'أنشئ توقيع بريد إلكتروني أنيق لـ Gmail و Outlook بدون علامة مائية مع نسخ بنقرة واحدة وتنزيل .html.',
      h1: 'مولد توقيع البريد الإلكتروني HTML (بدون علامة)',
      shortDesc: '4 قوالب احترافية لتواقيع Gmail و Outlook بدون تسجيل وبدون علامات مائية.',
    },
    'mic-webcam-tester': {
      seoTitle: 'اختبار الميكروفون وكاميرا الويب أونلاين (قبل Zoom و Meet) – CardTara',
      seoDescription: 'تحقق من دقة الكاميرا والإضاءة ومستوى ديسيبل للميكروفون وسجل 6 ثوانٍ محلياً بدون رفع.',
      h1: 'اختبار الميكروفون وكاميرا الويب قبل المكالمات',
      shortDesc: 'فحص جودة الكاميرا ومقياس ديسيبل الصوتي وتسجيل تجريبي 6 ثوانٍ محلياً في المتصفح.',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'اختبار البكسل التالف وتسريب الإضاءة ومعدل التحديث (Hz) – CardTara',
      seoDescription: 'افحص شاشة الكمبيوتر أو الهاتف بملء الشاشة لاكتشاف البكسلات الميتة أو العالقة وتردد الشاشة الحقيقي.',
      h1: 'اختبار البكسل التالف وتسريب الإضاءة ومعدل التحديث',
      shortDesc: 'أنماط ألوان بملء الشاشة RGB وأسود لاكتشاف عيوب الشاشة مع قياس هرتز الشاشة المباشر.',
    },
    'keyboard-tester': {
      seoTitle: 'اختبار لوحة المفاتيح أونلاين، فحص الأزرار والضغط المتزامن (NKRO) – CardTara',
      seoDescription: 'افحص كل مفتاح في لوحة المفاتيح، بدّل تخطيط Windows/Mac، وقس الضغط المتزامن ونقر التكرار.',
      h1: 'اختبار أزرار لوحة المفاتيح والضغط المتزامن (NKRO)',
      shortDesc: 'كشف الأزرار المعطلة، دعم الضغط المتزامن، واكتشاف النقر المزدوج غير المقصود في المتصفح.',
    },
    'digital-coloring-book': {
      seoTitle: 'كتاب التلوين الرقمي مجاناً – حوّل صورك لصفحات تلوين – CardTara',
      seoDescription: 'لوّن 24 قالباً جاهزاً أو حوّل صورك إلى رسومات للتلوين في المتصفح. ارسم بالفرشاة يدوياً أو املأ الألوان وصدّر ملف PNG أو PDF للطباعة.',
      h1: 'كتاب التلوين الرقمي – استوديو التلوين المجاني',
      shortDesc: 'لوّن 24 قالباً أصلياً أو حوّل أي صورة إلى رسمة بالأبيض والأسود للتلوين والطباعة بدون تسجيل.',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'صانع أوراق العمل التعليمية والتمارين PDF مجاناً للمعلمين – CardTara',
      seoDescription: 'أنشئ أوراق عمل للطباعة A4/Letter مع مفتاح الإجابات: تمارين رياضيات، قراءة الساعة، تتبع الأسماء، ألغاز البحث عن الكلمات ومتاهات.',
      h1: 'استوديو طباعة أوراق العمل للمعلمين وأولياء الأمور',
      shortDesc: 'أنشئ تمارين رياضيات، أوراق تتبع الخطوط، وسودوكو ومتاهات قابلة للطباعة بصيغة PDF مجاناً.',
    },
    'word-puzzle-games': {
      seoTitle: 'ألعاب كلمات مجانية – Wordle وQuordle والكلمات المتقاطعة والمشنقة – CardTara',
      seoDescription:
        'العب Wordle بلا حدود، Quordle، البحث عن الكلمات، الكلمات المتقاطعة ولعبة المشنقة مجاناً في المتصفح بدون تسجيل.',
      h1: 'استوديو ألعاب الكلمات والألغاز',
      shortDesc:
        'ألعاب Wordle بلا حدود، Quordle، البحث عن الكلمات، الكلمات المتقاطعة والمشنقة في المتصفح.',
    },
    'dragon-name-generator': {
      seoTitle: 'مولد أسماء التنانين – النار والجليد والخيال – CardTara',
      seoDescription: 'ابتكر أسماء تنانين ملحمية حسب العنصر والنبرة مع المعاني والألقاب بضغطة واحدة.',
      h1: 'مولد أسماء التنانين',
      shortDesc: 'إنشاء أسماء تنانين خيالية مع المعاني والألقاب للقصص والألعاب.',
    },
    'random-state-generator': {
      seoTitle: 'مولد الولايات الأمريكية العشوائي (50 ولاية) – CardTara',
      seoDescription: 'اختر ولاية أمريكية عشوائية حسب المنطقة مع العاصمة ووضع عدم التكرار.',
      h1: 'مولد الولايات الأمريكية العشوائي',
      shortDesc: 'اسحب 1 إلى 10 ولايات أمريكية عشوائياً مع العاصمة والاختصار.',
    },
    'warriors-name-generator': {
      seoTitle: 'مولد أسماء المحاربين والقبائل الخيالية – CardTara',
      seoDescription: 'أنشئ أسماء قبائل المحاربين وشخصيات RPG الخيالية فوراً ومجاناً.',
      h1: 'مولد أسماء المحاربين',
      shortDesc: 'أسماء محاربين وأبطال قبائل جاهزة للنسخ والاستخدام في القصص.',
    },
    'random-object-generator': {
      seoTitle: 'مولد الأشياء العشوائية – للرسم والألعاب والكتابة – CardTara',
      seoDescription: 'احصل على أشياء عشوائية يومية وتقنية وطبيعية مع مستوى الصعوبة والتلميحات.',
      h1: 'مولد الأشياء العشوائية',
      shortDesc: 'أفكار أشياء عشوائية لألعاب الرسم والتحديات والكتابة الإبداعية.',
    },
    'random-pokemon-generator': {
      seoTitle: 'مولد البوكيمون العشوائي (فرق من 1 إلى 9 أجيال) – CardTara',
      seoDescription: 'أنشئ بوكيمون أو فريقاً عشوائياً من 6 عناصر مع التصفية حسب المنطقة والنوع.',
      h1: 'مولد البوكيمون العشوائي',
      shortDesc: 'كوّن فريق بوكيمون عشوائياً من 1 إلى 6 حسب المنطقة والنوع والندرة.',
    },
    'random-birthday-generator': {
      seoTitle: 'مولد أعياد الميلاد العشوائية – التاريخ والبرج – CardTara',
      seoDescription: 'أنشئ تواريخ ميلاد عشوائية مع العمر والبرج الفلكي وحجر الميلاد.',
      h1: 'مولد أعياد الميلاد العشوائية',
      shortDesc: 'تواريخ ميلاد عشوائية دقيقة بصيغ متعددة مع البرج واليوم.',
    },
    'random-celebrity-generator': {
      seoTitle: 'مولد المشاهير العشوائي – ممثلون وموسيقيون ورياضيون – CardTara',
      seoDescription: 'اختر مشاهير عالميين عشوائياً حسب المهنة والحقبة لألعاب التحدي والأسئلة.',
      h1: 'مولد المشاهير العشوائي',
      shortDesc: 'اكتشف مشاهير وعلماء ورياضيين عشوائياً بضغطة واحدة.',
    },
    'horse-name-generator': {
      seoTitle: 'مولد أسماء الخيول – سباق وفروسية ومهور – CardTara',
      seoDescription: 'أنشئ أسماء أصيلة لخيول السباق والفروسية والمهور اللطيفة وخيول الخيال.',
      h1: 'مولد أسماء الخيول',
      shortDesc: 'أسماء خيول سباق وفرسان ومهور مع اقتراحات الألوان.',
    },
    'height-comparison': {
      seoTitle: 'أداة مقارنة الطول بالصور – سم والقدم والبوصة – CardTara',
      seoDescription: 'قارن الأطوال جنباً إلى جنب بالسنتيمتر والقدم والبوصة مع مجسمات دقيقة وتحميل صورة PNG مجاناً.',
      h1: 'مخطط مقارنة الطول المرئي',
      shortDesc: 'قارن طول حتى 8 أشخاص أو عناصر بدقة بالسنتيمتر والقدم والبوصة مع حفظ الرسم البياني.',
    },
    'bold-text-generator': {
      seoTitle: 'مولد الخط العريض والمائل (عربي، أردو، إنجليزي) للنسخ – CardTara',
      seoDescription: 'اصنع نص عريض ومائل للنسخ واللصق في لينكدإن وإنستغرام وواتساب مع كشيدة عربية، نسخ HTML حقيقي وصور PNG عالية الدقة.',
      h1: 'مولد النص العريض والمائل (Arabic & English)',
      shortDesc: 'خط عريض ومائل Unicode، تطويل الكشيدة العربية، تنسيق *واتساب* العريض وتصدير صور PNG.',
    },
  },
  ja: {
    'heart-symbols': {
      seoTitle: 'ハート 記号 コピペ 無料 ♡ ♥ ❤️ – CardTara',
      seoDescription: '赤、ピンク、黒、白、割れたハートやお洒落なハート記号をワンクリックで無料コピー。',
      h1: 'ハート 記号 コピペ',
      shortDesc: 'カラー絵文字、シンプル枠線ハート、羽飾り付きハートをワンクリックでコピー。',
    },
    emojis: {
      seoTitle: '絵文字 コピペ 無料 😊 検索・一覧 – CardTara',
      seoDescription: '14カテゴリからUnicodeコードやキーワードで絵文字を検索しワンクリックでコピー。',
      h1: '絵文字 エクスプローラー＆ピッカー',
      shortDesc: '名前や気分、Unicodeコードで絵文字をすばやく探してまとめてコピー。',
    },
    'aesthetic-symbols': {
      seoTitle: '可愛い特殊文字・飾り線 コピペ ✧ ✿ – CardTara',
      seoDescription: 'インスタbioやノート用の星、月、花、蝶、キラキラやテキスト区切り線を無料コピー。',
      h1: '可愛い特殊文字＆テキスト区切り線',
      shortDesc: '星や花、日本語の括弧、区切り線を組み合わせてワンクリックコピー。',
    },
    'fancy-text': {
      seoTitle: 'おしゃれな文字 フォント変換 ジェネレーター – CardTara',
      seoDescription: '普通の英数字を太字、筆記体、ゴシック、スモールキャップスなど25+のフォントに即座に変換。',
      h1: 'おしゃれな文字 フォント変換',
      shortDesc: '1回入力するだけで25種類以上のUnicodeフォントをプレビューしてコピー。',
    },
    'gaming-nicknames': {
      seoTitle: 'ゲーム ニックネーム ジェネレーター – 記号入り名前作成 – CardTara',
      seoDescription: 'Valorant、Apex、PUBG、Roblox、Minecraft向けのカッコいい特殊文字ネームを無料作成。',
      h1: 'ゲーム ニックネーム ジェネレーター',
      shortDesc: '人気ゲームに最適なクランタグやスタイリッシュな名前を簡単生成。',
    },
    kaomoji: {
      seoTitle: '顔文字 コピペ – 日本のテキストエモーティコン – CardTara',
      seoDescription: '嬉しい、好き、照れ、動物など15の感情カテゴリから可愛い顔文字を無料コピー。',
      h1: '顔文字 コレクション',
      shortDesc: '日本語キーボードがなくてもワンクリックで感情豊かな顔文字をコピー。',
    },
    'invisible-text': {
      seoTitle: '空白文字・透明テキスト コピペ (U+3164) – CardTara',
      seoDescription: 'ハングルフィラー(U+3164)や点字空白(U+2800)など見えない文字を指定文字数で作成＆コピー。',
      h1: '空白文字＆透明テキスト生成',
      shortDesc: 'インスタの改行やゲームの空白ネーム用のUnicode透明文字を生成。',
    },
    'arrows-signs': {
      seoTitle: '矢印・チェックマーク 記号 コピペ – CardTara',
      seoDescription: '直線・曲線矢印、チェックマーク (✓ ✔)、バツ印や方向記号を1クリックでコピー。',
      h1: '矢印＆記号 コピペ',
      shortDesc: '文書やSNSに使いやすい整理された矢印・チェック記号集。',
    },
    'unicode-symbols': {
      seoTitle: 'Unicode 記号＆HTMLエンティティ検索 – CardTara',
      seoDescription: '数学記号、通貨、ショートカットキー、星座、チェス記号のU+コードとHTMLを一覧表示。',
      h1: 'Unicode 記号＆コード検索',
      shortDesc: '文字コードやHTML実体参照を瞬時に確認・コピーできるリファレンス。',
    },
    'instagram-bio-maker': {
      seoTitle: 'インスタ bio 作成 ツール – 150文字プレビュー – CardTara',
      seoDescription: '13のカテゴリテンプレート、リアルタイム150文字カウンター、おしゃれフォントでbioを作成。',
      h1: 'インスタ bio 作成ツール',
      shortDesc: 'モバイル表示プレビューと150文字制限カウンターでおしゃれなプロフィールを作成。',
    },
    'discord-name-generator': {
      seoTitle: 'Discord 名前 ジェネレーター – おしゃれな表示名 – CardTara',
      seoDescription: 'UnicodeフォントとシンボルフレームでDiscordのサーバー名や表示名を即座に生成。',
      h1: 'Discord 名前 ジェネレーター',
      shortDesc: '32文字制限に対応した個性あふれるDiscord用ネームを作成。',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Roblox ニックネーム ジェネレーター – 可愛いID作成 – CardTara',
      seoDescription: 'Robloxの3〜20文字制限に対応した可愛い・短いネームアイデアを生成。',
      h1: 'Roblox ニックネーム ジェネレーター',
      shortDesc: 'Robloxの文字数ルールに準拠したおすすめユーザーネームを提案。',
    },
    'car-speed-test': {
      seoTitle: '仮想 カー速度テスト – スピードメーター シミュレーター – CardTara',
      seoDescription: 'KM/HとMPHの切替、0-100加速測定、反応速度テストを楽しめるブラウザシミュレーター。',
      h1: '仮想 スピードメーター シミュレーター',
      shortDesc: 'ブラウザ上で加速と反射神経をテストできるエンタメ用シミュレーター。',
    },
    'keyboard-symbols': {
      seoTitle: 'エムダッシュ(—) 度数記号(°) 商標(™ © ®) コピペ – CardTara',
      seoDescription: 'キーボードで打ちにくいエムダッシュ(—)、度数(°)、商標(™ ® ©)、通貨(£ €)を1クリックコピー。',
      h1: 'エムダッシュ・度数記号・商標・通貨',
      shortDesc: 'キーボードにない特殊文字や通貨記号を一覧から即座にコピー。',
    },
    'case-converter': {
      seoTitle: '大文字 小文字 変換 ツール＆空白削除 – CardTara',
      seoDescription: '英字テキストの大文字・小文字・Title Case変換、不要な重複スペースや改行の自動整理。',
      h1: '大文字・小文字 変換＆テキスト整形',
      shortDesc: 'ケース変換、余分な空白の削除、単語数カウントを素早く実行。',
    },
    'greeting-card-maker': {
      seoTitle: '無料 オンライン グリーティングカード作成 (2027) – CardTara',
      seoDescription: '新年2027、誕生日、お祝いのアニメーションデジタルカードを作成し共有リンク＆PNG保存。',
      h1: 'アニメーション グリーティングカード作成',
      shortDesc: '花火や紙吹雪エフェクト付きのデジタルカードを直感的にデザイン。',
    },
    'speaker-cleaner': {
      seoTitle: 'スピーカー 水抜き 🔊 165Hz 水・ホコリ除去サウンド – CardTara',
      seoDescription: 'スマホ水没や音のこもりを165Hzの特定周波数音波で振動させて水を排出。',
      h1: 'スピーカー 水抜き＆ホコリ清掃',
      shortDesc: '165Hzの音圧振動でスピーカーメッシュの水分や微細なゴミを押し出します。',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'AI プライバシー スクラバー – 個人情報 匿名化 – CardTara',
      seoDescription: 'ChatGPT等に入力する前にメール、電話番号、APIキーを完全オフラインで自動マスク。',
      h1: 'AI プライバシー スクラバー (個人情報保護)',
      shortDesc: '機密情報やAPIキーを外部送信なしでブラウザ上で安全にトークン化。',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Discord タイムスタンプ 生成ツール <t:unix:R> – CardTara',
      seoDescription: '日付と時間をメンバー各自の現地時間で表示される動的コード<t:unix:R>に即時変換。',
      h1: 'Discord タイムスタンプ＆告知ビルダー',
      shortDesc: '時差の混乱を防ぐ動的カウントダウンとスポイラー付き告知を作成。',
    },
    'linkedin-x-formatter': {
      seoTitle: 'LinkedIn＆X テキスト書式変換 (太字・斜体) – CardTara',
      seoDescription: 'LinkedInやXの投稿をUnicode太字・斜体で装飾し、210文字の「さらに表示」位置を事前確認。',
      h1: 'LinkedIn＆X 投稿フォーマッター',
      shortDesc: '太字装飾の適用、空行の保持、210文字の折りたたみ位置チェックをサポート。',
    },
    'email-signature-generator': {
      seoTitle: '無料 メール署名 作成ツール (ウォーターマークなし) – CardTara',
      seoDescription: 'GmailやOutlook用の洗練されたHTML署名をロゴや透かしなしで作成し1クリックコピー。',
      h1: 'HTML メール署名 ジェネレーター',
      shortDesc: '広告や透かしのないプロ仕様の署名をデザインし、HTMLとして出力。',
    },
    'mic-webcam-tester': {
      seoTitle: 'マイク＆Webカメラ テスト (Zoom・Meet 事前確認) – CardTara',
      seoDescription: '会議前にブラウザでWebカメラ解像度、dBメーター、6秒音声録音をサーバー送信なしでチェック。',
      h1: '通話前 マイク＆Webカメラ テスター',
      shortDesc: '完全ローカル環境でカメラ画角とマイク音量を6秒録音で確認。',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'ドット抜け・バックライト漏れ テスト＆リフレッシュレート(Hz) – CardTara',
      seoDescription: '全画面カラーパターンでモニターのドット抜けやIPS光漏れ、実測Hzをチェック。',
      h1: 'ドット抜け・光漏れ・Hz測定 テスト',
      shortDesc: 'RGB・黒・白の全画面表示でディスプレイの不良を素早く点検。',
    },
    'keyboard-tester': {
      seoTitle: 'キーボード 動作テスト、同時押し(NKRO)＆チャタリング検査 – CardTara',
      seoDescription: 'キーの反応、Windows/Mac配列切替、NKRO同時押し数、チャタリング検出を瞬時にチェック。',
      h1: 'キーボード 動作＆NKROテスター',
      shortDesc: '反応しないキー、同時押し対応、チャタリングの有無をブラウザで検査。',
    },
    'digital-coloring-book': {
      seoTitle: '無料オンライン塗り絵スタジオ – 写真から塗り絵を作成 – CardTara',
      seoDescription: '24種類の無料テンプレートや手持ちの写真をブラウザ上で塗り絵に変換。ブラシ手描きやバケツ塗りつぶし、A4印刷・PNG/PDF保存に対応。',
      h1: 'デジタル塗り絵ブック – 無料オンラインスタジオ',
      shortDesc: '24種類のテンプレートとローカル写真変換で、マウス・タッチ手描き塗り絵やPDF印刷が楽しめます。',
    },
    'teacher-worksheet-maker': {
      seoTitle: '無料プリント教材・計算ドリル作成スタジオ (解答付きPDF) – CardTara',
      seoDescription: 'A4/レターサイズの算数計算、時計の読み方、なぞり書き練習、ワードサーチ、子供向け数独、迷路プリントを解答付きPDFで即時作成。',
      h1: '先生・家庭学習向け プリント教材作成スタジオ',
      shortDesc: '算数ドリル、名前なぞり書き、ワードサーチ、数独、迷路を解答付きA4 PDFで無料出力。',
    },
    'word-puzzle-games': {
      seoTitle: '無料ワードパズルゲーム – Wordle・Quordle・クロスワード・ハングマン – CardTara',
      seoDescription:
        '回数無制限のWordle、Quordle、ワードサーチ、クロスワード、ハングマンを登録不要でブラウザ上ですぐに無料プレイ。',
      h1: 'ワードパズル＆英単語ゲームスイート',
      shortDesc:
        '回数無制限のWordle、Quordle、ワードサーチ、クロスワード、ハングマンを無料でプレイ。',
    },
    'dragon-name-generator': {
      seoTitle: 'ドラゴン名前ジェネレーター – 炎・氷・闇・東洋の竜名 – CardTara',
      seoDescription: '炎・氷・闇・嵐・古代・東洋の属性と意味付きのドラゴン名をワンクリックで生成。',
      h1: 'ドラゴン名前ジェネレーター',
      shortDesc: '物語やRPG向けの属性・意味付きドラゴン名を瞬時に生成します。',
    },
    'random-state-generator': {
      seoTitle: 'ランダムアメリカの州ジェネレーター（全50州・州都）– CardTara',
      seoDescription: 'アメリカの全50州から地方フィルターや重複なしモードでランダム抽出。州都も表示。',
      h1: 'ランダム米国州ジェネレーター',
      shortDesc: '全50州から1〜10州を重複なしでランダムに選びます。',
    },
    'warriors-name-generator': {
      seoTitle: 'ウォーリアーズ名前ジェネレーター – 氏族＆ファンタジー戦士名 – CardTara',
      seoDescription: '5つの氏族ランク（-kit/-paw/-star）やファンタジーRPG戦士名を無料作成。',
      h1: 'ウォーリアーズ名前ジェネレーター',
      shortDesc: 'ウォーリアーズ風クラン名とファンタジーRPG戦士名を一括生成。',
    },
    'random-object-generator': {
      seoTitle: 'ランダムアイテム・お題ジェネレーター（お絵描き・発想用）– CardTara',
      seoDescription: '日常・キッチン・ガジェット・自然など6カテゴリの身近な物をランダム出題。',
      h1: 'ランダムアイテムジェネレーター',
      shortDesc: 'お絵描き伝言ゲームや創作アイデア用のモノのお題をランダム表示。',
    },
    'random-pokemon-generator': {
      seoTitle: 'ランダムポケモンジェネレーター（地方・タイプ別6体チーム）– CardTara',
      seoDescription: 'カントー〜パルデアの地方・タイプ・レア度で絞って1〜6匹のランダムパーティを作成。',
      h1: 'ランダムポケモンジェネレーター',
      shortDesc: '地方・タイプ・レア度を指定して1〜6匹のチームをランダム生成。',
    },
    'random-birthday-generator': {
      seoTitle: 'ランダム誕生日ジェネレーター（年齢・星座・誕生石付き）– CardTara',
      seoDescription: '指定した年代範囲から正確な誕生日をランダム生成。星座・干支・誕生石も表示。',
      h1: 'ランダム誕生日ジェネレーター',
      shortDesc: 'ISO/US/UK表記・曜日・星座・干支付きのランダム誕生日を作成。',
    },
    'random-celebrity-generator': {
      seoTitle: 'ランダム有名人ジェネレーター（俳優・音楽・スポーツ・偉人）– CardTara',
      seoDescription: '職業や時代で絞って世界中の有名人をランダム選出。クイズや話題作りに最適。',
      h1: 'ランダム有名人ジェネレーター',
      shortDesc: '俳優・歌手・アスリート・科学者をランダムにピックアップ。',
    },
    'horse-name-generator': {
      seoTitle: '馬の名前ジェネレーター – 競走馬・ポニー・ファンタジー愛馬名 – CardTara',
      seoDescription: '競走馬、ウエスタン、馬術、可愛いポニー、ファンタジー軍馬の名前を毛色付きで提案。',
      h1: '馬の名前ジェネレーター',
      shortDesc: '競走馬やゲームの愛馬・ポニーにぴったりの名前を生成します。',
    },
    'height-comparison': {
      seoTitle: '身長比較ツール – リアルタイム身長差チャート (cm・ft) – CardTara',
      seoDescription: '最大8人の身長や物の高さをcmとフィート/インチで並べて視覚比較し、PNG画像として無料保存できます。',
      h1: 'ビジュアル身長比較チャート',
      shortDesc: '家族やカップル、キャラクターの身長差を正確なスケールで並べて比較。',
    },
    'bold-text-generator': {
      seoTitle: '太字・斜体テキスト変換ジェネレーター（コピペ無料）– CardTara',
      seoDescription: 'LinkedIn、Instagram、X、WhatsAppで使える太字・斜体・太字斜体テキストを一括変換してワンクリックコピー。PNG保存にも対応。',
      h1: '太字・斜体テキスト変換ジェネレーター',
      shortDesc: 'Unicode太字/斜体、選択部分のみの強調、SNSプレビュー、HD PNG画像出力に対応。',
    },
  },
  zh: {
    'heart-symbols': {
      seoTitle: '免费爱心特殊符号 复制粘贴 ♡ ♥ ❤️ – CardTara',
      seoDescription: '一键免费复制红心、粉心、黑心、白心、碎心及美学爱心符号，查看释义与组合。',
      h1: '爱心特殊符号 复制粘贴',
      shortDesc: '彩色爱心表情、极简线框心形与羽翼装饰符号，一键快捷复制。',
    },
    emojis: {
      seoTitle: '免费表情符号 复制粘贴 😊 即时搜索 – CardTara',
      seoDescription: '按名称或Unicode代码在14个类别中检索表情符号，一键免费复制。',
      h1: '表情符号 检索与选择器',
      shortDesc: '按名称、心情或Unicode编码快速查找表情并支持多选托盘合并复制。',
    },
    'aesthetic-symbols': {
      seoTitle: '美学特殊符号与文本分割线 ✧ ✿ – CardTara',
      seoDescription: '复制星月、花朵、蝴蝶、星光及精美文字边框线，用于个人简介及排版。',
      h1: '美学特殊符号与文本分割线',
      shortDesc: '精选星星、花朵、日式括号与精美文字分割线，排版更具吸引力。',
    },
    'fancy-text': {
      seoTitle: '花体字生成器 在线英文字体转换 – CardTara',
      seoDescription: '将普通文本即时转换为25种以上Unicode花体字风格（粗体、斜体、草书、哥特、故障风等）。',
      h1: '花体字与个性英文字体生成器',
      shortDesc: '输入一次即可实时预览25种真实Unicode字体效果并一键复制。',
    },
    'gaming-nicknames': {
      seoTitle: '游戏昵称生成器 特殊符号名字 – CardTara',
      seoDescription: '为无畏契约、王者荣耀、吃鸡、Roblox及Minecraft创建带特殊符号的炫酷游戏昵称。',
      h1: '游戏昵称与战队名生成器',
      shortDesc: '一键生成适合各大热门游戏的个性化玩家ID与战队标签。',
    },
    kaomoji: {
      seoTitle: '日式颜文字 复制粘贴 (づ｡◕‿‿◕｡)づ – CardTara',
      seoDescription: '免费复制涵盖开心、恋爱、拥抱、动物等15种心情的可爱日式文本表情符号。',
      h1: '日式颜文字 表情大全',
      shortDesc: '无需日文输入法即可一键复制丰富有趣的文本表情。',
    },
    'invisible-text': {
      seoTitle: '隐形空白字符 复制生成器 (U+3164) – CardTara',
      seoDescription: '生成并复制精确字数的Unicode隐形字符（U+3164韩文填空符、U+2800盲文空格等）。',
      h1: '隐形空白字符与空文本生成器',
      shortDesc: '用于社交平台空行换行及游戏空白名字的Unicode透明字符。',
    },
    'arrows-signs': {
      seoTitle: '箭头与勾选对号特殊符号 复制粘贴 – CardTara',
      seoDescription: '一键复制直线箭头、弯曲箭头、对号(✓ ✔)、叉号及方向符号，排版更清晰。',
      h1: '箭头与对号标记 复制粘贴',
      shortDesc: '专为文档、笔记与社交分享整理的清晰箭头与对号标记。',
    },
    'unicode-symbols': {
      seoTitle: 'Unicode 符号与 HTML 实体代码查询 – CardTara',
      seoDescription: '一站式查阅数学符号、货币、键盘快捷键、星座、国际象棋等代码与实体。',
      h1: 'Unicode 特殊符号与代码速查',
      shortDesc: '即时查看并复制字符编码、U+码点及HTML实体代号。',
    },
    'instagram-bio-maker': {
      seoTitle: 'Instagram 简介设计工具 – 150字实时预览 – CardTara',
      seoDescription: '提供13种分类模板、150字实时计数器、花体字及分割线，打造精致个性的主页。',
      h1: 'Instagram 个人简介排版设计器',
      shortDesc: '通过真实手机效果预览与150字限制提示，轻松排版出彩简介。',
    },
    'discord-name-generator': {
      seoTitle: 'Discord 名字生成器 炫酷服务器昵称 – CardTara',
      seoDescription: '利用Unicode字体和符号边框即刻生成符合32字符限制的Discord显示名。',
      h1: 'Discord 名字与昵称生成器',
      shortDesc: '打造醒目且符合长度限制的Discord个性化昵称。',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Roblox 昵称生成器 可爱短名字推荐 – CardTara',
      seoDescription: '为Roblox玩家生成符合3-20字符规则的可爱、霸气与极简名字创意。',
      h1: 'Roblox 昵称与ID推荐工具',
      shortDesc: '根据Roblox字符规范生成源源不断的用户名好点子。',
    },
    'car-speed-test': {
      seoTitle: '虚拟车速测试 在线速度表模拟器 – CardTara',
      seoDescription: '交互式浏览器汽车速度模拟器，支持KM/H与MPH切换、0-100加速计时与反应测试。',
      h1: '虚拟汽车仪表盘与速度模拟器',
      shortDesc: '在浏览器仪表板上测试虚拟加速与反应速度（娱乐模拟）。',
    },
    'keyboard-symbols': {
      seoTitle: '破折号(—)、度数符号(°)、商标(™ © ®)与货币符号 – CardTara',
      seoDescription: '一键复制破折号(—)、短破折号(–)、度数(°)、商标(™ ® ©)、英镑(£)、欧元(€)与分数。',
      h1: '破折号、度数、商标与货币符号',
      shortDesc: '免去Alt代码记忆，一键复制键盘上没有的常用写作及法律符号。',
    },
    'case-converter': {
      seoTitle: '英文大小写转换与多余空格清理工具 – CardTara',
      seoDescription: '将英文快速转换为大写、小写、Title Case，并一键清除多余空格及换行。',
      h1: '英文大小写转换与文本清洗器',
      shortDesc: '轻松搞定大小写切换、多余空格清理与实时字数统计。',
    },
    'greeting-card-maker': {
      seoTitle: '免费在线动画贺卡与惊喜制作器 (2027) – CardTara',
      seoDescription: '无需登录即可制作新年2027、生日及节日动画贺卡，支持分享链接与PNG下载。',
      h1: '动画电子贺卡与惊喜制作器',
      shortDesc: '带烟花和彩带特效的交互式信封贺卡，支持一键链接与1080×1350图片导出。',
    },
    'speaker-cleaner': {
      seoTitle: '手机扬声器排水除尘 🔊 165Hz声波震动清洁 – CardTara',
      seoDescription: '手机进水或听筒声音变闷？利用165Hz精准声波振荡免费安全震出水滴与微尘。',
      h1: '手机扬声器排水与除尘工具',
      shortDesc: '通过165Hz特定声压波振动与立体声测试有效清理扬声器。',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'AI 提示词隐私脱敏工具 (PII本地保护) – CardTara',
      seoDescription: '在粘贴至ChatGPT前，全离线自动隐藏邮箱、电话、卡号、IP及API密钥。',
      h1: 'AI 提示词隐私脱敏与信息过滤',
      shortDesc: '零网络上传，纯本地浏览器端实现敏感个人信息与密钥遮蔽。',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Discord 时间戳生成器 <t:unix:R> – CardTara',
      seoDescription: '将任意日期与时间转换为根据各成员本地时区自动显示的Discord动态代码。',
      h1: 'Discord 动态时间戳与公告生成器',
      shortDesc: '告别时区困扰，生成带倒计时与剧透框的Discord公告。',
    },
    'linkedin-x-formatter': {
      seoTitle: 'LinkedIn 与 X 文本粗体斜体排版工具 – CardTara',
      seoDescription: '在LinkedIn与X帖子上应用Unicode粗体/斜体，保留空行并预览210字折叠切线。',
      h1: 'LinkedIn 与 X 社交文案排版器',
      shortDesc: '支持粗体样式应用、空行保留(U+2800)及“...查看更多”截断预览。',
    },
    'email-signature-generator': {
      seoTitle: '免费 HTML 邮件签名生成器 (无水印) – CardTara',
      seoDescription: '为Gmail、Outlook及Apple Mail设计专业HTML邮件签名，无水印且支持一键复制。',
      h1: '专业 HTML 邮件签名制作器',
      shortDesc: '四款精美商务布局，无水印无广告，支持富文本直接粘贴与代码导出。',
    },
    'mic-webcam-tester': {
      seoTitle: '在线麦克风与摄像头测试 (Zoom与腾讯会议前检测) – CardTara',
      seoDescription: '在开会前本地检测摄像头清晰度、分贝音量及6秒录音回放，不上传任何数据。',
      h1: '会前麦克风与摄像头测试仪',
      shortDesc: '100%纯本地检测画面构图、实时分贝表及6秒测试录音。',
    },
    'dead-pixel-screen-test': {
      seoTitle: '屏幕坏点检测、漏光测试与刷新率(Hz)测量 – CardTara',
      seoDescription: '通过全屏纯色切换检测显示器坏点、亮点、IPS漏光并实时测定屏幕刷新率。',
      h1: '屏幕坏点漏光检测与刷新率测量',
      shortDesc: '全屏纯色背景与实时帧率采样，全方位排查显示设备缺陷。',
    },
    'keyboard-tester': {
      seoTitle: '在线键盘测试仪、全键无冲(NKRO)与连击检测 – CardTara',
      seoDescription: '在线检测键盘所有按键、切换Win/Mac布局、测试全键无冲并检测机械双击故障。',
      h1: '在线键盘测试与全键无冲检测器',
      shortDesc: '精准检测卡键、同时按下数量及小于35毫秒的杂音双击故障。',
    },
    'digital-coloring-book': {
      seoTitle: '免费在线数字填色书 – 照片转线稿涂色工作室 – CardTara',
      seoDescription: '在线涂色24款原创模板或将个人照片纯本地转为黑白填色线稿，支持鼠标触屏画笔手绘、点击填充及A4 PDF/PNG导出。',
      h1: '数字填色书 – 免费在线涂色工作室',
      shortDesc: '畅玩24款线稿模板或将照片转为可涂色线稿，支持手绘画笔、油漆桶填充与高清PDF打印。',
    },
    'teacher-worksheet-maker': {
      seoTitle: '免费可打印作业纸生成器 – 数学、描红练字与益智谜题 PDF – CardTara',
      seoDescription: '一键生成 A4/信纸尺寸数学计算、认识时钟、自定义姓名描红、单词搜索、儿童数独和迷宫作业纸，附带老师参考答案 PDF。',
      h1: '教师与家长可打印作业纸制作工作室',
      shortDesc: '免费制作无水印数学练习、英文描红、单词搜索与数独迷宫作业纸并导出多页 PDF。',
    },
    'word-puzzle-games': {
      seoTitle: '免费猜词与拼字游戏 – 无限 Wordle、Quordle、填字游戏与吊死鬼 – CardTara',
      seoDescription:
        '免注册在线畅玩无限次 Wordle、Quordle、单词搜索、迷你填字与猜字母游戏，支持每日挑战和自由练习模式。',
      h1: '在线猜词与益智文字游戏合集',
      shortDesc:
        '支持无限局 Wordle、Quordle、单词搜索、迷你填字和猜单词的免费网页游戏套组。',
    },
    'dragon-name-generator': {
      seoTitle: '免费巨龙名字生成器 – 火龙、冰龙与奇幻龙名 – CardTara',
      seoDescription: '按火、冰、暗影、风暴与东方元素生成带含义和头衔的奇幻龙族名字。',
      h1: '巨龙名字生成器',
      shortDesc: '一键生成适合小说、D&D 跑团和游戏的奇幻巨龙名字与含义。',
    },
    'random-state-generator': {
      seoTitle: '美国随机州生成器 – 50个州、首府与不重复抽签 – CardTara',
      seoDescription: '支持按地区筛选、显示首府与缩写、并支持不重复抽取的免费美国50州随机工具。',
      h1: '美国随机州生成器',
      shortDesc: '从美国50个州中按区域随机抽取1至10个州并查看首府。',
    },
    'warriors-name-generator': {
      seoTitle: '猫武士与奇幻战士名字生成器 – CardTara',
      seoDescription: '按五大族群与等级（-kit/-paw/-star）或奇幻 RPG 模式免费生成战士名字。',
      h1: '战士名字生成器',
      shortDesc: '生成猫武士族群名或史诗奇幻 RPG 战士角色名。',
    },
    'random-object-generator': {
      seoTitle: '随机物品生成器 – 你画我猜与写作灵感 – CardTara',
      seoDescription: '涵盖日常、厨房、科技与自然物品的随机抽签工具，支持难度筛选与提示。',
      h1: '随机物品生成器',
      shortDesc: '为绘画挑战、你画我猜和写作训练随机提供真实物品灵感。',
    },
    'random-pokemon-generator': {
      seoTitle: '随机宝可梦生成器 – 第1至9世代队伍随机工具 – CardTara',
      seoDescription: '按地区、属性与稀有度筛选，一键随机抽取单只或6只完整宝可梦队伍。',
      h1: '随机宝可梦生成器',
      shortDesc: '按地区、元素属性和稀有度随机组建 1 到 6 只队伍。',
    },
    'random-birthday-generator': {
      seoTitle: '随机生日生成器 – 日期、星座与生辰石 – CardTara',
      seoDescription: '自定义年份范围生成有效随机生日，自动计算星座、生肖、星期和年龄。',
      h1: '随机生日生成器',
      shortDesc: '生成带 ISO/美式/英式格式及星座生肖信息的随机出生日期。',
    },
    'random-celebrity-generator': {
      seoTitle: '随机名人生成器 – 演员、歌手、运动员与科学家 – CardTara',
      seoDescription: '按职业与年代筛选全球知名人物，适合聚会猜词与知识竞赛。',
      h1: '随机名人生成器',
      shortDesc: '按职业和历史时期随机抽取全球知名人物与简介。',
    },
    'horse-name-generator': {
      seoTitle: '马名生成器 – 赛马、西部、盛装舞步与小马 – CardTara',
      seoDescription: '为赛马、牧场马、小马与奇幻坐骑生成独特名字与毛色搭配。',
      h1: '马名生成器',
      shortDesc: '一键生成赛马、可爱小马及游戏坐骑的创意名字。',
    },
    'height-comparison': {
      seoTitle: '在线身高对比工具 – 可视化身高差图表 (厘米/英尺) – CardTara',
      seoDescription: '并排可视化对比最多8个人或物体的身高，同时支持厘米和英尺英寸转换与高清PNG导出。',
      h1: '可视化身高对比图表',
      shortDesc: '实时对比情侣、家人或角色身高差异，支持双单位标尺与PNG保存。',
    },
    'bold-text-generator': {
      seoTitle: '加粗与斜体文字生成器（一键复制粘贴）– CardTara',
      seoDescription: '免费生成适用于领英、Instagram 和 WhatsApp 的 Unicode 加粗、斜体与粗斜体文字，支持局部加粗与高清 PNG 导出。',
      h1: '加粗与斜体文字生成器',
      shortDesc: '支持 Unicode 加粗/斜体、局部划词加粗、社交平台预览及高清 PNG 图片保存。',
    },
  },
  fr: {
    'heart-symbols': {
      seoTitle: 'Symboles de cœur gratuits à copier-coller ♡ ♥ ❤️ – CardTara',
      seoDescription: 'Copiez des cœurs rouges, roses, noirs, brisés et aesthetic en 1 clic avec significations.',
      h1: 'Symboles de cœur copier-coller',
      shortDesc: 'Émojis de cœurs colorés, contours minimalistes et ailes décoratives à copier en un clic.',
    },
    emojis: {
      seoTitle: 'Émojis gratuits à copier-coller 😊 Recherche facile – CardTara',
      seoDescription: 'Recherchez et copiez des émojis en 1 clic dans 14 catégories avec codes Unicode.',
      h1: 'Explorateur et sélecteur d’émojis',
      shortDesc: 'Trouvez rapidement des émojis par nom ou humeur et copiez-les facilement.',
    },
    'aesthetic-symbols': {
      seoTitle: 'Symboles aesthetic et séparateurs de texte ✧ ✿ – CardTara',
      seoDescription: 'Copiez étoiles, lunes, fleurs, papillons et séparateurs pour vos bios et profils.',
      h1: 'Symboles aesthetic et séparateurs',
      shortDesc: 'Collections soignées d’étoiles, de fleurs et de lignes décoratives pour vos réseaux.',
    },
    'fancy-text': {
      seoTitle: 'Générateur de texte stylé gratuit – 25+ polices – CardTara',
      seoDescription: 'Transformez du texte en plus de 25 styles Unicode : gras, italique, gothique, cursif.',
      h1: 'Générateur de texte stylé',
      shortDesc: 'Tapez une fois et visualisez immédiatement plus de 25 polices Unicode prêtes à être copiées.',
    },
    'gaming-nicknames': {
      seoTitle: 'Générateur de pseudos gaming – Noms avec symboles – CardTara',
      seoDescription: 'Créez des pseudos stylés pour Valorant, Fortnite, PUBG, Roblox et Minecraft.',
      h1: 'Générateur de pseudos gaming',
      shortDesc: 'Générez des tags uniques et des noms de clan avec symboles pour vos jeux préférés.',
    },
    kaomoji: {
      seoTitle: 'Kaomoji copier-coller – Émoticônes japonaises – CardTara',
      seoDescription: 'Copiez des émoticônes japonaises kaomoji dans 15 catégories : joie, amour, câlins.',
      h1: 'Collection de kaomojis japonais',
      shortDesc: 'Exprimez vos émotions avec des visages de texte japonais mignons en un clic.',
    },
    'invisible-text': {
      seoTitle: 'Texte invisible et espace vide (U+3164) – CardTara',
      seoDescription: 'Générez et copiez des caractères invisibles Unicode avec compteur précis.',
      h1: 'Générateur de texte invisible et blanc',
      shortDesc: 'Caractères invisibles pour les retours à la ligne Instagram et les pseudos vides.',
    },
    'arrows-signs': {
      seoTitle: 'Flèches et symboles de coche (✓ ✔) – CardTara',
      seoDescription: 'Copiez des flèches droites, courbes et coches de validation en 1 clic.',
      h1: 'Flèches et symboles de validation',
      shortDesc: 'Flèches directionnelles et coches organisées pour documents et réseaux sociaux.',
    },
    'unicode-symbols': {
      seoTitle: 'Symboles Unicode et entités HTML – CardTara',
      seoDescription: 'Consultez symboles mathématiques, devises, zodiaque et musique avec points U+.',
      h1: 'Explorateur de symboles Unicode',
      shortDesc: 'Répertoire complet des points de code Unicode et entités HTML techniques.',
    },
    'instagram-bio-maker': {
      seoTitle: 'Créateur de bio Instagram – Modèles et polices – CardTara',
      seoDescription: 'Créez une bio Instagram avec 13 modèles, aperçu 150 caractères et polices.',
      h1: 'Créateur de bio pour Instagram',
      shortDesc: 'Concevez une bio attrayante avec compteur de 150 caractères en direct.',
    },
    'discord-name-generator': {
      seoTitle: 'Générateur de noms Discord – Pseudos stylés – CardTara',
      seoDescription: 'Générez des pseudos créatifs avec polices et cadres pour vos serveurs Discord.',
      h1: 'Générateur de pseudos Discord',
      shortDesc: 'Noms personnalisés adaptés à la limite de 32 caractères sur Discord.',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Générateur de pseudos Roblox – Idées de noms – CardTara',
      seoDescription: 'Trouvez des idées de pseudos mignons, courts et acceptés pour Roblox (3 à 20 caractères).',
      h1: 'Générateur de pseudos Roblox',
      shortDesc: 'Idées de noms conformes aux exigences de longueur de Roblox.',
    },
    'car-speed-test': {
      seoTitle: 'Test de vitesse virtuel – Simulateur de compteur – CardTara',
      seoDescription: 'Simulateur de compteur de vitesse dans le navigateur avec KM/H et MPH (divertissement).',
      h1: 'Simulateur virtuel de compteur de vitesse',
      shortDesc: 'Testez vos réflexes et l’accélération virtuelle sur un tableau de bord interactif.',
    },
    'keyboard-symbols': {
      seoTitle: 'Tiret cadratin (—), degré (°), marques (™ © ®) et devises – CardTara',
      seoDescription: 'Copiez le tiret cadratin (—), le degré (°), les marques déposées et les devises en 1 clic.',
      h1: 'Tiret cadratin, degré et symboles de clavier',
      shortDesc: 'Copie rapide des caractères rares absents du clavier : tiret (—), degré (°), copyright.',
    },
    'case-converter': {
      seoTitle: 'Convertisseur de casse et nettoyage d’espaces – CardTara',
      seoDescription: 'Convertissez en MAJUSCULES, minuscules, Title Case et supprimez les espaces superflus.',
      h1: 'Convertisseur de casse et nettoyeur de texte',
      shortDesc: 'Changement de casse et suppression des espaces doubles avec compteur de mots en direct.',
    },
    'greeting-card-maker': {
      seoTitle: 'Créateur de cartes de vœux animées gratuit (2027) – CardTara',
      seoDescription: 'Créez des cartes animées pour le Nouvel An 2027 et anniversaires avec lien et PNG.',
      h1: 'Créateur de cartes de vœux animées',
      shortDesc: 'Cartes interactives avec confettis et feux d’artifice, lien direct et téléchargement PNG.',
    },
    'speaker-cleaner': {
      seoTitle: 'Nettoyeur de haut-parleur gratuit 🔊 Éjecter l’eau (165Hz) – CardTara',
      seoDescription: 'Téléphone tombé dans l’eau ? Éjectez l’eau et la poussière grâce à un son à 165Hz.',
      h1: 'Nettoyeur de haut-parleur et éjection d’eau',
      shortDesc: 'Expulsez l’eau et la poussière du haut-parleur grâce à des ondes acoustiques à 165Hz.',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'Protection de la vie privée pour prompts IA (PII) – CardTara',
      seoDescription: 'Masquez automatiquement adresses mail, téléphones et clés API hors ligne avant ChatGPT.',
      h1: 'Nettoyeur de vie privée pour prompts IA',
      shortDesc: 'Anonymisez données sensibles et clés API à 100% en local dans votre navigateur.',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Générateur de timestamp Discord <t:unix:R> – CardTara',
      seoDescription: 'Convertissez date et heure en code Discord dynamique selon le fuseau horaire de chacun.',
      h1: 'Générateur de timestamp Discord et annonces',
      shortDesc: 'Créez des comptes à rebours dynamiques et des messages avec spoilers pour Discord.',
    },
    'linkedin-x-formatter': {
      seoTitle: 'Mise en forme de posts LinkedIn et X (gras/italique) – CardTara',
      seoDescription: 'Appliquez du gras ou de l’italique sur LinkedIn et X et prévisualisez la coupure à 210 caractères.',
      h1: 'Formateur de texte LinkedIn et X',
      shortDesc: 'Mettez vos textes en gras Unicode et visualisez l’emplacement du bouton "...voir plus".',
    },
    'email-signature-generator': {
      seoTitle: 'Générateur de signature email HTML gratuit (sans filigrane) – CardTara',
      seoDescription: 'Créez une signature propre pour Gmail et Outlook sans filigrane avec copie en 1 clic.',
      h1: 'Générateur de signature email HTML',
      shortDesc: '4 mises en page professionnelles sans marque publicitaire avec exportation en .html.',
    },
    'mic-webcam-tester': {
      seoTitle: 'Test micro et webcam en ligne (avant Zoom et Teams) – CardTara',
      seoDescription: 'Testez la résolution de votre caméra et le niveau de votre micro avec enregistrement de 6s.',
      h1: 'Test micro et webcam pré-réunion',
      shortDesc: 'Vérifiez la caméra HD, le niveau sonore en dB et réécoutez votre voix sans téléversement.',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'Test pixels morts, fuites de lumière et fréquence Hz – CardTara',
      seoDescription: 'Passez votre écran en plein écran monochrome pour trouver les pixels morts et tester les Hz.',
      h1: 'Test pixels morts, écran et fréquence Hz',
      shortDesc: 'Mise en plein écran avec couleurs unies et détection du taux de rafraîchissement en direct.',
    },
    'keyboard-tester': {
      seoTitle: 'Testeur de clavier en ligne, anti-ghosting NKRO et rebond – CardTara',
      seoDescription: 'Testez chaque touche, changez de disposition Windows/Mac et détectez les doubles clics.',
      h1: 'Testeur de clavier et anti-ghosting',
      shortDesc: 'Détection des touches bloquées, des frappes simultanées NKRO et des rebonds de touche.',
    },
    'digital-coloring-book': {
      seoTitle: 'Livre de coloriage en ligne gratuit – Photos en coloriages – CardTara',
      seoDescription: 'Coloriez 24 modèles gratuits ou transformez vos photos en coloriages directement dans votre navigateur. Pinceau manuel, pot de peinture et export PNG/PDF A4.',
      h1: 'Livre de coloriage numérique – Studio en ligne gratuit',
      shortDesc: 'Coloriez 24 dessins originaux ou convertissez vos photos en contours noirs à imprimer ou peindre à la main.',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'Générateur de fiches scolaires à imprimer PDF (Maths & Écriture) – CardTara',
      seoDescription: 'Créez des fiches A4/Lettre avec corrigés : exercices de maths, lecture de l’heure, écriture de prénoms en pointillés, mots mêlés, sudoku et labyrinthes.',
      h1: 'Studio de fiches pédagogiques à imprimer pour enseignants',
      shortDesc: 'Générez des exercices de mathématiques, fiches d’écriture cursive et jeux éducatifs en PDF sans filigrane.',
    },
    'word-puzzle-games': {
      seoTitle: 'Jeux de Mots Gratuits – Wordle Illimité, Quordle, Mots Mêlés & Pendu – CardTara',
      seoDescription:
        'Jouez gratuitement à Wordle illimité, Quordle, Mots Mêlés, Mots Croisés et au Pendu dans votre navigateur sans inscription.',
      h1: 'Suite de Jeux de Mots & Casse-Tête',
      shortDesc:
        'Wordle illimité, Quordle, Mots Mêlés, Mots Croisés et jeu du Pendu en ligne sans compte.',
    },
    'dragon-name-generator': {
      seoTitle: 'Générateur de Noms de Dragons – Feu, Glace et Fantasy – CardTara',
      seoDescription: 'Créez des noms de dragons épiques par élément et ton avec signification et titres.',
      h1: 'Générateur de Noms de Dragons',
      shortDesc: 'Générez des noms de dragons fantasy avec significations et titres en un clic.',
    },
    'random-state-generator': {
      seoTitle: 'Générateur Aléatoire d’États Américains (50 États) – CardTara',
      seoDescription: 'Tirez au sort parmi les 50 États des États-Unis par région avec capitale et mode sans répétition.',
      h1: 'Générateur d’États Américains Aléatoires',
      shortDesc: 'Choisissez de 1 à 10 États américains au hasard avec capitale et code postal.',
    },
    'warriors-name-generator': {
      seoTitle: 'Générateur de Noms de Guerriers et Clans – CardTara',
      seoDescription: 'Créez des noms de clans guerriers (-kit, -paw, -star) et de héros RPG fantasy.',
      h1: 'Générateur de Noms de Guerriers',
      shortDesc: 'Noms authentiques pour clans félins et guerriers fantasy de jeux de rôle.',
    },
    'random-object-generator': {
      seoTitle: 'Générateur d’Objets Aléatoires – Dessin et Pictionary – CardTara',
      seoDescription: 'Tirez des objets du quotidien, cuisine, tech et nature avec indices et niveaux.',
      h1: 'Générateur d’Objets Aléatoires',
      shortDesc: 'Idées d’objets au hasard pour Pictionary, croquis et ateliers d’écriture.',
    },
    'random-pokemon-generator': {
      seoTitle: 'Générateur Aléatoire de Pokémon (Équipes Gen 1–9) – CardTara',
      seoDescription: 'Générez des Pokémon ou équipes de 6 filtrés par région, type et rareté.',
      h1: 'Générateur Aléatoire de Pokémon',
      shortDesc: 'Composez une équipe de 1 à 6 Pokémon aléatoires par région et type.',
    },
    'random-birthday-generator': {
      seoTitle: 'Générateur d’Anniversaires Aléatoires – Date et Zodiaque – CardTara',
      seoDescription: 'Créez des dates de naissance aléatoires avec format ISO/US/UK, zodiaque et âge.',
      h1: 'Générateur d’Anniversaires Aléatoires',
      shortDesc: 'Générez des dates de naissance complètes avec jour, signe et pierre natale.',
    },
    'random-celebrity-generator': {
      seoTitle: 'Générateur de Célébrités Aléatoires – Cinéma, Musique et Sport – CardTara',
      seoDescription: 'Tirez au sort acteurs, musiciens, sportifs et scientifiques par profession et époque.',
      h1: 'Générateur de Célébrités Aléatoires',
      shortDesc: 'Idéal pour quiz et mimes : célébrités tirées au hasard par catégorie.',
    },
    'horse-name-generator': {
      seoTitle: 'Générateur de Noms de Chevaux – Course, Poney et Fantasy – CardTara',
      seoDescription: 'Trouvez des noms de chevaux de course, western, dressage, poneys et montures fantasy.',
      h1: 'Générateur de Noms de Chevaux',
      shortDesc: 'Des idées de noms pour chevaux de course, poneys et montures de jeu.',
    },
    'height-comparison': {
      seoTitle: 'Comparateur de Taille Visuel – Graphique (cm et Pieds) – CardTara',
      seoDescription: 'Comparez la taille de 8 personnes ou objets côte à côte en cm et pieds/pouces et téléchargez le graphique PNG.',
      h1: 'Comparateur Visuel de Taille',
      shortDesc: 'Visualisez les écarts de taille en cm et pieds/pouces avec silhouettes et export PNG.',
    },
    'bold-text-generator': {
      seoTitle: 'Générateur de Texte en Gras et Italique (Copier-Coller)',
      seoDescription: 'Créez du texte en gras, italique et gras italique à copier-coller sur LinkedIn, Instagram et WhatsApp avec aperçu en direct.',
      h1: 'Générateur de Texte en Gras et Italique',
      shortDesc: 'Transformez vos phrases en gras Unicode, italique, *gras* WhatsApp et cartes PNG HD.',
    },
  },
  de: {
    'heart-symbols': {
      seoTitle: 'Herz Symbole kostenlos kopieren ♡ ♥ ❤️ – CardTara',
      seoDescription: 'Kopieren Sie rote, rosa, schwarze, gebrochene und ästhetische Herzen mit 1 Klick.',
      h1: 'Herz Symbole kopieren und einfügen',
      shortDesc: 'Farbige Herz-Emojis, minimalistische Konturen und Flügel-Kombinationen zum Kopieren.',
    },
    emojis: {
      seoTitle: 'Emojis kostenlos kopieren 😊 Einfache Suche – CardTara',
      seoDescription: 'Suchen und kopieren Sie Emojis aus 14 Kategorien mit Unicode-Codes und Bedeutungen.',
      h1: 'Emoji-Explorer und Picker',
      shortDesc: 'Finden Sie Emojis nach Name, Stimmung oder Code und kopieren Sie mehrere auf einmal.',
    },
    'aesthetic-symbols': {
      seoTitle: 'Aesthetic Symbole und Trennlinien ✧ ✿ – CardTara',
      seoDescription: 'Kopieren Sie Sterne, Monde, Blumen und Trennlinien für Social-Media-Bios und Notizen.',
      h1: 'Aesthetic Symbole und Texttrenner',
      shortDesc: 'Kuratierte Sammlungen von Sternen, Blumen und dekorativen Linien für Ihre Texte.',
    },
    'fancy-text': {
      seoTitle: 'Schöner Text Generator – 25+ Unicode Schriften – CardTara',
      seoDescription: 'Verwandeln Sie normalen Text in über 25 Schriftstile: fett, kursiv, gotisch und Glitch.',
      h1: 'Schöner Text Schriftgenerator',
      shortDesc: 'Tippen Sie Ihren Text ein und kopieren Sie ihn sofort in über 25 stilvollen Unicode-Schriften.',
    },
    'gaming-nicknames': {
      seoTitle: 'Gaming Spitznamen Generator – Coole Namen mit Symbolen – CardTara',
      seoDescription: 'Erstellen Sie stylische Spielernamen für Valorant, Fortnite, PUBG, Roblox und Minecraft.',
      h1: 'Gaming Spitznamen Generator',
      shortDesc: 'Generieren Sie unverwechselbare Gamertags und Clan-Namen mit Spezialzeichen.',
    },
    kaomoji: {
      seoTitle: 'Kaomoji kopieren – Japanische Text-Emoticons – CardTara',
      seoDescription: 'Kopieren Sie süße japanische Kaomoji-Emoticons in 15 Kategorien wie Freude und Liebe.',
      h1: 'Japanische Kaomoji Sammlung',
      shortDesc: 'Drücken Sie Emotionen mit niedlichen japanischen Text-Smileys mit einem Klick aus.',
    },
    'invisible-text': {
      seoTitle: 'Unsichtbarer Text & Leerzeichen (U+3164) – CardTara',
      seoDescription: 'Erzeugen und kopieren Sie unsichtbare Unicode-Zeichen mit genauer Längenauswahl.',
      h1: 'Unsichtbarer Text & Blanko-Zeichen',
      shortDesc: 'Unsichtbare Zeichen für Zeilenumbrüche auf Instagram und leere Nutzernamen.',
    },
    'arrows-signs': {
      seoTitle: 'Pfeile und Häkchen-Symbole (✓ ✔) kopieren – CardTara',
      seoDescription: 'Kopieren Sie gerade und gebogene Pfeile sowie Häkchen und Kreuzsymbole mit 1 Klick.',
      h1: 'Pfeile und Häkchen kopieren',
      shortDesc: 'Übersichtliche Richtungspfeile und Prüfzeichen für Dokumente und Beiträge.',
    },
    'unicode-symbols': {
      seoTitle: 'Unicode Symbole & HTML-Entities – CardTara',
      seoDescription: 'Mathematische Symbole, Währungen, Tastatur-Shortcuts und Musikzeichen auf einen Blick.',
      h1: 'Unicode Symbole & Zeichen-Nachschlagewerk',
      shortDesc: 'Schnelles Nachschlagen und Kopieren von Codepoints und HTML-Entities.',
    },
    'instagram-bio-maker': {
      seoTitle: 'Instagram Bio Maker – Vorlagen & 150-Zeichen-Vorschau – CardTara',
      seoDescription: 'Erstellen Sie eine stilvolle Instagram-Bio mit 13 Vorlagen und Live-Zähler.',
      h1: 'Instagram Bio Maker',
      shortDesc: 'Gestalten Sie ansprechende Steckbriefe mit 150-Zeichen-Vorschau und Schriftarten.',
    },
    'discord-name-generator': {
      seoTitle: 'Discord Namen Generator – Schöne Nicknames – CardTara',
      seoDescription: 'Erstellen Sie stylische Anzeigenamen für Discord-Server mit Schriftarten und Rahmen.',
      h1: 'Discord Namen Generator',
      shortDesc: 'Auffällige Nicknames passend zur 32-Zeichen-Begrenzung auf Discord.',
    },
    'roblox-nickname-generator': {
      seoTitle: 'Roblox Spitznamen Generator – Schöne Namen – CardTara',
      seoDescription: 'Finden Sie süße, coole und kurze Namensideen für Roblox (3 bis 20 Zeichen).',
      h1: 'Roblox Spitznamen Generator',
      shortDesc: 'Regelkonforme und kreative Namensideen für Ihren Roblox-Account.',
    },
    'car-speed-test': {
      seoTitle: 'Virtueller Auto-Geschwindigkeitstest – Tacho Simulator – CardTara',
      seoDescription: 'Interaktiver Tacho-Simulator im Browser mit KM/H und MPH (reine Unterhaltungssimulation).',
      h1: 'Virtueller Tacho Simulator',
      shortDesc: 'Testen Sie Reaktionszeiten und virtuelle Beschleunigung auf einem digitalen Dashboard.',
    },
    'keyboard-symbols': {
      seoTitle: 'Geviertstrich (—), Grad (°), Marken (™ © ®) & Währungen – CardTara',
      seoDescription: 'Kopieren Sie Geviertstrich (—), Grad (°), Trademark (™ © ®), Pfund (£) und Euro (€) in 1 Klick.',
      h1: 'Geviertstrich, Grad, Markenzeichen & Währungen',
      shortDesc: 'Schnellkopie seltener Tastatursymbole wie Gedankenstrich (—), Grad (°) und Copyright.',
    },
    'case-converter': {
      seoTitle: 'Groß- und Kleinschreibung Konverter & Leerzeichen-Bereinigung – CardTara',
      seoDescription: 'Konvertieren Sie Texte in GROSS, klein oder Titelformat und entfernen Sie doppelte Leerzeichen.',
      h1: 'Groß-/Kleinschreibung Konverter & Textbereiniger',
      shortDesc: 'Textformatierung ändern, überflüssige Leerzeichen löschen und Wörter live zählen.',
    },
    'greeting-card-maker': {
      seoTitle: 'Kostenloser Grußkarten-Maker mit Animation (2027) – CardTara',
      seoDescription: 'Erstellen Sie animierte Karten für Neujahr 2027 und Geburtstage mit Teilen-Link & PNG-Download.',
      h1: 'Animierter Grußkarten & Überraschungs-Maker',
      shortDesc: 'Interaktive Umschläge mit Feuerwerk und Konfetti, Direktlink und 1080×1350 PNG-Export.',
    },
    'speaker-cleaner': {
      seoTitle: 'Lautsprecher Reiniger 🔊 Wasser auswerfen mit 165Hz – CardTara',
      seoDescription: 'Wasser im Smartphone? Werfen Sie Wasser und Staub mit präzisen 165Hz-Schallwellen kostenlos aus.',
      h1: 'Lautsprecher-Reiniger & Wasser-Auswurf',
      shortDesc: 'Entfernen Sie Feuchtigkeit und Staub aus dem Lautsprecher mit 165Hz-Klangwellen.',
    },
    'ai-privacy-scrubber': {
      seoTitle: 'KI-Prompt Datenschutz & PII-Anonymisierung – CardTara',
      seoDescription: 'Schwärzen Sie E-Mails, Telefonnummern und API-Schlüssel offline vor dem Einfügen in ChatGPT.',
      h1: 'KI-Prompt Datenschutz (PII-Schutz)',
      shortDesc: 'Sensible Daten und API-Schlüssel vollkommen offline im Browser unkenntlich machen.',
    },
    'discord-timestamp-generator': {
      seoTitle: 'Discord Timestamp Generator <t:unix:R> – CardTara',
      seoDescription: 'Wandeln Sie Datum und Uhrzeit in dynamische Discord-Codes passend für jede Zeitzone um.',
      h1: 'Discord Zeitstempel & Ankündigungs-Builder',
      shortDesc: 'Automatische Countdowns und Spoiler-Nachrichten ohne Zeitzonen-Verwirrung.',
    },
    'linkedin-x-formatter': {
      seoTitle: 'LinkedIn & X Textformatierer (Fett & Kursiv) – CardTara',
      seoDescription: 'Formatieren Sie Beiträge für LinkedIn und X mit fetter Schrift und prüfen Sie den 210-Zeichen-Umbruch.',
      h1: 'LinkedIn & X Beitrags-Formatierer',
      shortDesc: 'Wörter in Unicode-Fettschrift hervorheben und den "...mehr anzeigen"-Abschnitt prüfen.',
    },
    'email-signature-generator': {
      seoTitle: 'Kostenloser HTML E-Mail Signatur Generator (ohne Wasserzeichen) – CardTara',
      seoDescription: 'Erstellen Sie professionelle HTML-Signaturen für Gmail und Outlook ohne störende Werbung.',
      h1: 'HTML E-Mail Signatur Generator',
      shortDesc: '4 saubere Layouts ohne Wasserzeichen oder Logos, sofort kopierbar und als .html speicherbar.',
    },
    'mic-webcam-tester': {
      seoTitle: 'Mikrofon & Webcam Test online (vor Zoom und Teams) – CardTara',
      seoDescription: 'Überprüfen Sie Kamera-Auflösung, dB-Lautstärke und 6-Sekunden-Audioaufnahme ganz privat.',
      h1: 'Mikrofon- & Webcam-Test vor Anrufen',
      shortDesc: 'Kamerabild, Live-dB-Pegel und 6-Sekunden-Sprachaufnahme rein lokal im Browser testen.',
    },
    'dead-pixel-screen-test': {
      seoTitle: 'Pixelfehler-Test, Bildschirm-Ausleuchtung & Hz-Messung – CardTara',
      seoDescription: 'Vollbild-Farbfelder zum Auffinden toter Pixel, Backlight-Bleed und echter Bildschirm-Hz-Zahl.',
      h1: 'Pixelfehler-, Display- & Hz-Test',
      shortDesc: 'RGB-, Schwarz- und Weiß-Vollbildanzeigen zur schnellen Prüfung von Bildschirmfehlern.',
    },
    'keyboard-tester': {
      seoTitle: 'Online Tastatur-Tester, Anti-Ghosting NKRO & Prelltest – CardTara',
      seoDescription: 'Tastenfunktion testen, Windows/Mac-Layout umschalten, NKRO messen und Tastenprellen aufspüren.',
      h1: 'Tastatur-Tester & NKRO-Prüfung',
      shortDesc: 'Hängende Tasten finden, gleichzeitige Anschläge prüfen und Doppelklicks erkennen.',
    },
    'digital-coloring-book': {
      seoTitle: 'Digitales Malbuch Online Kostenlos – Fotos in Ausmalbilder – CardTara',
      seoDescription: 'Male 24 kostenlose Vorlagen aus oder verwandle eigene Fotos lokal im Browser in Ausmalbilder. Mit Pinsel & Füllwerkzeug malen und als PNG/A4-PDF speichern.',
      h1: 'Digitales Malbuch – Kostenloses Online-Malstudio',
      shortDesc: '24 druckfertige Ausmalvorlagen und lokale Foto-zu-Malvorlage-Konvertierung mit Pinsel, Druck & PDF-Export.',
    },
    'teacher-worksheet-maker': {
      seoTitle: 'Kostenloser Arbeitsblatt-Generator PDF (Mathe, Schreibschrift & Rätsel) – CardTara',
      seoDescription: 'Erstellen Sie druckfertige A4/Letter-Arbeitsblätter mit Lösungsschlüssel: Matheaufgaben, Uhrzeiten, Namen-Nachspuren, Suchsel, Kinder-Sudoku und Labyrinthe.',
      h1: 'Arbeitsblatt-Studio für Lehrkräfte, Nachhilfe & Eltern',
      shortDesc: 'Mathe-Arbeitsblätter, individuelle Nachspur-Vorlagen, Suchsel und Labyrinthe als mehrseitiges PDF drucken.',
    },
    'word-puzzle-games': {
      seoTitle: 'Kostenlose Wortspiele – Wordle Unlimited, Quordle, Suchsel & Galgenmännchen – CardTara',
      seoDescription:
        'Spielen Sie kostenlos und ohne Anmeldung Wordle ohne Limit, Quordle, Wortsuchrätsel, Kreuzworträtsel und Galgenmännchen direkt im Browser.',
      h1: 'Wortspiele & Rätsel-Studio (Wordle, Suchsel & Kreuzworträtsel)',
      shortDesc:
        'Unbegrenztes Wordle, Quordle, Wortsuchrätsel, Mini-Kreuzworträtsel und Galgenmännchen im Browser.',
    },
    'dragon-name-generator': {
      seoTitle: 'Drachennamen Generator – Feuer, Eis, Schatten & Fantasy – CardTara',
      seoDescription: 'Erstellen Sie epische Drachennamen nach Element, Ton und Bedeutung auf einen Klick.',
      h1: 'Drachennamen Generator',
      shortDesc: 'Fantasy-Drachennamen mit Element, Bedeutung und Titel sofort generieren.',
    },
    'random-state-generator': {
      seoTitle: 'Zufälliger US-Bundesstaat Generator (Alle 50 Staaten) – CardTara',
      seoDescription: 'Wählen Sie zufällige US-Bundesstaaten nach Region mit Hauptstadt und Ohne-Wiederholung-Modus.',
      h1: 'Zufälliger US-Bundesstaat Generator',
      shortDesc: '1 bis 10 zufällige US-Staaten mit Hauptstadt, Kürzel und Gründungsjahr ziehen.',
    },
    'warriors-name-generator': {
      seoTitle: 'Krieger- & Clan-Namen Generator (Warrior Cats & RPG) – CardTara',
      seoDescription: 'Generieren Sie Clan-Namen (-kit, -paw, -star) sowie epische Fantasy-RPG-Kriegernamen.',
      h1: 'Krieger-Namen Generator',
      shortDesc: 'Authentische Clan-Namen für Kriegerkatzen und Fantasy-Rollenspielhelden.',
    },
    'random-object-generator': {
      seoTitle: 'Zufälliger Gegenstand Generator – Zeichnen & Scharade – CardTara',
      seoDescription: 'Ziehen Sie Alltags-, Küchen-, Technik- und Naturgegenstände mit Schwierigkeitsstufen.',
      h1: 'Zufälliger Gegenstand Generator',
      shortDesc: 'Zufällige Objekte mit Hinweisen für Zeichenspiele, Pictionary und Schreibimpulse.',
    },
    'random-pokemon-generator': {
      seoTitle: 'Zufälliger Pokémon Generator (Gen 1–9 Team-Builder) – CardTara',
      seoDescription: 'Zufällige Pokémon oder 6er-Teams nach Region, Element-Typ und Seltenheit erstellen.',
      h1: 'Zufälliger Pokémon Generator',
      shortDesc: '1 bis 6 zufällige Pokémon nach Region, Typ und Seltenheitsstufe ziehen.',
    },
    'random-birthday-generator': {
      seoTitle: 'Zufälliger Geburtstag Generator – Datum, Sternzeichen & Alter – CardTara',
      seoDescription: 'Generieren Sie zufällige Geburtsdaten mit ISO/US/DE-Format, Sternzeichen und Geburtsstein.',
      h1: 'Zufälliger Geburtstag Generator',
      shortDesc: 'Zufällige Geburtsdaten inklusive Wochentag, Alter, Sternzeichen und Geburtsstein.',
    },
    'random-celebrity-generator': {
      seoTitle: 'Zufälliger Promi Generator – Schauspieler, Musik & Sport – CardTara',
      seoDescription: 'Zufällige berühmte Persönlichkeiten nach Beruf und Epoche für Quiz und Partyspiele.',
      h1: 'Zufälliger Promi Generator',
      shortDesc: 'Schauspieler, Musiker, Sportler und Wissenschaftler zufällig auswählen.',
    },
    'horse-name-generator': {
      seoTitle: 'Pferdenamen Generator – Rennpferd, Pony & Western – CardTara',
      seoDescription: 'Finden Sie Namen für Rennpferde, Westernpferde, Dressur, süße Ponys und Fantasy-Rösser.',
      h1: 'Pferdenamen Generator',
      shortDesc: 'Kreative Pferde- und Ponynamen samt passender Fellfarbe auf einen Klick.',
    },
    'height-comparison': {
      seoTitle: 'Größenvergleich Rechner – Visuelle Skala (cm & Fuß) – CardTara',
      seoDescription: 'Vergleichen Sie Körpergrößen bis zu 8 Personen nebeneinander in cm und Fuß/Zoll mit PNG-Export.',
      h1: 'Visueller Größenvergleich',
      shortDesc: 'Größenunterschiede exakt in Zentimetern sowie Fuß und Zoll vergleichen.',
    },
    'bold-text-generator': {
      seoTitle: 'Fett & Kursiv Text Generator (Kopieren & Einfügen) – CardTara',
      seoDescription: 'Erstellen Sie kostenlosen fetten und kursiven Unicode-Text für LinkedIn, Instagram und WhatsApp mit Live-Vorschau und PNG-Export.',
      h1: 'Fett & Kursiv Text Generator',
      shortDesc: 'Unicode-Fettschrift, Kursiv, selektives Hervorheben, WhatsApp *Fett* und HD-PNG-Grafiken.',
    },
  },
};

export function getToolContent(slug: ToolSlug, lang: Language): ToolPageContent {
  const base = EN_CONTENT[slug];
  if (lang === 'en') return base;
  const override = LOCALIZED_META[lang]?.[slug];
  const seoTitle = override?.seoTitle ?? base.seoTitle;
  const seoDescription = override?.seoDescription ?? base.seoDescription;
  const h1 = override?.h1 ?? base.h1;
  const shortDesc = override?.shortDesc ?? base.shortDesc;
  const sections = LOCALIZED_TOOL_SECTIONS[lang];
  const localizedAbout = LOCALIZED_TOOL_ABOUT[lang]?.[slug];

  return {
    ...base,
    seoTitle,
    seoDescription,
    h1,
    shortDesc,
    about: localizedAbout ?? sections.aboutFallbackFn(h1, shortDesc),
    howToUse: sections.howToUseFn(h1),
    features: sections.featuresFn(h1),
    benefits: sections.benefitsFn(h1),
    helpfulInfo: sections.helpfulInfoFn(h1),
    faqs: sections.faqsFn(h1, shortDesc),
  };
}
