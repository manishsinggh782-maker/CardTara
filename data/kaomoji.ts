export const KAOMOJI_CATEGORIES = [
  'Happy',
  'Sad',
  'Cute',
  'Love',
  'Angry',
  'Crying',
  'Surprised',
  'Sleepy',
  'Funny',
  'Animals',
  'Hug',
  'Dance',
  'Shrug',
  'Excited',
  'Confused',
] as const;

export type KaomojiCategory = (typeof KAOMOJI_CATEGORIES)[number];

export interface KaomojiItem {
  id: string;
  kaomoji: string;
  name: string;
  category: KaomojiCategory;
  keywords: string[];
}

export const KAOMOJI_LIST: KaomojiItem[] = [
  // Happy
  { id: 'k-hap-1', kaomoji: '(◕‿◕)', name: 'Cheerful Smile', category: 'Happy', keywords: ['happy', 'smile', 'friendly'] },
  { id: 'k-hap-2', kaomoji: '(✿◠‿◠)', name: 'Flower Smile', category: 'Happy', keywords: ['happy', 'flower', 'warm'] },
  { id: 'k-hap-3', kaomoji: '(*^▽^*)', name: 'Beaming Joy', category: 'Happy', keywords: ['joy', 'bright', 'smile'] },
  { id: 'k-hap-4', kaomoji: '(≧◡≦)', name: 'Tight Happy Eyes', category: 'Happy', keywords: ['happy', 'cute', 'smile'] },
  { id: 'k-hap-5', kaomoji: '(⌒‿⌒)', name: 'Peaceful Grin', category: 'Happy', keywords: ['peaceful', 'content', 'smile'] },

  // Sad
  { id: 'k-sad-1', kaomoji: '(╥﹏╥)', name: 'Downcast', category: 'Sad', keywords: ['sad', 'upset', 'tears'] },
  { id: 'k-sad-2', kaomoji: '(｡•́︿•̀｡)', name: 'Pouting Sad', category: 'Sad', keywords: ['pout', 'sad', 'disappointed'] },
  { id: 'k-sad-3', kaomoji: '(ಥ_ಥ)', name: 'Welling Up', category: 'Sad', keywords: ['sad', 'hurt', 'emotional'] },
  { id: 'k-sad-4', kaomoji: '(っ- ‸ - ς)', name: 'Quiet Melancholy', category: 'Sad', keywords: ['lonely', 'tired', 'sad'] },

  // Cute
  { id: 'k-cut-1', kaomoji: '(づ｡◕‿‿◕｡)づ', name: 'Reaching Cute', category: 'Cute', keywords: ['cute', 'soft', 'reach'] },
  { id: 'k-cut-2', kaomoji: '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧', name: 'Throwing Sparkles', category: 'Cute', keywords: ['sparkles', 'magic', 'cute'] },
  { id: 'k-cut-3', kaomoji: '(●´ω｀●)', name: 'Shy Blush', category: 'Cute', keywords: ['shy', 'blush', 'cute'] },
  { id: 'k-cut-4', kaomoji: '૮ ˶ᵔ ᵕ ᵔ˶ ა', name: 'Fluffy Puppy Ears', category: 'Cute', keywords: ['puppy', 'cute', 'sweet'] },
  { id: 'k-cut-5', kaomoji: '(｡･ω･｡)ﾉ♡', name: 'Sending Tiny Heart', category: 'Cute', keywords: ['heart', 'cute', 'wave'] },

  // Love
  { id: 'k-lov-1', kaomoji: '(｡♥‿♥｡)', name: 'Heart Eyes', category: 'Love', keywords: ['love', 'hearts', 'admire'] },
  { id: 'k-lov-2', kaomoji: '(♡μ_μ)', name: 'Bashful Love', category: 'Love', keywords: ['love', 'shy', 'heart'] },
  { id: 'k-lov-3', kaomoji: '(´∀｀)♡', name: 'Warm Affection', category: 'Love', keywords: ['love', 'warm', 'care'] },
  { id: 'k-lov-4', kaomoji: '( ˘ ³˘)♥', name: 'Blowing Kiss', category: 'Love', keywords: ['kiss', 'love', 'sweet'] },

  // Angry
  { id: 'k-ang-1', kaomoji: '(╬ Ò﹏Ó)', name: 'Fuming Mad', category: 'Angry', keywords: ['angry', 'mad', 'frustrated'] },
  { id: 'k-ang-2', kaomoji: '(╯°□°)╯︵ ┻━┻', name: 'Table Flip', category: 'Angry', keywords: ['table', 'flip', 'rage'] },
  { id: 'k-ang-3', kaomoji: '(¬_¬")', name: 'Annoyed Glare', category: 'Angry', keywords: ['annoyed', 'side-eye', 'done'] },
  { id: 'k-ang-4', kaomoji: 'ಠ_ಠ', name: 'Look of Disapproval', category: 'Angry', keywords: ['stare', 'disapprove', 'serious'] },

  // Crying
  { id: 'k-cry-1', kaomoji: '(个_个)', name: 'Streaming Tears', category: 'Crying', keywords: ['cry', 'tears', 'sad'] },
  { id: 'k-cry-2', kaomoji: '(T_T)', name: 'Classic Crying', category: 'Crying', keywords: ['cry', 'classic', 'sad'] },
  { id: 'k-cry-3', kaomoji: '(ಥ﹏ಥ)', name: 'Sobbing', category: 'Crying', keywords: ['sob', 'cry', 'tears'] },
  { id: 'k-cry-4', kaomoji: '(;´༎ຶД༎ຶ`)', name: 'Dramatic Wailing', category: 'Crying', keywords: ['dramatic', 'cry', 'funny'] },

  // Surprised
  { id: 'k-sur-1', kaomoji: '(°o°)', name: 'Wide-Eyed Surprise', category: 'Surprised', keywords: ['wow', 'surprise', 'shock'] },
  { id: 'k-sur-2', kaomoji: 'Σ(°△°|||)', name: 'Startled Gasp', category: 'Surprised', keywords: ['shock', 'gasp', 'startled'] },
  { id: 'k-sur-3', kaomoji: '(⊙_⊙;)', name: 'Stunned Stare', category: 'Surprised', keywords: ['stunned', 'nervous', 'shock'] },
  { id: 'k-sur-4', kaomoji: 'ヽ(°〇°)ﾉ', name: 'Hands Up Shocked', category: 'Surprised', keywords: ['amazed', 'surprise', 'whoa'] },

  // Sleepy
  { id: 'k-slp-1', kaomoji: '(－_－) zzZ', name: 'Deep Sleep', category: 'Sleepy', keywords: ['sleep', 'zzz', 'nap'] },
  { id: 'k-slp-2', kaomoji: '(￣o￣) . z Z', name: 'Yawning Sleepy', category: 'Sleepy', keywords: ['yawn', 'tired', 'sleepy'] },
  { id: 'k-slp-3', kaomoji: '(∪｡∪)｡｡｡zzZ', name: 'Peaceful Slumber', category: 'Sleepy', keywords: ['rest', 'sleep', 'night'] },
  { id: 'k-slp-4', kaomoji: '(ᴗ˳ᴗ)', name: 'Closed Eyes Rest', category: 'Sleepy', keywords: ['calm', 'sleep', 'tired'] },

  // Funny
  { id: 'k-fun-1', kaomoji: '(☞ﾟヮﾟ)☞', name: 'Finger Guns Right', category: 'Funny', keywords: ['point', 'funny', 'cool'] },
  { id: 'k-fun-2', kaomoji: '┬─┬ノ( º _ ºノ)', name: 'Put Table Back', category: 'Funny', keywords: ['table', 'calm', 'polite'] },
  { id: 'k-fun-3', kaomoji: '(͡° ͜ʖ ͡°)', name: 'Playful Smirk', category: 'Funny', keywords: ['smirk', 'lenny', 'joke'] },
  { id: 'k-fun-4', kaomoji: 'ᕕ( ᐛ )ᕗ', name: 'Carefree Strut', category: 'Funny', keywords: ['walk', 'happy', 'silly'] },

  // Animals
  { id: 'k-ani-1', kaomoji: '(=^･ω･^=)', name: 'Classic Kitty', category: 'Animals', keywords: ['cat', 'kitty', 'meow'] },
  { id: 'k-ani-2', kaomoji: 'ʕ•ᴥ•ʔ', name: 'Cute Bear', category: 'Animals', keywords: ['bear', 'cub', 'cute'] },
  { id: 'k-ani-3', kaomoji: '(\\_/)\n( •_•)\n/ >🥕', name: 'Bunny with Carrot', category: 'Animals', keywords: ['bunny', 'rabbit', 'carrot'] },
  { id: 'k-ani-4', kaomoji: '૮⍝• ᴥ •⍝ა', name: 'Tiny Dog', category: 'Animals', keywords: ['dog', 'puppy', 'woof'] },
  { id: 'k-ani-5', kaomoji: '<コ:彡', name: 'Little Squid', category: 'Animals', keywords: ['squid', 'ocean', 'sea'] },

  // Hug
  { id: 'k-hug-1', kaomoji: '(っ´▽`)っ', name: 'Warm Open Hug', category: 'Hug', keywords: ['hug', 'comfort', 'warm'] },
  { id: 'k-hug-2', kaomoji: '(つ≧▽≦)つ', name: 'Big Bear Hug', category: 'Hug', keywords: ['hug', 'happy', 'excited'] },
  { id: 'k-hug-3', kaomoji: '(づ￣ ³￣)づ', name: 'Sweet Embrace', category: 'Hug', keywords: ['hug', 'love', 'sweet'] },
  { id: 'k-hug-4', kaomoji: 'ʕっ•ᴥ•ʔっ', name: 'Bear Hug', category: 'Hug', keywords: ['bear', 'hug', 'cute'] },

  // Dance
  { id: 'k-dan-1', kaomoji: '♪┏(・o･)┛♪', name: 'Groovy Dance', category: 'Dance', keywords: ['dance', 'music', 'party'] },
  { id: 'k-dan-2', kaomoji: '〜(￣▽￣〜)', name: 'Swaying Beat', category: 'Dance', keywords: ['dance', 'vibe', 'chill'] },
  { id: 'k-dan-3', kaomoji: '└(＾＾)┐', name: 'Happy Jig', category: 'Dance', keywords: ['dance', 'happy', 'celebrate'] },
  { id: 'k-dan-4', kaomoji: '\\( ﾟヮﾟ)/', name: 'Party Hands', category: 'Dance', keywords: ['party', 'cheer', 'dance'] },

  // Shrug
  { id: 'k-shr-1', kaomoji: '¯\\_(ツ)_/¯', name: 'Classic Shrug', category: 'Shrug', keywords: ['shrug', 'idk', 'whatever'] },
  { id: 'k-shr-2', kaomoji: '¯\\(°_o)/¯', name: 'Baffled Shrug', category: 'Shrug', keywords: ['shrug', 'confused', 'idk'] },
  { id: 'k-shr-3', kaomoji: '╮(╯▽╰)╭', name: 'Cheerful Shrug', category: 'Shrug', keywords: ['shrug', 'helpless', 'smile'] },

  // Excited
  { id: 'k-exc-1', kaomoji: '٩(◕‿◕｡)۶', name: 'Hands Up Cheer', category: 'Excited', keywords: ['excited', 'yay', 'happy'] },
  { id: 'k-exc-2', kaomoji: '(*≧∀≦*)', name: 'Overjoyed', category: 'Excited', keywords: ['excited', 'thrilled', 'yay'] },
  { id: 'k-exc-3', kaomoji: 'ヽ(*⌒∇⌒*)ﾉ', name: 'Jumping Cheer', category: 'Excited', keywords: ['cheer', 'celebrate', 'win'] },
  { id: 'k-exc-4', kaomoji: '☆*:.｡.o(≧▽≦)o.｡.:*☆', name: 'Sparkling Celebration', category: 'Excited', keywords: ['sparkles', 'excited', 'win'] },

  // Confused
  { id: 'k-cnf-1', kaomoji: '(・_・?)', name: 'Curious Question', category: 'Confused', keywords: ['confused', 'question', 'huh'] },
  { id: 'k-cnf-2', kaomoji: '(◎_◎;)', name: 'Puzzled Look', category: 'Confused', keywords: ['confused', 'awkward', 'sweat'] },
  { id: 'k-cnf-3', kaomoji: '(?_?)', name: 'Double Question', category: 'Confused', keywords: ['confused', 'what', 'question'] },
  { id: 'k-cnf-4', kaomoji: '(-_-;)', name: 'Uncertain Sweat', category: 'Confused', keywords: ['awkward', 'unsure', 'hmm'] },
];
