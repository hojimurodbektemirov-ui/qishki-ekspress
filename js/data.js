// Matnlarda oddiy ' yoziladi; ekranga chiqishda uz() uni to'g'ri belgiga almashtiradi.
export const START = [2026, 11, 21], DAYS = 28; // 21-dekabr – 17-yanvar

export const REGIONS = [
  ["Andijon", "Andijon viloyati", "Zahiriddin Muhammad Bobur 1483-yilda shu yerda tug'ilgan."],
  ["Namangan", "Namangan viloyati", "Namanganni gullar shahri deyishadi: bu yerda har yili gullar festivali o'tadi."],
  ["Farg'ona", "Farg'ona viloyati", "Qo'qondagi Xudoyorxon o'rdasi XIX asrda qurilgan, fasadi rangli koshin bilan qoplangan."],
  ["Chimyon", "Toshkent viloyati", "Katta Chimyon cho'qqisining balandligi 3309 metr."],
  ["Toshkent", "Toshkent shahri", "Toshkent teleminorasining balandligi 375 metr."],
  ["Sirdaryo", "Sirdaryo viloyati", "Sirdaryo Markaziy Osiyodagi eng uzun daryo hisoblanadi. Surat uning Qozog'istondagi qismida olingan."],
  ["Jizzax", "Jizzax viloyati", "Zomin tog'larida yuzlab yil yashaydigan archalar o'sadi."],
  ["Samarqand", "Samarqand viloyati", "Registondagi Ulug'bek madrasasi 1417–1420-yillarda qurilgan."],
  ["Shahrisabz", "Qashqadaryo viloyati", "Oqsaroy qurilishini Amir Temur 1380-yilda boshlatgan."],
  ["Termiz", "Surxondaryo viloyati", "Termiz yonidagi Fayoztepa qadimgi buddaviylik ibodatxonasi bo'lgan."],
  ["Buxoro", "Buxoro viloyati", "Minorai Kalon 1127-yilda qurilgan, balandligi qariyb 46 metr."],
  ["Navoiy", "Navoiy viloyati", "Raboti Malik karvonsaroyi XI asrda qurilgan, hozir uning ulkan peshtoqi saqlangan."],
  ["Xiva", "Xorazm viloyati", "Ichan-qal'a 1990-yilda YUNESKO ro'yxatiga O'zbekistondan birinchi bo'lib kirgan."],
  ["Mo'ynoq", "Qoraqalpog'iston", "Mo'ynoq bir paytlar Orol dengizi bo'yidagi port shahar edi."],
];

export const SUBJECTS = { mat: ["Matematika", "#1b35a8"], ona: ["Ona tili", "#c98a00"], eng: ["Ingliz tili", "#0a8783"], tab: ["Tabiiy fanlar", "#d63a63"], tar: ["Tarix va geografiya", "#c8152f"] };
export const BANDS = ["1–4-sinf", "5–7-sinf", "8–9-sinf", "10–11-sinf"];
export const bandOf = g => g <= 4 ? 0 : g <= 7 ? 1 : g <= 9 ? 2 : 3;

// Har kunlik uy topshirig'i: ekransiz, xavfsiz, uyda bor narsalar bilan
export const TASKS = [
  ["Oila shajarasi", "Bobo-buvingdan so'rab, oilangning uch avlodini qog'ozga chiz."],
  ["Kanikul kundaligi", "Daftar och va bugungi kunni besh gapda yoz. Keyingi kunlarda ham davom etasan."],
  ["Qog'oz gul", "Rangli qog'ozdan uchta gul yasab, oynaga yopishtir."],
  ["Xona o'lchovi", "Xonangning bo'yi va enini o'lcha, yuzasini hisobla."],
  ["Naqsh", "Qog'ozni sakkizga bukib qirq va koshinga o'xshash simmetrik naqsh yasa."],
  ["Osh retsepti", "Kattalardan osh retseptini so'ra va masalliqlarini 2 kishiga qayta hisobla."],
  ["Qor o'lchagich", "Idishni tashqariga qo'y. Ertaga ichida qancha qor yoki yomg'ir suvi borligini o'lcha."],
  ["Tog' profili", "Kitob yoki xaritadan uchta tog' balandligini topib, ularni bir xil masshtabda chiz."],
  ["Eng baland minora", "Faqat qog'oz va yelim bilan minora yasa. Necha santimetr chiqdi?"],
  ["Ko'cha tarixi", "Ko'chang yoki mahallang nomi qayerdan kelganini kattalardan so'rab bil."],
  ["Qog'oz ko'prik", "Bitta varaqdan ikki kitob orasiga ko'prik yasa. Nechta tangani ko'taradi?"],
  ["Suv hisobi", "Bugun uyda suv necha marta behuda oqqanini sana va bitta tejash yo'lini taklif qil."],
  ["Uyda mashq", "20 marta o'tirib-tur, 10 marta egil, 1 daqiqa plankada tur. Yurak urishingni oldin va keyin sana."],
  ["Qushlarga don", "Kartondan don idishi yasa va derazadan qaysi qushlar kelishini kuzat."],
  ["Yulduzlar", "Ochiq kechada derazadan yulduzlarga qara va ko'rganingni chiz."],
  ["O'n yangi so'z", "Notanish 10 ta inglizcha so'zni kartochkaga yoz, orqasiga tarjimasini qo'y."],
  ["Ertak davomi", "O'zing bilgan ertakka yangi yakun o'ylab top va oilangga aytib ber."],
  ["Kitob soati", "30 daqiqa kitob o'qi. O'qiganingni uch gapda yozib qo'y."],
  ["Xotira sinovi", "Stolga 12 buyum qo'y, 30 soniya qara, yop va eslaganlaringni yoz."],
  ["Soya teatri", "Qo'llaring va chiroq bilan soyadan uchta hayvon yasa."],
  ["Oila intervyusi", "Kattalardan biriga maktabdagi yillari haqida beshta savol ber va javoblarini yoz."],
  ["Hunar kuni", "Tugma qadash, choy damlash yoki kiyim taxlash: bitta yangi ishni o'rgan."],
  ["Qoya rasmi", "Jigarrang qog'ozga qadimgi odamlar kabi ov yoki sayohat manzarasini chiz."],
  ["Karvon savdosi", "Oilang bilan savdo o'yini o'yna: uchta buyumga narx qo'y va savdolash."],
  ["Maqol lug'ati", "Beshta maqol yoz va har birining ma'nosini o'z so'zing bilan tushuntir."],
  ["Stol o'yini", "Qog'oz, tosh va tugmalardan o'z stol o'yiningni yasa va oilang bilan o'yna."],
  ["Kelajakka xat", "Yozdagi o'zingga xat yoz: yanvarda nimani o'ylayapsan? Xatni yashirib qo'y."],
  ["Sumka tayyor", "Daftar va kitoblarni saralab, sumkangni yig'. Maktabda aytib berish uchun bitta voqea tanla."],
];

// "savol|to'g'ri|xato|xato|xato|izoh"
const Q = {
  ona: [[
    "Qaysi so'z ot?|daftar|yugurdi|chiroyli|tez|Ot narsa, shaxs yoki joy nomini bildiradi.",
    "\"Katta\" so'zining zid ma'nolisi qaysi?|kichik|ulkan|baland|keng|Zid ma'noli so'zlar bir-biriga qarama-qarshi bo'ladi.",
    "Qaysi so'z to'g'ri yozilgan?|kitob|kitop|kitap|ketob|Talaffuzda p eshitiladi, yozuvda esa b yoziladi: kitob.",
    "So'roq gap oxiriga qaysi belgi qo'yiladi?|so'roq belgisi|nuqta|undov belgisi|vergul|So'roq mazmunidagi gap so'roq belgisi bilan tugaydi.",
    "\"Bahor\" so'zida nechta bo'g'in bor?|2|1|3|5|Ba-hor. So'zda nechta unli bo'lsa, shuncha bo'g'in bo'ladi.",
    "Qaysi so'z harakatni bildiradi?|o'qidi|qalam|oq|beshta|Harakat bildirgan so'zlar fe'l deyiladi.",
    "Qaysi so'z doim bosh harf bilan yoziladi?|Samarqand|shahar|daryo|maktab|Joy nomlari bosh harf bilan yoziladi.",
    "\"Oq\" so'zi qaysi savolga javob beradi?|qanday?|kim?|nima qildi?|nechta?|Rang-tus belgini bildiradi: qanday? oq.",
    "O'zbek lotin yozuvida nechta unli harf bor?|6|5|10|8|Unli harflar: a, e, i, o, u, o'.",
    "\"Do'st\" so'ziga ma'nodosh so'zni top.|o'rtoq|dushman|qo'shni|ustoz|Do'st va o'rtoq ma'nosi yaqin so'zlardir.",
    "Qaysi so'z birdan ortiq narsani bildiradi?|gullar|gul|gulzorga|guldan|Ko'plikni -lar qo'shimchasi bildiradi.",
    "Maqolni davom ettir: \"Yaxshidan ot qoladi, yomondan ...\"|dod qoladi|mol qoladi|bog' qoladi|non qoladi|Maqol yaxshi nom qoldirish haqida."
  ], [
    "Qaysi so'z sifat?|yashil|yugurmoq|beshinchi|tezda|Sifat narsaning belgisini bildiradi.",
    "O'zbek tilida nechta kelishik bor?|6|4|5|7|Bosh, qaratqich, tushum, jo'nalish, o'rin-payt, chiqish.",
    "\"Maktabdan\" so'zi qaysi kelishikda?|chiqish|jo'nalish|o'rin-payt|tushum|-dan chiqish kelishigi qo'shimchasi.",
    "\"Kitobni o'qidim\" gapida \"kitobni\" qaysi bo'lak?|to'ldiruvchi|ega|hol|aniqlovchi|Nimani? savoliga javob bergani uchun to'ldiruvchi.",
    "Qaysi so'z son?|o'ninchi|ko'p|oz|ancha|O'ninchi tartib sondir.",
    "\"Gulchi\" so'zida -chi qanday qo'shimcha?|so'z yasovchi|kelishik|egalik|ko'plik|Guldan yangi ma'noli so'z, kasb nomi yasalgan.",
    "Qaysi so'z olmosh?|men|kecha|uy|yaxshi|Men, sen, u kishilik olmoshlaridir.",
    "Shakli bir xil, ma'nosi boshqa so'zlar nima deyiladi?|omonim|sinonim|antonim|paronim|Masalan: ot (hayvon) va ot (ism).",
    "\"Bobur saroyga keldi\" gapida ega qaysi?|Bobur|saroyga|keldi|ega yo'q|Kim keldi? Bobur.",
    "\"O'tkan kunlar\" romanining muallifi kim?|Abdulla Qodiriy|Cho'lpon|Oybek|G'afur G'ulom|Roman 1920-yillarda yozilgan.",
    "\"Shum bola\" asarini kim yozgan?|G'afur G'ulom|Xudoyberdi To'xtaboyev|O'tkir Hoshimov|Hamid Olimjon|\"Shum bola\" G'afur G'ulom qissasidir.",
    "Undalma yozuvda qaysi belgi bilan ajratiladi?|vergul|tire|qavs|ikki nuqta|Masalan: Bolalar, tinglang."
  ], [
    "\"Yomg'ir yog'di, yerlar ko'kardi\" qanday gap?|bog'lovchisiz qo'shma gap|sodda gap|atov gap|undov gap|Ikki sodda gap ohang yordamida bog'langan.",
    "\"Xamsa\" dostonlarini o'zbek tilida kim yaratgan?|Alisher Navoiy|Bobur|Ogahiy|Mashrab|Navoiy \"Xamsa\"ni 1483–1485-yillarda yozgan.",
    "Navoiy \"Xamsa\"sida nechta doston bor?|5|4|6|7|Xamsa arabcha \"beshlik\" degani.",
    "Ravishdosh shaklidagi so'zni top.|kulib|kulgan|kulish|kulgi|-(i)b ravishdosh qo'shimchasi.",
    "Sifatdosh shaklidagi so'zni top.|o'qigan|o'qib|o'qish|o'qigach|-gan sifatdosh qo'shimchasi.",
    "Qaysi so'z qo'shma so'z?|gultojixo'roz|gulzor|gulchi|gulli|U bir nechta o'zakdan tuzilgan.",
    "\"Boburnoma\" asari qaysi janrga yaqin?|memuar|drama|masal|ertak|Bobur unda o'z hayoti va ko'rganlarini yozgan.",
    "Muallif so'zidan keyin kelgan ko'chirma gapdan oldin qaysi belgi qo'yiladi?|ikki nuqta|vergul|tire|nuqtali vergul|Masalan: U dedi: \"Keldim\".",
    "\"Qo'li ochiq\" iborasining ma'nosi nima?|saxiy|dangasa|kambag'al|epchil|Qo'li ochiq odam boshqalardan narsasini ayamaydi.",
    "Gapning bosh bo'laklari qaysilar?|ega va kesim|ega va hol|kesim va to'ldiruvchi|aniqlovchi va hol|Gapning asosini ega va kesim tashkil qiladi.",
    "\"Kecha va kunduz\" romanining muallifi kim?|Cho'lpon|Abdulla Qahhor|Oybek|Fitrat|Cho'lpon — Abdulhamid Sulaymon o'g'li.",
    "Aruz vazni nimaga asoslanadi?|cho'ziq va qisqa hijolarga|faqat bo'g'inlar soniga|faqat qofiyaga|misralar soniga|Aruzda cho'ziq va qisqa hijolar tartibi muhim."
  ], [
    "G'azalning birinchi bayti nima deyiladi?|matla'|maqta'|radif|qofiya|Oxirgi bayti esa maqta' deyiladi.",
    "Shoir taxallusi g'azalning odatda qaysi baytida keladi?|maqta'da|matla'da|ikkinchi baytda|har baytda|Maqta' g'azalning yakuniy bayti.",
    "Qofiyadan keyin aynan takrorlanadigan so'z nima?|radif|ritm|bayt|vazn|Radif misralar oxirida o'zgarmay takrorlanadi.",
    "Ruboiy necha misradan iborat?|4|2|5|8|Ruboiy to'rt misrali mustaqil she'r.",
    "\"Muhokamat ul-lug'atayn\" nima haqida?|turkiy va fors tillarini qiyoslash|astronomiya|harbiy yurishlar|tibbiyot|Navoiy unda turkiy tilning boyligini isbotlaydi.",
    "\"Ikki eshik orasi\" romanining muallifi kim?|O'tkir Hoshimov|Pirimqul Qodirov|Odil Yoqubov|Said Ahmad|Asar Ikkinchi jahon urushi davrini ham yoritadi.",
    "\"Yulduzli tunlar\" romani kim haqida?|Bobur|Navoiy|Ulug'bek|Amir Temur|Pirimqul Qodirov romani.",
    "Jonsiz narsaga inson xususiyatini berish san'ati nima?|tashxis|tazod|mubolag'a|tashbeh|Masalan: shamol qo'shiq aytdi.",
    "Qarama-qarshi tushunchalarni yonma-yon qo'llash san'ati nima?|tazod|tashbeh|tashxis|talmeh|Masalan: kun va tun, oq va qora.",
    "\"Kelsang, gaplashamiz\" qanday gap?|ergashgan qo'shma gap|sodda yig'iq gap|atov gap|bog'langan qo'shma gap|Birinchi qism shart ma'nosini bildiradi.",
    "\"Dunyoning ishlari\" asari nimalardan tuzilgan?|hikoya va novellalardan|g'azallardan|maqollardan|dramalardan|O'tkir Hoshimov ona haqida turkum hikoyalar yozgan.",
    "Rasmiy hujjatlar qaysi uslubda yoziladi?|rasmiy-idoraviy|badiiy|so'zlashuv|publitsistik|Ariza, buyruq va shartnomalar shu uslubda bo'ladi."
  ]],
  eng: [[
    "\"Apple\" nima degani?|olma|nok|uzum|anor|An apple — bitta olma.",
    "\"Qizil\" ingliz tilida qanday?|red|blue|green|black|Red — qizil, blue — ko'k, green — yashil.",
    "I ___ a pupil.|am|is|are|be|I bilan doim am keladi.",
    "\"Dog\" so'zining ko'pligi qaysi?|dogs|doges|dog|dogies|Ko'plik uchun -s qo'shiladi.",
    "\"Seven\" qaysi son?|7|6|8|9|Six 6, seven 7, eight 8.",
    "\"Good morning\" qachon aytiladi?|ertalab|kechqurun|tushda|yotishdan oldin|Yotishdan oldin Good night deyiladi.",
    "She ___ my sister.|is|am|are|be|He, she, it bilan is ishlatiladi.",
    "\"Mother\" kim?|ona|ota|opa|buvi|Mother — ona, father — ota.",
    "Monday dan keyin qaysi kun keladi?|Tuesday|Sunday|Friday|Thursday|Monday — dushanba, Tuesday — seshanba.",
    "\"Qor\" ingliz tilida nima?|snow|rain|wind|sun|Snow — qor, rain — yomg'ir.",
    "This is ___ egg.|an|a|two|are|Unli tovushdan oldin an keladi.",
    "\"I can swim\" nima degani?|Men suza olaman|Men suzaman deb o'ylayman|Men suzmayman|Men suzishim kerak|Can — qila olmoq."
  ], [
    "He ___ football every day.|plays|play|playing|is play|Present Simple: he, she, it bilan -s qo'shiladi.",
    "\"Go\" fe'lining o'tgan zamoni qaysi?|went|goed|gone|going|Go noto'g'ri fe'l: go – went – gone.",
    "There ___ many books on the table.|are|is|am|be|Books ko'plikda, shuning uchun are.",
    "\"Big\" sifatining qiyosiy darajasi?|bigger|more big|biggest|biger|Oxirgi undosh ikkilanadi: big – bigger – biggest.",
    "Look! It ___.|is snowing|snows|snowed|snow|Hozir bo'layotgan ish: Present Continuous.",
    "\"Child\" so'zining ko'pligi?|children|childs|childes|childrens|Child – children qoidadan tashqari shakl.",
    "I ___ TV yesterday.|watched|watch|watches|am watching|Yesterday o'tgan zamonni bildiradi.",
    "\"Kutubxona\" ingliz tilida nima?|library|bookshop|school|museum|Bookshop esa kitob do'koni.",
    "How ___ water do you drink?|much|many|few|old|Water sanalmaydigan ot, much ishlatiladi.",
    "___ is your birthday? — In May.|When|Where|Who|Why|When — qachon.",
    "We go to school ___ Monday.|on|in|at|to|Hafta kunlari bilan on ishlatiladi.",
    "She ___ like tea.|doesn't|don't|isn't|not|She bilan inkor: does not."
  ], [
    "I have ___ finished my homework.|already|yesterday|ago|last|Present Perfect bilan already ishlatiladi.",
    "If it rains, we ___ at home.|will stay|stayed|would stay|staying|First Conditional: if + present, will + fe'l.",
    "The letter ___ by Ali yesterday.|was written|wrote|is writing|has wrote|Passive: was/were + uchinchi shakl.",
    "\"Write\" fe'lining uchinchi shakli?|written|wrote|writed|writing|Write – wrote – written.",
    "She is ___ girl in the class.|the tallest|taller|most tall|tallest than|Orttirma daraja the bilan keladi.",
    "I was reading when he ___.|came|comes|was come|come|Uzoq harakat paytida qisqa harakat: Past Simple.",
    "You ___ see a doctor. (maslahat)|should|can|might|would|Should maslahat bildiradi.",
    "I have lived here ___ 2015.|since|for|from|at|Since — aniq vaqtdan beri, for — muddat davomida.",
    "He is good ___ maths.|at|in|on|for|Good at — biror ishni yaxshi biladigan.",
    "The book ___ I bought is interesting.|which|who|where|whose|Narsa uchun which yoki that.",
    "\"To give up\" nima degani?|voz kechmoq|bermoq|turmoq|izlamoq|Give up — taslim bo'lmoq, tashlamoq.",
    "I enjoy ___ books.|reading|to read|read|reads|Enjoy dan keyin fe'lga -ing qo'shiladi."
  ], [
    "If I ___ you, I would apologise.|were|am|will be|have been|Second Conditional: noreal shart.",
    "By 2030 they ___ the bridge.|will have built|will build by|have built|had built|Future Perfect: kelajakdagi vaqtgacha tugaydi.",
    "He said he ___ tired.|was|is|will be|has|O'zlashtirma gapda zamon bir pog'ona orqaga suriladi.",
    "I wish I ___ more time now.|had|have|will have|has|Wish + Past Simple hozirgi noreal istak.",
    "If she had studied, she ___ the exam.|would have passed|will pass|passed|would pass|Third Conditional: o'tgandagi noreal shart.",
    "Not only ___ late, but he also forgot the tickets.|was he|he was|he is|did he|Not only bilan boshlansa, inversiya bo'ladi.",
    "\"Reliable\" so'zining ma'nosi?|ishonchli|mashhur|qimmat|foydasiz|Rely on — ishonmoq.",
    "She had her hair ___.|cut|cutted|cutting|to cut|Have something done: birovga qildirmoq.",
    "I look forward to ___ you.|seeing|see|seen|saw|Bu yerda to predlog, keyin -ing keladi.",
    "The antonym of \"increase\" is ...|decrease|improve|rise|expand|Increase — oshmoq, decrease — kamaymoq.",
    "___ the rain, we went out.|Despite|Although|Because|However|Despite dan keyin ot keladi.",
    "The man ___ car was stolen called the police.|whose|who|which|whom|Whose egalikni bildiradi."
  ]],
  tab: [[
    "Yilda nechta fasl bor?|4|3|5|12|Qish, bahor, yoz, kuz.",
    "O'simlik ildizi nima qiladi?|suvni shimadi|hidlaydi|uchadi|gullaydi|Ildiz tuproqdan suv va mineral moddalarni oladi.",
    "Suv qizdirilganda nimaga aylanadi?|bug'ga|muzga|toshga|qorga|Suv qaynaganda bug'ga aylanadi.",
    "Qaysi hayvon qishda uyquga ketadi?|tipratikan|it|chumchuq|ot|Tipratikan qishni uyquda o'tkazadi.",
    "Yerga yorug'lik va issiqlikni nima beradi?|Quyosh|Oy|yulduz turkumlari|bulut|Quyosh Yerga eng yaqin yulduz.",
    "Odamda nechta asosiy sezgi a'zosi bor?|5|3|4|7|Ko'z, quloq, burun, til, teri.",
    "Qaysi biri qush?|laylak|ko'rshapalak|kapalak|baliq|Ko'rshapalak uchadi, lekin u sutemizuvchi.",
    "Suv necha gradusda muzlaydi?|0 °C|10 °C|100 °C|50 °C|Odatdagi sharoitda 0 °C da muzlaydi.",
    "O'simlik o'sishi uchun nima kerak?|suv, yorug'lik, havo|faqat tosh|faqat qorong'ilik|faqat shamol|Bularsiz o'simlik oziqlana olmaydi.",
    "Yer qanday shaklga ega?|sharga yaqin|yassi|kub|uchburchak|Yer qutblardan bir oz yassilangan shar.",
    "Asalarilar nima yig'adi?|gul nektarini|barglarni|toshlarni|donlarni|Asal gul nektaridan hosil bo'ladi.",
    "Ovqatdan oldin nima qilish kerak?|qo'l yuvish|uxlash|yugurish|kitob yopish|Sovunlab yuvilgan qo'lda mikroblar kamayadi."
  ], [
    "Fotosintezda o'simlik qaysi gazni yutadi?|karbonat angidrid|kislorod|azot|vodorod|O'simlik karbonat angidrid yutib, kislorod chiqaradi.",
    "Tirik organizmning eng kichik tuzilish birligi?|hujayra|to'qima|a'zo|atom|Barcha tirik organizmlar hujayradan tuzilgan.",
    "Quyosh tizimidagi eng katta sayyora?|Yupiter|Yer|Mars|Saturn|Yupiter boshqa barcha sayyoralardan katta.",
    "Kuch qaysi birlikda o'lchanadi?|nyuton|joul|vatt|metr|Birlik Isaak Nyuton sharafiga atalgan.",
    "Qonni tomirlar bo'ylab nima haydaydi?|yurak|o'pka|jigar|buyrak|Yurak nasos kabi ishlaydi.",
    "Suvning kimyoviy formulasi?|H₂O|CO₂|O₂|NaCl|Ikki vodorod va bir kislorod atomi.",
    "Harorat qaysi asbob bilan o'lchanadi?|termometr|barometr|spidometr|tarozi|Barometr havo bosimini o'lchaydi.",
    "Tezlikni topish formulasi?|yo'l : vaqt|yo'l · vaqt|vaqt : yo'l|massa · vaqt|v = s : t.",
    "Havoning eng katta qismi qaysi gaz?|azot|kislorod|karbonat angidrid|vodorod|Azot taxminan 78 foizni tashkil qiladi.",
    "Qaysi biri sutemizuvchi?|delfin|akula|pingvin|timsoh|Delfin bolasini sut bilan boqadi.",
    "Yer Quyosh atrofini qancha vaqtda aylanadi?|1 yil|1 kun|1 oy|1 hafta|Taxminan 365 kun. O'z o'qi atrofida esa 1 kun.",
    "Tovush qayerda tarqalmaydi?|vakuumda|suvda|havoda|temirda|Tovushga muhit zarralari kerak."
  ], [
    "Nyutonning ikkinchi qonuni qaysi?|F = ma|E = mc²|U = IR|p = mv|Kuch massa va tezlanish ko'paytmasiga teng.",
    "Om qonuni bo'yicha tok kuchi?|I = U / R|I = U · R|I = R / U|I = U + R|Kuchlanish oshsa tok oshadi, qarshilik oshsa kamayadi.",
    "Osh tuzining formulasi?|NaCl|KCl|NaOH|HCl|Natriy xlorid.",
    "pH 7 dan kichik muhit qanday?|kislotali|ishqoriy|neytral|tuzli|pH = 7 neytral, 7 dan katta ishqoriy.",
    "Irsiy axborot qaysi moddada saqlanadi?|DNK|oqsil|yog'|glukoza|DNK asosan hujayra yadrosida joylashgan.",
    "Atom yadrosi nimalardan tuzilgan?|proton va neytron|elektron va proton|faqat elektron|ion va molekula|Elektronlar yadro atrofida harakatlanadi.",
    "Quvvat birligi qaysi?|vatt|nyuton|joul|paskal|1 vatt = 1 joul / 1 soniya.",
    "Hujayraning energiya stansiyasi qaysi?|mitoxondriya|ribosoma|yadro|vakuola|Mitoxondriyada ATF sintezlanadi.",
    "Kislorodning kimyoviy belgisi?|O|K|Ki|Os|K esa kaliy belgisi.",
    "Qonda kislorodni nima tashiydi?|eritrotsit|leykotsit|trombotsit|plazma tuzlari|Eritrotsitdagi gemoglobin kislorodni bog'laydi.",
    "Massasi 2 kg jism 3 m/s² tezlanish olsa, kuch qancha?|6 N|5 N|1,5 N|9 N|F = 2 · 3 = 6 N.",
    "Davriy jadvalning 1-elementi?|vodorod|geliy|kislorod|litiy|Vodorod yadrosida bitta proton bor."
  ], [
    "Mitoz natijasida nechta hujayra hosil bo'ladi?|2|4|1|8|Meyozda esa 4 ta hujayra hosil bo'ladi.",
    "Odamning somatik hujayrasida nechta xromosoma bor?|46|23|48|44|23 juft xromosoma.",
    "Kinetik energiya formulasi?|mv² / 2|mgh|mv|Fs|mgh esa og'irlik kuchi maydonidagi potensial energiya.",
    "Metanning formulasi?|CH₄|C₂H₆|CO|C₂H₂|Metan eng oddiy alkan.",
    "1 mol moddada taxminan nechta zarra bor?|6,02 · 10²³|3 · 10⁸|9,8|1,6 · 10⁻¹⁹|Bu Avogadro soni.",
    "Yorug'likning vakuumdagi tezligi?|300 000 km/s|340 m/s|30 000 km/s|150 000 km/s|340 m/s tovushning havodagi tezligiga yaqin.",
    "Aa × Aa chatishtirilsa, aa genotipi ulushi?|25%|50%|75%|0%|Nisbat: 1 AA : 2 Aa : 1 aa.",
    "Elektromagnit induksiyani kim kashf etgan?|Faradey|Nyuton|Om|Bor|Maykl Faradey, 1831-yil.",
    "Oksidlanishda atom elektron bilan nima qiladi?|beradi|oladi|o'zgartirmaydi|bo'ladi|Elektron olish esa qaytarilishdir.",
    "Izotoplar nimasi bilan farq qiladi?|neytronlar soni|protonlar soni|tartib raqami|zaryadi|Proton soni bir xil, massa soni har xil.",
    "Parallel ulangan 6 Ω va 3 Ω ning umumiy qarshiligi?|2 Ω|9 Ω|4,5 Ω|18 Ω|6 · 3 : (6 + 3) = 2.",
    "Oqsil sintezi qaysi organoidda boradi?|ribosomada|lizosomada|vakuolada|markaziy tanachada|Ribosoma iRNK asosida oqsil yig'adi."
  ]],
  tar: [[
    "O'zbekiston poytaxti qaysi shahar?|Toshkent|Samarqand|Buxoro|Xiva|Toshkent mamlakatning eng katta shahri.",
    "Mustaqillik kuni qachon nishonlanadi?|1-sentabr|21-mart|8-dekabr|9-may|O'zbekiston 1991-yildan mustaqil.",
    "O'zbekiston bayrog'ida nechta yulduz bor?|12|10|14|5|Bayroqda yarim oy va 12 yulduz bor.",
    "Navro'z qachon nishonlanadi?|21-mart|1-yanvar|1-iyun|1-oktabr|Navro'z kun va tun tenglashgan paytga to'g'ri keladi.",
    "Registon maydoni qaysi shaharda?|Samarqandda|Toshkentda|Nukusda|Termizda|Registonda uchta madrasa bor.",
    "Milliy valyutamiz qaysi?|so'm|tenge|rubl|dollar|Tenge Qozog'iston valyutasi.",
    "Xaritada shimol odatda qaysi tomonda?|tepada|pastda|chapda|o'ngda|Janub pastda, sharq o'ngda, g'arb chapda.",
    "Quyosh qaysi tomondan chiqadi?|sharqdan|g'arbdan|shimoldan|janubdan|G'arbda esa botadi.",
    "Kompas nimani aniqlaydi?|tomonlarni|haroratni|vaqtni|og'irlikni|Kompas mili shimol va janubni ko'rsatadi.",
    "Yer yuzining ko'p qismini nima qoplaydi?|suv|o'rmon|cho'l|shahar|Taxminan 71 foizi suv.",
    "Konstitutsiya kuni qachon?|8-dekabr|1-sentabr|14-yanvar|21-oktabr|Konstitutsiya 1992-yilda qabul qilingan.",
    "Nukus qayerning poytaxti?|Qoraqalpog'istonning|Xorazmning|Qozog'istonning|Navoiyning|Qoraqalpog'iston Respublikasi O'zbekiston tarkibida."
  ], [
    "Amir Temur qachon tug'ilgan?|1336-yil|1441-yil|1220-yil|1501-yil|U Shahrisabz yaqinidagi Xo'ja Ilg'or qishlog'ida tug'ilgan.",
    "Dunyodagi eng katta okean?|Tinch okeani|Atlantika|Hind|Shimoliy Muz|U Yer yuzining uchdan bir qismini egallaydi.",
    "Qadimgi Misr qaysi daryo bo'yida yuksalgan?|Nil|Frot|Hind|Amudaryo|Nil toshqini yerni unumdor qilgan.",
    "Nechta materik bor?|6|4|5|8|Yevrosiyo, Afrika, Shimoliy va Janubiy Amerika, Antarktida, Avstraliya.",
    "Ulug'bek rasadxonasi qaysi shaharda?|Samarqandda|Buxoroda|Xivada|Hirotda|Rasadxona XV asrda qurilgan.",
    "O'zbekiston qaysi dengizga chiqqan?|ochiq dengizga chiqmagan|Qora dengiz|Hind okeani|O'rta yer dengizi|Mamlakatdan okeanga yetish uchun kamida ikki davlatdan o'tiladi.",
    "Yer yuzidagi eng baland cho'qqi?|Everest|Chimyon|Elbrus|Kilimanjaro|Jomolungma ham deyiladi, balandligi 8849 metr.",
    "Yerni shimoliy va janubiy yarimsharga nima ajratadi?|ekvator|bosh meridian|qutb doirasi|tropik|Ekvator 0° kenglikdir.",
    "Buyuk ipak yo'li nimalarni bog'lagan?|Xitoy va O'rta yer dengizini|Amerika va Afrikani|Avstraliya va Hindni|Rossiya va Alyaskani|Yo'l Samarqand va Buxorodan ham o'tgan.",
    "\"Avesto\" qaysi dinning muqaddas kitobi?|zardushtiylik|buddaviylik|nasroniylik|islom|Unda olov va poklik ulug'lanadi.",
    "Eng katta materik qaysi?|Yevrosiyo|Afrika|Antarktida|Shimoliy Amerika|U Yevropa va Osiyodan iborat.",
    "Spitamen kimga qarshi kurashgan?|Aleksandr Makedonskiyga|Chingizxonga|Doro I ga|Qutaybaga|Mil. avv. 329–327-yillarda So'g'diyonada."
  ], [
    "Al-Xorazmiy qaysi fanga asos solgan?|algebra|kimyo|botanika|geologiya|Algoritm so'zi ham uning nomidan kelgan.",
    "\"Tib qonunlari\" asarining muallifi?|Ibn Sino|Beruniy|Forobiy|Farg'oniy|Kitob Yevropada asrlar davomida darslik bo'lgan.",
    "Jaloliddin Manguberdi kimga qarshi kurashgan?|mo'g'ullarga|arablarga|yunonlarga|salibchilarga|Xorazmshohlar davlatining so'nggi hukmdori.",
    "Bobur Hindistonda qachon davlat tuzgan?|1526-yil|1370-yil|1483-yil|1601-yil|Panipat jangidagi g'alabadan keyin.",
    "Buyuk fransuz inqilobi qachon boshlangan?|1789-yil|1689-yil|1848-yil|1917-yil|Bastiliyaning olinishi bilan boshlangan.",
    "Amerikaga 1492-yilda kim yetib borgan?|Kolumb|Magellan|Vasko da Gama|Kuk|U Hindistonga yo'l izlagan edi.",
    "Birinchi jahon urushi yillari?|1914–1918|1939–1945|1904–1905|1812–1814|Ikkinchi jahon urushi 1939–1945-yillarda bo'lgan.",
    "Markaziy Osiyoda nechta davlat bor?|5|4|6|7|O'zbekiston, Qozog'iston, Qirg'iziston, Tojikiston, Turkmaniston.",
    "Yaponiya poytaxti?|Tokio|Seul|Pekin|Osaka|Seul Koreya Respublikasi poytaxti.",
    "O'zbekistondagi katta cho'l qaysi?|Qizilqum|Sahroi Kabir|Gobi|Namib|Qizilqum Amudaryo va Sirdaryo oralig'ida.",
    "Orol dengizi asosan nima sabab quridi?|daryo suvi sug'orishga olindi|zilzila bo'ldi|muz erimadi|vulqon otildi|Amudaryo va Sirdaryo suvi dengizga kam yetib borgan.",
    "Turk xoqonligi qaysi asrda tashkil topgan?|VI asr|IX asr|XII asr|III asr|Xoqonlik 552-yilda tuzilgan."
  ], [
    "Somoniylar davlatining poytaxti?|Buxoro|Xiva|Toshkent|Termiz|Ismoil Somoniy davrida Buxoro yuksalgan.",
    "BMT qachon tashkil topgan?|1945-yil|1919-yil|1939-yil|1991-yil|O'zbekiston BMTga 1992-yilda qo'shilgan.",
    "Jadidchilik harakatining asosiy g'oyasi?|ma'rifat va islohot|harbiy yurish|savdoni taqiqlash|ko'chmanchilikka qaytish|Jadidlar yangi usul maktablarini ochgan.",
    "\"Padarkush\" dramasi muallifi?|Behbudiy|Munavvarqori|Avloniy|Fitrat|Mahmudxo'ja Behbudiy jadidlar yetakchilaridan.",
    "Berlin devori qachon qulagan?|1989-yil|1961-yil|1991-yil|1975-yil|Germaniya 1990-yilda birlashdi.",
    "Amir Temur Anqara jangida kimni yenggan?|Boyazid I ni|To'xtamishni|Boburni|Shayboniyxonni|Jang 1402-yilda bo'lgan.",
    "Qo'qon xonligi qachon tugatilgan?|1876-yil|1865-yil|1920-yil|1709-yil|Rossiya imperiyasi tarkibida Farg'ona viloyati tuzilgan.",
    "Eng ko'p aholili qit'a?|Osiyo|Afrika|Yevropa|Janubiy Amerika|Dunyo aholisining yarmidan ko'pi shu yerda.",
    "Aholi zichligi nimani bildiradi?|1 km² dagi odam soni|shaharlar soni|tug'ilishlar soni|o'rtacha yoshni|Aholi soni maydonga bo'linadi.",
    "Beruniy qaysi asarida Hindistonni o'rgangan?|\"Hindiston\"|\"Zij\"|\"Al-jabr\"|\"Tib qonunlari\"|Asar 1030-yilda yozilgan.",
    "Uyg'onish davri qaysi mamlakatda boshlangan?|Italiya|Angliya|Rossiya|Ispaniya|Markazlaridan biri Florensiya edi.",
    "SSSR qachon tarqalgan?|1991-yil|1985-yil|1993-yil|1989-yil|1991-yil dekabrda rasman tugagan."
  ]]
};

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), P = a => a[R(0, a.length - 1)];
const num = (q, a, e, fix = x => x) => { const w = new Set(); let k = 0; while (w.size < 3) { const s = Math.max(1, Math.round(Math.abs(a) * .1)); const v = a + P([-1, 1]) * P([1, 2, s, s + 1, 10]) + (k++ > 40 ? k : 0); if (v !== a && !(a >= 0 && v < 0)) w.add(v); } return { q, a: String(fix(a)), w: [...w].map(x => String(fix(x))), e }; };
const gcd = (a, b) => b ? gcd(b, a % b) : a, sq = '²';
// Matematika savollari har safar yangi sonlar bilan tuziladi
const MATH = [[
  ["qo'shish", () => { const a = R(12, 79), b = R(12, 79); return num(`${a} + ${b} = ?`, a + b, `Avval o'nliklar: ${a - a % 10} + ${b - b % 10} = ${a - a % 10 + b - b % 10}, keyin birliklar: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}.`); }],
  ["ayirish", () => { const b = R(8, 49), c = R(11, 48); return num(`${b + c} − ${b} = ?`, c, `Tekshiramiz: ${c} + ${b} = ${b + c}.`); }],
  ["ko'paytirish", () => { const a = R(3, 9), b = R(3, 9); return num(`${a} × ${b} = ?`, a * b, `${a} ni ${b} marta qo'shsak, ${a * b} chiqadi.`); }],
  ["bo'lish", () => { const a = R(3, 9), b = R(3, 9); return num(`${a * b} : ${a} = ?`, b, `${a} × ${b} = ${a * b}, demak javob ${b}.`); }],
  ["masala", () => { const a = R(3, 8), b = R(4, 9), c = R(2, a * b - 5); return num(`${a} ta qutida ${b} tadan mandarin bor edi. ${c} tasi yeyildi. Nechta qoldi?`, a * b - c, `${a} × ${b} = ${a * b}, ${a * b} − ${c} = ${a * b - c}.`); }],
  ["perimetr", () => { const a = R(5, 14), b = R(2, 9); return num(`Tomonlari ${a} sm va ${b} sm bo'lgan to'g'ri to'rtburchak perimetri?`, 2 * (a + b), `(${a} + ${b}) × 2 = ${2 * (a + b)} sm.`, x => x + " sm"); }],
], [
  ["foiz", () => { const p = P([10, 20, 25, 30, 40, 50, 75]), n = R(2, 15) * 20; return num(`${n} ning ${p}% i nechaga teng?`, n * p / 100, `${n} : 100 × ${p} = ${n * p / 100}.`); }],
  ["tenglama", () => { const a = R(2, 9), x = R(2, 12), b = R(3, 30); return num(`${a}x + ${b} = ${a * x + b}. x = ?`, x, `${a}x = ${a * x}, x = ${a * x} : ${a} = ${x}.`); }],
  ["manfiy sonlar", () => { const a = R(3, 15), b = R(16, 35); return num(`${a} − ${b} = ?`, a - b, `${b} − ${a} = ${b - a}, katta son ayirilgani uchun ishora manfiy.`, x => String(x).replace("-", "−")); }],
  ["kasr", () => { const d = P([3, 4, 5, 6, 8]), n = R(1, d - 1), k = R(3, 12); return num(`${d * k} ning ${n}/${d} qismi nechaga teng?`, n * k, `${d * k} : ${d} = ${k}, ${k} × ${n} = ${n * k}.`); }],
  ["tezlik", () => { const v = R(4, 9) * 10, t = R(2, 6); return num(`Poyezd ${v} km/soat tezlikda ${t} soat yurdi. Necha km yo'l bosdi?`, v * t, `${v} × ${t} = ${v * t} km.`, x => x + " km"); }],
  ["EKUB", () => { let a, b; do { const g = P([4, 6, 8, 9, 12]); a = g * R(2, 5); b = g * R(2, 7); } while (a === b); const g = gcd(a, b); return num(`${a} va ${b} ning eng katta umumiy bo'luvchisi?`, g, `${a} = ${g} × ${a / g}, ${b} = ${g} × ${b / g}.`); }],
], [
  ["kvadrat tenglama", () => { const a = R(1, 6), b = a + R(1, 6); const f = (x, y) => `${x} va ${y}`; return { q: `x${sq} − ${a + b}x + ${a * b} = 0 tenglama ildizlari?`, a: f(a, b), w: [f(-b, -a).replace(/-/g, "−"), f(a + 1, b + 1), f(a, b + 2)], e: `Viyet teoremasi: yig'indisi ${a + b}, ko'paytmasi ${a * b}.` }; }],
  ["Pifagor", () => { const [a, b, c] = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = R(1, 2); return num(`Katetlari ${a * k} va ${b * k} bo'lgan uchburchak gipotenuzasi?`, c * k, `${a * k}${sq} + ${b * k}${sq} = ${(a * k) ** 2 + (b * k) ** 2} = ${c * k}${sq}.`); }],
  ["daraja", () => { const m = R(3, 7), n = R(2, 5), t = P([2, 3, 5]), S = x => String(x).replace(/\d/g, d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]); const a = m + n; return { q: `${t}${S(m)} · ${t}${S(n)} = ?`, a: t + S(a), w: [t + S(m * n <= a + 1 ? a + 2 : m * n), t * t + S(a), t + S(a + 1)], e: `Asos bir xil bo'lsa, ko'rsatkichlar qo'shiladi: ${m} + ${n} = ${a}.` }; }],
  ["ildiz", () => { const a = R(3, 15), b = R(2, 12); return num(`√${a * a} + √${b * b} = ?`, a + b, `√${a * a} = ${a}, √${b * b} = ${b}.`); }],
  ["chiziqli funksiya", () => { const k = R(2, 7), b = R(1, 9), x = R(2, 8); return num(`y = ${k}x − ${b}. x = ${x} bo'lsa, y = ?`, k * x - b, `${k} · ${x} − ${b} = ${k * x - b}.`); }],
  ["o'rtacha", () => { const m = R(6, 20), d = R(1, 5), e = R(1, 5); return num(`${m - d}, ${m + d + e}, ${m - e} sonlarining o'rta arifmetigi?`, m, `Yig'indi ${3 * m}, ${3 * m} : 3 = ${m}.`); }],
], [
  ["hosila", () => { const a = R(2, 6), n = R(2, 3), x = R(1, 3), v = a * n * x ** (n - 1); return num(`f(x) = ${a}x${n == 2 ? "²" : "³"}. f′(${x}) = ?`, v, `f′(x) = ${a * n}x${n == 3 ? "²" : ""}, x = ${x} da ${v}.`); }],
  ["logarifm", () => { const b = P([2, 3, 5]), n = R(2, b == 2 ? 7 : 4), s = { 2: "₂", 3: "₃", 5: "₅" }[b]; return num(`log${s} ${b ** n} = ?`, n, `${b} ning ${n}-darajasi ${b ** n} ga teng.`); }],
  ["arifmetik progressiya", () => { const a = R(1, 9), d = R(2, 7), n = R(8, 15); return num(`a₁ = ${a}, d = ${d}. a${String(n).replace(/\d/g, c => "₀₁₂₃₄₅₆₇₈₉"[c])} = ?`, a + (n - 1) * d, `${a} + ${n - 1} · ${d} = ${a + (n - 1) * d}.`); }],
  ["trigonometriya", () => { const t = P([["sin 30°", "1/2"], ["cos 60°", "1/2"], ["sin 45°", "√2/2"], ["cos 30°", "√3/2"], ["sin 60°", "√3/2"], ["tg 45°", "1"], ["sin 90°", "1"], ["cos 90°", "0"]]); return { q: `${t[0]} = ?`, a: t[1], w: ["1/2", "√2/2", "√3/2", "1", "0"].filter(x => x != t[1]).sort(() => Math.random() - .5).slice(0, 3), e: `Jadval qiymati: ${t[0]} = ${t[1]}.` }; }],
  ["kombinatorika", () => { const n = R(4, 9); return num(`${n} o'quvchidan 2 kishilik navbatchi guruhini necha usulda tanlash mumkin?`, n * (n - 1) / 2, `C = ${n} · ${n - 1} : 2 = ${n * (n - 1) / 2}.`); }],
  ["ko'rsatkichli tenglama", () => { const b = P([2, 3]), k = R(1, 3), x = R(2, 4); return num(`${b}ˣ⁺${"¹²³"[k - 1]} = ${b ** (x + k)}. x = ?`, x, `${b ** (x + k)} = ${b} ning ${x + k}-darajasi, x + ${k} = ${x + k}.`); }],
]];

export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
export const rnd = R;
export const poolIds = (band, subs) => subs.flatMap(s => (s == "mat" ? MATH[band] : Q[s][band]).map((_, i) => `${s}:${band}:${i}`));
export function question(id) {
  const [s, b, i] = id.split(":"); let o;
  if (s == "mat") o = MATH[b][i][1](); else { const p = Q[s][b][i].split("|"); o = { q: p[0], a: p[1], w: p.slice(2, 5), e: p[5] }; }
  return { id, s, q: o.q, a: o.a, e: o.e, o: shuffle([o.a, ...o.w]) };
}
export const quick = band => { const t = [[0, 1, 2, 3], [0, 1, 2, 3], [2, 3, 4], [0, 1, 2, 3]][band]; return MATH[band][P(t)][1](); };
export const COUNT = Object.values(Q).flat(2).length;
export const bank = () => ({ Q, MATH });

// So'z vagonlari: [so'z, ta'rif]; darajalar bo'yicha
export const WORDS = [
  [["qalam", "Yozish uchun kerak"], ["daraxt", "Ildizi, tanasi va barglari bor"], ["bahor", "Navro'z keladigan fasl"], ["maktab", "Dars o'tiladigan joy"], ["quyosh", "Kunduzi osmonda porlaydi"], ["shaftoli", "Tukli shirin meva"], ["qo'zichoq", "Qo'yning bolasi"], ["kapalak", "Rangli qanotli hasharot"], ["choynak", "Choy damlanadigan idish"], ["yulduz", "Kechasi osmonda ko'rinadi"], ["muzqaymoq", "Sovuq shirinlik"], ["laylak", "Uzun oyoqli qush"]],
  [["bo'lak", "Butunning bir qismi"], ["karvon", "Savdogarlarning uzun safi"], ["minora", "Baland va ingichka inshoot"], ["hujayra", "Tirik organizm birligi"], ["ekvator", "Yerni ikki yarimsharga bo'ladi"], ["vulqon", "Lava otadigan tog'"], ["sayyora", "Yulduz atrofida aylanadi"], ["tarozi", "Massani o'lchaydi"], ["daryo", "Tabiiy oqar suv"], ["kasr", "Surat va maxrajdan iborat"], ["sifat", "Belgi bildiruvchi so'z turkumi"], ["orol", "Atrofi suv bilan o'ralgan quruqlik"]],
  [["molekula", "Atomlardan tuzilgan zarra"], ["tezlanish", "Tezlikning o'zgarish jadalligi"], ["gipotenuza", "To'g'ri burchak qarshisidagi tomon"], ["xonlik", "Xon boshqaradigan davlat"], ["qofiya", "Misra oxiridagi ohangdoshlik"], ["iqlim", "Ob-havoning ko'p yillik rejimi"], ["funksiya", "Har bir x ga bitta y mos keladi"], ["ravishdosh", "Fe'lning -ib, -gach shakli"], ["bosim", "Yuzaga ta'sir etuvchi kuch miqdori"], ["inqilob", "Tuzumning keskin o'zgarishi"], ["elektron", "Manfiy zaryadli zarra"], ["yarimorol", "Uch tomoni suv bilan o'ralgan quruqlik"]],
  [["logarifm", "Daraja ko'rsatkichini topish amali"], ["xromosoma", "DNK joylashgan tuzilma"], ["katalizator", "Reaksiyani tezlashtiradi"], ["suverenitet", "Davlatning mustaqil hokimiyati"], ["tashbeh", "O'xshatish san'ati"], ["integral", "Boshlang'ich funksiya bilan bog'liq amal"], ["jadidlar", "Yangi usul maktablarini ochganlar"], ["induksiya", "O'zgaruvchan maydon tok hosil qiladi"], ["demografiya", "Aholini o'rganuvchi fan"], ["ehtimol", "Hodisa ro'y berish o'lchovi"], ["izotop", "Neytronlar soni bilan farq qiladi"], ["g'azal", "Matla' va maqta'li she'r"]]
];
export const letters = w => w.match(/[og]'|sh|ch|ng(?=$|[^aeiou])|./g);

export const PAIRS = [
  [["cat", "mushuk"], ["snow", "qor"], ["book", "kitob"], ["6 × 7", "42"], ["8 × 8", "64"], ["water", "suv"], ["9 × 3", "27"], ["friend", "do'st"], ["1 metr", "100 sm"], ["1 soat", "60 daqiqa"]],
  [["Fransiya", "Parij"], ["Yaponiya", "Tokio"], ["Turkiya", "Anqara"], ["Misr", "Qohira"], ["1/4", "25%"], ["1/2", "50%"], ["went", "go"], ["saw", "see"], ["H₂O", "suv"], ["12²", "144"]],
  [["Fe", "temir"], ["Au", "oltin"], ["nyuton", "kuch"], ["joul", "ish"], ["amper", "tok kuchi"], ["15²", "225"], ["Ibn Sino", "tibbiyot"], ["Xorazmiy", "algebra"], ["taken", "take"], ["known", "know"]],
  [["sin 30°", "1/2"], ["log₂ 8", "3"], ["(x²)′", "2x"], ["CH₄", "metan"], ["1402", "Anqara jangi"], ["1945", "BMT"], ["Behbudiy", "Padarkush"], ["reliable", "ishonchli"], ["volt", "kuchlanish"], ["NaOH", "ishqor"]]
];

export const ORDERS = [
  [["Kichikdan kattaga", ["17", "28", "35", "71", "82"]], ["Hafta kunlari", ["dushanba", "seshanba", "chorshanba", "payshanba", "juma"]], ["Yengildan og'irga", ["chumoli", "sichqon", "mushuk", "ot", "fil"]], ["Sonlar ingliz tilida, kichikdan", ["one", "two", "three", "four", "five"]], ["Yil oylari", ["yanvar", "fevral", "mart", "aprel", "may"]], ["O'simlik o'sishi", ["urug'", "nihol", "poya", "gul", "meva"]]],
  [["Kichikdan kattaga", ["−7", "−2", "0", "1/2", "3"]], ["Quyoshdan uzoqlashish tartibi", ["Merkuriy", "Venera", "Yer", "Mars", "Yupiter"]], ["Qadimdan hozirgacha", ["Avesto", "Spitamen", "Amir Temur", "Bobur", "Mustaqillik"]], ["Qisqadan uzunga", ["millimetr", "santimetr", "detsimetr", "metr", "kilometr"]], ["Hujayradan organizmgacha", ["hujayra", "to'qima", "a'zo", "a'zolar tizimi", "organizm"]], ["Kichikdan kattaga", ["10%", "1/4", "0,4", "1/2", "90%"]]],
  [["Tarixiy ketma-ketlik", ["Turk xoqonligi", "Somoniylar", "Mo'g'ul bosqini", "Amir Temur", "Shayboniylar"]], ["Kichikdan kattaga", ["√4", "√9", "√10", "2²", "2³"]], ["Atom raqami bo'yicha", ["vodorod", "geliy", "uglerod", "azot", "kislorod"]], ["Tezligi sekindan", ["piyoda", "velosiped", "avtomobil", "samolyot", "yorug'lik"]], ["Jahon tarixi", ["1492", "1789", "1914", "1939", "1945"]]],
  [["XX asr voqealari", ["Birinchi jahon urushi", "Ikkinchi jahon urushi", "BMT tuzilishi", "Berlin devori qulashi", "O'zbekiston mustaqilligi"]], ["Kichikdan kattaga", ["log₂ 2", "log₂ 8", "√16", "5", "2³"]], ["Biologik tuzilish tartibi", ["molekula", "organoid", "hujayra", "to'qima", "organ"]], ["Alkanlar, uglerod soni bo'yicha", ["metan", "etan", "propan", "butan", "pentan"]], ["To'lqin uzunligi, qisqadan", ["gamma", "rentgen", "ultrabinafsha", "ko'rinadigan nur", "radioto'lqin"]]]
];

export const CREDITS = [
 [
  "Andijon",
  "Museum, Andijan Jame Mosque Complex, Uzbekistan.jpg",
  "Petar Milošević",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Namangan",
  "64-Namangan Xalqaro gullar festivali (005).jpg",
  "Komilkhuja",
  "CC0",
  "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
 ],
 [
  "Farg'ona",
  "Khudayar Khan Palace, Kokand, Uzbekistan (Дворец Худояр-хана, Коканд, Узбекистан).jpg",
  "Petar Milošević",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Chimyon",
  "Chimgan Peak in Winter.JPG",
  "Jabez",
  "Public domain",
  ""
 ],
 [
  "Toshkent",
  "HSA 9442.jpg",
  "Murodbek Yusupov",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Sirdaryo (Qozog'istondagi qismi)",
  "Syr Darya.jpg",
  "Petar Milošević",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ],
 [
  "Jizzax",
  "Zaamin National Park, Uzbekistan.jpg",
  "Mirzozominiy",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Samarqand",
  "Registan square Samarkand.jpg",
  "Ekrem Canli",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ],
 [
  "Shahrisabz",
  "Shakhrisabz Aksarai.jpg",
  "Ymblanter",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Termiz",
  "Археологический комплекс Фаязтепа. Реконструированный купол над буддисткой ступой.jpg",
  "26D",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Buxoro",
  "Bukhara by Pouria Afkhami aka pixoos 01.jpg",
  "Pouria Afkhami (Pixoos)",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Navoiy",
  "Rabati Malik caravanserai 03.jpg",
  "Bernard Gagnon",
  "CC0",
  "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
 ],
 [
  "Xiva",
  "Kalta Minor, early morning, Khiva (4933934135).jpg",
  "Fulvio Spada",
  "CC BY-SA 2.0",
  "https://creativecommons.org/licenses/by-sa/2.0"
 ],
 [
  "Mo'ynoq",
  "Aral Sea Moynaq Karakalpakstan Uzbekistan September 2025 Ph Khusen Rustamov- 12.jpg",
  "Khusen Rustamov (Koshkinhome)",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Afrosiyob poyezdi",
  "OTY Afrosiyob Jizzax - Gallaorol.jpg",
  "Kabelleger",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "Chorvoq qishda",
  "Вид с Малого Чимгана на Чарвак.jpg",
  "Галиев Ярослав",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ]
];
