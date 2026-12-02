"""Bangla text for the website's data: columns, oil types, ranking titles and descriptions, picks and subtitles.

English stays in rankings.py and columns.json; numbers keep Latin digits so they match the datasheets and images.
"""

COLUMNS_BN = {
    "sport_score": ("স্পোর্ট স্কোর", "6-এর মধ্যে, বেশি হলে বেশি স্পোর্টি"),
    "price": ("দাম", "প্রতি লিটার ৳"),
    "type": ("ধরন", ""),
    "ester": ("এস্টার", ""),
    "api": ("API", "নতুন হলে ভালো"),
    "jaso": ("JASO", "লিস্টে থাকলে ভালো"),
    "kv40": ("ভিসকোসিটি 40°C", "cSt, তুলনার জন্য"),
    "kv100": ("ভিসকোসিটি 100°C", "cSt, বেশি হলে গরমে বেশি ঘন"),
    "vi": ("ভিসকোসিটি ইনডেক্স", "বেশি হলে ভালো"),
    "hths": ("HTHS 150°C", "mPa·s, বেশি হলে ভালো"),
    "flash": ("ফ্ল্যাশ পয়েন্ট", "°C, বেশি হলে ভালো"),
    "pour": ("পোর পয়েন্ট", "°C, কম হলে ভালো"),
    "noack": ("ইভাপোরেশন (Noack)", "%, কম হলে ভালো"),
    "tbn": ("TBN অ্যাসিড কন্ট্রোল", "mg KOH/g, বেশি হলে ভালো"),
    "sa": ("সালফেটেড অ্যাশ", "%, তুলনার জন্য"),
}
WARN_BN = {"price": "দাম পুরোনো হতে পারে"}

TYPE_BN = {"synthetic": "সিন্থেটিক", "semi": "সেমি-সিন্থেটিক", "mineral": "মিনারেল"}
CELL_BN = {"Yes": "হ্যাঁ", "Synthetic": "সিন্থেটিক", "Semi-synthetic": "সেমি-সিন্থেটিক", "Mineral": "মিনারেল",
           "registered": "লিস্টে আছে", "not found on JASO list": "লিস্টে পাওয়া যায়নি"}
MONTH_BN = {"January": "জানুয়ারি", "February": "ফেব্রুয়ারি", "March": "মার্চ", "April": "এপ্রিল", "May": "মে", "June": "জুন",
            "July": "জুলাই", "August": "আগস্ট", "September": "সেপ্টেম্বর", "October": "অক্টোবর", "November": "নভেম্বর",
            "December": "ডিসেম্বর"}
REGION_BN = {"Bangladesh": "বাংলাদেশ"}
REGION_IN_BN = {"Bangladesh": "বাংলাদেশে"}

SUB_BN = {
    "Made in Bangladesh · often out of stock": "বাংলাদেশে তৈরি · প্রায়ই স্টকে থাকে না",
    "Made in Belgium": "বেলজিয়ামে তৈরি",
    "Made in France": "ফ্রান্সে তৈরি",
    "Made in Germany": "জার্মানিতে তৈরি",
    "Made in India": "ভারতে তৈরি",
    "Made in India or France": "ভারত বা ফ্রান্সে তৈরি",
    "Made in Italy": "ইতালিতে তৈরি",
    "Made in Korea": "কোরিয়ায় তৈরি",
    "Made in Spain": "স্পেনে তৈরি",
    "Made in Switzerland": "সুইজারল্যান্ডে তৈরি",
    "Made in USA": "USA-তে তৈরি",
    "Made in USA · 946 ml ৳1,750": "USA-তে তৈরি · 946 ml ৳1,750",
    "Made in Japan": "জাপানে তৈরি",
    "Malaysia": "মালয়েশিয়া",
    "Origin not stated": "তৈরির দেশ উল্লেখ নেই",
    "Sri Lanka": "শ্রীলঙ্কা",
    "Thai-made per Oilco": "থাইল্যান্ডে তৈরি (Oilco অনুযায়ী)",
    "Thailand": "থাইল্যান্ড",
    "Made in Thailand": "থাইল্যান্ডে তৈরি",
}

LABEL_BN = "{grade} মোটরসাইকেল অয়েল"

RANKINGS_BN = {
    "protection": dict(
        title="ইঞ্জিন প্রটেকশন অনুযায়ী {grade} মোটরসাইকেল অয়েল: যাচাই করা স্পেক ও ল্যাব ডেটা",
        lede=("JASO-র নিজস্ব লিস্টে যেসব অয়েলের রেজিস্ট্রেশন পাওয়া গেছে, সেগুলো আগে। এরপর API রেটিং আর কোম্পানির দেওয়া ল্যাব ডেটা "
              "(ইভাপোরেশন লস, ফ্ল্যাশ পয়েন্ট, HTHS, TBN) দিয়ে র‍্যাঙ্ক ঠিক করা হয়েছে, বোতলে সিন্থেটিক বা সেমি-সিন্থেটিক যা-ই লেখা থাকুক; "
              "কোম্পানি যে ডেটা প্রকাশ করেনি, সেটি গড়ের একটু নিচে ধরা হয়েছে। {region_in} প্রচলিত অয়েল, {updated}-এর দাম।"),
    ),
    "performance": dict(
        title="পারফরম্যান্স ও স্পোর্টি ফিল অনুযায়ী {grade} মোটরসাইকেল অয়েল",
        lede=("ডেটাশিট দেখে রাইডিং ফিল মাপা যায় না, তাই দ্রুত রেভ, স্মুথ গিয়ার শিফট আর মজবুত ক্লাচ গ্রিপের সাথে যুক্ত ফর্মুলেশনের ফিচারগুলো গোনা হয়েছে: "
              "এস্টার থাকলে 2 পয়েন্ট; JASO লিস্টে রেজিস্ট্রেশন, ভিসকোসিটি ইনডেক্স 150 বা বেশি, 40 °C-এ ভিসকোসিটি 70 cSt বা কম, "
              "আর HTHS 3.3 বা বেশি (প্রতিটি 1 পয়েন্ট; SAE স্ট্যান্ডার্ড অনুযায়ী সব 10W-40 ও 20W-50-ই এটি পায়)। মোট স্পোর্ট স্কোর 6-এর মধ্যে। "
              "স্কোর সমান হলে বেশি ভিসকোসিটি ইনডেক্স আগে। {region_in} {updated}-এর দাম।"),
    ),
}

PICKS_BN = {
    "Best protection": "সেরা প্রটেকশন",
    "Runner-up": "দ্বিতীয়",
    "Third": "তৃতীয়",
    "Top sport formulation": "সেরা স্পোর্ট ফর্মুলেশন",
}


def date_bn(text):
    for en, bn in MONTH_BN.items():
        text = text.replace(en, bn)
    return text

# Link-preview card (src/build_share.py)
SITE_BN = {
    "brand": "ইঞ্জিন অয়েল র‍্যাঙ্কিং",
    "title": "বাংলাদেশের মোটরসাইকেল ইঞ্জিন অয়েল র‍্যাঙ্কিং",
    "lede": "{grades} ও {last} গ্রেডের {count}টি অয়েল, কোম্পানির ডেটাশিট আর JASO লিস্ট দিয়ে তুলনা করা। "
            "ইঞ্জিন প্রটেকশন ও স্পোর্টি ফিল অনুযায়ী র‍্যাঙ্কিং।",
    "panel": "সেরা ইঞ্জিন প্রটেকশন",
}
