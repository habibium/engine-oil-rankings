export type Lang = "en" | "bn";

const en = {
  rankings: { protection: "Protection", performance: "Performance" },
  jaso: { registered: "listed", "not found on JASO list": "not found on list" } as Record<string, string>,
  sortable: "Sortable",
  howRanking: "How this ranking works",
  options: "Ranking options",
  grade: "Grade",
  rankBy: "Rank by",
  oilType: "Oil type",
  all: "All",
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
        "Performance: oils are ordered by sport score (next question). There is no value-for-money ranking: it would need a change interval for each oil, and makers don't publish one that can be compared fairly.",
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
  rankings: { protection: "প্রটেকশন", performance: "পারফরম্যান্স" },
  jaso: { registered: "লিস্টে আছে", "not found on JASO list": "লিস্টে পাওয়া যায়নি" },
  sortable: "সর্ট করা যায়",
  howRanking: "এই র‍্যাঙ্কিং কীভাবে করা হয়েছে",
  options: "র‍্যাঙ্কিং অপশন",
  grade: "গ্রেড",
  rankBy: "র‍্যাঙ্কিং",
  oilType: "অয়েলের ধরন",
  all: "সব",
  find: "অয়েল সার্চ করুন",
  findPlaceholder: "ব্র্যান্ড বা অয়েলের নাম",
  filterSort: "ফিল্টার ও সর্ট",
  changed: (n) => `${n}টি পরিবর্তন`,
  noneYet: "এখনো নেই",
  showing: (n, total, label, updated, region) => `${total}টির মধ্যে ${n}টি ${label} দেখানো হচ্ছে। দাম ${updated}, ${region}।`,
  sortHint: "কোনো কলামের হেডিংয়ে ক্লিক করলে সেটি অনুযায়ী সর্ট হবে; আবার ক্লিক করলে উল্টো অর্ডারে।",
  swipeHint: "আরও কলাম দেখতে টেবিলটি পাশে সোয়াইপ করুন। সর্ট করতে হেডিংয়ে ট্যাপ করুন।",
  pricesOld: "দাম পুরোনো হতে পারে",
  oil: "অয়েল",
  oilUnit: (grade) => `${grade}, 1 লিটার, র‍্যাঙ্ক অনুযায়ী`,
  sheet: { TDS: "টেকনিক্যাল ডেটাশিট", SDS: "সেফটি ডেটাশিট" },
  sheetFor: (kind, name) => `${name}-এর ${kind}`,
  noMatch: "কোনো অয়েল পাওয়া যায়নি। সার্চ ক্লিয়ার করুন বা অন্য ধরন সিলেক্ট করুন।",
  sortedBy: (label, dir) => `${label} অনুযায়ী সর্ট করা, ${dir === "ascending" ? "কম থেকে বেশি" : "বেশি থেকে কম"}`,
  rank: "র‍্যাঙ্ক",
  name: "নাম",
  legend: {
    green: "সবুজ",
    best: "কলামে সেরা",
    red: "লাল",
    worst: "কলামে সবচেয়ে খারাপ",
    na: "— কোম্পানি প্রকাশ করেনি",
    min: "≥ বা > মানে শুধু মিনিমাম মান দেওয়া আছে, তাই রং করা হয়নি",
    sheets: "TDS টেকনিক্যাল ডেটাশিট, SDS সেফটি ডেটাশিট",
  },
  download: "এই র‍্যাঙ্কিং ডাউনলোড করুন:",
  caution:
    "এই র‍্যাঙ্কিং কোম্পানিগুলোর নিজস্ব ডেটাশিট, JASO-র ফাইল করা অয়েলের লিস্ট আর দোকানের দাম থেকে তৈরি; এই সাইটের জন্য কোনো অয়েল টেস্ট করা হয়নি। " +
    "বাংলাদেশে নকল ও রিফিল করা অয়েল বিক্রি হয়, তাই অফিশিয়াল ইম্পোর্টার বা বিশ্বস্ত দোকান থেকে কিনুন, টাকা দেওয়ার আগে সিল চেক করে নিন, " +
    "আর আপনার বাইকের কোন গ্রেড লাগবে তা ওনার্স ম্যানুয়ালে দেখে নিন।",
  qa: "প্রশ্ন ও উত্তর",
  close: "বন্ধ করুন",
  sortBy: "সর্ট করুন",
  sortRank: "এই র‍্যাঙ্কিং অনুযায়ী",
  sortName: "নাম",
  order: "অর্ডার",
  asc: "কম থেকে বেশি",
  desc: "বেশি থেকে কম",
  reset: "রিসেট",
  show: (n) => `${n}টি অয়েল দেখুন`,
  faq: {
    ranking: {
      q: "র‍্যাঙ্কিং কীভাবে করা হয়েছে?",
      a: [
        "প্রতিটি গ্রেড একই নিয়মে, ফর্মুলা দিয়ে র‍্যাঙ্ক করা হয়েছে; কোনো অয়েল হাতে বসানো হয়নি। ডেটা নেওয়া হয়েছে কোম্পানিগুলোর ডেটাশিট, JASO-র ফাইল করা অয়েলের লিস্ট আর বাংলাদেশের দোকানের দাম থেকে।",
        "ইঞ্জিন প্রটেকশন: যেসব অয়েলের রেজিস্ট্রেশন JASO-র লিস্টে পাওয়া গেছে, সেগুলো আগে রাখা হয়েছে। এরপর পাঁচটি প্যারামিটারে অন্যদের তুলনায় প্রতিটি অয়েলের অবস্থানের গড় নেওয়া হয়েছে: API সার্ভিস ক্যাটাগরি, ইভাপোরেশন লস (Noack, কম হলে ভালো), ফ্ল্যাশ পয়েন্ট, HTHS ভিসকোসিটি আর TBN। বোতলে সিন্থেটিক বা সেমি-সিন্থেটিক লেখা আছে কি না, সেটি হিসাবে ধরা হয়নি, কারণ ওটা মূলত মার্কেটিং, আর অনেক সেমি-সিন্থেটিক অয়েল সিন্থেটিক নামে বিক্রি হওয়া অয়েলের চেয়ে ভালো।",
        "কোম্পানি যে ডেটা প্রকাশ করেনি, তা গড়ের একটু নিচে ধরা হয়েছে: যে কোম্পানি নিজের অয়েল নিয়ে গর্বিত, তারা সেটি প্রকাশ করে। ক্লোজড-কাপ ফ্ল্যাশ পয়েন্ট (CC লেখা) গোনা হয়নি, কারণ তা সাধারণ ওপেন-কাপ মানের চেয়ে কম দেখায়।",
        "পারফরম্যান্স: অয়েলগুলো স্পোর্ট স্কোর অনুযায়ী সাজানো হয়েছে (পরের প্রশ্ন দেখুন)। ভ্যালু ফর মানি অনুযায়ী কোনো র‍্যাঙ্কিং নেই: এর জন্য প্রতিটির অয়েল চেঞ্জ ইন্টারভাল লাগত, আর কোম্পানিগুলো এমন কোনো ইন্টারভাল প্রকাশ করে না যা সঠিকভাবে তুলনা করা যায়।",
      ],
    },
    sport: {
      q: "স্পোর্ট স্কোর কীভাবে দেওয়া হয়?",
      intro:
        "ডেটাশিট দেখে অয়েলের রাইডিং ফিল মাপা যায় না, তাই স্পোর্ট স্কোরে দ্রুত রেভ, স্মুথ গিয়ার শিফট আর মজবুত ক্লাচ গ্রিপের সাথে যুক্ত ফর্মুলেশনের ফিচারগুলো গোনা হয়:",
      head: ["ফিচার", "পয়েন্ট"],
      rows: [
        ["অয়েলে এস্টার আছে", "2"],
        ["JASO-র লিস্টে রেজিস্ট্রেশন পাওয়া গেছে", "1"],
        ["ভিসকোসিটি ইনডেক্স 150 বা বেশি", "1"],
        ["40 °C-এ ভিসকোসিটি 70 cSt বা কম", "1"],
        ["HTHS 3.3 mPa·s বা বেশি (সব 10W-40 ও 20W-50-ই এটি পূরণ করে, কারণ SAE গ্রেডেই কমপক্ষে 3.5 লাগে)", "1"],
        ["মোট", "6"],
      ],
      outro: "স্কোর সমান হলে বেশি ভিসকোসিটি ইনডেক্স আগে। এটি ফর্মুলেশনের হিসাব, চালিয়ে মাপা রাইডিং ফিল নয়।",
    },
    tested: {
      q: "অয়েলগুলো কি টেস্ট করা হয়েছে?",
      a: "না। প্রতিটি ডেটা কোম্পানির নিজস্ব টেকনিক্যাল বা সেফটি ডেটাশিট থেকে নেওয়া, যার লিংক প্রতিটি অয়েলের নামের নিচেই আছে। কোম্পানিগুলো আলাদা ল্যাবে টেস্ট করে, তাই ব্র্যান্ডগুলোর মধ্যে সামান্য পার্থক্যের তেমন গুরুত্ব না-ও থাকতে পারে।",
    },
    jaso: {
      q: 'JASO-র ক্ষেত্রে "লিস্টে পাওয়া যায়নি" মানে কী?',
      a: 'JASO তাদের MA ও MA2 ওয়েট-ক্লাচ রেটিংয়ের জন্য ফাইল করা অয়েলের একটি লিস্ট রাখে; এই সাইটে 1 নভেম্বর 2026-এর লিস্ট ব্যবহার করা হয়েছে। "লিস্টে আছে" মানে অয়েলটির JASO নম্বর, বা হুবহু নাম ও গ্রেড, ওই লিস্টে আছে। "লিস্টে পাওয়া যায়নি" মানে আমরা সেখানে খুঁজে পাইনি। অয়েলটি অন্য নাম বা নম্বরে ফাইল করা থাকতে পারে, তাই এটি কোম্পানির দাবি ভুল হওয়ার প্রমাণ নয়।',
    },
    tbn: {
      q: "TBN আর সালফেটেড অ্যাশ কী?",
      a: "TBN হলো ডিটারজেন্ট অ্যাডিটিভ থেকে পাওয়া অ্যাসিড নিউট্রালাইজ করার রিজার্ভ। সালফেটেড অ্যাশ হলো ডিটারজেন্ট ও অ্যান্টি-ওয়্যার অ্যাডিটিভের ধাতব অংশ; JASO MA2 সর্বোচ্চ 1.2% পর্যন্ত অ্যালাউ করে।",
    },
    prices: { q: "দাম কোথা থেকে নেওয়া?", after: "দাম প্রায়ই বদলায়, তাই কেনার আগে দোকানে চেক করে নিন।" },
    missing: { q: "আমার অয়েল এখানে নেই কেন?" },
    sources: { q: "তথ্যের সোর্স কী?", after: "কোনো ভুল পেলে GitHub-এ রিপোর্ট করুন।" },
  },
};

export const dict: Record<Lang, Dict> = { en, bn };

export const pageText = {
  en: {
    title: (grades: string) => `Engine oil rankings: ${grades} motorcycle oils in Bangladesh compared`,
    description: (grades: string, count: number) =>
      `Compare ${count} ${grades} motorcycle engine oils sold in Bangladesh, from Motul, Liqui Moly, Ravenol, Shell, Castrol, Mobil, Petronas, ` +
      "Yamalube, Sinopec and more, on datasheet specs, JASO registration and price. Ranked by engine protection and sporty feel.",
    and: " and ",
    siteName: "Engine oil rankings",
    ogTitle: "Motorcycle engine oils in Bangladesh, ranked",
    ogDescription: (grades: string, count: number) =>
      `${count} oils in ${grades}, compared on makers' datasheets and JASO's list. Ranked for engine protection and sporty feel; the synthetic label doesn't count.`,
    imageAlt: (grades: string) => `Engine oil rankings: motorcycle oils in Bangladesh, with the best engine protection in ${grades}`,
    datasetName: "Motorcycle engine oils sold in Bangladesh: specs, JASO registration, prices and rankings",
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
    description: (grades: string, count: number) =>
      `বাংলাদেশে বিক্রি হওয়া ${grades} গ্রেডের ${count}টি মোটরসাইকেল ইঞ্জিন অয়েলের তুলনা, যেমন Motul, Liqui Moly, Ravenol, Shell, Castrol, Mobil, Petronas, ` +
      "Yamalube, Sinopec ও আরও অনেক: ডেটাশিটের স্পেক, JASO রেজিস্ট্রেশন আর দাম। ইঞ্জিন প্রটেকশন ও স্পোর্টি ফিল অনুযায়ী র‍্যাঙ্ক করা।",
    and: " ও ",
    siteName: "ইঞ্জিন অয়েল র‍্যাঙ্কিং",
    ogTitle: "বাংলাদেশের মোটরসাইকেল ইঞ্জিন অয়েল র‍্যাঙ্কিং",
    ogDescription: (grades: string, count: number) =>
      `${grades} গ্রেডের ${count}টি অয়েল, কোম্পানির ডেটাশিট আর JASO লিস্ট দিয়ে তুলনা করা। ইঞ্জিন প্রটেকশন ও স্পোর্টি ফিল অনুযায়ী র‍্যাঙ্কিং; সিন্থেটিক লেবেল ধরা হয়নি।`,
    imageAlt: (grades: string) => `ইঞ্জিন অয়েল র‍্যাঙ্কিং: বাংলাদেশের মোটরসাইকেল অয়েল, ${grades} গ্রেডে সেরা ইঞ্জিন প্রটেকশন`,
    datasetName: "বাংলাদেশে বিক্রি হওয়া মোটরসাইকেল ইঞ্জিন অয়েল: স্পেক, JASO রেজিস্ট্রেশন, দাম ও র‍্যাঙ্কিং",
    skip: "র‍্যাঙ্কিংয়ে চলে যান",
    brand: "ইঞ্জিন অয়েল র‍্যাঙ্কিং",
    toDark: "ডার্ক থিমে যান",
    toLight: "লাইট থিমে যান",
    star: "GitHub-এ স্টার দিন",
    stars: "স্টার",
    otherLang: "English",
    otherLangLabel: "Read in English",
    rotateTitle: "ল্যান্ডস্কেপ মোডে দেখলে ভালো দেখায়",
    rotateText: "তুলনার টেবিলের আরও বেশি অংশ একসাথে দেখতে ফোনটি আড়াআড়ি ঘুরিয়ে নিন।",
    rotateButton: "পোর্ট্রেটেই দেখুন",
    licence:
      "কোড MIT লাইসেন্সে; ডেটা ও ছবি CC BY 4.0-এ। ডেটাশিটগুলো নিজ নিজ কোম্পানির। প্রোডাক্টের নাম ও লোগো তাদের মালিকদের ট্রেডমার্ক; এই সাইট তাদের কারও সাথে যুক্ত বা অনুমোদিত নয়।",
    kixx: "Kixx লোগো: 익명의 4인,",
    source: "GitHub-এ সোর্স, ডেটা ও পদ্ধতি",
    report: "ভুল দাম বা ভ্যালু জানান",
  },
} as const;
