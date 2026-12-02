export type Lang = "en" | "bn";

const en = {
  rankings: { protection: "Protection", performance: "Performance", value: "Value" },
  riding: { city: "City", hwy: "Highway" },
  ridingCols: { km: "Change every", tk: "Taka/km" },
  jaso: { registered: "listed", "not found on JASO list": "not found on list" } as Record<string, string>,
  sortable: "Sortable",
  howRanking: "How this ranking works",
  options: "Ranking options",
  grade: "Grade",
  rankBy: "Rank by",
  oilType: "Oil type",
  all: "All",
  yourRiding: "Your riding",
  yourRidingLong: "Your riding, for change interval and Taka/km",
  find: "Find an oil",
  findPlaceholder: "Find a brand or oil",
  filterSort: "Filter and sort",
  changed: (n: number) => `${n} changed`,
  noneYet: "None yet",
  showing: (n: number, total: number, label: string, updated: string, region: string) =>
    `Showing ${n} of ${total} ${label}. Prices from ${updated}, ${region}.`,
  sortHint: "Select a column heading to sort by it; select it again to reverse.",
  swipeHint: "Swipe the table sideways for more columns. Tap a heading to sort.",
  pricesOld: "Prices could be out of date",
  oil: "Oil",
  oilUnit: (grade: string) => `${grade}, 1 L, by rank`,
  sheet: { TDS: "Technical data sheet", SDS: "Safety data sheet" },
  sheetFor: (kind: string, name: string) => `${kind} for ${name}`,
  noMatch: "No oil matches. Clear the search or pick another oil type.",
  sortedBy: (label: string, dir: string) => `Sorted by ${label}, ${dir}`,
  rank: "rank",
  name: "name",
  legend: {
    green: "Green",
    best: "best in its column",
    red: "Red",
    worst: "worst in its column",
    na: "— not published by the maker",
    min: "≥ or > only a minimum is published, so it isn't coloured",
    sheets: "TDS technical data sheet, SDS safety data sheet",
  },
  download: "Download this ranking:",
  caution:
    "These rankings come from the makers' own datasheets, JASO's list of filed oils and shop prices; no oil was tested for this site. " +
    "Fake and refilled oil is sold in Bangladesh, so buy from the official importer or a trusted shop, check the seal before paying, " +
    "and check your bike's owner's manual for the grade it needs.",
  qa: "Questions and answers",
  close: "Close",
  sortBy: "Sort by",
  sortRank: "Rank in this ranking",
  sortName: "Name",
  order: "Order",
  asc: "Low to high",
  desc: "High to low",
  reset: "Reset",
  show: (n: number) => `Show ${n} ${n === 1 ? "oil" : "oils"}`,
  faq: {
    ranking: {
      q: "How is the ranking done?",
      a: [
        "Every grade is ranked the same way, by formula; nothing is placed by hand. The inputs are the makers' datasheets, JASO's list of filed oils and Bangladeshi shop prices.",
        "Engine protection: oils whose JASO registration we found on JASO's list come first. Then each oil's position among the others is averaged over five measures: API service category, evaporation loss (Noack, lower is better), flash point, HTHS viscosity and TBN. The synthetic or semi-synthetic label on the bottle plays no part, because it's mostly marketing and many semi-synthetics beat oils sold as synthetic.",
        "A figure the maker doesn't publish counts as slightly below average: a maker proud of its oil publishes the figure. Closed-cup flash points (marked CC) aren't counted because they read lower than the usual open-cup figure.",
        "Performance: oils are ordered by sport score (next question). Value for money: oils on JASO's list come first, ordered by running cost per km in the city; the rest follow in the same way.",
      ],
    },
    sport: {
      q: "How is the sport score given?",
      intro:
        "A datasheet can't measure how an oil feels, so the sport score counts recipe features linked to quick revving, smooth shifting and a firm clutch:",
      head: ["Feature", "Points"],
      rows: [
        ["Ester in the oil", "2"],
        ["JASO registration found on JASO's list", "1"],
        ["Viscosity index 150 or more", "1"],
        ["Viscosity at 40 °C of 70 cSt or less", "1"],
        ["HTHS 3.3 mPa·s or more (every 10W-40 and 20W-50 meets this, as the SAE grade requires at least 3.5)", "1"],
        ["Total", "6"],
      ],
      outro: "Ties go to the higher viscosity index. It describes the recipe, not a measured riding feel.",
    },
    tested: {
      q: "Were the oils tested?",
      a: "No. Every figure comes from the maker's own technical or safety data sheet, linked under each oil's name. Makers test in different labs, so small differences between brands may not mean much.",
    },
    jaso: {
      q: 'What does "not found on list" mean for JASO?',
      a: 'JASO keeps a list of oils filed for its MA and MA2 wet-clutch ratings; this site uses the list dated 1 November 2026. "Listed" means the oil\'s JASO number, or its exact name and grade, is on that list. "Not found on list" means we couldn\'t find it there. The oil may be filed under another name or number, so it isn\'t proof that the maker\'s claim is wrong.',
    },
    interval: {
      q: "Which change interval applies to me?",
      a: "City means heavy traffic, ride-hailing work and dusty village roads; highway means long steady rides and touring. Change the oil at the distance shown or every 4 months, whichever comes first, and never later than your bike maker's interval. Semi-synthetic is set at 2,500 km city and 3,500 km highway, synthetic at 3,000 and 4,000 km. Taka/km is the price of one litre divided by the interval.",
    },
    tbn: {
      q: "What are TBN and sulfated ash?",
      a: "TBN is the acid-neutralising reserve from detergent additives. Sulfated ash is the metal content of detergent and anti-wear additives; JASO MA2 allows up to 1.2%.",
    },
    prices: { q: "Where do the prices come from?", after: "Prices change often, so check with the shop before you buy." },
    missing: { q: "Why isn't my oil here?" },
    sources: { q: "What are the sources?", after: "Found a mistake? Report it on GitHub." },
  },
};

export type Dict = typeof en;

const bn: Dict = {
  rankings: { protection: "সুরক্ষা", performance: "পারফরম্যান্স", value: "ভ্যালু" },
  riding: { city: "শহর", hwy: "হাইওয়ে" },
  ridingCols: { km: "অয়েল বদল", tk: "টাকা/কিমি" },
  jaso: { registered: "তালিকায় আছে", "not found on JASO list": "তালিকায় পাওয়া যায়নি" },
  sortable: "সাজানো যায়",
  howRanking: "এই র‍্যাঙ্কিং কীভাবে হয়েছে",
  options: "র‍্যাঙ্কিংয়ের বিকল্প",
  grade: "গ্রেড",
  rankBy: "র‍্যাঙ্কিং",
  oilType: "অয়েলের ধরন",
  all: "সব",
  yourRiding: "আপনার চালানো",
  yourRidingLong: "আপনার চালানো (অয়েল বদল ও টাকা/কিমির জন্য)",
  find: "অয়েল খুঁজুন",
  findPlaceholder: "ব্র্যান্ড বা অয়েলের নাম",
  filterSort: "ফিল্টার ও সাজানো",
  changed: (n) => `${n}টি পরিবর্তন`,
  noneYet: "এখনো নেই",
  showing: (n, total, label, updated, region) => `${total}টির মধ্যে ${n}টি ${label} দেখানো হচ্ছে। দাম ${updated}, ${region}।`,
  sortHint: "কোনো কলামের শিরোনামে চাপ দিলে সেটি অনুযায়ী সাজানো হবে; আবার চাপ দিলে উল্টো ক্রমে।",
  swipeHint: "আরও কলাম দেখতে টেবিলটি পাশে সরান। সাজাতে শিরোনামে চাপ দিন।",
  pricesOld: "দাম পুরোনো হতে পারে",
  oil: "অয়েল",
  oilUnit: (grade) => `${grade}, 1 লিটার, র‍্যাঙ্ক অনুযায়ী`,
  sheet: { TDS: "টেকনিক্যাল ডেটাশিট", SDS: "সেফটি ডেটাশিট" },
  sheetFor: (kind, name) => `${name}-এর ${kind}`,
  noMatch: "কোনো অয়েল মেলেনি। খোঁজ মুছে দিন বা অন্য ধরন বেছে নিন।",
  sortedBy: (label, dir) => `${label} অনুযায়ী সাজানো, ${dir === "ascending" ? "কম থেকে বেশি" : "বেশি থেকে কম"}`,
  rank: "র‍্যাঙ্ক",
  name: "নাম",
  legend: {
    green: "সবুজ",
    best: "কলামে সেরা",
    red: "লাল",
    worst: "কলামে সবচেয়ে খারাপ",
    na: "— নির্মাতা প্রকাশ করেনি",
    min: "≥ বা > মানে শুধু সর্বনিম্ন মান প্রকাশিত, তাই রং করা হয়নি",
    sheets: "TDS টেকনিক্যাল ডেটাশিট, SDS সেফটি ডেটাশিট",
  },
  download: "এই র‍্যাঙ্কিং ডাউনলোড করুন:",
  caution:
    "এই র‍্যাঙ্কিং নির্মাতাদের নিজস্ব ডেটাশিট, JASO-র ফাইল করা অয়েলের তালিকা আর দোকানের দাম থেকে তৈরি; এই সাইটের জন্য কোনো অয়েল পরীক্ষা করা হয়নি। " +
    "বাংলাদেশে নকল ও রিফিল করা অয়েল বিক্রি হয়, তাই অফিশিয়াল আমদানিকারক বা বিশ্বস্ত দোকান থেকে কিনুন, দাম দেওয়ার আগে সিল দেখে নিন, " +
    "আর আপনার বাইকের কোন গ্রেড লাগবে তা মালিকের ম্যানুয়ালে মিলিয়ে নিন।",
  qa: "প্রশ্ন ও উত্তর",
  close: "বন্ধ করুন",
  sortBy: "সাজান",
  sortRank: "এই র‍্যাঙ্কিংয়ের ক্রম",
  sortName: "নাম",
  order: "ক্রম",
  asc: "কম থেকে বেশি",
  desc: "বেশি থেকে কম",
  reset: "আগের মতো করুন",
  show: (n) => `${n}টি অয়েল দেখুন`,
  faq: {
    ranking: {
      q: "র‍্যাঙ্কিং কীভাবে করা হয়েছে?",
      a: [
        "প্রতিটি গ্রেড একই নিয়মে, সূত্র ধরে র‍্যাঙ্ক করা হয়েছে; কোনো অয়েল হাতে বসানো হয়নি। তথ্য এসেছে নির্মাতাদের ডেটাশিট, JASO-র ফাইল করা অয়েলের তালিকা আর দেশের দোকানের দাম থেকে।",
        "ইঞ্জিন সুরক্ষা: যেসব অয়েলের রেজিস্ট্রেশন JASO-র তালিকায় পাওয়া গেছে, সেগুলো আগে। এরপর পাঁচটি মাপে অন্যদের তুলনায় প্রতিটি অয়েলের অবস্থানের গড় নেওয়া হয়েছে: API সার্ভিস ক্যাটাগরি, বাষ্পীভবন (Noack, কম হলে ভালো), ফ্ল্যাশ পয়েন্ট, HTHS ভিসকোসিটি ও TBN। বোতলে সিন্থেটিক বা সেমি-সিন্থেটিক লেখা আছে কি না, তা কোনো ভূমিকা রাখে না, কারণ এটি মূলত মার্কেটিং, আর অনেক সেমি-সিন্থেটিক অয়েল সিন্থেটিক নামে বিক্রি হওয়া অয়েলের চেয়ে ভালো।",
        "নির্মাতা যে সংখ্যা প্রকাশ করেনি, তা গড়ের সামান্য নিচে ধরা হয়েছে: নিজের অয়েল নিয়ে গর্বিত নির্মাতা সংখ্যাটি প্রকাশ করে। ক্লোজড-কাপ ফ্ল্যাশ পয়েন্ট (CC চিহ্নিত) গোনা হয়নি, কারণ তা সাধারণ ওপেন-কাপ সংখ্যার চেয়ে কম দেখায়।",
        "পারফরম্যান্স: অয়েলগুলো স্পোর্ট স্কোর অনুযায়ী সাজানো (পরের প্রশ্ন দেখুন)। ভ্যালু ফর মানি: JASO তালিকায় থাকা অয়েলগুলো আগে, শহরে প্রতি কিলোমিটার খরচ অনুযায়ী; বাকিগুলো পরে, একই নিয়মে।",
      ],
    },
    sport: {
      q: "স্পোর্ট স্কোর কীভাবে দেওয়া হয়?",
      intro:
        "ডেটাশিট দেখে অয়েলের অনুভূতি মাপা যায় না, তাই স্পোর্ট স্কোরে দ্রুত রেভ, মসৃণ গিয়ার বদল আর শক্ত ক্লাচের সঙ্গে যুক্ত ফর্মুলেশনের বৈশিষ্ট্যগুলো গোনা হয়:",
      head: ["বৈশিষ্ট্য", "পয়েন্ট"],
      rows: [
        ["অয়েলে এস্টার আছে", "2"],
        ["JASO-র তালিকায় রেজিস্ট্রেশন পাওয়া গেছে", "1"],
        ["ভিসকোসিটি ইনডেক্স 150 বা বেশি", "1"],
        ["40 °C-এ ভিসকোসিটি 70 cSt বা কম", "1"],
        ["HTHS 3.3 mPa·s বা বেশি (প্রতিটি 10W-40 ও 20W-50 এটি পূরণ করে, কারণ SAE গ্রেডেই অন্তত 3.5 লাগে)", "1"],
        ["মোট", "6"],
      ],
      outro: "সমান হলে বেশি ভিসকোসিটি ইনডেক্স আগে। এটি ফর্মুলেশনের বর্ণনা, চালিয়ে মাপা অনুভূতি নয়।",
    },
    tested: {
      q: "অয়েলগুলো কি পরীক্ষা করা হয়েছে?",
      a: "না। প্রতিটি সংখ্যা নির্মাতার নিজস্ব টেকনিক্যাল বা সেফটি ডেটাশিট থেকে নেওয়া, যার লিংক প্রতিটি অয়েলের নামের নিচে আছে। নির্মাতারা আলাদা ল্যাবে পরীক্ষা করে, তাই ব্র্যান্ডগুলোর মধ্যে সামান্য পার্থক্যের তেমন অর্থ না-ও থাকতে পারে।",
    },
    jaso: {
      q: "JASO-র ক্ষেত্রে \"তালিকায় পাওয়া যায়নি\" মানে কী?",
      a: "JASO তাদের MA ও MA2 ভেজা-ক্লাচ রেটিংয়ের জন্য ফাইল করা অয়েলের একটি তালিকা রাখে; এই সাইট 1 নভেম্বর 2026-এর তালিকা ব্যবহার করেছে। \"তালিকায় আছে\" মানে অয়েলটির JASO নম্বর, বা হুবহু নাম ও গ্রেড, তালিকায় আছে। \"তালিকায় পাওয়া যায়নি\" মানে আমরা সেখানে খুঁজে পাইনি। অয়েলটি অন্য নাম বা নম্বরে ফাইল করা থাকতে পারে, তাই এটি নির্মাতার দাবি ভুল হওয়ার প্রমাণ নয়।",
    },
    interval: {
      q: "আমার জন্য কোন অয়েল বদলের দূরত্ব প্রযোজ্য?",
      a: "শহর মানে ভারী যানজট, রাইড-শেয়ারিংয়ের কাজ আর ধুলোময় গ্রামের রাস্তা; হাইওয়ে মানে লম্বা একটানা যাত্রা ও ট্যুরিং। দেখানো দূরত্বে বা প্রতি 4 মাসে, যেটি আগে আসে, অয়েল বদলান, আর বাইক নির্মাতার দেওয়া সময়ের পরে কখনো নয়। সেমি-সিন্থেটিকের জন্য শহরে 2,500 কিমি ও হাইওয়েতে 3,500 কিমি, সিন্থেটিকের জন্য 3,000 ও 4,000 কিমি ধরা হয়েছে। টাকা/কিমি মানে এক লিটারের দামকে এই দূরত্ব দিয়ে ভাগ।",
    },
    tbn: {
      q: "TBN আর সালফেটেড অ্যাশ কী?",
      a: "TBN হলো ডিটারজেন্ট অ্যাডিটিভ থেকে পাওয়া অ্যাসিড নিরোধক মজুত। সালফেটেড অ্যাশ হলো ডিটারজেন্ট ও অ্যান্টি-ওয়্যার অ্যাডিটিভের ধাতব অংশ; JASO MA2-তে সর্বোচ্চ 1.2% পর্যন্ত অনুমোদিত।",
    },
    prices: { q: "দাম কোথা থেকে নেওয়া?", after: "দাম প্রায়ই বদলায়, তাই কেনার আগে দোকানে মিলিয়ে নিন।" },
    missing: { q: "আমার অয়েল এখানে নেই কেন?" },
    sources: { q: "তথ্যের উৎস কী?", after: "কোনো ভুল পেলে GitHub-এ জানান।" },
  },
};

export const dict: Record<Lang, Dict> = { en, bn };

export const pageText = {
  en: {
    title: (grades: string) => `Engine oil rankings: ${grades} motorcycle oils in Bangladesh compared`,
    description: (grades: string) =>
      `Compare ${grades} motorcycle engine oils sold in Bangladesh, including Motul, Liqui Moly, Ravenol, Shell, Castrol, Mobil, Petronas, ` +
      "Yamalube and Sinopec, on datasheet specs, JASO registration, price and Taka/km. Ranked by engine protection, sporty feel and value for money.",
    and: " and ",
    ogTitle: "Engine oil rankings",
    ogDescription:
      "Engine oils sold in Bangladesh ranked by engine protection, sporty feel and value, from makers' datasheets and JASO's filed-oil list.",
    skip: "Skip to the rankings",
    brand: "Engine oil rankings",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    star: "Star on GitHub",
    stars: "stars",
    otherLang: "বাংলা",
    otherLangLabel: "বাংলায় পড়ুন",
    rotateTitle: "Viewed better in landscape mode",
    rotateText: "Turn your phone sideways to see more of the comparison table at once.",
    rotateButton: "Continue in portrait",
    licence:
      "Code under the MIT licence; data and images under CC BY 4.0. Datasheets belong to their makers. Product names and logos are trademarks of their owners; this site isn't affiliated with or endorsed by any of them.",
    kixx: "Kixx logo by 익명의 4인,",
    source: "Source, data and method on GitHub",
    report: "Report a wrong price or value",
  },
  bn: {
    title: (grades: string) => `ইঞ্জিন অয়েল র‍্যাঙ্কিং: বাংলাদেশে বিক্রি হওয়া ${grades} মোটরসাইকেল অয়েলের তুলনা`,
    description: (grades: string) =>
      `বাংলাদেশে বিক্রি হওয়া ${grades} মোটরসাইকেল ইঞ্জিন অয়েলের তুলনা, যেমন Motul, Liqui Moly, Ravenol, Shell, Castrol, Mobil, Petronas, ` +
      "Yamalube ও Sinopec: ডেটাশিটের স্পেক, JASO রেজিস্ট্রেশন, দাম আর টাকা/কিমি। ইঞ্জিন সুরক্ষা, স্পোর্টি অনুভূতি আর ভ্যালু ফর মানি অনুযায়ী র‍্যাঙ্ক করা।",
    and: " ও ",
    ogTitle: "ইঞ্জিন অয়েল র‍্যাঙ্কিং",
    ogDescription:
      "বাংলাদেশে বিক্রি হওয়া ইঞ্জিন অয়েলের র‍্যাঙ্কিং: ইঞ্জিন সুরক্ষা, স্পোর্টি অনুভূতি আর ভ্যালু ফর মানি, নির্মাতাদের ডেটাশিট ও JASO-র তালিকা থেকে।",
    skip: "র‍্যাঙ্কিংয়ে চলে যান",
    brand: "ইঞ্জিন অয়েল র‍্যাঙ্কিং",
    toDark: "ডার্ক থিমে যান",
    toLight: "লাইট থিমে যান",
    star: "GitHub-এ স্টার দিন",
    stars: "স্টার",
    otherLang: "English",
    otherLangLabel: "Read in English",
    rotateTitle: "আড়াআড়ি করে দেখলে ভালো দেখায়",
    rotateText: "তুলনার টেবিলের আরও বেশি অংশ একসঙ্গে দেখতে ফোনটি আড়াআড়ি ঘুরিয়ে নিন।",
    rotateButton: "খাড়া অবস্থাতেই দেখুন",
    licence:
      "কোড MIT লাইসেন্সে; ডেটা ও ছবি CC BY 4.0-এ। ডেটাশিট তাদের নির্মাতাদের। পণ্যের নাম ও লোগো তাদের মালিকদের ট্রেডমার্ক; এই সাইট তাদের কারও সঙ্গে যুক্ত নয় বা তাদের অনুমোদিত নয়।",
    kixx: "Kixx লোগো: 익명의 4인,",
    source: "GitHub-এ সোর্স, ডেটা ও পদ্ধতি",
    report: "ভুল দাম বা সংখ্যা জানান",
  },
} as const;
