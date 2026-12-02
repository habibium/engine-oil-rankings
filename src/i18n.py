"""Bangla text for the website's data: columns, oil types, ranking titles and descriptions, picks and subtitles.

English stays in rankings.py and columns.json; numbers keep Latin digits so they match the datasheets and images.
"""

COLUMNS_BN = {
    "sport_score": ("স্পোর্ট স্কোর", "6-এর মধ্যে, বেশি হলে বেশি স্পোর্টি"),
    "price": ("দাম", "প্রতি লিটার ৳"),
    "type": ("ধরন", ""),
    "ester": ("এস্টার", ""),
    "api": ("API", "নতুন হলে ভালো"),
    "jaso": ("JASO", "তালিকায় থাকলে ভালো"),
    "kv40": ("ভিসকোসিটি 40°C", "cSt, তুলনার জন্য"),
    "kv100": ("ভিসকোসিটি 100°C", "cSt, বেশি হলে গরমে বেশি ঘন"),
    "vi": ("ভিসকোসিটি ইনডেক্স", "বেশি হলে ভালো"),
    "hths": ("HTHS 150°C", "mPa·s, বেশি হলে ভালো"),
    "flash": ("ফ্ল্যাশ পয়েন্ট", "°C, বেশি হলে ভালো"),
    "pour": ("পোর পয়েন্ট", "°C, কম হলে ভালো"),
    "noack": ("বাষ্পীভবন (Noack)", "%, কম হলে ভালো"),
    "tbn": ("TBN অ্যাসিড নিরোধক", "mg KOH/g, বেশি হলে ভালো"),
    "sa": ("সালফেটেড অ্যাশ", "%, তুলনার জন্য"),
    "city_km": ("অয়েল বদল: শহরে", "কিমি, প্রস্তাবিত"),
    "hwy_km": ("অয়েল বদল: হাইওয়েতে", "কিমি, প্রস্তাবিত"),
    "tk_city": ("টাকা/কিমি: শহরে", "কম হলে ভালো"),
    "tk_hwy": ("টাকা/কিমি: হাইওয়েতে", "কম হলে ভালো"),
}
WARN_BN = {"price": "দাম পুরোনো হতে পারে"}

TYPE_BN = {"synthetic": "সিন্থেটিক", "semi": "সেমি-সিন্থেটিক", "mineral": "মিনারেল"}
CELL_BN = {"Yes": "হ্যাঁ", "Synthetic": "সিন্থেটিক", "Semi-synthetic": "সেমি-সিন্থেটিক", "Mineral": "মিনারেল",
           "registered": "তালিকায় আছে", "not found on JASO list": "তালিকায় পাওয়া যায়নি"}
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
    "Made in USA": "যুক্তরাষ্ট্রে তৈরি",
    "Made in USA · 946 ml ৳1,750": "যুক্তরাষ্ট্রে তৈরি · 946 ml ৳1,750",
    "Made in Japan": "জাপানে তৈরি",
    "Malaysia": "মালয়েশিয়া",
    "Origin not stated": "উৎস উল্লেখ নেই",
    "Sri Lanka": "শ্রীলঙ্কা",
    "Thai-made per Oilco": "থাইল্যান্ডে তৈরি (Oilco অনুযায়ী)",
    "Thailand": "থাইল্যান্ড",
    "Made in Thailand": "থাইল্যান্ডে তৈরি",
}

LABEL_BN = "{grade} মোটরসাইকেল অয়েল"

RANKINGS_BN = {
    "protection": dict(
        title="ইঞ্জিন সুরক্ষা অনুযায়ী {grade} মোটরসাইকেল অয়েল: যাচাই করা স্পেক ও ল্যাব ডেটা",
        lede=("JASO-র নিজস্ব তালিকায় যেসব অয়েলের রেজিস্ট্রেশন পাওয়া গেছে, সেগুলো আগে। এরপর API রেটিং আর নির্মাতার প্রকাশিত ল্যাব ডেটা "
              "(বাষ্পীভবন, ফ্ল্যাশ পয়েন্ট, HTHS, TBN) ক্রম ঠিক করে, বোতলে সিন্থেটিক বা সেমি-সিন্থেটিক যা-ই লেখা থাকুক; "
              "নির্মাতা যে সংখ্যা প্রকাশ করেনি, সেটি গড়ের সামান্য নিচে ধরা হয়েছে। {region_in} প্রচলিত অয়েল, {updated}-এর দাম; "
              "প্রতি কিমি খরচ ডান দিকে।"),
    ),
    "performance": dict(
        title="পারফরম্যান্স ও স্পোর্টি অনুভূতি অনুযায়ী {grade} মোটরসাইকেল অয়েল",
        lede=("ডেটাশিট দেখে অনুভূতি মাপা যায় না, তাই দ্রুত রেভ, মসৃণ গিয়ার বদল আর শক্ত ক্লাচের সঙ্গে যুক্ত ফর্মুলেশনের বৈশিষ্ট্য গোনা হয়েছে: "
              "এস্টার থাকলে 2 পয়েন্ট; JASO তালিকায় রেজিস্ট্রেশন, ভিসকোসিটি ইনডেক্স 150 বা বেশি, 40 °C-এ ভিসকোসিটি 70 cSt বা কম, "
              "এবং HTHS 3.3 বা বেশি (প্রতিটি 1 পয়েন্ট; SAE সংজ্ঞা অনুযায়ী প্রতিটি 10W-40 ও 20W-50 এটি পায়)। মোট 6-এর মধ্যে। "
              "সমান হলে বেশি ভিসকোসিটি ইনডেক্স আগে। {region_in} {updated}-এর দাম।"),
    ),
    "value": dict(
        title="ভ্যালু ফর মানি অনুযায়ী {grade} মোটরসাইকেল অয়েল",
        lede=("JASO-র তালিকায় রেজিস্ট্রেশন থাকা অয়েলগুলো আগে, শহরে প্রতি কিলোমিটার খরচ (টাকা/কিমি) অনুযায়ী সাজানো; বাকিগুলো পরে, একই নিয়মে। "
              "টাকা/কিমি মানে এক লিটারের দামকে প্রস্তাবিত অয়েল বদলের দূরত্ব দিয়ে ভাগ। {region_in} প্রচলিত অয়েল, {updated}-এর দাম।"),
    ),
}

PICKS_BN = {
    "Best protection": "সেরা সুরক্ষা",
    "Runner-up": "দ্বিতীয়",
    "Best value with top-half protection": "সুরক্ষায় প্রথম অর্ধেকের মধ্যে সবচেয়ে সাশ্রয়ী",
    "Top sport formulation": "সেরা স্পোর্ট ফর্মুলেশন",
    "Best value with sport score 4 or more": "স্পোর্ট স্কোর 4 বা বেশির মধ্যে সবচেয়ে সাশ্রয়ী",
    "Best value overall": "সবচেয়ে সাশ্রয়ী",
    "Best-value ester oil": "সবচেয়ে সাশ্রয়ী এস্টার অয়েল",
}


def date_bn(text):
    for en, bn in MONTH_BN.items():
        text = text.replace(en, bn)
    return text
