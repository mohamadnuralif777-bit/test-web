"""Seed data for Quran Hub: categories and learning materials (materi)."""

CATEGORIES = [
    {
        "id": "tafsir",
        "label": "Tafsir Al-Qur'an",
        "label_arabic": "تَفْسِيرُ الْقُرْآن",
        "label_en": "Quranic Exegesis",
        "description": "Memahami makna dan hikmah di balik ayat-ayat suci Al-Qur'an.",
        "icon": "book-open",
    },
    {
        "id": "hadits",
        "label": "Hadits",
        "label_arabic": "الْحَدِيث",
        "label_en": "Hadith",
        "description": "Perkataan, perbuatan, dan persetujuan Rasulullah ﷺ.",
        "icon": "scroll-text",
    },
    {
        "id": "sirah",
        "label": "Sirah Nabawiyyah",
        "label_arabic": "السِّيرَةُ النَّبَوِيَّة",
        "label_en": "Prophetic Biography",
        "description": "Menelusuri perjalanan hidup Nabi Muhammad ﷺ.",
        "icon": "compass",
    },
    {
        "id": "fiqih",
        "label": "Fiqih",
        "label_arabic": "الْفِقْه",
        "label_en": "Jurisprudence",
        "description": "Hukum-hukum praktis ibadah dan muamalah sehari-hari.",
        "icon": "scale",
    },
    {
        "id": "kisah-nabi",
        "label": "Kisah Nabi",
        "label_arabic": "قِصَصُ الْأَنْبِيَاء",
        "label_en": "Prophet Stories",
        "description": "Pelajaran dari kisah para nabi dan rasul terdahulu.",
        "icon": "sparkles",
    },
    {
        "id": "akhlak",
        "label": "Akhlak",
        "label_arabic": "الْأَخْلَاق",
        "label_en": "Ethics",
        "description": "Membangun budi pekerti dan adab seorang muslim.",
        "icon": "heart-handshake",
    },
]


def _content(intro_arabic, paragraphs):
    return paragraphs


MATERIALS = [
    {
        "id": "tafsir-al-zalzalah",
        "category": "tafsir",
        "title": "Tafsir Surah Al-Zalzalah",
        "title_arabic": "تَفْسِيرُ سُورَةِ الزَّلْزَلَةِ",
        "excerpt": "Pernahkah kamu mikir, saat sendirian dan ngelakuin sesuatu yang tersembunyi — siapa sih yang sebenarnya merekam? Bukan CCTV, bukan HP-mu. Surah Al-Zalzalah menjawab: bahkan bumi yang kamu pijak kelak akan bicara!",
        "level": "Pemula",
        "duration": 15,
        "content_html": """
<h2>Pengantar Surah</h2>
<p>Surah Al-Zalzalah adalah surah ke-99 dalam Al-Qur'an, terdiri dari 8 ayat dan tergolong surah Madaniyah. Namanya diambil dari kata <em>az-zalzalah</em> yang berarti "kegoncangan", merujuk pada guncangan dahsyat bumi di hari kiamat.</p>
<blockquote class="verse">إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا<br/><span>"Apabila bumi diguncangkan dengan guncangan yang dahsyat."</span></blockquote>

<h2>Bumi yang Bersaksi</h2>
<p>Ayat-ayat awal menggambarkan momen ketika bumi memuntahkan segala isinya. Manusia akan bertanya-tanya, "Apa yang terjadi padanya?" Pada hari itu, bumi menceritakan beritanya — setiap perbuatan yang dilakukan di atasnya menjadi kesaksian.</p>
<p>Ini adalah pengingat keras: tidak ada yang benar-benar tersembunyi. Tempat yang kita pijak hari ini akan menjadi saksi atas amal kita kelak.</p>

<h2>Timbangan Sekecil Zarrah</h2>
<p>Puncak surah ini terletak pada dua ayat penutup yang sangat masyhur:</p>
<blockquote class="verse">فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ<br/><span>"Barangsiapa mengerjakan kebaikan sebesar zarrah, niscaya dia akan melihat (balasan)nya."</span></blockquote>
<p>Tidak ada kebaikan yang terlalu kecil untuk diabaikan, dan tidak ada keburukan yang terlalu remeh untuk dilupakan. Allah Maha Adil dalam perhitungan-Nya.</p>

<h2>Pelajaran untuk Kita</h2>
<ul>
<li>Senantiasa merasa diawasi oleh Allah (muraqabah) dalam setiap keadaan.</li>
<li>Tidak meremehkan amal kebaikan sekecil apapun.</li>
<li>Menjauhi dosa kecil, karena ia tetap tercatat dan dipertanggungjawabkan.</li>
</ul>
""",
    },
    {
        "id": "pengantar-ilmu-hadits",
        "category": "hadits",
        "title": "Pengantar Ilmu Hadits",
        "title_arabic": "مُقَدِّمَةٌ فِي عِلْمِ الْحَدِيثِ",
        "excerpt": "Bayangin Al-Qur'an itu peta besar — luas, mendalam, penuh prinsip. Tapi siapa yang nunjukin cara mempraktikkannya sehari-hari? Jawabannya: Hadits — perkataan, perbuatan, dan persetujuan Rasulullah ﷺ.",
        "level": "Pemula",
        "duration": 15,
        "content_html": """
<h2>Apa Itu Hadits?</h2>
<p>Hadits secara bahasa berarti "perkataan" atau "berita". Secara istilah, hadits adalah segala sesuatu yang disandarkan kepada Nabi Muhammad ﷺ, baik berupa perkataan (qauli), perbuatan (fi'li), maupun persetujuan (taqriri).</p>

<h2>Kedudukan Hadits dalam Islam</h2>
<p>Hadits merupakan sumber hukum kedua setelah Al-Qur'an. Ia berfungsi menjelaskan ayat yang masih global, membatasi yang umum, dan menetapkan hukum yang tidak disebutkan secara eksplisit dalam Al-Qur'an.</p>
<blockquote class="verse">وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا<br/><span>"Apa yang diberikan Rasul kepadamu maka terimalah, dan apa yang dilarangnya bagimu maka tinggalkanlah." (QS Al-Hasyr: 7)</span></blockquote>

<h2>Struktur Sebuah Hadits</h2>
<p>Setiap hadits terdiri dari dua bagian utama:</p>
<ul>
<li><strong>Sanad</strong> — rantai perawi yang menyampaikan hadits dari satu generasi ke generasi berikutnya.</li>
<li><strong>Matan</strong> — isi atau teks hadits itu sendiri.</li>
</ul>

<h2>Klasifikasi Hadits</h2>
<p>Berdasarkan kualitasnya, hadits terbagi menjadi:</p>
<ul>
<li><strong>Shahih</strong> — sanadnya bersambung, perawinya adil dan kuat hafalannya.</li>
<li><strong>Hasan</strong> — hampir seperti shahih namun ada perawi yang hafalannya kurang sempurna.</li>
<li><strong>Dha'if</strong> — lemah karena ada cacat pada sanad atau matan.</li>
</ul>

<h2>Mengapa Kita Mempelajarinya?</h2>
<p>Dengan memahami ilmu hadits, kita dapat membedakan ajaran yang benar-benar bersumber dari Nabi ﷺ dengan yang dipalsukan. Inilah benteng yang menjaga kemurnian agama.</p>
""",
    },
    {
        "id": "kewajiban-terhadap-quran",
        "category": "akhlak",
        "title": "Kewajiban Seseorang Terhadap Al-Qur'an",
        "title_arabic": "وَاجِبَاتُ الْإِنْسَانِ نَحْوَ الْقُرْآنِ الْكَرِيمِ",
        "excerpt": "Al-Qur'an bukan sekadar kitab yang berdebu di rak. Ia adalah pedoman hidup setiap muslim. Dan terhadap pedoman seagung itu, kita punya kewajiban berlapis yang naik tingkat demi tingkat.",
        "level": "Pemula",
        "duration": 15,
        "content_html": """
<h2>Meyakini dan Mengimani</h2>
<p>Kewajiban pertama dan paling mendasar adalah meyakini bahwa Al-Qur'an adalah kalam Allah yang diturunkan kepada Nabi Muhammad ﷺ, terjaga keasliannya, dan menjadi mukjizat terbesar sepanjang masa.</p>

<h2>Membaca dengan Tartil</h2>
<p>Setelah meyakini, kita diperintahkan membacanya dengan baik dan benar (tartil), memperhatikan tajwid dan makhraj huruf.</p>
<blockquote class="verse">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا<br/><span>"Dan bacalah Al-Qur'an itu dengan perlahan-lahan." (QS Al-Muzzammil: 4)</span></blockquote>

<h2>Mentadabburi Maknanya</h2>
<p>Membaca tanpa memahami ibarat menikmati sampul tanpa membuka isi. Tadabbur — merenungi makna — adalah ruh dari interaksi kita dengan Al-Qur'an.</p>

<h2>Mengamalkan Isinya</h2>
<p>Puncak dari semua kewajiban adalah mengamalkan apa yang dipahami. Aisyah radhiyallahu 'anha menggambarkan akhlak Nabi ﷺ sebagai "Al-Qur'an yang berjalan".</p>

<h2>Mendakwahkan kepada Orang Lain</h2>
<p>Kebaikan yang kita peroleh dari Al-Qur'an semestinya dibagikan. Mengajarkan satu ayat kepada orang lain adalah amal jariyah yang pahalanya terus mengalir.</p>
""",
    },
    {
        "id": "adab-terhadap-guru",
        "category": "akhlak",
        "title": "Adab Terhadap Guru",
        "title_arabic": "الْآدَابُ مَعَ الْمُعَلِّمِ",
        "excerpt": "Bayangin kamu lagi cari harta karun di hutan luas. Petanya ada — tapi tanpa kompas, kamu cuma muter-muter. Dalam dunia menuntut ilmu, guru adalah peta dan adab adalah kompasnya.",
        "level": "Pemula",
        "duration": 15,
        "content_html": """
<h2>Kedudukan Mulia Seorang Guru</h2>
<p>Dalam tradisi Islam, guru memiliki kedudukan yang sangat tinggi. Mereka adalah pewaris para nabi, yang mewariskan ilmu — warisan paling berharga.</p>

<h2>Memuliakan dan Menghormati</h2>
<p>Imam Asy-Syafi'i berkata, "Aku membalik lembaran kitab di hadapan guruku dengan sangat pelan, karena segan, agar beliau tidak mendengar suaranya." Begitulah adab para ulama terdahulu kepada gurunya.</p>

<h2>Mendengarkan dengan Seksama</h2>
<p>Ketika guru menjelaskan, seorang murid hendaknya diam, menyimak, dan tidak memotong pembicaraan. Sikap ini mencerminkan kerendahan hati seorang pencari ilmu.</p>

<h2>Tidak Merasa Lebih Pintar</h2>
<p>Kesombongan adalah penghalang terbesar dalam menuntut ilmu. Seorang murid yang merasa cukup tahu akan menutup pintu keberkahan dari gurunya.</p>

<h2>Mendoakan Guru</h2>
<p>Wujud syukur seorang murid adalah mendoakan kebaikan bagi gurunya, baik selama hidup maupun setelah wafat. Inilah ikatan yang tak pernah putus antara ilmu dan keberkahan.</p>
""",
    },
    {
        "id": "tafsir-al-alaq",
        "category": "tafsir",
        "title": "Tafsir Surah Al-Alaq",
        "title_arabic": "تَفْسِيرُ سُورَةِ الْعَلَقِ",
        "excerpt": "Bayangin kamu lagi sendirian di sebuah gua sempit di puncak gunung. Tiba-tiba muncul sosok yang meluk kamu erat sambil bilang satu kata: \u201cIqra!\u201d — \u201cBacalah!\u201d.",
        "level": "Pemula",
        "duration": 15,
        "content_html": """
<h2>Wahyu Pertama di Gua Hira</h2>
<p>Surah Al-Alaq memuat lima ayat pertama yang diturunkan kepada Nabi Muhammad ﷺ di Gua Hira melalui Malaikat Jibril. Inilah titik awal kenabian.</p>
<blockquote class="verse">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ<br/><span>"Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan."</span></blockquote>

<h2>Perintah Membaca</h2>
<p>Perintah pertama dalam Islam bukanlah shalat atau puasa, melainkan "Bacalah!". Ini menegaskan betapa pentingnya ilmu dan literasi dalam membangun peradaban.</p>

<h2>Asal Penciptaan Manusia</h2>
<p>Allah mengingatkan bahwa manusia diciptakan dari 'alaq — segumpal darah yang menggantung. Sebuah pengingat akan kerendahan asal-usul kita di hadapan keagungan Sang Pencipta.</p>

<h2>Allah Mengajar dengan Pena</h2>
<p>Ayat ini memuliakan ilmu dan alat tulis sebagai sarana transmisi pengetahuan antar generasi.</p>
<blockquote class="verse">الَّذِي عَلَّمَ بِالْقَلَمِ<br/><span>"Yang mengajar (manusia) dengan pena."</span></blockquote>

<h2>Bahaya Sifat Sombong</h2>
<p>Bagian akhir surah memperingatkan manusia yang melampaui batas karena merasa serba cukup. Ilmu sejati seharusnya melahirkan kerendahan hati, bukan kesombongan.</p>
""",
    },
    {
        "id": "tafsir-ad-duha",
        "category": "tafsir",
        "title": "Tafsir Surah Ad-Duha",
        "title_arabic": "تَفْسِيرُ سُورَةِ الضُّحَى",
        "excerpt": "Surah ke-93 yang terdiri dari 11 ayat. Inilah surat pelipur lara — diturunkan Allah untuk menghibur Nabi ﷺ yang sedang sedih, bagai cahaya matahari dhuha setelah malam panjang.",
        "level": "Pemula",
        "duration": 15,
        "content_html": """
<h2>Latar Belakang Turunnya</h2>
<p>Surah Ad-Duha turun ketika wahyu sempat terhenti beberapa waktu. Orang-orang musyrik mengejek bahwa Tuhan telah meninggalkan Nabi ﷺ. Allah pun menurunkan surah ini sebagai penghibur.</p>

<h2>Sumpah dengan Waktu Dhuha</h2>
<blockquote class="verse">وَالضُّحَىٰ ۝ وَاللَّيْلِ إِذَا سَجَىٰ<br/><span>"Demi waktu dhuha, dan demi malam apabila telah sunyi."</span></blockquote>
<p>Allah bersumpah dengan dua waktu yang penuh makna: terang dan gelap, sebagai isyarat bahwa kesulitan pasti diikuti kemudahan.</p>

<h2>Janji yang Menenangkan</h2>
<blockquote class="verse">مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ<br/><span>"Tuhanmu tiada meninggalkan kamu dan tiada (pula) benci kepadamu."</span></blockquote>

<h2>Mengingat Nikmat Masa Lalu</h2>
<p>Allah mengingatkan Nabi ﷺ akan nikmat-nikmat yang telah Dia berikan: dari yatim lalu dilindungi, dari kebingungan lalu diberi petunjuk, dari kekurangan lalu dicukupkan.</p>

<h2>Perintah Berbuat Baik</h2>
<p>Sebagai bentuk syukur, surah ini ditutup dengan perintah menyantuni anak yatim, tidak menghardik peminta-minta, dan menyebut-nyebut nikmat Allah.</p>
""",
    },
    {
        "id": "hijrah-ke-madinah",
        "category": "sirah",
        "title": "Hijrah ke Madinah",
        "title_arabic": "الْهِجْرَةُ إِلَى الْمَدِينَةِ",
        "excerpt": "Sebuah perjalanan yang mengubah sejarah dunia. Bukan sekadar berpindah tempat, hijrah adalah titik balik peradaban Islam dari penindasan menuju kemenangan.",
        "level": "Menengah",
        "duration": 20,
        "content_html": """
<h2>Tekanan di Makkah</h2>
<p>Setelah lebih dari satu dekade berdakwah di Makkah, kaum muslimin menghadapi penindasan yang semakin keras. Allah pun memberi izin untuk berhijrah ke Yatsrib (kelak bernama Madinah).</p>

<h2>Strategi yang Matang</h2>
<p>Hijrah Nabi ﷺ bukan tindakan gegabah. Beliau merencanakannya dengan teliti — menunjuk Ali bin Abi Thalib untuk tidur di pembaringannya, dan memilih jalur selatan yang tidak terduga.</p>

<h2>Persaudaraan Muhajirin & Anshar</h2>
<p>Di Madinah, Nabi ﷺ mempersaudarakan kaum Muhajirin (pendatang dari Makkah) dengan kaum Anshar (penduduk Madinah). Inilah teladan solidaritas sosial yang luar biasa.</p>

<h2>Piagam Madinah</h2>
<p>Nabi ﷺ menyusun Piagam Madinah, sebuah konstitusi yang mengatur kehidupan berdampingan antara muslim, Yahudi, dan suku-suku lain dalam satu masyarakat yang adil.</p>

<h2>Pelajaran Hijrah</h2>
<ul>
<li>Perencanaan dan tawakkal berjalan beriringan.</li>
<li>Persaudaraan iman melampaui ikatan darah dan suku.</li>
<li>Hijrah hakiki adalah berpindah dari keburukan menuju kebaikan.</li>
</ul>
""",
    },
    {
        "id": "fiqih-thaharah",
        "category": "fiqih",
        "title": "Thaharah: Bersuci dalam Islam",
        "title_arabic": "الطَّهَارَةُ فِي الْإِسْلَامِ",
        "excerpt": "Sebelum menghadap Allah dalam shalat, ada gerbang yang harus dilewati: kesucian. Thaharah bukan sekadar bersih fisik, tapi juga kesiapan jiwa untuk beribadah.",
        "level": "Pemula",
        "duration": 18,
        "content_html": """
<h2>Pengertian Thaharah</h2>
<p>Thaharah berarti bersuci dari hadas dan najis. Ia merupakan syarat sah berbagai ibadah, terutama shalat.</p>
<blockquote class="verse">إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ<br/><span>"Sesungguhnya Allah menyukai orang-orang yang bertaubat dan menyukai orang-orang yang menyucikan diri." (QS Al-Baqarah: 222)</span></blockquote>

<h2>Macam-Macam Air</h2>
<p>Para ulama membagi air menjadi beberapa jenis: air mutlak (suci dan menyucikan), air musta'mal, dan air yang terkena najis. Memahami jenis air penting untuk keabsahan bersuci.</p>

<h2>Wudhu</h2>
<p>Wudhu adalah cara bersuci dari hadas kecil. Rukunnya meliputi membasuh wajah, kedua tangan hingga siku, mengusap kepala, dan membasuh kedua kaki hingga mata kaki.</p>

<h2>Mandi Wajib (Ghusl)</h2>
<p>Mandi wajib dilakukan untuk menghilangkan hadas besar, seperti setelah junub. Caranya dengan meratakan air ke seluruh tubuh disertai niat.</p>

<h2>Tayammum</h2>
<p>Ketika air tidak tersedia atau membahayakan, Islam memberi keringanan berupa tayammum menggunakan debu yang suci — bukti bahwa agama ini tidak menyulitkan.</p>
""",
    },
]
