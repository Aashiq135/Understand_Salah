const namazData = [
    {
        id: 1,
        title: "1. Takbeeratul Ihram",
        arabic: "اللَّهُ أَكْبَرُ",
        transliteration: "Allahu Akbar",
        translations: {
            english: "Allah is the Greatest.",
            hindi: "अल्लाह सबसे बड़ा है।",
            bengali: "আল্লাহ সর্বশ্রেষ্ঠ।"
        },
        reference: "Sunan Abi Dawud 61",
        referenceLink: "https://sunnah.com/abudawud:61" 
    },
    {
        id: 2,
        title: "2. Sana (Opening Supplication)",
        arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ",
        transliteration: "Subhanaka Allahumma wa bihamdika, wa tabarakas-muka, wa ta'ala jadduka, wa la ilaha ghairuk.",
        translations: {
            english: "Glory be to You, O Allah, and all praises are due unto You, and blessed is Your name and high is Your majesty and none is worthy of worship but You.",
            hindi: "ऐ अल्लाह! तू पाक है, और तेरी ही तारीफ़ है, तेरा नाम बरकत वाला है, तेरी शान बहुत ऊँची है, और तेरे सिवा कोई इबादत के लायक नहीं।",
            bengali: "হে আল্লাহ! আমি তোমার পবিত্রতা বর্ণনা করছি এবং তোমারই প্রশংসা করছি। তোমার নাম বরকতময়, তোমার মর্যাদা অতি উচ্চে এবং তুমি ব্যতীত অন্য কোনো উপাস্য নেই।"
        },
        reference: "Sunan Abi Dawud 775,776",
        referenceLink: "https://sunnah.com/abudawud:775"
    },
    {
        id: 3,
        title: "3. Surah Al-Fatihah",
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. الرَّحْمَنِ الرَّحِيمِ. مَالِكِ يَوْمِ الدِّينِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ. صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        transliteration: "Alhamdulillahi Rabbil 'Aalameen. Ar-Rahmaanir-Raheem. Maaliki Yawmid-Deen. Iyyaaka na'budu wa lyyaaka nasta'een. Ihdinas-Siraatal-Mustaqeem. Siraatal-ladheena an'amta 'alaihim ghayril-maghdoobi 'alaihim wa lad-daaalleen.",
        translations: {
            english: "All praise is due to Allah, Lord of the worlds. The Entirely Merciful, the Especially Merciful. Sovereign of the Day of Recompense. It is You we worship and You we ask for help. Guide us to the straight path. The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.",
            hindi: "सब तारीफ़ें अल्लाह के लिए हैं, जो तमाम जहानों का रब है। बड़ा मेहरबान, निहायत रहम वाला है। बदले के दिन का मालिक है। हम तेरी ही इबादत करते हैं और तुझ ही से मदद मांगते हैं। हमें सीधे रास्ते पर चला। उन लोगों के रास्ते पर जिन पर तूने इनाम किया, न कि उन लोगों के रास्ते पर जिन पर तेरा ग़ज़ब नाज़िल हुआ और न गुमराहों के रास्ते पर।",
            bengali: "সমস্ত প্রশংসা জগৎসমূহের প্রতিপালক আল্লাহর জন্য। যিনি অনন্ত করুণাময়, পরম দয়ালু। প্রতিফল দিবসের মালিক। আমরা কেবল তোমারই ইবাদত করি এবং তোমারই কাছে সাহায্য চাই। আমাদেরকে সরল পথ দেখাও। তাদের পথ, যাদেরকে তুমি অনুগ্রহ করেছো, তাদের পথ নয় যারা তোমার ক্রোধের শিকার হয়েছে এবং পথভ্রষ্টদের পথও নয়।"
        },
        reference: "Sahih al-Bukhari 756",
        referenceLink: "https://sunnah.com/bukhari:756"
    },
    {
        id: 4,
        title: "4. Ruku (Bowing)",
        arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
        transliteration: "Subhana Rabbiyal 'Azeem (Recite at least 3 times)",
        translations: {
            english: "Glory be to my Lord, the Supreme.",
            hindi: "मेरा महान रब हर ऐब से पाक है।",
            bengali: "আমার মহান রবের পবিত্রতা বর্ণনা করছি।"
        },
        reference: "Sahih Muslim 772",
        referenceLink: "https://sunnah.com/muslim:772"
    },
    {
        id: 5,
        title: "5. Qiyam (Rising from Bowing)",
        arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ. رَبَّنَا وَلَكَ الْحَمْدُ",
        transliteration: "Sami' Allahu liman hamidah. Rabbana wa lakal hamd.",
        translations: {
            english: "Allah hears those who praise Him. Our Lord, to You be all praise.",
            hindi: "अल्लाह ने उसकी सुन ली जिसने उसकी तारीफ़ की। ऐ हमारे रब, तेरे लिए ही सब तारीफ़ें हैं।",
            bengali: "যে আল্লাহর প্রশংসা করে, আল্লাহ তার কথা শোনেন। হে আমাদের রব, সমস্ত প্রশংসা কেবল তোমারই।"
        },
        reference: "Sahih al-Bukhari 795",
        referenceLink: "https://sunnah.com/bukhari:795"
    },
    {
        id: 6,
        title: "6. Sujood (Prostration)",
        arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
        transliteration: "Subhana Rabbiyal A'la (Recite at least 3 times)",
        translations: {
            english: "Glory be to my Lord, the Most High.",
            hindi: "मेरा सबसे ऊँचा रब हर ऐब से पाक है।",
            bengali: "আমার সর্বোচ্চ রবের পবিত্রতা বর্ণনা করছি।"
        },
        reference: "Sahih Muslim 772",
        referenceLink: "https://sunnah.com/muslim:772"
    },
    {
        id: 7,
        title: "7. Jalsa (Sitting between Prostrations)",
        arabic: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
        transliteration: "Rabbighfir li, Rabbighfir li.",
        translations: {
            english: "Lord, forgive me, Lord, forgive me.",
            hindi: "ऐ मेरे रब, मुझे माफ़ कर दे, ऐ मेरे रब, मुझे माफ़ कर दे।",
            bengali: "হে আমার রব, আমাকে ক্ষমা করুন, হে আমার রব, আমাকে ক্ষমা করুন।"
        },
        reference: "Sunan Ibn Majah 897",
        referenceLink: "https://sunnah.com/ibnmajah:897"
    },
    {
        id: 8,
        title: "8. Tashahhud (The Sitting)",
        arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
        transliteration: "At-tahiyyatu lillahi was-salawatu wat-tayyibat. Assalamu 'alaika ayyuhan-Nabiyyu wa rahmatullahi wa barakatuh. Assalamu 'alaina wa 'ala 'ibadillahis-saliheen. Ash-hadu an la ilaha illallah wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
        translations: {
            english: "All greetings of humility are for Allah, and all prayers and goodness. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous slaves of Allah. I bear witness that there is no deity but Allah, and I bear witness that Muhammad is His slave and His Messenger.",
            hindi: "तमाम इबादतें, नमाज़ें और नेकियाँ अल्लाह ही के लिए हैं। ऐ नबी, आप पर सलामती हो, और अल्लाह की रहमत और उसकी बरकतें हों। हम पर और अल्लाह के नेक बंदों पर सलामती हो। मैं गवाही देता हूँ कि अल्लाह के सिवा कोई इबादत के लायक नहीं, और गवाही देता हूँ कि मुहम्मद (सल्लल्लाहु अलैहि वसल्लम) उसके बंदे और रसूल हैं।",
            bengali: "সমস্ত মৌখিক, শারীরিক ও আর্থিক ইবাদত আল্লাহর জন্য। হে নবী, আপনার উপর শান্তি, আল্লাহর রহমত ও বরকত বর্ষিত হোক। আমাদের উপর এবং আল্লাহর নেক বান্দাদের উপর শান্তি বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি যে, আল্লাহ ছাড়া কোনো মাবুদ নেই এবং আমি আরও সাক্ষ্য দিচ্ছি যে, মুহাম্মদ (সাঃ) তাঁর বান্দা এবং রাসূল।"
        },
        reference: "Sahih al-Bukhari 831",
        referenceLink: "https://sunnah.com/bukhari:831"
    },
    {
        id: 9,
        title: "9. Durood-e-Ibrahim",
        arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
        transliteration: "Allahumma salli 'ala Muhammadin wa 'ala aali Muhammad, kama sallaita 'ala Ibrahima wa 'ala aali Ibrahim, innaka Hamidun Majid. Allahumma barik 'ala Muhammadin wa 'ala aali Muhammad, kama barakta 'ala Ibrahima wa 'ala aali Ibrahim, innaka Hamidun Majid.",
        translations: {
            english: "O Allah, send prayers upon Muhammad and upon the family of Muhammad, as You sent prayers upon Ibrahim and upon the family of Ibrahim; You are indeed Worthy of Praise, Full of Glory. O Allah, send blessings upon Muhammad and upon the family of Muhammad, as You sent blessings upon Ibrahim and upon the family of Ibrahim; You are indeed Worthy of Praise, Full of Glory.",
            hindi: "ऐ अल्लाह, मुहम्मद और उनकी आल पर रहमत नाज़िल फ़रमा, जैसे तूने इब्राहीम और उनकी आल पर रहमत नाज़िल फ़रमाई; बेशक तू तारीफ़ के लायक और बुज़ुर्गी वाला है। ऐ अल्लाह, मुहम्मद और उनकी आल पर बरकत नाज़िल फ़रमा, जैसे तूने इब्राहीम और उनकी आल पर बरकत नाज़िल फ़रमाई; बेशक तू तारीफ़ के लायक और बुज़ुर्गी वाला है।",
            bengali: "হে আল্লাহ! আপনি নবী মুহাম্মদ এবং তাঁর বংশধরদের উপর রহমত বর্ষণ করুন, যেমন আপনি ইব্রাহিম এবং তাঁর বংশধরদের উপর রহমত বর্ষণ করেছিলেন। নিশ্চয়ই আপনি প্রশংসিত ও সম্মানিত। হে আল্লাহ! আপনি নবী মুহাম্মদ এবং তাঁর বংশধরদের উপর বরকত নাযিল করুন, যেমন আপনি ইব্রাহিম এবং তাঁর বংশধরদের উপর বরকত নাযিল করেছিলেন। নিশ্চয়ই আপনি প্রশংসিত ও সম্মানিত।"
        },
        reference: "Sahih al-Bukhari 3370, Sunan Abi Dawud 976, Sahih Muslim 406a",
        referenceLink: "https://sunnah.com/bukhari:3370"
    },
    {
        id: 10,
        title: "10. Tasleem (Ending the Prayer)",
        arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
        transliteration: "Assalamu 'alaikum wa rahmatullah. (Turn face to the right, then repeat to the left)",
        translations: {
            english: "Peace and the mercy of Allah be upon you.",
            hindi: "तुम पर अल्लाह की सलामती और रहमत हो।",
            bengali: "আপনাদের উপর আল্লাহর শান্তি ও রহমত বর্ষিত হোক।"
        },
        reference: "Sahih Muslim 581",
        referenceLink: "https://sunnah.com/muslim:581a"
    }
];