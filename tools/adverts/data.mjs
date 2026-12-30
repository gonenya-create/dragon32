// גלריית הפרסומות של Dragon Data: התוכן של כל פרסומת, בעברית ובאנגלית. tools/adverts/build.mjs בונה ממנו את הדפים.
// הכללים (גונן, 27.10.2026, ~/mac-tools/dragon-rights/gallery-spec.md): שנה רק אם בדקנו אותה, תקציר ותרגום נאמנים לטקסט,
// בלי להוסיף עובדות, וקרדיט + קישור לדף המקורי ב-Dragon Data Archive (הרשות: Richard, 27.10.2026).
// הסדר ברשימה = הסדר בגלריה (לפי זמן: הפרסומות בלי שנה ממוקמות לפי מה שכתוב בהן, למשל המחיר).
// פרסומת חדשה בכל שבוע: מוסיפים כאן רשומה, שמים את התמונות ב-assets/scans/img/ (לא בתיקייה adverts: חוסמי פרסומות חוסמים אותה), ומריצים: node tools/adverts/build.mjs
//
// שדות: id (גם הכתובת: /adverts/<id>/), kind (ad / brochure / leaflet / prices), year (null אם לא נבדקה),
// archive (הדף אצל Richard), source (scan = סריקה של Dan, archive = העותק של הארכיון, ia = Internet Archive),
// images (הראשונה גם בכרטיס, כ-<id>-card.jpg), original (הכותרת באנגלית כמו בפרסומת).
// בטקסט העברי: **מודגש** בתחילת פסקה, ומילים באנגלית מבודדות אוטומטית (bdi) בבנייה.

export const ADVERTS = [
  {
    id: 'before-we-made-it-clever',
    kind: 'ad',
    year: null,
    archive: 'http://dragondata.co.uk/adverts/before-we-made-it-clever/before-we.html',
    source: 'scan',
    images: ['before-we-made-it-clever.jpg'],
    original: 'Before we made it clever, we made it simple.',
    he: {
      title: '"לפני שעשינו אותו חכם, עשינו אותו פשוט"',
      summary: 'הפרסומת משווה את ה-Dragon 32 לחשבונייה: הוא חזק ממנה באלפי אחוזים, אבל בנוי על אותו עיקרון של פשטות. היא מציגה אותו כ"מחשב המשפחה הראשון", עם משחקים, תוכנות לימוד ותוכנות לתכנון הכסף של הבית.',
      facts: [
        ['המחיר', '£199.50, בלי הטלוויזיה'],
        ['המעבד', '6809E, "המעבד החזק ביותר בשמונה סיביות שיש"'],
        ['הזיכרון', '32K, "לפחות פי שניים מרוב המחשבים במחיר דומה", ואפשר להרחיב ל-64K'],
        ['המקלדת', 'מקשים אמיתיים, עם אחריות ל-20 מיליון הקשות'],
        ['גרפיקה וצליל', '9 צבעים, 5 רזולוציות, 5 אוקטבות']
      ],
      translation: [
        '**לפני שעשינו אותו חכם, עשינו אותו פשוט.**',
        'חשבונייה היא לא יותר מחתיכות עץ על חוט. ובכל זאת היא הופכת חישובים מסובכים מאוד למשחק ילדים.',
        'נכון, מחשב המשפחה Dragon 32 עולה על היכולות של החשבונייה בכמה אלפי אחוזים. ואפילו יותר.',
        'אבל בלב שלו, ה-Dragon בנוי על אותו עיקרון של פשטות. בגלל זה קל כל כך ללמוד אותו, וכיף כל כך להשתמש בו.',
        '**מחשב המשפחה הראשון.**',
        'ה-Dragon תוכנן במיוחד בשביל המשפחה. כבר מהרגע שתרימו את המדריך למשתמש, אתם והילדים שלכם תתחילו להרגיש בבית עם המחשב החדש.',
        'הדבר הראשון שתראו הוא שבדיוק כמו החשבונייה, ה-Dragon מומחה בחילוק, בכפל ובכל מה שקשור למתמטיקה.',
        'מכאן והלאה, צפו לבלתי צפוי. הגרפיקה הצבעונית, עם המערבולות והדוגמאות המהפנטות שפתאום אתם יכולים לצייר. חמש האוקטבות של המוזיקה. ומבחר התוכנות.',
        '**תוכנה שמתאימה לו.**',
        'התוכנות של Dragon לא מציעות רק מבחר גדול של משחקים. תמצאו תוכנות לימוד. תוכנות שעוזרות לתכנן את הכסף שלכם. ואפילו תוכנות שמלמדות איך לתכנת.',
        'הילדים שלכם ייכנסו מהר מאוד למבחר הגדול של משחקי ארקייד והרפתקאות. ובזמן שהם עסוקים בזה, תהיה לכם ההנאה לדעת שהם מתרגלים לטכנולוגיה החדשה, שנעשית חשובה יותר ויותר, בדרך הכי פחות כואבת שיש.',
        'כמו שאתם רואים, ה-Dragon מציע כוח אמיתי ויכולות מתקדמות. הוא עולה רק £199.50*, ותגלו שזה באמת שווה את הכסף. ובניגוד לחלק מהמתחרים, יש לו מקלדת באיכות מקצועית עם מקשים אמיתיים, עם אחריות ל-20 מיליון הקשות.',
        'אפשר לסמוך עליו. ועל עוד הרבה דברים.',
        '**מפרט.** מעבד 6809E: המעבד החזק ביותר בשמונה סיביות שיש. ‏32K RAM כסטנדרט: לפחות פי שניים מהזיכרון של רוב המחשבים במחיר דומה, ואפשר להרחיב ל-64K RAM. ‏Extended Microsoft Color BASIC כסטנדרט, עם גרפיקה מתקדמת, בפקודות SET, LINE, CIRCLE, PAINT, PRINT, DRAW, ROTATE ו-PRINT USING, ועם צליל מתקדם: 5 אוקטבות, 255 צלילים. שליטה אוטומטית ברשמקול. עריכה מלאה עם INSERT ו-DELETE. יציאה מקבילית למדפסת, מסוג Centronics. תצוגה של 9 צבעים ו-5 רזולוציות. עובד עם כל טלוויזיית UHF ו/או מסך PAL נפרד. מקלדת באיכות מקצועית, בתחושה של מכונת כתיבה, עם אחריות ל-20 מיליון הקשות. יציאות לג\'ויסטיקים.',
        '*הטלוויזיה לא כלולה במחיר. DRAGON 32: מחשב המשפחה הראשון.'
      ]
    },
    en: {
      title: 'Before we made it clever, we made it simple',
      context: 'A Dragon Data advert for the Dragon 32 "Family Computer". It compares the Dragon with an abacus: thousands of per cent more capable, but built on the same principle of simplicity.',
      facts: [
        ['Price', '£199.50, TV not included'],
        ['Processor', '6809E, "the most powerful eight bit processor available"'],
        ['Memory', '32K RAM, "at least twice the memory of most similarly priced machines", expandable to 64K'],
        ['Keyboard', '"Typewriter feel. Guaranteed for 20 million depressions."'],
        ['Display and sound', '9 colours, 5 resolutions; 5 octaves, 255 tones']
      ]
    }
  },
  {
    id: 'at-last',
    kind: 'ad',
    year: null,
    archive: 'http://dragondata.co.uk/adverts/at-last/at-last.html',
    source: 'scan',
    images: ['at-last.jpg'],
    original: "At last. A range of software that's as well designed as the Dragon 32.",
    he: {
      title: '"סוף סוף: מבחר תוכנות שמעוצב טוב כמו ה-Dragon 32"',
      summary: 'פרסומת על שני עמודים. היא נפתחת ב"לפני חצי שנה, רוב משתמשי המחשבים חשבו ש-Dragon זה משהו ממשחק הרפתקאות", וממשיכה למבחר התוכנות של Dragon Data: תשע קלטות ומחסניות, ממשחק שחמט ועד קלטת שגורמת ל-Dragon לדבר.',
      facts: [
        ['התוכנות', 'Graphic Animator, ‏Personal Finance, ‏Ghost Attack, ‏Chess, ‏Typing Tutor, ‏Cave Hunter, ‏Dragon Selection, ‏Starship Chameleon, ‏Computavoice'],
        ['Computavoice', '"הקלטת הזאת גורמת ל-Dragon שלכם לדבר אליכם"'],
        ['Chess', 'תשע רמות, ו"קשה מאוד לנצח אותו"'],
        ['ההבטחה', '"בכל חודש נוסיף עוד ועוד"']
      ],
      translation: [
        '**סוף סוף. מבחר תוכנות שמעוצב טוב כמו ה-Dragon 32.**',
        'לפני חצי שנה, רוב משתמשי המחשבים חשבו ש-Dragon זה משהו ממשחק הרפתקאות.',
        'איך שהזמנים משתנים. היום כמעט אי אפשר לפתוח מגזין מחשבים בלי לקרוא עוד מחמאה חדשה ל-Dragon 32.',
        '**מחשב המשפחה הראשון.**',
        'קראנו לו מחשב המשפחה הראשון. ואנחנו מאמינים שחלק גדול מההצלחה שלו בא מזה שהוא עוצב מצוין בשביל התפקיד שלו.',
        'עיצוב שכולל 32K RAM של זיכרון, במחיר ששווה באמת את הכסף.',
        'עיצוב שמשתמש במעבד המתקדם 6809E.',
        'ועוד יכולות שעוזרות לפתוח את עולם המחשבים בפני מי שמשתמש בו בפעם הראשונה. כמו ציורים בצבע. 5 אוקטבות של מוזיקה.',
        'והרבה כוח וגמישות, כדי שיישאר מעניין גם כשהניסיון שלכם גדל.',
        '**תוכנה שמתאימה לו.**',
        'לעצב מבחר תוכנות שיעשה צדק עם ה-Dragon הייתה משימה שניגשנו אליה באותה זהירות שבה עיצבנו את המחשב עצמו.',
        'התוצאות כבר כאן: משחקים, תוכנות לימוד, טיפים לתכנות. הן נוצרו על ידי כמה מבתי התוכנה הטובים בעולם, כדי לעזור למשתמשים להוציא עוד יותר מהמחשבים שלהם.',
        '**Graphic Animator.** קלטת שמנצלת את היכולת של ה-Dragon לצייר על המסך. היא מראה לכם איך ליצור סרטים מצוירים פשוטים, ואז להחיות אותם.',
        '**Personal Finance.** הקלטת הזאת עוזרת לכם לעקוב אחרי כל הכספים של המשפחה, מחשבונות ועד דפי בנק.',
        '**Ghost Attack.** על מחסנית. אתם במבוך, ואתם חייבים למצוא את הדרך החוצה. אבל אתם לא לבד: רוחות רודפות אחריכם!',
        '**Chess.** שותף נהדר לשחק נגדו שוב ושוב, עם חיסרון גדול אחד: קשה מאוד לנצח אותו. בחנו את עצמכם בתשע רמות שונות. על מחסנית.',
        '**Typing Tutor.** רק מקלדת משוכללת כמו של ה-Dragon יכולה לאפשר תוכנה כזאת. לומדים להקליד על המקלדת של ה-Dragon עצמו. על קלטת.',
        '**Cave Hunter.** למצוא את הזהב החבוי זה קשה. אבל לשרוד את ההתקפות של יצורים מרושעים עלול להתברר כבלתי אפשרי. Cave Hunter הוא על מחסנית.',
        '**Dragon Selection.** קלטת של תוכנות שימושיות: ליצור מאגר מידע משלכם, לכתוב מנגינות משלכם, או ללמוד מילים בשפות אחרות.',
        '**Starship Chameleon.** משחק על מחסנית. אתם מגלים שאתם מותקפים על ידי הגבולטורים (Gabolators) האיומים! המשימה שלהם היא לכבוש את כוכב הלכת שלכם, והמשימה שלכם היא להגן עליו.',
        '**Computavoice.** הקלטת הזאת באמת גורמת ל-Dragon שלכם לדבר אליכם.',
        'אלה רק חלק מהכותרים שלנו, ובכל חודש נוסיף עוד ועוד.',
        'מה שמקבלים ממחשב תלוי במה שמכניסים לו. ועם Dragon 32 והתוכנות של Dragon יש מספיק אתגר וסיפוק לכל אחד. אבל בשביל זה הוא עוצב.',
        'DRAGON 32: מחשב המשפחה הראשון. (*הטלוויזיה לא כלולה במחיר.)'
      ]
    },
    en: {
      title: "At last. A range of software that's as well designed as the Dragon 32",
      context: 'A two-page Dragon Data advert. It opens with "Six months ago, most computer users thought a Dragon was something out of an adventure game" and goes on to nine titles on cassette and cartridge.',
      facts: [
        ['Titles', 'Graphic Animator, Personal Finance, Ghost Attack, Chess, Typing Tutor, Cave Hunter, Dragon Selection, Starship Chameleon, Computavoice'],
        ['Computavoice', '"This cassette actually enables your Dragon to speak to you."'],
        ['Chess', 'Nine levels, and "very hard to beat"'],
        ['The promise', '"Every month, we\'ll be adding more and more."']
      ]
    }
  },
  {
    id: 'fire-your-imagination',
    kind: 'brochure',
    year: null,
    archive: 'http://dragondata.co.uk/adverts/fire-your/index.html',
    source: 'archive',
    images: ['fire-your-imagination.jpg', 'fire-your-imagination-2.jpg', 'fire-your-imagination-3.jpg'],
    original: 'Fire Your Imagination',
    he: {
      title: '"הציתו את הדמיון": חוברת המכירה',
      summary: 'חוברת מתקפלת בגודל A5 שהציגה את ה-Dragon 32 למשפחות: "בעיצוב בריטי, בייצור בריטי", עם 32K זיכרון, מקלדת כמו של מכונת כתיבה, וחיבור לרשמקול ולטלוויזיה רגילים. כאן השער ושני העמודים הראשונים. את כל החוברת אפשר לראות בארכיון.',
      facts: [
        ['מאיפה', '"בעיצוב בריטי, בייצור בריטי, ומתאים לכל המשתמשים"'],
        ['הזיכרון', '"32K RAM עצום", מובנה כסטנדרט'],
        ['החיבור', 'רשמקול רגיל, ושקע האנטנה של טלוויזיית UHF רגילה'],
        ['מה עושים בו', 'משחקים, תקציב משפחתי, לימוד הקלדה ושפות, ותוכניות משלכם ב-BASIC']
      ],
      translation: [
        '**השער: DRAGON. הציתו את הדמיון.**',
        '**מחשב משפחתי שמצית את הדמיון.**',
        'הכירו את ה-Dragon, ה-Dragon 32 החדש. הוא הראשון בדור חדש לגמרי של מיקרו-מחשבים: בעיצוב בריטי, בייצור בריטי, ומתאים לכל המשתמשים.',
        'כשתלמידים לומדים להשתמש במחשבים כמו בדבר טבעי, וההורים צריכים ללמוד טכנולוגיה חדשה לגמרי, עם כוח המחשוב המדהים שהידע הזה שם בקצות האצבעות, ההיגיון הפשוט אומר שהלמידה צריכה להיות קלה ככל האפשר.',
        'וכאן ה-Dragon 32 החדש באמת מראה מה הוא שווה.',
        'יש לו מקלדת רגילה כמו של מכונת כתיבה, כדי שהכל ירגיש מוכר. פשוט מחברים רשמקול רגיל, מחברים לשקע האנטנה של טלוויזיית UHF רגילה, ואתם מוכנים להתחיל הרפתקה מדהימה.',
        'ה-Dragon 32 גם חזק: יש לו 32K RAM עצום (זיכרון גישה אקראית) מובנה כסטנדרט. עם כוח מחשוב כזה ממש בקצות האצבעות, ילדים יכולים להמשיך ללמוד בבית, ההורים יכולים ללמוד איתם, וכל המשפחה יכולה ליהנות במשך שעות מהמבחר הרחב של משחקי המחשב שכבר יש.',
        'או שאפשר ללמוד להקליד עם אחת התוכנות שיש ל-Dragon 32. לסדר את הכספים של המשפחה עם תוכנה מיוחדת לתקציב. אפילו ללמוד שפות חדשות: כמעט הכל אפשרי עם המבחר הרחב של חבילות התוכנה ל-Dragon 32, שנמכרות בנפרד. וכמובן, אפשר גם לכתוב תוכניות משלכם ב-BASIC המובנה, שתוכנן כך שיהיה קל ללמוד אותו. ואז הכיף באמת מתחיל!',
        'קראו על כל היכולות המדהימות שה-Dragon 32 החדש מביא אליכם הביתה, בעמודים הבאים.',
        'לא תמצאו מיקרו-מחשב אחר שיצית את הדמיון שלכם יותר.',
        '(בהמשך החוברת יש עוד עמודים. את כולה אפשר לראות בארכיון.)'
      ]
    },
    en: {
      title: 'Fire Your Imagination: the Dragon 32 brochure',
      context: 'An A5 foldout Dragon Data brochure introducing the Dragon 32 to families: "British designed, British built, and ideal for all users". Shown here: the cover and the opening pages; the whole brochure is in the archive.',
      facts: [
        ['Built', '"British designed, British built"'],
        ['Memory', '"a massive 32K RAM (Random Access Memory) built in as standard"'],
        ['Setting up', 'a standard cassette recorder and the aerial socket of a standard UHF television'],
        ['What for', 'games, family budgeting, typing, languages, and your own programs in BASIC']
      ]
    }
  },
  {
    "id": "boots-spring-1983",
    "kind": "ad",
    "year": {
      "he": "אביב 1983",
      "en": "Spring 1983"
    },
    "archive": "http://dragondata.co.uk/adverts/the-new-Dragon-32-boots/the-new-dragon-32-boots.html",
    "source": "archive",
    "images": [
      "boots-spring-1983.jpg",
      "boots-spring-1983-2.jpg",
      "boots-spring-1983-3.jpg"
    ],
    "original": "The new Dragon 32. So well designed, you'll even understand this ad.",
    "he": {
      "title": "\"ה-Dragon 32 החדש. מעוצב כל כך טוב, שתבינו אפילו את הפרסומת הזאת\"",
      "summary": "פרסומת של שלושה עמודים מהקטלוג \"Freetime\" של רשת Boots, אביב 1983. היא מבטיחה מחשב שמסביר את עצמו בשפה פשוטה, בלי ז'רגון, ומציגה רשימה של 12 מחסניות וקלטות פופולריות.",
      "facts": [
        [
          "המחיר",
          "פחות מ-£200, בלי הטלוויזיה"
        ],
        [
          "הזיכרון",
          "32K RAM, \"לפחות פי שניים מרוב המחשבים במחיר דומה\", ואפשר להרחיב ל-64K"
        ],
        [
          "ה-BASIC",
          "Extended Microsoft Colour BASIC, עם גרפיקה וצליל של 5 אוקטבות ו-255 צלילים"
        ],
        [
          "המקלדת",
          "\"תחושה של מכונת כתיבה\", עם אחריות ל-20 מיליון הקשות"
        ],
        [
          "התוכנות",
          "12 מחסניות וקלטות, מ-Ghost Attack ועד Madness and the Minotaur"
        ]
      ],
      "translation": [
        "**ה-Dragon 32 החדש. מעוצב כל כך טוב, שתבינו אפילו את הפרסומת הזאת.**",
        "אם אתם כבר מומחים למחשבים, הרשו לנו להפנות אתכם לטבלת המפרט הטכני שבעמוד ממול.",
        "אם לא, הרשו לנו להפנות אתכם למחשב המשפחה Dragon 32 החדש. מחשב כל כך קל להבנה, שלא תבינו למה כל האחרים נראים כל כך קשים.",
        "וה-Dragon 32 החדש עולה פחות מ-£200.",
        "**32K RAM בפחות מ-£200?***",
        "כשמשווים מחשבים, הדבר הראשון שצריך לדעת הוא גודל הזיכרון. בשפה פשוטה, ל-Dragon יש בערך 32 אלף יחידות של זיכרון גישה אקראית. (32K RAM, למי שמעדיף להסתנוור מהמדע.) זה נותן לכם את כל הכוח שסביר שתצטרכו, ועוד.",
        "עם זיכרון חזק כזה, כמות המידע שה-Dragon יכול לשמור היא ממש עצומה. אבל ה-Dragon לא רק מקל לשמור מידע. הוא גם מקל להשתמש בו.",
        "**ידידותי למשתמש?**",
        "אולי שמעתם את המונח \"ידידותי למשתמש\". אם נחזור שוב לשפה פשוטה, זה אומר פשוט שהמחשב יתאמץ להבין אתכם, ולא להפך.",
        "ה-Dragon 32 כל כך ידידותי למשתמש, שהוא כמעט מלקק לכם את היד.",
        "אתם מקישים (ממש) על המשאבים העצומים שלו דרך מקלדת מעוצבת להפליא, שקל להשתמש בה כמו במכונת כתיבה.",
        "במקלדת הזאת אתם מקלידים בשפה שקרובה באופן מפתיע לאנגלית שאתם מדברים כל יום. ה-Dragon 32 יקבל את ההוראה שלכם. יבין אותה. ישלח אותה לחלק המתאים במוח העצום שלו. ואז יציג את המידע המתאים על המסך. כל זה לפני שתספיקו להגיד \"ג'יבריש\".",
        "**מפרט.** מעבד 6809E: המעבד החזק ביותר בשמונה סיביות שיש. ‏32K RAM כסטנדרט: לפחות פי שניים מהכוח של רוב המחשבים במחיר דומה, ואפשר להרחיב ל-64K RAM. ‏Extended Microsoft Colour BASIC כסטנדרט, עם גרפיקה מתקדמת (SET, LINE, CIRCLE, PAINT, PRINT, DRAW, ROTATE ו-PRINT USING), צליל מתקדם של 5 אוקטבות ו-255 צלילים, שליטה אוטומטית ברשמקול, ועריכה מלאה עם INSERT ו-DELETE. תצוגה של 9 צבעים ו-5 רזולוציות. עובד עם כל טלוויזיית UHF ו/או מסך PAL נפרד. מקלדת באיכות מקצועית, בתחושה של מכונת כתיבה, עם אחריות ל-20 מיליון הקשות. יציאה למדפסת (מקבילית, מסוג Centronics). יציאות לג'ויסטיקים.",
        "**הציתו את הדמיון.**",
        "ללמוד להשתמש ב-Dragon 32 לא יגרום לכם שום בעיה. ללמוד למה אפשר להשתמש בו יגרום לכם לחוות משהו אחר לגמרי.",
        "הנאה. הפתעה. ריתוק. ואתגר.",
        "ה-Dragon מציע מבחר של כמה ממשחקי המחשב הכי פופולריים בעולם. מקרבות החלל המפורסמים ועד הרפתקאות מסחררות במבוכים ובמערות שנראים חסרי תחתית.",
        "כאילו בקסם, הודעה פשוטה שמקלידים תורה ל-Dragon ליצור ציורים משלכם. ואז הוא יצבע אותם במגוון צבעים.",
        "והוא חכם מספיק כדי ליצור כמעט כל תמונה שתרצו: עיגולים וקשתות, וגם קווים ישרים.",
        "ה-Dragon גם ינגן ויחבר איתכם מוזיקה, בטווח של 5 אוקטבות. והוא עובד עם כל טלוויזיית UHF או מסך PAL.",
        "**לומדים דרך משחק.**",
        "כל זה הופך את ה-Dragon למכונה האידיאלית לבנות את העניין של הילדים שלכם בעולם המחשבים, שנעשה חיוני יותר ויותר. ילדים בבית הספר כבר נהנים להשתמש במחשבים.",
        "ה-Dragon הוא המחשב הראשון שנבנה במיוחד בשביל המשפחה. כך, תוך כדי שאתם נהנים בבית, אתם והילדים שלכם יכולים להפוך מהר למומחים מספיק כדי ליצור תוכניות משלכם.",
        "**מבחר התוכנות.** כאן רשימה לדוגמה של כמה מהמחסניות והקלטות הפופולריות מתוך מבחר התוכנות העצום של Dragon:",
        "GHOST ATTACK: מחסנית. משחק מבוך מרגש לשחקן אחד או לשניים.",
        "PERSONAL FINANCE: קלטת. מעקב אחרי הכסף של המשפחה, ויצירת רשימות כתובות ומדריכים.",
        "METEROIDS: מחסנית. מנווטים את החללית דרך חגורת האסטרואידים המסוכנת. דורש מיומנות, תגובות מהירות וריכוז.",
        "CHESS: מחסנית. עם 9 רמות, כמעט בלתי אפשרי לנצח אותו.",
        "CALIXTO ISLAND: קלטת. מתחמקים מההתרחשויות המוזרות ובורחים מהאי המרושע הזה.",
        "ASTROBLAST: מחסנית. יורים בחלליות האויב לפני שהן משיגות אתכם. (מלא אקשן.)",
        "COMPUTA VOICE: קלטת. גורמים ל-Dragon לדבר. בעזרת צלילים פונטיים אפשר ליצור אפילו מבטאים אזוריים.",
        "TYPING TUTOR: קלטת. לומדים לבד להקליד במדויק. משפרים מהירות ודיוק.",
        "BERSERK: מחסנית. משחק יריות מאתגר, על פי משחק הארקייד הפופולרי.",
        "GRAPHIC ANIMATOR: קלטת. יוצרים סרטים מצוירים פשוטים על המסך, ואז מנפישים אותם.",
        "COSMIC INVADERS: מחסנית. גרסת Dragon של משחק ארקייד מפורסם. 15 רמות קושי.",
        "MADNESS AND THE MINOTAUR: קלטת. משחק אסטרטגיה בזמן אמת למבוגרים: יורדים למבוך של המלך מינוס בחיפוש אחרי אוצר.",
        "**מדריך פשוט להפליא.**",
        "ה-Dragon הוא הוכחה חיה שלא צריך להיות מומחה ב\"שפת מחשבים\" כדי להיות מומחה במחשבים. הוא מגיע עם מדריך ההוראות הכי קל להבנה שנכתב אי פעם למחשב ביתי.",
        "כל צעד, כל הסבר, ברור, גם אם אתם מתחילים. תוך דקות הוא יראה לכם איך לכתוב תוכנית פשוטה. תוך שעות תהיו מרותקים. ומשם והלאה תמשיכו להיות נדהמים מהעולם החדש שהכוח והגמישות של ה-Dragon יפתחו לפניכם.",
        "בואו לראות את ה-Dragon 32 החדש ברחוב הקניות שלכם. בפחות מ-£200, הוא לא רק מחשב המשפחה הראשון. יש בו גם את כל התכונות שמומחה יכול לבקש.",
        "חוץ אולי מהז'רגון.",
        "*הטלוויזיה לא כלולה במחיר. DRAGON 32: מחשב המשפחה הראשון."
      ]
    },
    "en": {
      "title": "The new Dragon 32. So well designed, you'll even understand this ad",
      "context": "A three-page Dragon Data advert from the Boots \"Freetime\" catalogue, Spring 1983. It promises a computer that explains itself in plain English, with no jargon, and lists twelve popular cartridges and cassettes.",
      "facts": [
        [
          "Price",
          "under £200, TV not included"
        ],
        [
          "Memory",
          "32K RAM, \"at least twice the power of most similarly priced machines\", expandable to 64K"
        ],
        [
          "BASIC",
          "Extended Microsoft Colour BASIC; 5 octaves, 255 tones"
        ],
        [
          "Keyboard",
          "\"Typewriter feel. Guaranteed for 20 million depressions.\""
        ],
        [
          "Software",
          "twelve cartridges and cassettes, from Ghost Attack to Madness and the Minotaur"
        ]
      ]
    }
  },
  {
    id: 'price-list-may-1983',
    kind: 'prices',
    year: { he: '23 במאי 1983', en: '23 May 1983' },
    archive: 'http://dragondata.co.uk/adverts/DD-dealer-prices-may-83/DD_Retail_Price_list_May_83.html',
    source: 'archive',
    images: ['price-list-may-1983.jpg'],
    original: 'Hardware. Recommended Price List. 23rd May, 1983.',
    he: {
      title: 'מחירון לחנויות: כמה עלה ה-Dragon במאי 1983',
      summary: 'המחירון ש-Dragon Data שלחה לחנויות: מחיר מומלץ לצרכן, עם מע"מ, ומחיר לחנות, בלי מע"מ, לפי כמות. ה-Dragon 32 עולה כאן £175. בפרסומת "לפני שעשינו אותו חכם" המחיר הוא £199.50. כאן העמוד הראשון מתוך ארבעה.',
      facts: [
        ['Dragon 32', '£175 לצרכן. לחנות: £121.74 (4 עד 20 יחידות), או £117.93 (24 עד 100)'],
        ['זוג ג\'ויסטיקים', '£14.95'],
        ['כונן דיסקים', '£275 עם בקר, £225 בלי בקר'],
        ['כונן נוסף', '£200']
      ],
      translation: [
        '**DRAGON DATA LIMITED.** אזור התעשייה קנפיג, מרגם, פורט טלבוט, מערב גלמורגן. (בלי שורת הטלפון והטלקס, ובלי הכתובת הרשומה שבתחתית הדף.)',
        '**חומרה. מחירון מומלץ. 23 במאי 1983.**',
        'העמודות: מחיר לצרכן, כולל מע"מ. מחיר לחנות, בלי מע"מ: לקנייה של 4 עד 20 יחידות, ולקנייה של 24 עד 100.',
        'DRAGON 32: ‏£175.00. לחנות: £121.74, או £117.93.',
        'ג\'ויסטיק (לזוג): ‏£14.95. לחנות: £10.40, או £10.06.',
        'כונן דיסקים יחיד, עם בקר: ‏£275.00. לחנות: £191.30, או £185.32.',
        'כונן דיסקים יחיד, בלי בקר: ‏£225.00. לחנות: £156.52, או £151.63.',
        'כונן יחיד נוסף: ‏£200.00. לחנות: £139.13, או £134.78.',
        '(במחירון ארבעה עמודים. את כולם אפשר לראות בארכיון.)'
      ]
    },
    en: {
      title: 'Dragon Data hardware price list, 23 May 1983',
      context: 'The recommended price list Dragon Data sent to dealers: retail prices including VAT, and trade prices excluding VAT by quantity. The Dragon 32 is £175 here; the "Before we made it clever" advert gives £199.50. Page 1 of 4.',
      facts: [
        ['Dragon 32', '£175 retail; trade £121.74 (4–20) or £117.93 (24–100)'],
        ['Joysticks (per pair)', '£14.95'],
        ['Single disk drive', '£275 with controller, £225 without'],
        ['Additional single drive', '£200']
      ]
    }
  },
  {
    // השנה: ברשימת הפרסומות של הארכיון (dragondata.co.uk/adverts/) כתוב PCW, ‏June 83. בדף עצמו: אמצע הפרסומת אבד בסריקה, בגלל שדרה קשיחה של המגזין
    id: 'our-chess-program',
    kind: 'ad',
    year: { he: 'יוני 1983', en: 'June 1983' },
    archive: 'http://dragondata.co.uk/adverts/our-chess-program/our-chess.html',
    source: 'archive',
    images: ['our-chess-program.jpg', 'our-chess-program-2.jpg', 'our-chess-program-3.jpg'],
    original: 'Our chess program has plenty of mates.',
    he: {
      title: '"לתוכנת השחמט שלנו יש הרבה חברים"',
      summary: 'פרסומת על שני עמודים מהמגזין Personal Computer World, יוני 1983. משחק מילים: mates באנגלית הם גם חברים וגם המט של השחמט. על לוח שחמט ענק עומדות קופסאות התוכנות של Dragon, ובחזית הקופסה של תוכנת השחמט, ש"חיבר אותה רב-אמן אמיתי". אמצע הפרסומת אבד בסריקה, כמו שהארכיון מציין, בגלל שדרה קשיחה של המגזין: כמה קופסאות באמצע חתוכות.',
      facts: [
        ['תוכנת השחמט', '"חיבר אותה רב-אמן אמיתי", עם 9 רמות קושי'],
        ['משחקי ארקייד', 'Meteoroids, ‏Astroblast ו-Cosmic Invaders'],
        ['הרפתקאות', 'Calixto Island, ‏Madness and the Minotaur ו-Quest'],
        ['עוד תוכנות', 'Personal Finance לכסף של המשפחה, ו-Typing Tutor ללימוד הקלדה'],
        ['הזיכרון', '32K RAM, "מחשב רציני"']
      ],
      translation: [
        '**לתוכנת השחמט שלנו יש הרבה חברים.**',
        'כשאתם משחקים שחמט עם מחשב המשפחה Dragon 32, אתם מתמודדים עם אתגר אמיתי.',
        'כי את תוכנת השחמט של Dragon חיבר רב-אמן אמיתי.',
        'אבל זה לא אומר שצריך להיות בוריס ספאסקי כדי ליהנות ממשחק.',
        'Dragon Chess מציעה 9 רמות קושי שונות.',
        'אז בין שאתם רק מתחילים ובין שאתם אלופים, אתם יכולים להיות בטוחים שנמצא לכם יריב ראוי.',
        '**מחשב המשפחה הראשון.**',
        'בזמן שה-Dragon מלמד אתכם לשחק שחמט טוב יותר, אתם לומדים גם משהו אחר. אתם מתרגלים לטכנולוגיה החדשה של המחשבים, טכנולוגיה שנעשית חשובה יותר ויותר בחיים של כולנו.',
        'ה-Dragon 32 הוא מחשב המשפחה הראשון. קל להשתמש בו. קל ללמוד אותו, בזכות המדריך הפשוט והיפה שלו. וברגע שמתחילים, מאוד קשה להפסיק.',
        'תופתעו כמה מהר אתם והילדים שלכם תתפסו את העניין.',
        'ובימינו, כמעט אי אפשר לתת להם חוויה יקרה יותר מזו.',
        '**תוכנה שמתאימה לו.**',
        'הזיכרון של ה-Dragon, ‏32K RAM, אומר שזה מחשב רציני. אבל יש בו גם הרבה כיף.',
        'מבחר שלם של משחקים, עם משחקי ארקייד אהובים כמו Meteoroids, ‏Astroblast ו-Cosmic Invaders.',
        'ומשחקי הרפתקאות מסובכים ומסתוריים כמו Calixto Island, ‏Madness and the Minotaur ו-Quest.',
        'ומבחר התוכנות החדש שלנו לא נגמר כאן. יש את תוכנת Personal Finance, שעוזרת לסדר את הכסף של המשפחה. ותוכנות לימוד כמו Typing Tutor, שמשתמשת במקלדת של ה-Dragon עצמו כדי ללמד אתכם להקליד.',
        'ובכל חודש אנחנו מוסיפים עוד ועוד תוכנות חדשות למבחר.',
        'בפעם הבאה שבא לכם משחק שחמט, תתיידדו עם Dragon.',
        'הוא יכול להכיר לכם הרבה חברים חדשים.',
        'DRAGON 32: מחשב המשפחה הראשון.'
      ]
    },
    en: {
      title: 'Our chess program has plenty of mates',
      context: 'A two-page Dragon Data advert from Personal Computer World, June 1983: the Dragon software boxes stand on a giant chessboard, with the Chess box in front. As the archive notes, the middle of the spread was lost in the scan because of the magazine\'s stiff spine, so a few boxes in the middle are cut off.',
      facts: [
        ['Chess', '"Put together by a genuine Grand Master", 9 levels of difficulty'],
        ['Arcade games', 'Meteoroids, Astroblast and Cosmic Invaders'],
        ['Adventures', 'Calixto Island, Madness and the Minotaur, and Quest'],
        ['More software', 'Personal Finance and Typing Tutor'],
        ['The pitch', '"Next time you feel like a game of chess, make friends with a Dragon."']
      ]
    }
  },
  {
    // השנה: הארכיון כותב שהעותק מ-Computer and Video Games, יולי 1983, ובתחתית העמוד "COMPUTER & VIDEO GAMES 111"
    id: 'ask-your-expert',
    kind: 'ad',
    year: { he: 'יולי 1983', en: 'July 1983' },
    archive: 'http://dragondata.co.uk/adverts/ask_your_expert/ask_expert.html',
    source: 'archive',
    images: ['ask-your-expert.jpg', 'ask-your-expert-2.jpg', 'ask-your-expert-3.jpg'],
    original: 'If you want to know which computer to buy, ask your expert.',
    he: {
      title: '"אם אתם רוצים לדעת איזה מחשב לקנות, תשאלו את המומחה שלכם"',
      summary: 'פרסומת על שני עמודים מהמגזין Computer and Video Games, יולי 1983. בעמוד אחד נערה בכובע של סיום לימודים, ובשני הטקסט: הילדים כבר מבינים במחשבים יותר מההורים, אז כדאי לשאול אותם. ה-Dragon 32 עולה כאן £175, כמו במחירון של מאי 1983.',
      facts: [
        ['המחיר', '£175, בלי הטלוויזיה'],
        ['המעבד', '6809E, "המעבד החזק ביותר בשמונה סיביות שיש"'],
        ['הזיכרון', '32K RAM, "לפחות פי שניים מרוב המחשבים במחיר דומה"'],
        ['המקלדת', 'באיכות מקצועית, בתחושה של מכונת כתיבה, עם אחריות ל-20 מיליון הקשות'],
        ['גרפיקה וצליל', '9 צבעים, 5 רזולוציות; 5 אוקטבות, 255 צלילים']
      ],
      translation: [
        '**אם אתם רוצים לדעת איזה מחשב לקנות, תשאלו את המומחה שלכם.**',
        'ידעתם שזה יקרה יום אחד. שיום אחד הילד שלכם יהיה חכם מכם.',
        'מה שלא ציפיתם הוא שזה יקרה כל כך מהר. בשבילכם, מחשבים הם תעלומה מהעתיד.',
        'אבל בשביל הילדים שלכם, הם מקור אמיתי להתרגשות. והם קורים עכשיו.',
        '**מחשב המשפחה הראשון.**',
        'אז מה יגיד המומחה הצעיר הזה כשתשאלו איזה מחשב לקנות? קודם כול, לוודא שיש לכם מספיק כוח בשביל מה שאתם צריכים. שהמחשב קל ללמוד וקל להשתמש בו. ושיש לו מבחר תוכנות מאתגר, משעשע ומתרחב.',
        'ה-Dragon 32 הוא המחשב הראשון שתוכנן במיוחד בשביל המשפחה. ובתור שכזה, אנחנו מרגישים שהוא עומד אפילו בדרישות המחמירות של המומחה הצעיר שלנו.',
        'ה-Dragon מציע זיכרון עצום באמת של 32K RAM, שהמעבד המתקדם 6809E רותם. זה פשוט יותר ממה שסביר שתצטרכו אי פעם, אבל זה אומר שהיכולות של המחשב שלכם יכולות לגדול יחד עם היכולת שלכם, ככל שתלמדו להתמצא.',
        'וכמה מהר תלמדו. המדריך של ה-Dragon, שקל לעקוב אחריו, עוזר. אבל מה שבאמת יניע אתכם הוא שתיהנו מכל דקה.',
        'וכשמדובר בנוחות, המקלדת של ה-Dragon, באיכות מקצועית, הופכת את המחשב למוכר כמו מכונת כתיבה.',
        '**תוכנה שמתאימה לו.**',
        'התוכנות של Dragon מציעות מבחר גדול של משחקים, אבל זה לא הכול. תמצאו תוכנות לימוד. תוכנות שעוזרות לתכנן את הכסף שלכם. ואפילו תוכנות שמלמדות איך לתכנת.',
        'ובין שאתם משחקים ובין שאתם עובדים, תלמדו עוד ועוד על הטכנולוגיה החדשה הזאת, שנעשית חשובה יותר ויותר.',
        'ה-Dragon 32 עולה רק £175.00*. בשביל זה אתם מקבלים את כל התכונות שהילד שלכם יכול לבקש, וזה אומר רק דבר אחד: זה מחשב מבוגר מאוד.',
        '**מפרט.** מעבד 6809E: המעבד החזק ביותר בשמונה סיביות שיש. ‏32K RAM כסטנדרט: לפחות פי שניים מהזיכרון של רוב המחשבים במחיר דומה. ‏Extended Microsoft Color BASIC כסטנדרט, עם גרפיקה מתקדמת (SET, ‏LINE, ‏CIRCLE, ‏PAINT, ‏PRINT, ‏DRAW, ‏ROTATE ו-PRINT USING) וצליל מתקדם: 5 אוקטבות, 255 צלילים. שליטה אוטומטית ברשמקול. עריכה מלאה עם INSERT ו-DELETE. יציאה למדפסת (Centronics מקבילית). תצוגה של 9 צבעים ו-5 רזולוציות. עובד עם כל טלוויזיית UHF ו/או מסך PAL נפרד. מקלדת באיכות מקצועית, בתחושה של מכונת כתיבה, עם אחריות ל-20 מיליון הקשות. יציאות לג\'ויסטיקים.',
        '*הטלוויזיה לא כלולה במחיר. DRAGON 32: מחשב המשפחה הראשון.'
      ]
    },
    en: {
      title: 'If you want to know which computer to buy, ask your expert',
      context: 'A two-page Dragon Data advert from Computer and Video Games, July 1983: a girl in a mortarboard on one page, and on the other the pitch that children already know more about computers than their parents. The Dragon 32 is £175 here, as in the May 1983 price list.',
      facts: [
        ['Price', '£175.00, TV not included'],
        ['Processor', '6809E, "the most powerful eight bit processor available"'],
        ['Memory', '32K RAM, "at least twice the memory of most similarly priced machines"'],
        ['Keyboard', '"Typewriter feel. Guaranteed for 20 million depressions."'],
        ['The pitch', '"Some day, your child would become smarter than you."']
      ]
    }
  },
  {
    // השנה: הארכיון כותב "TANO Sept 83", ובשם הקובץ Rainbow-Sept-83 (המגזין האמריקאי של מחשבי ה-Color Computer). המחיר "below $400" מתאים ל-399 דולר בראיון עם Tano ב-Dragon User, ספטמבר 1983
    id: 'the-color-computer',
    kind: 'ad',
    year: { he: 'ספטמבר 1983', en: 'September 1983' },
    archive: 'http://dragondata.co.uk/adverts/TANO/Rainbow-Sept-83/Rainbow-Sept-83.html',
    source: 'archive',
    images: ['the-color-computer.jpg'],
    original: 'Dragon! The color computer you\'ve been waiting for.',
    he: {
      title: '"Dragon! מחשב הצבע שחיכיתם לו"',
      summary: 'פרסומת אמריקאית של TANO, החברה מניו אורלינס שייצרה ומכרה את ה-Dragon 64 בארצות הברית, מהמגזין Rainbow, ספטמבר 1983. דרקון מצויר יורק אש מעל הכותרת, והטקסט מציג את ה-Dragon לקונים האמריקאים: אחד המחשבים הנמכרים בבריטניה, עם 64K זיכרון, במחיר של פחות מ-400 דולר. באותו חודש סיפר Dragon User על התוכניות של TANO.',
      facts: [
        ['הזיכרון', '64K RAM כבר בבסיס'],
        ['המחיר', 'פחות מ-400 דולר'],
        ['המעבד', '6809E, "התקדמות גדולה" לעומת ה-6502 של המתחרים'],
        ['השפה', 'Extended Color BASIC של Microsoft, עם פקודות גרפיקה'],
        ['הגרפיקה', '9 צבעים, ‏5 רזולוציות, עד 256×192 נקודות'],
        ['המקלדת', 'מקלדת כמו של מכונת כתיבה, עם אחריות ל-20 מיליון הקשות']
      ],
      translation: [
        '**Dragon! מחשב הצבע שחיכיתם לו.**',
        'זה, פשוטו כמשמעו, מחשב הצבע שאמריקה חיכתה לו. ה-Dragon, אחד המחשבים הנמכרים ביותר בבריטניה, ייוצר בקרוב על ידי TANO, בשביל צרכנים אמריקאים שרוצים מחשב רציני ובמחיר סביר. מחשב שכבר הוכיח את עצמו בתוכנות לימוד ולניהול הבית, וגם במשחקים ובכיף.',
        'כדי לעמוד באתגר הזה נולד ה-Dragon. עם 64K זיכרון RAM כבר בבסיס. מקלדת מקצועית כמו של מכונת כתיבה, עם אחריות ל-20 מיליון הקשות. ומבחר מרשים של תוספות: בקר דיסקים וכונן, מדפסת, רשמקול, מודם (חיבור טורי RS-232), ג\'ויסטיקים, משחקים במחסניות, וספר הדרכה ל-BASIC במתנה.',
        'עם המעבד החדש 6809E (התקדמות גדולה לעומת ה-6502 הישן, שהמתחרים שלנו עדיין משתמשים בו), ה-Dragon מביא פעולות מחשב מתקדמות לטווח היד. ובמחיר של פחות מ-400 דולר, הוא כל דבר חוץ מיקר.',
        'אבל אלה לא ההבדלים היחידים שבזכותם ה-Dragon שלנו שואג. בשונה מרוב המחשבים, ה-Dragon נותן לכם Extended Color BASIC של Microsoft כשפה הרגילה שלו, בזמן שהמתחרים עדיין תקועים עם BASIC ללימוד של Microsoft. פקודות הגרפיקה המתקדמות של ה-Dragon כוללות SET, ‏LINE, ‏DRAW, ‏CIRCLE, ‏PAINT, ‏PRINT @ ו-PRINT USING. ול-Dragon יש, כמובן, גם יכולות צליל מתקדמות.',
        'ואפשרויות עריכה מלאות מאפשרות להוסיף, למחוק או לשנות כרצונכם.',
        'אה כן, אל תשכחו את הצבעים! ל-Dragon יש תשעה, עם חמש רזולוציות שונות: מ-512 נקודות של טקסט (16×32) ועד 49,152 נקודות (256×192) ברזולוציה גבוהה. ואת התופעות המדהימות האלה אפשר לראות במסך וידאו או בטלוויזיה רגילה.',
        'זה הסיפור של ה-Dragon. אם תרצו לדעת עוד, שלחו את התלוש או התקשרו לג\'ורג\' מרצ\'נט (מנהל השיווק שלנו) בחינם. מפתחי תוכנה ומשווקים מוזמנים לפנות. ה-Dragon נועד להפוך לאגדה, כשאמריקה תגלה שהביצועים הנהדרים שלו הם לא מיתוס.'
      ]
    },
    en: {
      title: 'Dragon! The color computer you\'ve been waiting for',
      context: 'An American advert by TANO, the New Orleans company that made and sold the Dragon 64 in the US, from the magazine Rainbow, September 1983. A drawn dragon breathes fire over the headline, and the copy introduces the Dragon to American buyers: one of Britain\'s best sellers, with 64K of memory, for under $400. That same month Dragon User reported on TANO\'s plans.',
      facts: [
        ['Memory', '64K RAM as standard'],
        ['Price', 'Below $400'],
        ['Processor', '6809E, "a great advance on the original 6502 still used by our competition"'],
        ['Language', 'Microsoft Extended Color BASIC, with graphics commands'],
        ['Graphics', 'Nine colours, five resolutions, up to 256×192'],
        ['Keyboard', 'Typewriter-style, guaranteed for 20 million key operations']
      ]
    }
  },
  {
    // התאריך אומת בשער PCW October 1983 ובתמונת הפרסומת בעמוד הסריקה 41; עותק התמונה שמוצג כאן הוא של Dragon Data Archive.
    id: 'twenty-questions',
    kind: 'ad',
    year: { he: 'אוקטובר 1983', en: 'October 1983' },
    archive: 'http://dragondata.co.uk/adverts/20%20Questions.html',
    source: 'archive',
    images: ['twenty-questions.jpg'],
    original: 'There’s one game you should play with a home computer before you buy it.',
    he: {
      title: '20 שאלות לפני שקונים מחשב',
      summary: 'פרסומת ל-Dragon 32 מתוך Personal Computer World, אוקטובר 1983. היא מזמינה את הקונים לתלוש את העמוד ולשאול 20 שאלות על כל מחשב: מהמחיר והזיכרון ועד המקלדת והתוכנות. התשובה שלה בשם ה-Dragon היא כן ל-19 השאלות הראשונות, ולא לשאלה אם צריך לשלם על תוספות כדי לקבל זיכרון של 32K.',
      facts: [
        ['המחיר בפרסומת', 'פחות מ-£180; הטלוויזיה אינה כלולה במחיר'],
        ['הזיכרון לפי הפרסומת', 'לפחות 32K במחיר הבסיסי'],
        ['המעבד שמוזכר', '6809E'],
        ['המקלדת לפי הפרסומת', 'באיכות מקצועית, עם אחריות ל-20 מיליון הקשות'],
        ['הרעיון', 'לשאול את אותן 20 שאלות על כל מחשב לפני הקנייה']
      ],
      translation: [
        '**יש משחק אחד שכדאי לשחק עם מחשב ביתי לפני שקונים אותו.**',
        '**20 שאלות.**',
        'אם אתם מחפשים את המחשב הביתי הראשון שלכם, יש לנו הצעה.',
        'תלשו את העמוד הזה.',
        'ושאלו את השאלות האלה על כל מחשב שאתם בודקים.',
        '1) האם המחיר הבסיסי סביר, למשל פחות מ-£180?',
        '2) האם הוא עובד גם עם מסך מחשב וגם עם טלוויזיית UHF רגילה?',
        '3) האם הוא מגיע עם מדריך בסיסי שלא צריך תואר במדעים כדי להבין אותו?',
        '4) האם יש בו צבע?',
        '5) וצליל?',
        '6) האם הוא משתמש בקלטות?',
        '7) ובמחסניות?',
        '8) והאם אפשר להפעיל אותן עם ג\'ויסטיקים שמתחברים ישירות ליחידת המחשב הבסיסית?',
        '9) האם יש לו מקלדת באיכות מקצועית, עם אחריות לעשרים מיליון הקשות, ובלי כאבי ראש?',
        '10) האם יש לו גרפיקה צבעונית שמסוגלת להפיק תמונות מפורטות?',
        '11) האם המארז חזק מספיק כדי לעמוד בשימוש של הילדים?',
        '12) האם הוא משתמש בשפה תקנית שלא רחוקה כל כך מאנגלית?',
        '13) האם היצרן מציע מבחר הולך וגדל של תוכנות באיכות גבוהה?',
        '14) האם מבחר התוכנות כולל תוכנות לימוד למבוגרים וגם לילדים הקטנים ביותר?',
        '15) והאם יש תוכנות מתוחכמות מספיק כדי לספק גם את המומחים?',
        '16) האם הוא משתמש בטכנולוגיה העדכנית ביותר, למשל במיקרו-מעבד 6809E?',
        '17) האם הוא מפעיל מדפסת רגילה ישירות מיחידת המחשב הבסיסית?',
        '18) האם הוא מיוצר בבריטניה?',
        '19) והאם במחיר הבסיסי אקבל זיכרון גדול ונגיש בקלות, של לפחות 32K?',
        '20) או שאצטרך להוסיף המון תוספות, והמון כסף, כדי לקבל כמות כזאת?',
        'אחרי שתסיימו להציק לכל מוכר מחשבים בסביבה, השוו את התשובות שלכם לתשובות האלה, באדיבות ה-Dragon 32. זאת הרי פרסומת ל-Dragon.',
        'שאלות 1–19: כן, כן, כן, כן, כן, כן, כן, כן, כן, כן, כן, כן, כן, כן, כן, כן, כן, כן וכן. שאלה 20: לא.',
        'אם נדמה לכם שמקבלים כאן הרבה מחשב תמורת הכסף, אתם צודקים.',
        'אבל כשתקראו את המדריך, תגלו די מהר שמשהו חסר.',
        'המונחים המסובכים שבדרך כלל מזוהים עם מחשבים.',
        'כל חלק ב-Dragon תוכנן בקפידה כך שיהיה קל להבנה, אפילו למתחילים גמורים. ובכל זאת, יש בו את כל התכונות שמומחה יכול לרצות. רק תשאלו אותו.',
        'הטלוויזיה אינה כלולה במחיר.',
        '**DRAGON 32: מחשב המשפחה הראשון.**'
      ]
    },
    en: {
      title: '20 questions before buying a home computer',
      context: 'A Dragon 32 advert from Personal Computer World, October 1983. It invites buyers to tear out the page and ask twenty questions about every computer, from price and memory to keyboards and software. Its answers for the Dragon are yes to the first nineteen, and no to paying for extras to reach 32K of memory.',
      facts: [
        ['The price claim', 'Under £180; TV not included in the price'],
        ['The memory claim', 'At least 32K for the basic price'],
        ['Processor mentioned', '6809E'],
        ['The keyboard claim', 'Professional quality, guaranteed for twenty million keypresses'],
        ['The idea', 'Ask the same twenty questions about every computer before buying']
      ]
    }
  },
  {
    // בתמונה אין תאריך. שם הקובץ בארכיון ומקור נוסף מציעים נובמבר 1983,
    // אבל לא נמצא עמוד סריקה מתוארך שמאמת זאת; לכן השנה אינה מוצגת.
    id: 'new-hoops',
    kind: 'ad',
    year: null,
    archive: 'http://dragondata.co.uk/adverts/jump-hoops.html',
    source: 'archive',
    images: ['new-hoops.jpg'],
    original: 'Some new hoops for the Dragon to jump through.',
    he: {
      title: 'עוד חישוקים שה-Dragon יכול לקפוץ דרכם',
      summary: 'קלטות ל-Dragon 32 מסודרות בטבעת סביב הכותרת. הפרסומת טוענת שהשימושיות של מחשב ביתי תלויה בתוכנות הזמינות לו, ומציגה כמעט מאה כותרים: משחקים, לימוד איות ומתמטיקה ולימוד הקלדה. הדוגמה המרכזית היא Cyrus Chess. באתר Dragon Data Archive מצוין שהסריקה באדיבות Rob Olive. התאריך אינו מודפס בתמונה.',
      facts: [
        ['המחשב שמוצג', 'Dragon 32, על עטיפות הקלטות'],
        ['מבחר התוכנות לפי הפרסומת', 'כמעט מאה כותרים, ולא רק משחקים'],
        ['דוגמת השחמט', 'Cyrus Chess; הפרסומת מציגה אותו כאלוף השחמט למיקרו-מחשבים'],
        ['רמת המשחק לפי הפרסומת', 'ברמה תשע צריך להיות רב-אמן כדי לנצח'],
        ['לימוד', 'איות, מתמטיקה והקלדה'],
        ['איך רואים את המבחר', 'הזמנה לבקר אצל משווק Dragon מקומי']
      ],
      translation: [
        '**עוד חישוקים שה-Dragon יכול לקפוץ דרכם.**',
        'אם אינכם יודעים כבר לכתוב תוכנות, השימושיות של מחשב ביתי נקבעת במידה רבה לא לפי העוצמה שלו, אלא לפי התוכנות הזמינות לו.',
        'אחרי הכול, מה התועלת בזיכרון גדול מאוד אם אי אפשר להשתמש בו כמו שצריך?',
        'לכן ב-Dragon לא רק הקפדנו מאוד בתכנון המחשב עצמו, אלא גם דאגנו שמי שתכננו את התוכנות יקפידו באותה מידה.',
        'בחרנו רק בכותבים מהשורה הראשונה ונתנו להם נושאים שמעניינים אתכם. כך הצלחנו להפיק כמה מהתוכנות הטובות ביותר שיש.',
        'קחו למשל את תוכנת השחמט Cyrus Chess. היא תוכננה בידי רב-אמן, ולכן לא מפתיע שזכתה בתואר אלופת השחמט למיקרו-מחשבים.',
        'כמובן, לא צריך להיות רב-אמן כדי לשחק בה, אבל ברמה תשע צריך להיות כזה כדי לנצח אותה.',
        'וזו רק אחת מכמעט מאה תוכנות Dragon זמינות. כולן מהנות, אבל בהחלט לא כולן משחקים.',
        'יש תוכנות שיכולות ללמד את ילדיכם איות ומתמטיקה.',
        'תוכנה אחרת יכולה ללמד אתכם להקליד.',
        'ואף שכמה מהכותרים שלנו מוצגים למעלה, הדרך הטובה ביותר לראות את כל מבחר התוכנות שלנו אינה להסתכל בפרסומת הזאת.',
        'אלא לגשת למשווק Dragon הקרוב אליכם.'
      ]
    },
    en: {
      title: 'Some new hoops for the Dragon to jump through',
      context: 'Dragon 32 cassettes form a ring around the headline. The advert argues that a home computer’s usefulness depends on its available software, promoting nearly a hundred titles covering games, spelling, mathematics and typing. Cyrus Chess is its main example. The Dragon Data Archive credits the scan to Rob Olive. No date is printed on the image.',
      facts: [
        ['Computer shown', 'Dragon 32, on the cassette covers'],
        ['The software claim', 'Nearly a hundred titles, including more than games'],
        ['Chess example', 'Cyrus Chess, promoted as Microcomputer Chess Champion'],
        ['The difficulty claim', 'At level nine, it takes a grand master to win'],
        ['Learning', 'Spelling, mathematics and typing'],
        ['Seeing the range', 'An invitation to visit a local Dragon stockist']
      ]
    }
  },
  {
    id: 'tano-hardware-november-1983',
    kind: 'prices',
    year: {
      he: '28 בנובמבר 1983',
      en: '28 November 1983'
    },
    archive: 'http://dragondata.co.uk/adverts/TANO/Hardware-nov-83/index.html',
    source: 'archive',
    images: ['tano-hardware-november-1983.jpg'],
    original: 'Dragon by Tano — Hardware and Dealer Aids',
    he: {
      title: 'החומרה של Tano: כמה משלם הסוחר, וכמה הלקוח',
      summary: 'מחירון לסוחרים מורשים, בתוקף מ-28 בנובמבר 1983. לצד מחיר הקנייה לסוחר מופיע המחיר המומלץ לצרכן: מחשב D-64, ג׳ויסטיקים וכונני דיסקים. מוצגים השער ועמוד המחירים הראשון בלבד; התרגום כולל את כל הטקסט בשני העמודים המוצגים. המחירון המלא נמצא בארכיון.',
      facts: [
        ['התאריך המודפס', '28 בנובמבר 1983'],
        ['D-64', '$280 לסוחר; $399 מחיר מומלץ לצרכן'],
        ['זיכרון וחיבורים', '64K RAM, ממשק Centronics מקבילי ויציאת RS-232'],
        ['כוננים עם בקר', 'יחיד: $270 לסוחר ו-$399 לצרכן; כפול: $450 לסוחר ו-$599 לצרכן']
      ],
      translation: ['**השער: Dragon מאת Tano.** חומרה ועזרי מכירה לסוחרים.', 'מחירון לסוחרים מורשים. בתוקף מ-28 בנובמבר 1983.', 'Tano Microcomputer Products Corp. כתובת: 4301 Poche Court West, New Orleans, LA 70129. טלפון: 504-254-3500.', '**עמוד המחירים: כותרות העמודות.** מספר חלק; תיאור; מחיר קנייה לסוחר; מחיר מומלץ לצרכן.', '**D-64 — מחשב Dragon מאת Tano.** כולל: מעבד 6809 E; זיכרון 64K RAM; שפת Extended MICROSOFT Color Basic (סימן מסחר); תצוגה ברזולוציה גבוהה; מקלדת מקצועית; ממשק Centronics מקבילי; יציאת RS-232 טורית עם קצבי תקשורת לבחירה בתוכנה.', 'תוכנות כלולות: עיבוד תמלילים; Mailer (דיוור); Merger (מיזוג); Filer (תיוק); גיליון חישוב אלקטרוני; Dragonquest; Tower of Fear; Golddigger; Courier Pilot. עוד כלולים מדריך BASIC, מתג מעבר לטלוויזיה וכבלים, וכבל לקלטת. מחיר לסוחר: $280.00. מחיר מומלץ לצרכן: $399.00.', '**JST-64 — זוג ג׳ויסטיקים ל-Dragon.** מחיר לסוחר: $17.97, עם כוכבית כפי שמודפס. מחיר מומלץ לצרכן: $29.95. הסבר לכוכבית אינו מופיע בעמוד המוצג.', '**SDC-101 — כונן Dragon יחיד עם בקר.** כולל: כונן תקליטונים בגודל 5¼ אינץ׳; קיבולת מפורמטת של 184K בתים; צד אחד וצפיפות כפולה; 40 מסילות; 18 מגזרים במסילה; 256K בתים למגזר (כך מודפס במקור); מארז פלדה מצופה, שיכול להכיל שני כוננים בגובה חצי (במקור המילה half מופיעה פעמיים). מחיר לסוחר: $270.00. מחיר מומלץ לצרכן: $399.00.', '**DDC-101 — כונן Dragon כפול עם בקר.** מחיר לסוחר: $450.00. מחיר מומלץ לצרכן: $599.00.', '(כאן מוצגים רק השער ועמוד המחירים הראשון. את יתר המחירון אפשר לראות בארכיון.)']
    },
    en: {
      title: 'Tano hardware: dealer cost and suggested retail prices',
      context: 'An authorized dealer price list effective 28 November 1983. The D-64, joysticks and disk drives have separate dealer and suggested retail prices. Only the cover and first price page are shown here; the Hebrew translation covers all text on those two pages. The complete price list is in the archive.',
      facts: [
        ['Printed date', '28 November 1983'],
        ['D-64', '$280 dealer purchase price; $399 suggested retail'],
        ['Memory and interfaces', '64K RAM, Centronics parallel interface and RS-232 serial port'],
        ['Drives with controller', 'Single: $270 dealer / $399 retail; dual: $450 dealer / $599 retail']
      ]
    }
  },
  {
    id: 'dixons-christmas',
    kind: 'ad',
    year: null,
    archive: 'http://dragondata.co.uk/adverts/Dixons-Christmas/dixons-christmas.html',
    source: 'archive',
    images: ['dixons-christmas.jpg'],
    original: 'The Dragon is so well designed even adults can use it.',
    he: {
      title: 'ה-Dragon מעוצב כל כך טוב, שאפילו מבוגרים יכולים להשתמש בו',
      summary: 'פרסומת מקטלוג חג המולד של Dixons, שמסופרת בקולו של ילד. אבא כבר מקליד תוכניות, ואחותו בוחרת משחק במקום תרגילי חשבון. שנת הקטלוג אינה ודאית; הארכיון מציע את 1983 כהשערה בלבד.',
      facts: [
        ['המחיר', '£174.99 ב-Dixons, עם חבילת תוכנות חינם; יש לבקש פרטים'],
        ['התוכנות', 'Number Puzzler ו-Circus Adventure, שתיהן מסדרת Young Learning'],
        ['המקלדת', 'הטקסט משווה אותה למקלדת של מכונת כתיבה'],
        ['השנה', 'לא אומתה']
      ],
      translation: ['**ה-Dragon מעוצב כל כך טוב, שאפילו מבוגרים יכולים להשתמש בו.**', '**רק £174.99 ב-Dixons עכשיו.** וגם חבילת תוכנות חינם — בקשו פרטים.', 'שעתיים אחרי שקיבלנו Dragon, אבא שלי כבר הקליד כמה תוכניות.', 'עזר לו שאפילו הוא הצליח להבין את חוברת ההוראות. וגם שהמקלדת היא ממש כמו של מכונת כתיבה.', 'ובכל זאת, חשבתי שזאת התקדמות יפה מאוד — בשביל מבוגר.', 'אחר כך אחותי ניסתה. אבא רצה שהיא תשתמש ב-Number Puzzler כדי לעזור לה בחשבון. אבל היא רצתה לשחק ב-Circus Adventure. שתיהן חלק מסדרת התוכנות Young Learning.', 'כמובן, אני כבר גדול מדי לדברים האלה. אני בן עשר וחצי, כמעט אחת־עשרה.', '**DRAGON.**']
    },
    en: {
      title: 'The Dragon is so well designed even adults can use it',
      context: 'A Dixons Christmas catalogue advert told in a child’s voice: Dad types programs and a younger sister chooses a game over sums. The catalogue year is unconfirmed; the archive suggests 1983 only tentatively.',
      facts: [
        ['Price', '£174.99 at Dixons, plus a free software pack; ask for details'],
        ['Software', 'Number Puzzler and Circus Adventure, both from the Young Learning series'],
        ['Keyboard', 'Compared with a typewriter’s keyboard'],
        ['Year', 'Unconfirmed']
      ]
    }
  },
  {
    "id": "tano-software-january-1984",
    "kind": "leaflet",
    "year": {
      "he": "ינואר 1984",
      "en": "January 1984"
    },
    "archive": "http://dragondata.co.uk/adverts/TANO/Software-jan-1984/index.html",
    "source": "archive",
    "images": [
      "tano-software-january-1984.jpg"
    ],
    "original": "Dragon by Tano — Software available: January 1984",
    "he": {
      "title": "התוכנות של Tano: ינואר 1984",
      "summary": "דף אחד של Dragon by Tano, עם תוכנות שהוצגו כזמינות בינואר 1984. לצד ארבעה משחקים מופיעים כלי עבודה מסדרת VIP ותוכנות לימוד. אין בדף מחירים או פירוט של אמצעי האחסון.",
      "facts": [
        [
          "התאריך המודפס",
          "ינואר 1984"
        ],
        [
          "משחקים",
          "Flipper, Ninja Warrior, Pac Droids, Quizspin"
        ],
        [
          "לעסקים",
          "VIP Writer, VIP Speller, VIP Calc, VIP Filer, וגם הכיתוב More Business"
        ],
        [
          "לימוד",
          "בין השמות: Geography Pak, Type Assault, Phonics 1, Phonics 2 ו-Musica"
        ]
      ],
      "translation": [
        "**Dragon מאת Tano.**",
        "**תוכנות.** זמינות: ינואר 1984.",
        "**משחקים.** Flipper (פליפר); Ninja Warrior (לוחם נינג׳ה); Pac Droids; Quizspin.",
        "**עסקים.** VIP Writer (כתיבה); VIP Speller (איות); VIP Calc (חישוב); VIP Filer (תיוק); עוד תוכנות לעסקים.",
        "**לימוד — הטור השמאלי.** Hangmanoids and Math Lab (Hangmanoids ומעבדת מתמטיקה); Geography Pak (חבילת גאוגרפיה); Type Assault; תוכנות לימוד: אלף־בית, מתמטיקה, איות והתאמה.",
        "**לימוד — הטור הימני.** Phonics 1 ו-Phonics 2 (לימוד קריאה בשיטה פונטית); Learn To Read Music (ללמוד לקרוא תווים); Eight-bit Bartender (ברמן בשמונה סיביות); Preread 1, 2, 3 (טרום־קריאה); Mathpack 1 (חבילת מתמטיקה); Musica.",
        "**Tano Microcomputer Products Corp.** כתובת: 4301 Poche Court West, New Orleans, LA 70129."
      ]
    },
    "en": {
      "title": "Tano software available in January 1984",
      "context": "A single-page Dragon by Tano software sheet dated January 1984. Four games sit alongside VIP business titles and educational software. No prices or storage formats are given.",
      "facts": [
        [
          "Printed date",
          "January 1984"
        ],
        [
          "Games",
          "Flipper, Ninja Warrior, Pac Droids, Quizspin"
        ],
        [
          "Business",
          "VIP Writer, VIP Speller, VIP Calc, VIP Filer, and the words “More Business”"
        ],
        [
          "Education",
          "Names include Geography Pak, Type Assault, Phonics 1, Phonics 2 and Musica"
        ]
      ]
    }
  },
  {
    id: 'earls-court-1984',
    kind: 'ad',
    year: { he: '1984', en: '1984' },
    archive: 'http://dragondata.co.uk/adverts/GEC-Dragon-Eearls-Court-1984/index.html',
    source: 'ia',
    images: ['earls-court-1984.jpg'],
    original: 'GEC Dragon Computers — Grandstand',
    he: {
      title: 'הדוכן של GEC Dragon בתערוכת Earls Court',
      summary: 'פרסומת על שני עמודים מתוך החוברת של תערוכת המחשבים ב-Earls Court: המילה GRANDSTAND (יציע הכבוד) בענק, מפת אולם התערוכה, והזמנה לדוכן ליד הכניסה של West Brompton. מוצגים בה ה-Dragon 32, ה-GEC Dragon 64 "שהוכרז לא מזמן", משחקים חדשים ותוכנות עסקיות.',
      facts: [
        ['המחשבים', 'ה-Dragon 32 "האהוב תמיד" וה-GEC Dragon 64 "שהוכרז לא מזמן"'],
        ['המשחקים', '"המבחר העצום שלנו כאן, כדי לנסות ולקנות"'],
        ['לעסקים', 'תוכנות OS9'],
        ['הדוכנים', '417, ‏419, ‏421, ‏516, ‏518 ו-520']
      ],
      translation: [
        '**GRANDSTAND (יציע הכבוד)**',
        'יש דוכן אחד ב-Earls Court שבאמת יש בו משהו לכל אחד. מהמתחיל ועד המקצוען, תמצאו את הדוכן של GEC Dragon (ליד הכניסה של West Brompton) מלא בדברים טובים. בואו לבקר אותנו, ותזכו לקבלת פנים חמה.',
        '**GEC DRAGON.** ה-Dragon 32 האהוב תמיד, וה-GEC Dragon 64 שהוכרז לא מזמן. שני מחשבים מצוינים, מושלמים לבית ולעסק קטן.',
        '**GEC DRAGON.** המבחר העצום שלנו של משחקים כאן, כדי שתנסו ותקנו. אל תפספסו את המשחקים החדשים לגמרי שאנחנו מציגים כאן בתערוכה.',
        '**GEC DRAGON.** מבחר תוכנות העסקים שלנו ל-OS9, שתוכננו כדי לעזור לעסק שלכם לעבוד ביעילות וברווחיות.',
        '**GEC DRAGON.** אנחנו חושפים כמה מוצרים חדשים לגמרי, שמוצגים כאן לקהל בפעם הראשונה. אל תפספסו אותם.',
        'תמצאו אותנו ליד הכניסה של West Brompton (בדוכנים 417, ‏419, ‏421, ‏516, ‏518 ו-520).',
        'מפת התערוכה. הכניסה של West Brompton. \u200fGEC DRAGON COMPUTERS.'
      ]
    },
    en: {
      title: 'GEC Dragon at the Earls Court Computer Fair, 1984',
      context: 'A two-page GEC Dragon advert from the brochure of the 1984 Earls Court Computer Fair: a giant "GRANDSTAND", a floor plan, and an invitation to the stand near the West Brompton entrance.',
      facts: [
        ['Computers', '"The ever popular Dragon 32 and the recently announced GEC Dragon 64"'],
        ['Games', '"Our vast range of games is here for you to try and buy"'],
        ['Business', 'the OS9 range of business software'],
        ['Stands', 'nos. 417, 419, 421, 516, 518 and 520']
      ]
    }
  },
  {
    id: 'touchmaster',
    kind: 'leaflet',
    year: null,
    archive: 'http://dragondata.co.uk/adverts/touchmaster/new_touchmaster_A5.html',
    source: 'archive',
    images: ['touchmaster.jpg'],
    original: 'New! Touchmaster',
    he: {
      title: 'Touchmaster: לוח מגע למחשב',
      summary: 'עלון בגודל A5 על Touchmaster, "רעיון מהפכני בציוד היקפי למחשב": לוח רגיש למגע בגודל A4 שמתחבר למחשב ועוקף את המקלדת. מציירים עליו באצבע או בעט, והציור מופיע מיד על המסך.',
      facts: [
        ['המחיר', '£149.95, מ-Touchmaster Ltd'],
        ['הלוח', 'משטח עבודה בגודל A4, ברזולוציה של 256 × 256'],
        ['בחבילה', 'הלוח, שנאי, מדריכים, תוכנת Multipaint עם שכבת ציור, ועט'],
        ['גם ל', 'BBC, ‏CBM64, ‏VIC20, ‏SPECTRUM']
      ],
      translation: [
        '**חדש! TOUCHMASTER**',
        'TOUCHMASTER הוא רעיון מהפכני בציוד היקפי למחשב: לוח רגיש למגע שמתחבר בפשטות למחשב, ולמעשה עוקף את המקלדת.',
        'הוא בנוי חזק, עם משטח עבודה בגודל A4 ורזולוציה מעולה של 256 × 256. בחבילת TOUCHMASTER יש כל מה שצריך כדי להתנסות בעצמכם, בלי אפילו לחבר תקע! הטכנולוגיה המיוחדת אומרת שאין בו מתגים שיכולים להישבר, ולכן TOUCHMASTER הוא מכשיר חזק ואמין.',
        'בחבילה: ה-TOUCHMASTER, שנאי, מדריכים, תוכנת Multipaint עם שכבה, ועט (למקרה שלא תרצו להשתמש באצבע!). עם תוכנת Multipaint מציירים מהר ובקלות על השכבה, בעט או באצבע, ברזולוציה שבחרתם, והציור מופיע על המסך מיד. לא בטוחים ביכולת הציור שלכם ביד חופשית? אל דאגה: ב-Multipaint יש גם פעולות לציור ריבועים, עיגולים, משולשים ועוד. את הציור הגמור אפשר לשמור בקלות על קלטת, או על דיסק אם צריך, כי הממשק עדיין מאפשר להשתמש בכוננים.',
        'גרפיקה היא רק צד אחד של TOUCHMASTER, ויש מבחר תוכנות: TOUCHWARE. ילדים קטנים שעוד לא מזהים אותיות על מקלדת יכולים להשתמש ב-TOUCHMASTER, ויש בשבילם כמה חבילות לזיהוי צבעים וצורות. הם יכולים להתאים צורות וצבעים על השכבות שמגיעות עם TOUCHWARE לאלה שמופיעים על המסך, בנגיעה אחת.',
        'קל לכתוב תוכניות ל-TOUCHMASTER: אם אתם מסתדרים עם קלט מג\'ויסטיק, תסתדרו גם עם הקלט של TOUCHMASTER. במדריך יש תוכנית לדוגמה שמראה כמה קל לשלב את TOUCHMASTER, על כל האפשרויות שלו, בתוכניות שלכם.',
        'TOUCHMASTER זמין עכשיו מ-Touchmaster Ltd במחיר £149.95. פשוט משתמשים בטופס ההזמנה שמעבר לדף.',
        'יש גם גרסאות ל-BBC, ‏CBM64, ‏VIC20 ו-SPECTRUM.',
        'פרטים נוספים בשירות הלקוחות של Touchmaster.',
        '(בעמוד השני של העלון יש טופס הזמנה. אפשר לראות אותו בארכיון.)'
      ]
    },
    en: {
      title: 'New! Touchmaster: a touch-sensitive pad',
      context: 'An A5 leaflet for the Touchmaster, "a revolutionary concept in computer peripherals": an A4 touch-sensitive pad that plugs into the computer and bypasses the keyboard. The back page is an order form.',
      facts: [
        ['Price', '£149.95 from Touchmaster Ltd'],
        ['The pad', 'A4 work surface, 256 × 256 resolution'],
        ['In the box', 'the pad, transformer, user guides, Multipaint program and overlay, and a stylus'],
        ['Also for', 'BBC, CBM64, VIC20, Spectrum']
      ]
    }
  }
];
