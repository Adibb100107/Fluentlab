/* FluentLab Extra Data — 8 Foundation Units, Extra Orig-Unit Qs, TO BE Poster, Listening Gym, Games, Roleplays, Quests */
const FOUNDATION_UNITS = [
  {
    "id": "f1",
    "stepLabel": "0A",
    "cefr": "A0",
    "stage": "Fondasi Pemula",
    "title": "Alfabet A–Z, Bunyi & Cara Baca Santai",
    "xp": 25,
    "coins": 15,
    "desc": "Kenali bunyi huruf A–Z dalam bahasa Inggris dengan ejaan Indonesia dan audio pelan sebelum masuk kata.",
    "lessonTitle": "Langkah 0A: Kenalan dengan Bunyi Huruf",
    "lessonIntro": "Tenang, nggak usah buru-buru ke grammar! Cukup klik tombol speaker untuk dengar cara baca huruf yang paling sering tertukar (A, E, I, G, J, H, W, Y). Pakai tombol 0.7x di atas kalau mau lebih pelan.",
    "lessonCards": [
      {
        "en": "A — Apple",
        "sub": "A dibaca: ei",
        "note": "Bukan 'a' seperti di Indo. Contoh kata: Apple (ep-el)."
      },
      {
        "en": "E — Eat",
        "sub": "E dibaca: i",
        "note": "Sering tertukar sama I! Contoh kata: Eat (it = makan)."
      },
      {
        "en": "I — I am",
        "sub": "I dibaca: ai",
        "note": "Artinya juga 'Saya'! Selalu huruf besar."
      },
      {
        "en": "G — Go",
        "sub": "G dibaca: ji",
        "note": "Mirip 'ji' tapi lembut. Contoh: Go (pergi)."
      },
      {
        "en": "J — Jump",
        "sub": "J dibaca: jei",
        "note": "Contoh: Jump (jamp = lompat)."
      },
      {
        "en": "H — Hello",
        "sub": "H dibaca: eich",
        "note": "Contoh: Hello (he-lo)."
      },
      {
        "en": "W — Water",
        "sub": "W dibaca: dabel-yu",
        "note": "Secara harfiah 'dobel U'. Contoh: Water (wo-ter = air)."
      },
      {
        "en": "Y — Yellow",
        "sub": "Y dibaca: wai",
        "note": "Contoh: Yes (yes), You (yu), Yellow (ye-lo)."
      }
    ],
    "questions": [
      {
        "type": "choice",
        "label": "Bunyi Huruf",
        "prompt": "Huruf 'E' dalam alfabet bahasa Inggris dibaca seperti...",
        "options": [
          "e",
          "i",
          "ai",
          "ei"
        ],
        "answer": "i",
        "note": "A = ei, E = i, I = ai. Tiga huruf vokal ini paling sering bikin bingung di awal!"
      },
      {
        "type": "choice",
        "label": "Bunyi Huruf",
        "prompt": "Huruf 'I' dibaca seperti apa?",
        "options": [
          "i",
          "ai",
          "ei",
          "o"
        ],
        "answer": "ai",
        "note": "Makanya kata 'I' (saya) juga dibaca 'ai'!"
      },
      {
        "type": "listen",
        "label": "Listening Huruf",
        "prompt": "Dengarkan kata ini lalu pilih huruf depannya:",
        "audio": "Apple",
        "options": [
          "A",
          "E",
          "I",
          "O"
        ],
        "answer": "A",
        "note": "Apple (apel) diawali huruf A."
      },
      {
        "type": "listen",
        "label": "Listening Huruf",
        "prompt": "Dengarkan kata ini lalu pilih huruf depannya:",
        "audio": "Water",
        "options": [
          "V",
          "W",
          "Y",
          "M"
        ],
        "answer": "W",
        "note": "Water (air) diawali huruf W."
      },
      {
        "type": "listen",
        "label": "Listening Kata",
        "prompt": "Dengarkan lalu pilih kata yang diucapkan:",
        "audio": "Yellow",
        "options": [
          "Hello",
          "Yellow",
          "Pillow",
          "Follow"
        ],
        "answer": "Yellow",
        "note": "Yellow = kuning (dibaca ye-lo)."
      },
      {
        "type": "dictation",
        "label": "Dikte Audio",
        "prompt": "Dengarkan lalu ketik kata bahasa Inggris yang kamu dengar:",
        "audio": "Hello",
        "answer": "hello",
        "hint": "h _ _ _ o (sapaan halo)",
        "note": "Hello = halo!"
      },
      {
        "type": "choice",
        "label": "Bunyi Huruf",
        "prompt": "Huruf 'W' dibaca...",
        "options": [
          "we",
          "dabel-yu",
          "wa",
          "vi"
        ],
        "answer": "dabel-yu",
        "note": "W secara harfiah berarti 'double U' (dabel-yu)."
      },
      {
        "type": "dictation",
        "label": "Dikte Audio",
        "prompt": "Dengarkan lalu ketik kata ini:",
        "audio": "Apple",
        "answer": "apple",
        "hint": "a _ _ _ e (buah apel)",
        "note": "Apple = apel."
      }
    ]
  },
  {
    "id": "f2",
    "stepLabel": "0B",
    "cefr": "A0",
    "stage": "Fondasi Pemula",
    "title": "Sapaan, Perkenalan & Kata Ajaib",
    "xp": 30,
    "coins": 15,
    "desc": "Kalimat pendek harian yang langsung bisa dipakai ngobrol sopan dari hari pertama.",
    "lessonTitle": "Langkah 0B: Sapaan Super Penting",
    "lessonIntro": "Kamu nggak butuh grammar rumit untuk terdengar ramah dan sopan. Klik tiap kartu untuk dengar pengucapan & ulangi pelan-pelan!",
    "lessonCards": [
      {
        "en": "Hello! / Hi!",
        "sub": "Halo! / Hai!",
        "note": "Dipakai kapan saja, santai maupun sopan."
      },
      {
        "en": "Good morning",
        "sub": "Selamat pagi",
        "note": "Dibaca: gud mor-ning. Sore: Good afternoon."
      },
      {
        "en": "Good evening / Good night",
        "sub": "Selamat malam",
        "note": "Evening untuk menyapa, Night untuk pamit tidur."
      },
      {
        "en": "How are you?",
        "sub": "Apa kabar?",
        "note": "Jawab santai: I'm good, thanks!"
      },
      {
        "en": "Thank you very much",
        "sub": "Terima kasih banyak",
        "note": "Versi santai: Thanks! Jawaban: You're welcome."
      },
      {
        "en": "Sorry / Excuse me",
        "sub": "Maaf / Permisi",
        "note": "Sorry = minta maaf. Excuse me = permisi lewat/tanya."
      },
      {
        "en": "Please",
        "sub": "Tolong / Silakan",
        "note": "Kata ajaib supaya permintaan terdengar sopan."
      },
      {
        "en": "See you later!",
        "sub": "Sampai jumpa nanti!",
        "note": "Bisa juga: See you tomorrow! (sampai besok)."
      }
    ],
    "questions": [
      {
        "type": "choice",
        "label": "Arti Cepat",
        "prompt": "Apa arti dari 'Excuse me'?",
        "options": [
          "Terima kasih",
          "Permisi",
          "Sampai jumpa",
          "Selamat tidur"
        ],
        "answer": "Permisi",
        "note": "Pakai 'Excuse me' saat mau lewat atau menyapa orang asing dengan sopan."
      },
      {
        "type": "listen",
        "label": "Listening Sapaan",
        "prompt": "Dengarkan lalu pilih artinya:",
        "audio": "Good morning, how are you?",
        "options": [
          "Selamat pagi, apa kabar?",
          "Selamat malam, mau makan?",
          "Maaf, saya telat",
          "Terima kasih banyak"
        ],
        "answer": "Selamat pagi, apa kabar?",
        "note": "Good morning = selamat pagi, how are you? = apa kabar?"
      },
      {
        "type": "listen",
        "label": "Listening Respon",
        "prompt": "Dengarkan ucapan ini, apa balasan yang paling cocok?",
        "audio": "Thank you very much!",
        "options": [
          "You're welcome!",
          "Good night!",
          "I am sorry.",
          "Excuse me."
        ],
        "answer": "You're welcome!",
        "note": "Kalau ada yang bilang Thank you, jawab: You're welcome! (sama-sama)."
      },
      {
        "type": "listen",
        "label": "Listening Pamit",
        "prompt": "Dengarkan lalu pilih terjemahannya:",
        "audio": "See you tomorrow!",
        "options": [
          "Sampai jumpa besok!",
          "Selamat pagi teman!",
          "Apa kabar hari ini?",
          "Tolong bantu saya"
        ],
        "answer": "Sampai jumpa besok!",
        "note": "Tomorrow = besok."
      },
      {
        "type": "build",
        "label": "Susun Frasa",
        "prompt": "Susun: 'Terima kasih banyak'",
        "words": [
          "Thank",
          "you",
          "very",
          "much",
          "sorry"
        ],
        "answer": "Thank you very much",
        "note": "Thank you very much = Terima kasih banyak."
      },
      {
        "type": "build",
        "label": "Susun Sapaan",
        "prompt": "Susun: 'Selamat pagi, apa kabar?'",
        "words": [
          "Good",
          "morning",
          "how",
          "are",
          "you",
          "night"
        ],
        "answer": "Good morning how are you",
        "note": "Sapaan pembuka yang paling ramah!"
      },
      {
        "type": "dictation",
        "label": "Dikte Audio",
        "prompt": "Dengarkan lalu ketik kata ajaib ini:",
        "audio": "Please",
        "answer": "please",
        "hint": "p _ _ _ _ e (tolong)",
        "note": "Please = tolong / silakan."
      },
      {
        "type": "typing",
        "label": "Ketik Singkat",
        "prompt": "Bagaimana menulis 'Maaf' dalam bahasa Inggris?",
        "answer": "sorry",
        "hint": "s _ r _ y",
        "note": "Sorry = maaf."
      }
    ]
  },
  {
    "id": "f3",
    "stepLabel": "0C",
    "cefr": "A0",
    "stage": "Fondasi Pemula",
    "title": "Angka 1–20, Hari & Warna Dasar",
    "xp": 30,
    "coins": 15,
    "desc": "Kosakata wajib harian: berhitung 1–20, nama hari, dan warna sebelum merangkai kalimat.",
    "lessonTitle": "Langkah 0C: Angka, Hari & Warna",
    "lessonIntro": "Klik tiap kartu buat dengar bunyinya! Perhatikan 'Wednesday' (huruf 'd' tidak dibaca) dan 'Eight' (dibaca eit).",
    "lessonCards": [
      {
        "en": "One, Two, Three, Four, Five",
        "sub": "1, 2, 3, 4, 5",
        "note": "wan, tu, tri, for, faiv"
      },
      {
        "en": "Six, Seven, Eight, Nine, Ten",
        "sub": "6, 7, 8, 9, 10",
        "note": "siks, se-ven, eit, nain, ten"
      },
      {
        "en": "Eleven, Twelve, Fifteen, Twenty",
        "sub": "11, 12, 15, 20",
        "note": "i-le-ven, twelv, fif-tin, twen-ti"
      },
      {
        "en": "Monday, Tuesday, Wednesday",
        "sub": "Senin, Selasa, Rabu",
        "note": "Wednesday dibaca: wenz-dei."
      },
      {
        "en": "Thursday, Friday",
        "sub": "Kamis, Jumat",
        "note": "Thursday (terz-dei), Friday (frai-dei)."
      },
      {
        "en": "Saturday, Sunday",
        "sub": "Sabtu, Minggu",
        "note": "Akhir pekan = Weekend."
      },
      {
        "en": "Red, Blue, Green, Yellow",
        "sub": "Merah, Biru, Hijau, Kuning",
        "note": "Blue (blu), Green (grin), Yellow (ye-lo)."
      },
      {
        "en": "Black, White, Orange, Pink",
        "sub": "Hitam, Putih, Oranye, Merah Muda",
        "note": "White dibaca: wait."
      }
    ],
    "questions": [
      {
        "type": "choice",
        "label": "Hari",
        "prompt": "Hari 'Senin' dalam bahasa Inggris adalah...",
        "options": [
          "Sunday",
          "Monday",
          "Friday",
          "Tuesday"
        ],
        "answer": "Monday",
        "note": "Monday = Senin, Sunday = Minggu."
      },
      {
        "type": "listen",
        "label": "Listening Angka",
        "prompt": "Dengarkan angka yang diucapkan:",
        "audio": "Seven",
        "options": [
          "5 (Five)",
          "6 (Six)",
          "7 (Seven)",
          "8 (Eight)"
        ],
        "answer": "7 (Seven)",
        "note": "Seven = tujuh (7)."
      },
      {
        "type": "listen",
        "label": "Listening Angka",
        "prompt": "Dengarkan angka belasan ini:",
        "audio": "Twelve",
        "options": [
          "11 (Eleven)",
          "12 (Twelve)",
          "15 (Fifteen)",
          "20 (Twenty)"
        ],
        "answer": "12 (Twelve)",
        "note": "Twelve = dua belas (12)."
      },
      {
        "type": "listen",
        "label": "Listening Hari",
        "prompt": "Dengarkan nama hari ini:",
        "audio": "Wednesday",
        "options": [
          "Selasa (Tuesday)",
          "Rabu (Wednesday)",
          "Kamis (Thursday)",
          "Jumat (Friday)"
        ],
        "answer": "Rabu (Wednesday)",
        "note": "Wednesday dibaca 'wenz-dei' — huruf d diam!"
      },
      {
        "type": "listen",
        "label": "Listening Warna",
        "prompt": "Dengarkan nama warna yang disebut:",
        "audio": "Green",
        "options": [
          "Merah (Red)",
          "Biru (Blue)",
          "Hijau (Green)",
          "Kuning (Yellow)"
        ],
        "answer": "Hijau (Green)",
        "note": "Green = hijau."
      },
      {
        "type": "dictation",
        "label": "Dikte Angka",
        "prompt": "Dengarkan lalu ketik nama angka ini:",
        "audio": "Eight",
        "answer": "eight",
        "hint": "e _ _ _ t (angka 8)",
        "note": "Eight = 8 (dibaca: eit)."
      },
      {
        "type": "choice",
        "label": "Warna",
        "prompt": "Apa bahasa Inggris dari warna 'Biru'?",
        "options": [
          "Green",
          "Blue",
          "Yellow",
          "Black"
        ],
        "answer": "Blue",
        "note": "Blue = biru, Green = hijau."
      },
      {
        "type": "typing",
        "label": "Tulis Angka",
        "prompt": "Tulis angka '10' dalam bahasa Inggris:",
        "answer": "ten",
        "hint": "t _ n",
        "note": "10 = ten."
      }
    ]
  },
  {
    "id": "f4",
    "stepLabel": "0D",
    "cefr": "A0",
    "stage": "Fondasi Pemula",
    "title": "Pronouns (Kata Ganti) & Keluarga",
    "xp": 35,
    "coins": 20,
    "desc": "Kenali 7 subjek utama (I, You, We, They, He, She, It) & anggota keluarga — kunci sebelum masuk TO BE!",
    "lessonTitle": "Langkah 0D: 7 Pemain Utama Kalimat",
    "lessonIntro": "Hampir semua kalimat bahasa Inggris dibuka oleh 1 dari 7 kata ganti ini. Hafalin santai bareng kosakata keluarga!",
    "lessonCards": [
      {
        "en": "I",
        "sub": "Saya / Aku",
        "note": "Selalu ditulis huruf kapital (I)."
      },
      {
        "en": "You",
        "sub": "Kamu / Kalian",
        "note": "Satu orang maupun banyak orang."
      },
      {
        "en": "We",
        "sub": "Kami / Kita",
        "note": "Kamu + orang lain."
      },
      {
        "en": "They",
        "sub": "Mereka",
        "note": "Orang, hewan, atau benda lebih dari satu."
      },
      {
        "en": "He — Father / Brother",
        "sub": "Dia (laki-laki)",
        "note": "Contoh: Dika, ayah (father), saudara laki-laki (brother) → He."
      },
      {
        "en": "She — Mother / Sister",
        "sub": "Dia (perempuan)",
        "note": "Contoh: Sari, ibu (mother), saudari (sister) → She."
      },
      {
        "en": "It — Cat / Book / Day",
        "sub": "Itu / Dia (benda/hewan/hari)",
        "note": "Contoh: seekor kucing, buku, hari Senin → It."
      }
    ],
    "questions": [
      {
        "type": "choice",
        "label": "Pronoun",
        "prompt": "Kata ganti untuk 'Dika' (laki-laki, 1 orang) adalah...",
        "options": [
          "She",
          "He",
          "They",
          "It"
        ],
        "answer": "He",
        "note": "Laki-laki tunggal pakai 'He'."
      },
      {
        "type": "choice",
        "label": "Pronoun",
        "prompt": "Jika membicarakan 'seekor kucing' atau 'sebuah buku', gunakan...",
        "options": [
          "He",
          "She",
          "It",
          "We"
        ],
        "answer": "It",
        "note": "Benda, hewan tunggal, hari & cuaca pakai 'It'."
      },
      {
        "type": "listen",
        "label": "Listening Keluarga",
        "prompt": "Dengarkan lalu pilih artinya:",
        "audio": "She is my sister",
        "options": [
          "Dia saudara perempuanku",
          "Dia saudara laki-lakiku",
          "Dia ibuku",
          "Mereka temanku"
        ],
        "answer": "Dia saudara perempuanku",
        "note": "Sister = saudara perempuan → She."
      },
      {
        "type": "listen",
        "label": "Listening Pronoun",
        "prompt": "Dengarkan kalimat pendek ini:",
        "audio": "They are my family",
        "options": [
          "Mereka keluargaku",
          "Kami keluargaku",
          "Dia keluargaku",
          "Saya sendiri"
        ],
        "answer": "Mereka keluargaku",
        "note": "They = mereka, family = keluarga."
      },
      {
        "type": "dictation",
        "label": "Dikte Keluarga",
        "prompt": "Dengarkan lalu ketik kata keluarga ini:",
        "audio": "Mother",
        "answer": "mother",
        "hint": "m _ _ _ _ r (ibu)",
        "note": "Mother = ibu."
      },
      {
        "type": "choice",
        "label": "Pronoun",
        "prompt": "Apa arti dari 'They'?",
        "options": [
          "Kami",
          "Kamu",
          "Mereka",
          "Dia perempuan"
        ],
        "answer": "Mereka",
        "note": "They = mereka (jamak), We = kami/kita."
      },
      {
        "type": "build",
        "label": "Susun Kalimat",
        "prompt": "Susun: 'Dia (lk) ayah saya'",
        "words": [
          "He",
          "is",
          "my",
          "father",
          "She"
        ],
        "answer": "He is my father",
        "note": "Father (ayah) laki-laki → He."
      },
      {
        "type": "typing",
        "label": "Ketik Pronoun",
        "prompt": "Kata ganti untuk 'Dia (perempuan)' adalah...",
        "answer": "she",
        "hint": "s _ e",
        "note": "She = dia perempuan."
      }
    ]
  },
  {
    "id": "f5",
    "stepLabel": "0E",
    "cefr": "A1",
    "stage": "Fondasi Pemula",
    "title": "Kelas TO BE: Am, Is, Are, Was, Were",
    "xp": 50,
    "coins": 35,
    "desc": "Materi inti dari poster @laiss.yah! Pahami pasangan subjek, pola (+)(-)(?), catatan penting, & jawaban singkat.",
    "lessonTitle": "Langkah 0E: Kunci Bahasa Inggris Ada di TO BE!",
    "lessonIntro": "TO BE adalah kata kerja bantu untuk menyatakan identitas, keadaan, keberadaan, pekerjaan, waktu, dan lokasi. Mau lihat poster full 7 bagian? Klik tab Poster Lab!",
    "lessonCards": [
      {
        "en": "I am a student.",
        "sub": "AM → khusus I (sekarang)",
        "note": "Singkatan: I'm. Lampau: I was."
      },
      {
        "en": "She is from Indonesia.",
        "sub": "IS → He, She, It, nama tunggal",
        "note": "Singkatan: He's / She's / It's. Lampau: was."
      },
      {
        "en": "They are my friends.",
        "sub": "ARE → You, We, They, nama jamak",
        "note": "Singkatan: You're / We're / They're. Lampau: were."
      },
      {
        "en": "I was happy yesterday.",
        "sub": "WAS → I, He, She, It (lampau)",
        "note": "Dipakai untuk kemarin / tadi malam."
      },
      {
        "en": "We were at the mall.",
        "sub": "WERE → You, We, They (lampau)",
        "note": "Pasangan jamak waktu lampau."
      },
      {
        "en": "They are not late.",
        "sub": "Pola Negatif (−)",
        "note": "Tinggal tambah 'not' setelah TO BE."
      },
      {
        "en": "Are you ready? — Yes, I am.",
        "sub": "Pola (?) & Short Answer",
        "note": "TO BE pindah ke depan subjek!"
      },
      {
        "en": "I am a student. (✓)",
        "sub": "Jangan: I am. (✗)",
        "note": "TO BE tidak pernah berdiri sendiri; ikuti kata benda/sifat/frasa."
      }
    ],
    "questions": [
      {
        "type": "choice",
        "label": "TO BE Present",
        "prompt": "Lengkapi: 'She ____ happy today.'",
        "options": [
          "am",
          "is",
          "are",
          "were"
        ],
        "answer": "is",
        "note": "He / She / It / nama tunggal → IS (sekarang)."
      },
      {
        "type": "choice",
        "label": "TO BE Past",
        "prompt": "Lengkapi: 'We ____ at the mall yesterday.'",
        "options": [
          "am",
          "is",
          "was",
          "were"
        ],
        "answer": "were",
        "note": "Yesterday = lampau. You / We / They → WERE."
      },
      {
        "type": "listen",
        "label": "Listening TO BE",
        "prompt": "Dengarkan kalimat lampau ini lalu pilih artinya:",
        "audio": "I was at home last night",
        "options": [
          "Saya di rumah tadi malam",
          "Saya di sekolah hari ini",
          "Kami di mall kemarin",
          "Mereka lelah setelah perjalanan"
        ],
        "answer": "Saya di rumah tadi malam",
        "note": "I was at home last night = Saya di rumah tadi malam."
      },
      {
        "type": "listen",
        "label": "Listening TO BE",
        "prompt": "Dengarkan pertanyaan & pilih short answer yang benar:",
        "audio": "Is she coming?",
        "options": [
          "Yes, she is.",
          "Yes, she are.",
          "Yes, she am.",
          "Yes, she were."
        ],
        "answer": "Yes, she is.",
        "note": "Pertanyaan 'Is she...?' dijawab 'Yes, she is.' / 'No, she is not.'"
      },
      {
        "type": "dictation",
        "label": "Dikte TO BE",
        "prompt": "Dengarkan lalu ketik kalimat pendek ini (tanpa titik):",
        "audio": "He is a doctor",
        "answer": "he is a doctor",
        "hint": "He __ a d_____",
        "note": "TO BE untuk menyatakan pekerjaan: He is a doctor."
      },
      {
        "type": "choice",
        "label": "TO BE Negatif",
        "prompt": "Bentuk negatif yang benar dari 'They are late.' adalah...",
        "options": [
          "They not are late.",
          "They are not late.",
          "They is not late.",
          "Not they are late."
        ],
        "answer": "They are not late.",
        "note": "Pola (−): S + TO BE + NOT + Pelengkap."
      },
      {
        "type": "build",
        "label": "Pola Tanya (?)",
        "prompt": "Susun kalimat tanya: 'Apakah kamu siap?'",
        "words": [
          "Are",
          "you",
          "ready?",
          "Is",
          "am"
        ],
        "answer": "Are you ready?",
        "note": "Pola (?): TO BE + S + Pelengkap?"
      },
      {
        "type": "choice",
        "label": "Catatan Penting",
        "prompt": "Manakah kalimat TO BE yang BENAR (tidak berdiri sendiri)?",
        "options": [
          "I am.",
          "I am a student.",
          "He is.",
          "They are."
        ],
        "answer": "I am a student.",
        "note": "TO BE tidak boleh berdiri sendiri sebagai kata kerja utama; harus diikuti noun/adjective/frasa."
      },
      {
        "type": "typing",
        "label": "TO BE Past",
        "prompt": "Lengkapi: 'They ____ tired after the trip.' (lampau)",
        "answer": "were",
        "hint": "w _ _ e (pasangan 'they' lampau)",
        "note": "They + waktu lampau → WERE."
      }
    ]
  },
  {
    "id": "f6",
    "stepLabel": "0F",
    "cefr": "A1",
    "stage": "Fondasi Pemula",
    "title": "Kata Benda (a/an), Kata Sifat & Kalimat Mini",
    "xp": 40,
    "coins": 25,
    "desc": "Gabungkan TO BE dengan kata benda (a/an) & kata sifat untuk merangkai kalimat utuh pertama!",
    "lessonTitle": "Langkah 0F: Merangkai Kalimat Pertamamu",
    "lessonIntro": "Gunakan 'a' sebelum bunyi konsonan & 'an' sebelum bunyi vokal (a, i, u, e, o). Di bahasa Inggris, kata sifat ditaruh SEBELUM kata benda!",
    "lessonCards": [
      {
        "en": "a book / a student / a doctor",
        "sub": "'a' → sebelum bunyi konsonan",
        "note": "a = sebuah / seorang."
      },
      {
        "en": "an apple / an idea / an orange",
        "sub": "'an' → sebelum bunyi vokal",
        "note": "Supaya enak diucapkan: an apple."
      },
      {
        "en": "He is very smart.",
        "sub": "TO BE + Kata Sifat (Adjective)",
        "note": "smart = pintar, kind = baik hati."
      },
      {
        "en": "They are tired after the trip.",
        "sub": "Jamak + Adjective",
        "note": "tired = lelah, hungry = lapar, thirsty = haus."
      },
      {
        "en": "It is Monday today.",
        "sub": "Menyatakan hari/tanggal",
        "note": "Selalu pakai 'It is'."
      },
      {
        "en": "We are a happy family.",
        "sub": "Sifat di depan benda",
        "note": "happy family (keluarga bahagia), bukan family happy!"
      }
    ],
    "questions": [
      {
        "type": "choice",
        "label": "A / An",
        "prompt": "Lengkapi: 'I eat ____ apple every morning.'",
        "options": [
          "a",
          "an",
          "am",
          "is"
        ],
        "answer": "an",
        "note": "Apple berawal bunyi vokal 'a', jadi gunakan 'an'."
      },
      {
        "type": "choice",
        "label": "A / An",
        "prompt": "Lengkapi: 'She is ____ kind teacher.'",
        "options": [
          "a",
          "an",
          "are",
          "were"
        ],
        "answer": "a",
        "note": "'kind' berawal bunyi konsonan 'k', jadi pakai 'a'."
      },
      {
        "type": "build",
        "label": "Susun Kalimat Mini",
        "prompt": "Susun: 'Kami adalah keluarga yang bahagia'",
        "words": [
          "We",
          "are",
          "a",
          "happy",
          "family",
          "is"
        ],
        "answer": "We are a happy family",
        "note": "Kata sifat (happy) diletakkan sebelum benda (family)."
      },
      {
        "type": "listen",
        "label": "Listening Kalimat",
        "prompt": "Dengarkan lalu pilih terjemahannya:",
        "audio": "He is very smart",
        "options": [
          "Dia sangat pintar",
          "Dia sangat lelah",
          "Kami sangat lapar",
          "Mereka di sekolah"
        ],
        "answer": "Dia sangat pintar",
        "note": "He is very smart = Dia sangat pintar."
      },
      {
        "type": "listen",
        "label": "Listening Perasaan",
        "prompt": "Dengarkan lalu pilih arti kata sifatnya:",
        "audio": "They are hungry and tired",
        "options": [
          "Mereka lapar dan lelah",
          "Mereka senang dan pintar",
          "Kami sibuk dan ramah",
          "Dia sedih dan takut"
        ],
        "answer": "Mereka lapar dan lelah",
        "note": "Hungry = lapar, tired = lelah."
      },
      {
        "type": "dictation",
        "label": "Dikte Audio",
        "prompt": "Dengarkan lalu ketik kalimat ini:",
        "audio": "She is kind",
        "answer": "she is kind",
        "hint": "She __ k _ _ d",
        "note": "She is kind = Dia baik hati."
      },
      {
        "type": "typing",
        "label": "Lengkapi TO BE",
        "prompt": "Lengkapi: 'It ____ Monday today.' (sekarang)",
        "answer": "is",
        "hint": "Pasangan 'It' present",
        "note": "It selalu berpasangan dengan 'is' untuk waktu sekarang."
      }
    ]
  },
  {
    "id": "f7",
    "stepLabel": "0G",
    "cefr": "A1",
    "stage": "Fondasi Pemula",
    "title": "Tempat, Benda Sekitar & In / On / At",
    "xp": 40,
    "coins": 25,
    "desc": "Sebutkan lokasi & posisi benda sehari-hari (di rumah, di sekolah, di atas meja) dengan santai.",
    "lessonTitle": "Langkah 0G: Di Mana? (In / On / At)",
    "lessonIntro": "Cuma 3 kata kecil ini yang paling sering muncul waktu nyebut tempat & posisi benda!",
    "lessonCards": [
      {
        "en": "IN — in the room / in Indonesia",
        "sub": "Di dalam / kota / negara",
        "note": "Untuk ruang tertutup atau wilayah besar."
      },
      {
        "en": "ON — on the table / on Monday",
        "sub": "Di atas permukaan / hari",
        "note": "Menempel di permukaan benda atau nama hari."
      },
      {
        "en": "AT — at home / at school / at 7 AM",
        "sub": "Di titik lokasi / jam",
        "note": "Tempat spesifik: at home, at school, at the mall."
      },
      {
        "en": "here / there",
        "sub": "di sini / di sana",
        "note": "Contoh: They are here. (Mereka di sini.)"
      },
      {
        "en": "The book is on the table.",
        "sub": "Buku ada di atas meja",
        "note": "Gabung benda + TO BE + on + tempat."
      },
      {
        "en": "We are at school.",
        "sub": "Kami berada di sekolah",
        "note": "Sama persis seperti contoh di poster TO BE!"
      }
    ],
    "questions": [
      {
        "type": "choice",
        "label": "Preposisi",
        "prompt": "Lengkapi: 'The book is ____ the table.' (di atas meja)",
        "options": [
          "in",
          "on",
          "at",
          "to"
        ],
        "answer": "on",
        "note": "Menempel di atas permukaan meja → ON."
      },
      {
        "type": "choice",
        "label": "Preposisi",
        "prompt": "Lengkapi: 'She lives ____ Indonesia.' (di dalam negara)",
        "options": [
          "in",
          "on",
          "at",
          "under"
        ],
        "answer": "in",
        "note": "Nama negara/kota memakai IN."
      },
      {
        "type": "listen",
        "label": "Listening Lokasi",
        "prompt": "Dengarkan lalu pilih lokasi yang disebut:",
        "audio": "We were at the mall yesterday",
        "options": [
          "Di rumah",
          "Di sekolah",
          "Di mall",
          "Di taman"
        ],
        "answer": "Di mall",
        "note": "At the mall = di mall."
      },
      {
        "type": "listen",
        "label": "Listening Posisi",
        "prompt": "Dengarkan kalimat ini:",
        "audio": "My phone is on the chair",
        "options": [
          "HP-ku di atas kursi",
          "HP-ku di dalam tas",
          "HP-ku di bawah meja",
          "HP-ku di rumah"
        ],
        "answer": "HP-ku di atas kursi",
        "note": "On the chair = di atas kursi."
      },
      {
        "type": "build",
        "label": "Susun Lokasi",
        "prompt": "Susun: 'Mereka berada di sini'",
        "words": [
          "They",
          "are",
          "here",
          "there",
          "is"
        ],
        "answer": "They are here",
        "note": "Here = di sini, there = di sana."
      },
      {
        "type": "dictation",
        "label": "Dikte Lokasi",
        "prompt": "Dengarkan lalu ketik kalimat pendek ini:",
        "audio": "We are at school",
        "answer": "we are at school",
        "hint": "We are __ s _ _ _ _ l",
        "note": "At school = di sekolah."
      },
      {
        "type": "typing",
        "label": "Preposisi",
        "prompt": "Lengkapi: 'I am ____ home.' (di rumah)",
        "answer": "at",
        "hint": "a _",
        "note": "Pasangan wajib untuk home/school: AT home, AT school."
      }
    ]
  },
  {
    "id": "f8",
    "stepLabel": "0H",
    "cefr": "A1",
    "stage": "Fondasi Pemula",
    "title": "Latihan Dengar & Mini Cerita (Jembatan ke A1)",
    "xp": 45,
    "coins": 30,
    "desc": "Ujian santai berbasis Listening & percakapan pendek sebelum melompat ke Unit 1 (V1–V2–V3)!",
    "lessonTitle": "Langkah 0H: Siap Dengar Kalimat Utuh!",
    "lessonIntro": "Selamat! Kamu sudah paham huruf, sapaan, angka, pronouns, TO BE, sifat, dan lokasi. Sekarang latihan menangkap kalimat harian lewat telinga sebelum masuk kata kerja V1–V2–V3!",
    "lessonCards": [
      {
        "en": "Hi, my name is Dika. I am from Jakarta.",
        "sub": "Perkenalan utuh",
        "note": "Perhatikan nama + kota asal."
      },
      {
        "en": "Today is Sunday, and I am very happy.",
        "sub": "Hari & perasaan",
        "note": "Gabungan hari + kata sifat."
      },
      {
        "en": "Yesterday I was tired, but today I am ready.",
        "sub": "Kontras lampau vs sekarang",
        "note": "Yesterday → was, today → am!"
      },
      {
        "en": "I like coffee and I drink water every day.",
        "sub": "Hobi & kebiasaan",
        "note": "Ini jembatan langsung menuju Unit 1 (Verb)!"
      }
    ],
    "questions": [
      {
        "type": "listen",
        "label": "Listening Cerita",
        "prompt": "Dengarkan perkenalan ini: Dari mana asal Dika?",
        "audio": "Hi, my name is Dika. I am from Jakarta and I am a student.",
        "options": [
          "Bandung",
          "Jakarta",
          "Surabaya",
          "Bali"
        ],
        "answer": "Jakarta",
        "note": "I am from Jakarta = Saya berasal dari Jakarta."
      },
      {
        "type": "listen",
        "label": "Listening Kontras",
        "prompt": "Dengarkan lalu pilih pernyataan yang benar:",
        "audio": "Yesterday I was tired, but today I am ready.",
        "options": [
          "Kemarin lelah, hari ini siap",
          "Kemarin senang, hari ini sedih",
          "Hari ini lelah, besok tidur",
          "Kemarin di mall, hari ini di rumah"
        ],
        "answer": "Kemarin lelah, hari ini siap",
        "note": "Was tired (kemarin lelah) vs am ready (hari ini siap)."
      },
      {
        "type": "listen",
        "label": "Listening Waktu",
        "prompt": "Dengarkan kalimat ini: Kapan mereka bertemu?",
        "audio": "We are happy because it is Friday today.",
        "options": [
          "Senin",
          "Rabu",
          "Jumat",
          "Minggu"
        ],
        "answer": "Jumat",
        "note": "Friday = Jumat."
      },
      {
        "type": "dictation",
        "label": "Dikte Mini",
        "prompt": "Dengarkan lalu ketik kalimat ini:",
        "audio": "I am ready today",
        "answer": "i am ready today",
        "hint": "I am r _ _ _ y today",
        "note": "I am ready today = Saya siap hari ini."
      },
      {
        "type": "dictation",
        "label": "Dikte Mini",
        "prompt": "Dengarkan lalu ketik kalimat ini:",
        "audio": "They are my friends",
        "answer": "they are my friends",
        "hint": "They are my f _ _ _ _ _ s",
        "note": "Friends (jamak) memakai 'are'."
      },
      {
        "type": "build",
        "label": "Susun Kalimat",
        "prompt": "Susun: 'Apakah dia saudarimu?'",
        "words": [
          "Is",
          "she",
          "your",
          "sister?",
          "are",
          "he"
        ],
        "answer": "Is she your sister?",
        "note": "Pola tanya: Is + she + your sister?"
      },
      {
        "type": "choice",
        "label": "Cek Pemahaman",
        "prompt": "Dalam kalimat 'I drink coffee every morning', kata kerjanya (verb) adalah...",
        "options": [
          "I",
          "drink",
          "coffee",
          "morning"
        ],
        "answer": "drink",
        "note": "Drink = minum (kata kerja aksi). Nah, sekarang kamu siap banget masuk Unit 1 V1–V2–V3!"
      }
    ]
  }
];

const ORIG_UNIT_LESSONS = {
  "1": {
    "lessonTitle": "Pemanasan Unit 1: Kenalan dengan V1, V2, V3",
    "lessonIntro": "Sekarang kita naik pelan ke kata kerja aksi! V1 = sekarang/rutin, V2 = sudah lewat/lampau, V3 = sudah selesai (setelah have/has).",
    "lessonCards": [
      {
        "en": "go / went / gone",
        "sub": "pergi",
        "note": "I go every day. / Yesterday I went. / I have gone."
      },
      {
        "en": "eat / ate / eaten",
        "sub": "makan",
        "note": "Eat (it) → Ate (eit) → Eaten (i-ten)."
      },
      {
        "en": "see / saw / seen",
        "sub": "melihat",
        "note": "I see you. / I saw her yesterday. / I have seen it."
      },
      {
        "en": "come / came / come",
        "sub": "datang",
        "note": "V1 dan V3-nya sama persis!"
      }
    ]
  },
  "2": {
    "lessonTitle": "Pemanasan Unit 2: Rutinitas Pagi & Kata Kerja",
    "lessonIntro": "Dengarkan contoh kalimat harian ini pelan-pelan sebelum latihan Listening & Verb 2!",
    "lessonCards": [
      {
        "en": "wake / woke / woken",
        "sub": "bangun tidur",
        "note": "She woke up early today."
      },
      {
        "en": "drink / drank / drunk",
        "sub": "minum",
        "note": "I drink coffee every morning."
      },
      {
        "en": "sleep / slept / slept",
        "sub": "tidur",
        "note": "V2 dan V3-nya sama: slept."
      }
    ]
  },
  "3": {
    "lessonTitle": "Pemanasan Unit 3: Irregular Verbs Populer",
    "lessonIntro": "Kata kerja tidak beraturan ini tidak pakai '-ed' — hafalin bunyinya lewat audio!",
    "lessonCards": [
      {
        "en": "take / took / taken",
        "sub": "mengambil / membawa",
        "note": "Beda tipis bunyi V2 'took' dan V3 'taken'."
      },
      {
        "en": "give / gave / given",
        "sub": "memberikan",
        "note": "She has given the book."
      },
      {
        "en": "buy / bought / bought",
        "sub": "membeli",
        "note": "Bought dibaca 'bot' (gh diam!)."
      }
    ]
  },
  "4": {
    "lessonTitle": "Pemanasan Unit 4: Cerita Masa Lalu",
    "lessonIntro": "Untuk kalimat positif lampau pakai V2. Untuk tanya pakai 'Did + V1' (kembali ke bentuk dasar!).",
    "lessonCards": [
      {
        "en": "We met at the station.",
        "sub": "meet → met (bertemu)",
        "note": "Kalimat positif → V2."
      },
      {
        "en": "Did you send the email?",
        "sub": "Did + V1 (send)",
        "note": "Jangan bilang 'Did you sent'!"
      },
      {
        "en": "write / wrote / written",
        "sub": "menulis",
        "note": "Wrote (rout) — huruf w diam."
      }
    ]
  },
  "5": {
    "lessonTitle": "Pemanasan Unit 5: Present Perfect (have/has + V3)",
    "lessonIntro": "Gunakan 'have/has + V3' untuk menyatakan pengalaman atau hasil yang masih terasa sekarang.",
    "lessonCards": [
      {
        "en": "I have eaten.",
        "sub": "I/You/We/They → have + V3",
        "note": "Artinya: Saya sudah makan."
      },
      {
        "en": "She has chosen.",
        "sub": "He/She/It → has + V3",
        "note": "choose → chose → chosen."
      },
      {
        "en": "We have understood.",
        "sub": "understand → understood",
        "note": "V2 dan V3 sama!"
      }
    ]
  },
  "6": {
    "lessonTitle": "Pemanasan Unit 6: Diskusi & Opini Santai",
    "lessonIntro": "Frasa natural ini bikin obrolan bahasa Inggrismu terdengar lebih luwes.",
    "lessonCards": [
      {
        "en": "I couldn't agree more.",
        "sub": "Setuju banget!",
        "note": "Artinya 100% sepakat."
      },
      {
        "en": "decide / decided / decided",
        "sub": "memutuskan",
        "note": "Regular verb: cukup tambah -d."
      },
      {
        "en": "What do you think?",
        "sub": "Menurut kamu gimana?",
        "note": "Membuka diskusi."
      }
    ]
  },
  "7": {
    "lessonTitle": "Pemanasan Unit 7: Bahasa Kerja & Proyek",
    "lessonIntro": "Kosakata praktis buat email, rapat singkat, dan deadline kantor.",
    "lessonCards": [
      {
        "en": "deliver / delivered / delivered",
        "sub": "mengirimkan / menyelesaikan",
        "note": "We delivered the report on time."
      },
      {
        "en": "achieve / achieved / achieved",
        "sub": "mencapai",
        "note": "Achieve our target."
      },
      {
        "en": "Let us schedule a quick sync.",
        "sub": "Ayo jadwalkan diskusi singkat",
        "note": "Sync = rapat singkat."
      }
    ]
  },
  "8": {
    "lessonTitle": "Pemanasan Unit 8: Negosiasi & Solusi",
    "lessonIntro": "Cara sopan menyampaikan masalah, prioritas, dan adaptasi tim.",
    "lessonCards": [
      {
        "en": "resolve / resolved / resolved",
        "sub": "menyelesaikan masalah",
        "note": "We resolved the issue quickly."
      },
      {
        "en": "adapt / adapted / adapted",
        "sub": "beradaptasi",
        "note": "The team adapted very well."
      },
      {
        "en": "prioritize",
        "sub": "memprioritaskan",
        "note": "We need to prioritize key tasks."
      }
    ]
  },
  "9": {
    "lessonTitle": "Pemanasan Unit 9: Advanced Verbs C1",
    "lessonIntro": "Kata kerja keren untuk tulisan formal, presentasi, dan akademik.",
    "lessonCards": [
      {
        "en": "overcome / overcame / overcome",
        "sub": "mengatasi rintangan",
        "note": "Mirip pola come/came/come!"
      },
      {
        "en": "undertake / undertook / undertaken",
        "sub": "menjalankan tugas besar",
        "note": "Mirip pola take/took/taken!"
      },
      {
        "en": "streamline",
        "sub": "menyederhanakan alur",
        "note": "Membuat proses lebih efisien."
      }
    ]
  },
  "10": {
    "lessonTitle": "Pemanasan Unit 10: Nuansa Native & Analisis",
    "lessonIntro": "Tahap puncak! Latih telinga & pemahaman kosakata analisis tingkat tinggi.",
    "lessonCards": [
      {
        "en": "substantiate",
        "sub": "membuktikan dengan data",
        "note": "The findings substantiated our idea."
      },
      {
        "en": "foster",
        "sub": "menumbuhkan / membina",
        "note": "Clear communication fosters trust."
      },
      {
        "en": "synthesize",
        "sub": "memadukan ide",
        "note": "Menggabungkan info jadi satu kesimpulan."
      }
    ]
  }
};

const EXTRA_UNIT_QUESTIONS = {
  "1": [
    {
      "type": "listen",
      "label": "Listening V2",
      "prompt": "Dengarkan kalimat lampau ini lalu pilih artinya:",
      "audio": "Yesterday I went to the store",
      "options": [
        "Kemarin saya pergi ke toko",
        "Besok saya pergi ke toko",
        "Saya makan di rumah",
        "Dia melihat buku itu"
      ],
      "answer": "Kemarin saya pergi ke toko",
      "note": "Went = Verb 2 dari go (pergi)."
    },
    {
      "type": "listen",
      "label": "Listening V3",
      "prompt": "Dengarkan lalu pilih bentuk Verb yang dipakai:",
      "audio": "She has seen that movie twice",
      "options": [
        "V1 (see)",
        "V2 (saw)",
        "V3 (seen)",
        "V-ing (seeing)"
      ],
      "answer": "V3 (seen)",
      "note": "Setelah 'has', selalu gunakan V3 (seen)."
    },
    {
      "type": "dictation",
      "label": "Dikte V2",
      "prompt": "Dengarkan lalu ketik kalimat pendek ini:",
      "audio": "I ate breakfast early",
      "answer": "i ate breakfast early",
      "hint": "I _ _ _ breakfast early",
      "note": "Ate = Verb 2 dari eat."
    },
    {
      "type": "choice",
      "label": "V1–V2–V3",
      "prompt": "Manakah urutan V1 → V2 → V3 yang BENAR?",
      "options": [
        "go → gone → went",
        "go → went → gone",
        "eat → eaten → ate",
        "see → seen → saw"
      ],
      "answer": "go → went → gone",
      "note": "go (V1) → went (V2) → gone (V3)."
    },
    {
      "type": "typing",
      "label": "Verb 2",
      "prompt": "Bentuk Verb 2 dari 'come' adalah...",
      "answer": "came",
      "hint": "come → c _ _ e → come",
      "note": "come → came → come."
    }
  ],
  "2": [
    {
      "type": "listen",
      "label": "Listening Pagi",
      "prompt": "Dengarkan lalu pilih aktivitasnya:",
      "audio": "He drank two glasses of water",
      "options": [
        "Dia minum dua gelas air",
        "Dia tidur dua jam",
        "Dia bangun jam dua",
        "Dia membeli dua kopi"
      ],
      "answer": "Dia minum dua gelas air",
      "note": "Drank = Verb 2 dari drink."
    },
    {
      "type": "listen",
      "label": "Listening Rutin",
      "prompt": "Dengarkan kalimat rutinitas ini:",
      "audio": "I usually sleep at ten every night",
      "options": [
        "Saya biasanya tidur jam 10 tiap malam",
        "Saya bangun jam 10 pagi",
        "Saya makan siang jam 1",
        "Dia membaca buku di pagi hari"
      ],
      "answer": "Saya biasanya tidur jam 10 tiap malam",
      "note": "Usually = biasanya, every night = tiap malam."
    },
    {
      "type": "dictation",
      "label": "Dikte Audio",
      "prompt": "Dengarkan lalu ketik kalimat ini:",
      "audio": "I drink water every day",
      "answer": "i drink water every day",
      "hint": "I d _ _ _ k water every day",
      "note": "Rutinitas harian memakai Verb 1 (drink)."
    },
    {
      "type": "build",
      "label": "Susun Rutinitas",
      "prompt": "Susun: 'Kami bangun pagi hari ini'",
      "words": [
        "We",
        "woke",
        "up",
        "early",
        "today",
        "wake"
      ],
      "answer": "We woke up early today",
      "note": "Woke up = bangun tidur (lampau)."
    },
    {
      "type": "choice",
      "label": "Verb 2",
      "prompt": "'Last night I ____ very well.'",
      "options": [
        "sleep",
        "slept",
        "sleeping",
        "sleeps"
      ],
      "answer": "slept",
      "note": "Last night = lampau → slept."
    }
  ],
  "3": [
    {
      "type": "listen",
      "label": "Listening Irregular",
      "prompt": "Dengarkan lalu pilih terjemahannya:",
      "audio": "My brother bought a blue jacket",
      "options": [
        "Kakakku membeli jaket biru",
        "Kakakku menjual tas merah",
        "Ayahku mengambil buku hijau",
        "Dia menulis surat panjang"
      ],
      "answer": "Kakakku membeli jaket biru",
      "note": "Bought = Verb 2 dari buy."
    },
    {
      "type": "listen",
      "label": "Listening V3",
      "prompt": "Dengarkan lalu pilih Verb 1 dari kata kerja di kalimat ini:",
      "audio": "He has taken the wrong bus",
      "options": [
        "take",
        "took",
        "talk",
        "teach"
      ],
      "answer": "take",
      "note": "take → took → taken."
    },
    {
      "type": "dictation",
      "label": "Dikte V2",
      "prompt": "Dengarkan lalu ketik kalimat pendek ini:",
      "audio": "She gave me a gift",
      "answer": "she gave me a gift",
      "hint": "She g _ _ e me a gift",
      "note": "Gave = Verb 2 dari give."
    },
    {
      "type": "choice",
      "label": "Verb 3",
      "prompt": "Lengkapi: 'We have ____ all the snacks.' (buy)",
      "options": [
        "buy",
        "buyed",
        "bought",
        "buying"
      ],
      "answer": "bought",
      "note": "buy → bought → bought."
    },
    {
      "type": "typing",
      "label": "Verb 2",
      "prompt": "Verb 2 dari 'give' adalah...",
      "answer": "gave",
      "hint": "give → ____ → given",
      "note": "give → gave → given."
    }
  ],
  "4": [
    {
      "type": "listen",
      "label": "Listening Cerita",
      "prompt": "Dengarkan lalu pilih terjemahannya:",
      "audio": "I wrote a short story last weekend",
      "options": [
        "Saya menulis cerita pendek akhir pekan lalu",
        "Saya membaca buku panjang kemarin",
        "Dia lupa membawa pena",
        "Kami pergi berlibur bersama"
      ],
      "answer": "Saya menulis cerita pendek akhir pekan lalu",
      "note": "Wrote = Verb 2 dari write."
    },
    {
      "type": "listen",
      "label": "Listening Tanya",
      "prompt": "Dengarkan kalimat tanya ini:",
      "audio": "Did they come to the party?",
      "options": [
        "Apakah mereka datang ke pesta?",
        "Kapan pesta dimulai?",
        "Apakah kamu suka pesta?",
        "Mengapa dia pulang?"
      ],
      "answer": "Apakah mereka datang ke pesta?",
      "note": "Did + subjek + Verb 1 (come)."
    },
    {
      "type": "dictation",
      "label": "Dikte Lampau",
      "prompt": "Dengarkan lalu ketik kalimat ini:",
      "audio": "We met yesterday",
      "answer": "we met yesterday",
      "hint": "We m _ t yesterday",
      "note": "Met = Verb 2 dari meet."
    },
    {
      "type": "build",
      "label": "Susun Tanya",
      "prompt": "Susun: 'Apakah kamu makan tadi pagi?'",
      "words": [
        "Did",
        "you",
        "eat",
        "this",
        "morning?",
        "ate"
      ],
      "answer": "Did you eat this morning?",
      "note": "Setelah 'Did', gunakan V1 (eat), bukan ate!"
    },
    {
      "type": "choice",
      "label": "Grammar Past",
      "prompt": "'She didn't ____ my message.'",
      "options": [
        "saw",
        "seen",
        "see",
        "seeing"
      ],
      "answer": "see",
      "note": "Setelah didn't, kembali ke Verb 1 (see)."
    }
  ],
  "5": [
    {
      "type": "listen",
      "label": "Listening Perfect",
      "prompt": "Dengarkan lalu pilih artinya:",
      "audio": "They have just finished the task",
      "options": [
        "Mereka baru saja menyelesaikan tugas",
        "Mereka belum mulai tugas",
        "Tugas itu sangat sulit",
        "Besok kami mengerjakan tugas"
      ],
      "answer": "Mereka baru saja menyelesaikan tugas",
      "note": "Have just + V3 = baru saja selesai."
    },
    {
      "type": "listen",
      "label": "Listening Pengalaman",
      "prompt": "Dengarkan pertanyaan pengalaman ini:",
      "audio": "Have you ever visited Bali?",
      "options": [
        "Apakah kamu pernah mengunjungi Bali?",
        "Kapan kamu tinggal di Bali?",
        "Siapa yang ada di Bali?",
        "Apakah kamu suka pantai?"
      ],
      "answer": "Apakah kamu pernah mengunjungi Bali?",
      "note": "Have you ever + V3 = Pernahkah kamu...?"
    },
    {
      "type": "dictation",
      "label": "Dikte Perfect",
      "prompt": "Dengarkan lalu ketik kalimat ini:",
      "audio": "She has chosen the blue one",
      "answer": "she has chosen the blue one",
      "hint": "She has c _ _ _ _ n the blue one",
      "note": "Chosen = Verb 3 dari choose."
    },
    {
      "type": "choice",
      "label": "Have vs Has",
      "prompt": "'My sister ____ read that book three times.'",
      "options": [
        "have",
        "has",
        "is",
        "are"
      ],
      "answer": "has",
      "note": "My sister (she, tunggal) memakai 'has'."
    },
    {
      "type": "build",
      "label": "Susun Perfect",
      "prompt": "Susun: 'Saya sudah makan siang'",
      "words": [
        "I",
        "have",
        "eaten",
        "lunch",
        "ate",
        "has"
      ],
      "answer": "I have eaten lunch",
      "note": "I + have + V3 (eaten)."
    }
  ],
  "6": [
    {
      "type": "listen",
      "label": "Listening Opini",
      "prompt": "Dengarkan lalu pilih maknanya:",
      "audio": "In my opinion, that plan is very clear",
      "options": [
        "Menurutku rencana itu sangat jelas",
        "Rencana itu ditolak semua orang",
        "Saya tidak tahu rencana apa pun",
        "Kami membatalkan rapat hari ini"
      ],
      "answer": "Menurutku rencana itu sangat jelas",
      "note": "In my opinion = menurut pendapatku."
    },
    {
      "type": "listen",
      "label": "Listening Saran",
      "prompt": "Dengarkan kalimat saran ini:",
      "audio": "Why don't we discuss this after lunch?",
      "options": [
        "Bagaimana kalau kita bahas setelah makan siang?",
        "Mari makan siang sekarang",
        "Kita tidak perlu berdiskusi",
        "Siang ini kantor tutup"
      ],
      "answer": "Bagaimana kalau kita bahas setelah makan siang?",
      "note": "Why don't we...? = cara sopan memberi usulan."
    },
    {
      "type": "dictation",
      "label": "Dikte Diskusi",
      "prompt": "Dengarkan lalu ketik kalimat ini:",
      "audio": "I agree with your idea",
      "answer": "i agree with your idea",
      "hint": "I a _ _ _ e with your idea",
      "note": "Agree with = setuju dengan."
    },
    {
      "type": "build",
      "label": "Susun Opini",
      "prompt": "Susun: 'Menurut kamu bagaimana?'",
      "words": [
        "What",
        "do",
        "you",
        "think?",
        "are",
        "does"
      ],
      "answer": "What do you think?",
      "note": "Pertanyaan paling natural untuk minta pendapat."
    },
    {
      "type": "choice",
      "label": "Percakapan",
      "prompt": "Balasan sopan saat tidak setuju dengan ide teman:",
      "options": [
        "I see your point, but I think differently.",
        "That is completely stupid.",
        "No, shut up.",
        "I forgot everything."
      ],
      "answer": "I see your point, but I think differently.",
      "note": "Mulai dengan menghargai argumen lawan bicara!"
    }
  ],
  "7": [
    {
      "type": "listen",
      "label": "Listening Kerja",
      "prompt": "Dengarkan email suara ini:",
      "audio": "Please review the draft before Friday",
      "options": [
        "Tolong tinjau drafnya sebelum Jumat",
        "Hapus semua file sebelum Senin",
        "Rapat selesai hari Jumat",
        "Anggaran belum tersedia"
      ],
      "answer": "Tolong tinjau drafnya sebelum Jumat",
      "note": "Review = tinjau/periksa, before Friday = sebelum Jumat."
    },
    {
      "type": "listen",
      "label": "Listening Target",
      "prompt": "Dengarkan kalimat kantor ini:",
      "audio": "Our team has achieved this month's goal",
      "options": [
        "Tim kami telah mencapai target bulan ini",
        "Tim kami gagal mencapai target",
        "Target bulan depan sudah dihapus",
        "Karyawan sedang cuti bersama"
      ],
      "answer": "Tim kami telah mencapai target bulan ini",
      "note": "Has achieved = telah mencapai."
    },
    {
      "type": "dictation",
      "label": "Dikte Bisnis",
      "prompt": "Dengarkan lalu ketik kalimat ini:",
      "audio": "We delivered the report on time",
      "answer": "we delivered the report on time",
      "hint": "We d _ _ _ _ _ _ _ d the report on time",
      "note": "On time = tepat waktu."
    },
    {
      "type": "build",
      "label": "Susun Kalimat Kerja",
      "prompt": "Susun: 'Mari kita kirim email hari ini'",
      "words": [
        "Let",
        "us",
        "send",
        "the",
        "email",
        "today",
        "sent"
      ],
      "answer": "Let us send the email today",
      "note": "Setelah 'Let us', gunakan Verb 1 (send)."
    },
    {
      "type": "typing",
      "label": "Business Verb",
      "prompt": "Verb 2 dari 'submit' (mengumpulkan tugas/laporan):",
      "answer": "submitted",
      "hint": "Huruf 't' digandakan + ed",
      "note": "submit → submitted → submitted."
    }
  ],
  "8": [
    {
      "type": "listen",
      "label": "Listening Negosiasi",
      "prompt": "Dengarkan lalu pilih artinya:",
      "audio": "Could we find a fair compromise today?",
      "options": [
        "Bisakah kita mencari kompromi yang adil hari ini?",
        "Mari hentikan kerja sama sekarang",
        "Kami menolak semua tawaran",
        "Masalahnya tidak penting"
      ],
      "answer": "Bisakah kita mencari kompromi yang adil hari ini?",
      "note": "Fair compromise = jalan tengah yang adil."
    },
    {
      "type": "listen",
      "label": "Listening Solusi",
      "prompt": "Dengarkan kalimat ini:",
      "audio": "We must address the root cause immediately",
      "options": [
        "Kita harus segera menangani akar masalahnya",
        "Kita tunda masalahnya sampai tahun depan",
        "Masalah ini mudah diabaikan",
        "Tidak ada akar masalah"
      ],
      "answer": "Kita harus segera menangani akar masalahnya",
      "note": "Root cause = akar masalah."
    },
    {
      "type": "dictation",
      "label": "Dikte Kerja",
      "prompt": "Dengarkan lalu ketik kalimat ini:",
      "audio": "The team adapted very well",
      "answer": "the team adapted very well",
      "hint": "The team a _ _ _ _ _ d very well",
      "note": "Adapted = V2 dari adapt."
    },
    {
      "type": "choice",
      "label": "Verb 3 B2",
      "prompt": "'Have they ____ the technical glitch?'",
      "options": [
        "resolve",
        "resolved",
        "resolving",
        "resolves"
      ],
      "answer": "resolved",
      "note": "Have + subjek + V3 (resolved)."
    },
    {
      "type": "build",
      "label": "Susun Solusi",
      "prompt": "Susun: 'Kami perlu memprioritaskan tugas'",
      "words": [
        "We",
        "need",
        "to",
        "prioritize",
        "tasks",
        "tasked"
      ],
      "answer": "We need to prioritize tasks",
      "note": "Need to + Verb 1 (prioritize)."
    }
  ],
  "9": [
    {
      "type": "listen",
      "label": "Listening C1",
      "prompt": "Dengarkan lalu pilih makna yang tepat:",
      "audio": "She undertook a complex research project",
      "options": [
        "Dia menjalankan proyek riset yang kompleks",
        "Dia membatalkan seluruh riset",
        "Proyek itu terlalu sederhana",
        "Mereka menunda proyek riset"
      ],
      "answer": "Dia menjalankan proyek riset yang kompleks",
      "note": "Undertook = Verb 2 dari undertake."
    },
    {
      "type": "listen",
      "label": "Listening C1",
      "prompt": "Dengarkan lalu pilih terjemahannya:",
      "audio": "We have overcome unexpected delays",
      "options": [
        "Kami telah mengatasi keterlambatan tak terduga",
        "Kami menyebabkan banyak keterlambatan",
        "Tidak ada hambatan sama sekali",
        "Proyek dihentikan sementara"
      ],
      "answer": "Kami telah mengatasi keterlambatan tak terduga",
      "note": "Overcome (V3) — sama bentuknya dengan V1."
    },
    {
      "type": "dictation",
      "label": "Dikte C1",
      "prompt": "Dengarkan lalu ketik kalimat ini:",
      "audio": "They streamlined the workflow",
      "answer": "they streamlined the workflow",
      "hint": "They s _ _ _ _ _ _ _ _ _ d the workflow",
      "note": "Streamlined = menyederhanakan."
    },
    {
      "type": "choice",
      "label": "V1–V2–V3 C1",
      "prompt": "Bentuk V2 dari 'undertake' adalah...",
      "options": [
        "undertaked",
        "undertook",
        "undertaken",
        "undertaking"
      ],
      "answer": "undertook",
      "note": "undertake → undertook → undertaken."
    },
    {
      "type": "typing",
      "label": "Verb 2 C1",
      "prompt": "Bentuk V2 dari 'overcome' adalah...",
      "answer": "overcame",
      "hint": "over + came",
      "note": "overcome → overcame → overcome."
    }
  ],
  "10": [
    {
      "type": "listen",
      "label": "Listening C1",
      "prompt": "Dengarkan lalu pilih makna paling akurat:",
      "audio": "The analyst synthesized data from multiple sources",
      "options": [
        "Analis memadukan data dari berbagai sumber",
        "Analis menghapus semua data lama",
        "Data hanya berasal dari satu orang",
        "Laporan tidak memiliki kesimpulan"
      ],
      "answer": "Analis memadukan data dari berbagai sumber",
      "note": "Synthesized = memadukan / menyintesiskan."
    },
    {
      "type": "listen",
      "label": "Listening Nuansa",
      "prompt": "Dengarkan lalu pilih terjemahannya:",
      "audio": "Strong leadership fosters lasting collaboration",
      "options": [
        "Kepemimpinan kuat menumbuhkan kolaborasi langgeng",
        "Kepemimpinan menghambat kerja sama",
        "Kolaborasi tidak butuh komunikasi",
        "Tim bekerja sendiri-sendiri"
      ],
      "answer": "Kepemimpinan kuat menumbuhkan kolaborasi langgeng",
      "note": "Foster = membina / menumbuhkan."
    },
    {
      "type": "dictation",
      "label": "Dikte C1",
      "prompt": "Dengarkan lalu ketik kalimat ini:",
      "audio": "The data substantiated our claim",
      "answer": "the data substantiated our claim",
      "hint": "The data s _ _ _ _ _ _ _ _ _ _ _ d our claim",
      "note": "Substantiated = membuktikan dengan data."
    },
    {
      "type": "choice",
      "label": "Sinonim C1",
      "prompt": "Kata kerja yang paling dekat maknanya dengan 'substantiate' adalah...",
      "options": [
        "prove with evidence",
        "ignore completely",
        "delay silently",
        "copy carelessly"
      ],
      "answer": "prove with evidence",
      "note": "Substantiate = membuktikan/menguatkan dengan bukti."
    },
    {
      "type": "build",
      "label": "Susun C1",
      "prompt": "Susun: 'Komunikasi yang jelas menumbuhkan kepercayaan'",
      "words": [
        "Clear",
        "communication",
        "fosters",
        "trust",
        "foster"
      ],
      "answer": "Clear communication fosters trust",
      "note": "Subjek tunggal tak terhitung (communication) → fosters (+s)."
    }
  ]
};

const TO_BE_POSTER = {
  "title": "TO BE",
  "subtitle": "Am, Is, Are, Was, Were",
  "tagline": "SENANG & MUDAH PAHAM!",
  "bubble": "Kunci bahasa Inggris ada di \"TO BE\"!",
  "whatIsTitle": "APA ITU TO BE?",
  "whatIsBody": "To Be adalah kata kerja bantu yang digunakan untuk menyatakan keberadaan, identitas, keadaan, pekerjaan, dan banyak lagi.",
  "summary": [
    {
      "form": "Am",
      "color": "am",
      "use": "Digunakan untuk I (saya)",
      "formula": "I + am",
      "ex": "I am a student.",
      "id": "Saya seorang siswa."
    },
    {
      "form": "Is",
      "color": "is",
      "use": "Digunakan untuk he, she, it dan nama tunggal",
      "formula": "He/She/It/Name + is",
      "ex": "She is from Indonesia.",
      "id": "Dia berasal dari Indonesia."
    },
    {
      "form": "Are",
      "color": "are",
      "use": "Digunakan untuk you, we, they dan nama jamak",
      "formula": "You/We/They/Name (jamak) + are",
      "ex": "They are my friends.",
      "id": "Mereka teman saya."
    },
    {
      "form": "Was",
      "color": "was",
      "use": "Digunakan untuk I, he, she, it di waktu lampau",
      "formula": "I/He/She/It/Name + was",
      "ex": "I was happy yesterday.",
      "id": "Saya bahagia kemarin."
    },
    {
      "form": "Were",
      "color": "were",
      "use": "Digunakan untuk you, we, they di waktu lampau",
      "formula": "You/We/They/Name (jamak) + were",
      "ex": "We were at the mall.",
      "id": "Kami di mall."
    }
  ],
  "usages": [
    {
      "n": 1,
      "label": "Menyatakan identitas",
      "ex": "I am Dika.",
      "icon": "🧑"
    },
    {
      "n": 2,
      "label": "Menyatakan keadaan / kondisi",
      "ex": "She is happy.",
      "icon": "😊"
    },
    {
      "n": 3,
      "label": "Menyatakan keberadaan",
      "ex": "They are here.",
      "icon": "📍"
    },
    {
      "n": 4,
      "label": "Menyatakan pekerjaan",
      "ex": "He is a doctor.",
      "icon": "👨‍⚕️"
    },
    {
      "n": 5,
      "label": "Menyatakan waktu / hari / tanggal",
      "ex": "It is Monday today.",
      "icon": "📅"
    },
    {
      "n": 6,
      "label": "Menyatakan tempat / lokasi",
      "ex": "We are at school.",
      "icon": "🏫"
    }
  ],
  "patterns": [
    {
      "type": "POSITIF (+)",
      "badge": "ok",
      "formula": "S + TO BE + Pelengkap",
      "ex": "She is kind."
    },
    {
      "type": "NEGATIF (−)",
      "badge": "err",
      "formula": "S + TO BE + NOT + Pelengkap",
      "ex": "They are not late."
    },
    {
      "type": "INTEROGATIF (?)",
      "badge": "q",
      "formula": "TO BE + S + Pelengkap?",
      "ex": "Are you ready?"
    }
  ],
  "presentTable": [
    [
      "I",
      "am"
    ],
    [
      "He",
      "is"
    ],
    [
      "She",
      "is"
    ],
    [
      "It",
      "is"
    ],
    [
      "You",
      "are"
    ],
    [
      "We",
      "are"
    ],
    [
      "They",
      "are"
    ]
  ],
  "pastTable": [
    [
      "I",
      "was"
    ],
    [
      "He",
      "was"
    ],
    [
      "She",
      "was"
    ],
    [
      "It",
      "was"
    ],
    [
      "You",
      "were"
    ],
    [
      "We",
      "were"
    ],
    [
      "They",
      "were"
    ]
  ],
  "examples": [
    {
      "en": "I am a girl.",
      "id": "Saya seorang perempuan.",
      "tense": "present"
    },
    {
      "en": "You are my best friend.",
      "id": "Kamu sahabat terbaikku.",
      "tense": "present"
    },
    {
      "en": "He is very smart.",
      "id": "Dia sangat pintar.",
      "tense": "present"
    },
    {
      "en": "We are a happy family.",
      "id": "Kami keluarga yang bahagia.",
      "tense": "present"
    },
    {
      "en": "I was at home last night.",
      "id": "Saya di rumah tadi malam.",
      "tense": "past"
    },
    {
      "en": "They were tired after the trip.",
      "id": "Mereka lelah setelah perjalanan.",
      "tense": "past"
    }
  ],
  "notes": [
    "To be tidak pernah digunakan sendirian sebagai kata kerja utama. Salah: I am. (✗) | Benar: I am a student. (✓)",
    "To be diikuti oleh kata sifat (adjective), kata benda (noun), atau frasa. Contoh: She is beautiful. / They are students.",
    "Dalam bentuk negatif, cukup tambahkan 'not' setelah to be. Contoh: He is not sad.",
    "Dalam bentuk interogatif, to be diletakkan di depan subjek. Contoh: Is she coming?"
  ],
  "shortPresent": [
    [
      "Am I ...?",
      "Yes, I am. / No, I am not."
    ],
    [
      "Is he ...?",
      "Yes, he is. / No, he is not."
    ],
    [
      "Is she ...?",
      "Yes, she is. / No, she is not."
    ],
    [
      "Is it ...?",
      "Yes, it is. / No, it is not."
    ],
    [
      "Are you ...?",
      "Yes, you are. / No, you are not."
    ],
    [
      "Are we ...?",
      "Yes, we are. / No, we are not."
    ],
    [
      "Are they ...?",
      "Yes, they are. / No, they are not."
    ]
  ],
  "shortPast": [
    [
      "Was I ...?",
      "Yes, I was. / No, I was not."
    ],
    [
      "Was he ...?",
      "Yes, he was. / No, he was not."
    ],
    [
      "Was she ...?",
      "Yes, she was. / No, she was not."
    ],
    [
      "Was it ...?",
      "Yes, it was. / No, it was not."
    ],
    [
      "Were you ...?",
      "Yes, you were. / No, you were not."
    ],
    [
      "Were we ...?",
      "Yes, we were. / No, we were not."
    ],
    [
      "Were they ...?",
      "Yes, they were. / No, they were not."
    ]
  ],
  "tricks": [
    "I → selalu AM (present), WAS (past)",
    "He / She / It / Nama tunggal → IS (present), WAS (past)",
    "You / We / They / Nama jamak → ARE (present), WERE (past)"
  ],
  "contractions": [
    "Am → I'm",
    "Is → He's / She's / It's",
    "Are → You're / We're / They're",
    "Was → I/He/She/It was",
    "Were → You/We/They were"
  ],
  "compactExamples": [
    "I am a student.",
    "She is my sister.",
    "They are from Japan.",
    "I was at school.",
    "We were very happy."
  ]
};

const TO_BE_DRILL = [
  {
    "s": "I ___ a student.",
    "a": "am",
    "opts": [
      "am",
      "is",
      "are",
      "were"
    ],
    "why": "Subjek 'I' waktu sekarang selalu pakai AM."
  },
  {
    "s": "She ___ from Indonesia.",
    "a": "is",
    "opts": [
      "am",
      "is",
      "are",
      "was"
    ],
    "why": "She (tunggal sekarang) → IS."
  },
  {
    "s": "They ___ my friends.",
    "a": "are",
    "opts": [
      "am",
      "is",
      "are",
      "was"
    ],
    "why": "They (jamak sekarang) → ARE."
  },
  {
    "s": "I ___ happy yesterday.",
    "a": "was",
    "opts": [
      "am",
      "is",
      "was",
      "were"
    ],
    "why": "Yesterday = lampau, 'I' → WAS."
  },
  {
    "s": "We ___ at the mall last night.",
    "a": "were",
    "opts": [
      "are",
      "is",
      "was",
      "were"
    ],
    "why": "Last night = lampau, 'We' → WERE."
  },
  {
    "s": "It ___ Monday today.",
    "a": "is",
    "opts": [
      "am",
      "is",
      "are",
      "were"
    ],
    "why": "Hari/tanggal hari ini → It IS."
  },
  {
    "s": "He ___ a doctor.",
    "a": "is",
    "opts": [
      "am",
      "is",
      "are",
      "were"
    ],
    "why": "Pekerjaan, subjek 'He' → IS."
  },
  {
    "s": "You ___ my best friend.",
    "a": "are",
    "opts": [
      "am",
      "is",
      "are",
      "was"
    ],
    "why": "Subjek 'You' (sekarang) → ARE."
  },
  {
    "s": "They ___ tired after the trip yesterday.",
    "a": "were",
    "opts": [
      "are",
      "was",
      "were",
      "is"
    ],
    "why": "Lampau + 'They' → WERE."
  },
  {
    "s": "Dika and Sari ___ here right now.",
    "a": "are",
    "opts": [
      "am",
      "is",
      "are",
      "was"
    ],
    "why": "Nama jamak (2 orang) → ARE."
  },
  {
    "s": "Rani ___ at home last night.",
    "a": "was",
    "opts": [
      "is",
      "are",
      "was",
      "were"
    ],
    "why": "1 nama tunggal + lampau → WAS."
  },
  {
    "s": "___ you ready?",
    "a": "Are",
    "opts": [
      "Am",
      "Is",
      "Are",
      "Was"
    ],
    "why": "Pola tanya untuk 'you' sekarang → ARE."
  },
  {
    "s": "My cat ___ sleeping on the sofa now.",
    "a": "is",
    "opts": [
      "am",
      "is",
      "are",
      "were"
    ],
    "why": "My cat = 1 hewan (it) → IS."
  },
  {
    "s": "He ___ not sad yesterday.",
    "a": "was",
    "opts": [
      "am",
      "is",
      "was",
      "were"
    ],
    "why": "Negatif lampau untuk 'He' → was not."
  },
  {
    "s": "___ she a teacher?",
    "a": "Is",
    "opts": [
      "Am",
      "Is",
      "Are",
      "Were"
    ],
    "why": "Pola tanya untuk 'she' sekarang → IS."
  },
  {
    "s": "We ___ very happy last week.",
    "a": "were",
    "opts": [
      "are",
      "is",
      "was",
      "were"
    ],
    "why": "Last week = lampau, 'We' → WERE."
  },
  {
    "s": "I ___ from Japan.",
    "a": "am",
    "opts": [
      "am",
      "is",
      "are",
      "was"
    ],
    "why": "Identitas/asal, subjek 'I' sekarang → AM."
  },
  {
    "s": "___ they at school yesterday?",
    "a": "Were",
    "opts": [
      "Are",
      "Is",
      "Was",
      "Were"
    ],
    "why": "Tanya lampau untuk 'they' → WERE."
  },
  {
    "s": "She ___ my sister.",
    "a": "is",
    "opts": [
      "am",
      "is",
      "are",
      "were"
    ],
    "why": "She (tunggal sekarang) → IS."
  },
  {
    "s": "The books ___ on the table.",
    "a": "are",
    "opts": [
      "am",
      "is",
      "are",
      "was"
    ],
    "why": "Books (jamak, lebih dari 1) → ARE."
  }
];

const LISTENING_STORIES = [
  {
    "id": "st_1",
    "level": "A0",
    "title": "Kenalan Baru di Sekolah",
    "emoji": "🎒",
    "duration": "±12 detik",
    "audio": "Hello! My name is Dika. I am a student from Indonesia. Today is Monday and I am very happy. My best friend is Sari. She is very kind and smart. We are at school together.",
    "transcript": "Hello! My name is Dika. I am a student from Indonesia. Today is Monday and I am very happy. My best friend is Sari. She is very kind and smart. We are at school together.",
    "translation": "Halo! Namaku Dika. Aku seorang siswa dari Indonesia. Hari ini hari Senin dan aku sangat senang. Sahabat terbaikku adalah Sari. Dia sangat baik hati dan pintar. Kami di sekolah bersama.",
    "vocab": [
      [
        "student",
        "siswa"
      ],
      [
        "kind",
        "baik hati"
      ],
      [
        "smart",
        "pintar"
      ],
      [
        "together",
        "bersama"
      ]
    ],
    "questions": [
      {
        "q": "Hari apa yang disebut di cerita?",
        "opts": [
          "Minggu (Sunday)",
          "Senin (Monday)",
          "Jumat (Friday)",
          "Sabtu (Saturday)"
        ],
        "a": "Senin (Monday)"
      },
      {
        "q": "Siapa sahabat terbaik Dika?",
        "opts": [
          "Bima",
          "Raka",
          "Sari",
          "Nadia"
        ],
        "a": "Sari"
      },
      {
        "q": "Di mana Dika dan Sari sekarang?",
        "opts": [
          "Di rumah",
          "Di mall",
          "Di sekolah",
          "Di stasiun"
        ],
        "a": "Di sekolah"
      }
    ]
  },
  {
    "id": "st_2",
    "level": "A1",
    "title": "Liburan ke Mall Kemarin",
    "emoji": "🛍️",
    "duration": "±15 detik",
    "audio": "Yesterday was Sunday. I was at the mall with my family. The weather was sunny and warm. We ate delicious noodles and drank cold juice. After the trip, we were tired but very happy.",
    "transcript": "Yesterday was Sunday. I was at the mall with my family. The weather was sunny and warm. We ate delicious noodles and drank cold juice. After the trip, we were tired but very happy.",
    "translation": "Kemarin hari Minggu. Aku berada di mall bersama keluargaku. Cuacanya cerah dan hangat. Kami makan mi yang lezat dan minum jus dingin. Setelah jalan-jalan, kami lelah tapi sangat bahagia.",
    "vocab": [
      [
        "yesterday",
        "kemarin"
      ],
      [
        "weather",
        "cuaca"
      ],
      [
        "noodles",
        "mi"
      ],
      [
        "tired",
        "lelah"
      ]
    ],
    "questions": [
      {
        "q": "Dengan siapa penulis pergi ke mall?",
        "opts": [
          "Sendiri",
          "Dengan keluarga",
          "Dengan guru",
          "Dengan kucing"
        ],
        "a": "Dengan keluarga"
      },
      {
        "q": "Apa yang mereka minum?",
        "opts": [
          "Kopi panas",
          "Teh manis",
          "Jus dingin",
          "Susu hangat"
        ],
        "a": "Jus dingin"
      },
      {
        "q": "Bagaimana perasaan mereka setelah pulang?",
        "opts": [
          "Marah dan lapar",
          "Sedih dan dingin",
          "Lelah tapi bahagia",
          "Takut dan bingung"
        ],
        "a": "Lelah tapi bahagia"
      }
    ]
  },
  {
    "id": "st_3",
    "level": "A2",
    "title": "Pagi yang Sibuk di Stasiun",
    "emoji": "🚆",
    "duration": "±18 detik",
    "audio": "Rina woke up late this morning. She drank a quick cup of coffee and ran to the station. Fortunately, she met her colleague near the gate. They bought tickets together and took the eight o'clock train to Bandung.",
    "transcript": "Rina woke up late this morning. She drank a quick cup of coffee and ran to the station. Fortunately, she met her colleague near the gate. They bought tickets together and took the eight o'clock train to Bandung.",
    "translation": "Rina bangun terlambat pagi ini. Dia minum secangkir kopi dengan cepat lalu berlari ke stasiun. Untungnya, dia bertemu rekan kerjanya dekat gerbang. Mereka membeli tiket bersama dan naik kereta jam delapan ke Bandung.",
    "vocab": [
      [
        "colleague",
        "rekan kerja"
      ],
      [
        "fortunately",
        "untungnya"
      ],
      [
        "gate",
        "gerbang"
      ],
      [
        "took",
        "naik/mengambil (V2)"
      ]
    ],
    "questions": [
      {
        "q": "Mengapa Rina terburu-buru pagi ini?",
        "opts": [
          "Bangun kesiangan",
          "Lupa membawa dompet",
          "Ketinggalan kopi",
          "Jalanan tutup"
        ],
        "a": "Bangun kesiangan"
      },
      {
        "q": "Jam berapa kereta mereka berangkat?",
        "opts": [
          "Jam 6",
          "Jam 7",
          "Jam 8",
          "Jam 9"
        ],
        "a": "Jam 8"
      },
      {
        "q": "Ke kota mana tujuan mereka?",
        "opts": [
          "Jakarta",
          "Bandung",
          "Surabaya",
          "Yogyakarta"
        ],
        "a": "Bandung"
      }
    ]
  },
  {
    "id": "st_4",
    "level": "B1",
    "title": "Rencana Proyek Pertama",
    "emoji": "💡",
    "duration": "±20 detik",
    "audio": "Our team has finally decided to launch a small English study club. We have chosen Friday evening for our weekly meeting. At first, everyone felt nervous to speak, but clear guidance has helped us build confidence and trust.",
    "transcript": "Our team has finally decided to launch a small English study club. We have chosen Friday evening for our weekly meeting. At first, everyone felt nervous to speak, but clear guidance has helped us build confidence and trust.",
    "translation": "Tim kami akhirnya memutuskan meluncurkan klub belajar bahasa Inggris kecil. Kami telah memilih Jumat malam untuk pertemuan mingguan. Awalnya semua merasa gugup bicara, tapi arahan yang jelas membantu kami membangun percaya diri dan rasa percaya.",
    "vocab": [
      [
        "launch",
        "meluncurkan"
      ],
      [
        "weekly",
        "mingguan"
      ],
      [
        "nervous",
        "gugup"
      ],
      [
        "confidence",
        "percaya diri"
      ]
    ],
    "questions": [
      {
        "q": "Kapan pertemuan mingguan klub itu diadakan?",
        "opts": [
          "Senin pagi",
          "Rabu siang",
          "Jumat malam",
          "Minggu pagi"
        ],
        "a": "Jumat malam"
      },
      {
        "q": "Bagaimana perasaan semua orang di awal?",
        "opts": [
          "Bosan",
          "Gugup",
          "Marah",
          "Mengantuk"
        ],
        "a": "Gugup"
      },
      {
        "q": "Apa yang membantu mereka jadi percaya diri?",
        "opts": [
          "Arahan yang jelas",
          "Hadiah uang",
          "Ujian sulit",
          "Menonton TV"
        ],
        "a": "Arahan yang jelas"
      }
    ]
  },
  {
    "id": "st_5",
    "level": "B2",
    "title": "Tenggat Waktu & Solusi Cepat",
    "emoji": "💼",
    "duration": "±22 detik",
    "audio": "Last quarter, our department faced a sudden technical issue just two days before launch. Instead of panicking, we prioritized the critical tasks and streamlined our review workflow. As a result, we resolved the glitch and delivered the project on time.",
    "transcript": "Last quarter, our department faced a sudden technical issue just two days before launch. Instead of panicking, we prioritized the critical tasks and streamlined our review workflow. As a result, we resolved the glitch and delivered the project on time.",
    "translation": "Kuartal lalu, departemen kami menghadapi kendala teknis mendadak dua hari sebelum peluncuran. Alih-alih panik, kami memprioritaskan tugas penting dan menyederhanakan alur peninjauan. Hasilnya, kami menyelesaikan kendala tersebut dan menyerahkan proyek tepat waktu.",
    "vocab": [
      [
        "sudden",
        "mendadak"
      ],
      [
        "prioritized",
        "memprioritaskan"
      ],
      [
        "streamlined",
        "menyederhanakan"
      ],
      [
        "glitch",
        "kendala kecil"
      ]
    ],
    "questions": [
      {
        "q": "Kapan kendala teknis itu muncul?",
        "opts": [
          "Sebulan sebelum rilis",
          "Dua hari sebelum rilis",
          "Sehari setelah rilis",
          "Saat rapat pagi"
        ],
        "a": "Dua hari sebelum rilis"
      },
      {
        "q": "Langkah apa yang tim lakukan alih-alih panik?",
        "opts": [
          "Menunda selamanya",
          "Memprioritaskan tugas penting",
          "Menyalahkan tim lain",
          "Membatalkan proyek"
        ],
        "a": "Memprioritaskan tugas penting"
      },
      {
        "q": "Bagaimana hasil akhirnya?",
        "opts": [
          "Gagal dikirim",
          "Terlambat 1 bulan",
          "Terkirim tepat waktu",
          "Dibatalkan"
        ],
        "a": "Terkirim tepat waktu"
      }
    ]
  }
];

const DICTATION_BANK = [
  {
    "cefr": "A0",
    "text": "Hello my friend",
    "id": "Halo temanku"
  },
  {
    "cefr": "A0",
    "text": "Good morning",
    "id": "Selamat pagi"
  },
  {
    "cefr": "A0",
    "text": "Thank you very much",
    "id": "Terima kasih banyak"
  },
  {
    "cefr": "A0",
    "text": "How are you today",
    "id": "Apa kabar hari ini"
  },
  {
    "cefr": "A0",
    "text": "See you tomorrow",
    "id": "Sampai jumpa besok"
  },
  {
    "cefr": "A1",
    "text": "I am a student",
    "id": "Saya seorang siswa"
  },
  {
    "cefr": "A1",
    "text": "She is from Indonesia",
    "id": "Dia berasal dari Indonesia"
  },
  {
    "cefr": "A1",
    "text": "They are my friends",
    "id": "Mereka teman saya"
  },
  {
    "cefr": "A1",
    "text": "I was happy yesterday",
    "id": "Saya bahagia kemarin"
  },
  {
    "cefr": "A1",
    "text": "We were at the mall",
    "id": "Kami berada di mall"
  },
  {
    "cefr": "A1",
    "text": "It is Monday today",
    "id": "Hari ini hari Senin"
  },
  {
    "cefr": "A1",
    "text": "He is a doctor",
    "id": "Dia seorang dokter"
  },
  {
    "cefr": "A1",
    "text": "Are you ready",
    "id": "Apakah kamu siap"
  },
  {
    "cefr": "A1",
    "text": "We are at school",
    "id": "Kami di sekolah"
  },
  {
    "cefr": "A2",
    "text": "I went to school yesterday",
    "id": "Saya pergi ke sekolah kemarin"
  },
  {
    "cefr": "A2",
    "text": "She bought a new book",
    "id": "Dia membeli buku baru"
  },
  {
    "cefr": "A2",
    "text": "We met at the station",
    "id": "Kami bertemu di stasiun"
  },
  {
    "cefr": "A2",
    "text": "He wrote a long letter",
    "id": "Dia menulis surat panjang"
  },
  {
    "cefr": "B1",
    "text": "I have eaten breakfast",
    "id": "Saya sudah sarapan"
  },
  {
    "cefr": "B1",
    "text": "They decided to start today",
    "id": "Mereka memutuskan mulai hari ini"
  },
  {
    "cefr": "B1",
    "text": "Have you ever visited Bali",
    "id": "Pernahkah kamu ke Bali"
  },
  {
    "cefr": "B2",
    "text": "We delivered the report on time",
    "id": "Kami mengirim laporan tepat waktu"
  },
  {
    "cefr": "B2",
    "text": "The team adapted very well",
    "id": "Tim beradaptasi dengan sangat baik"
  },
  {
    "cefr": "C1",
    "text": "Clear communication fosters trust",
    "id": "Komunikasi jelas menumbuhkan kepercayaan"
  },
  {
    "cefr": "C1",
    "text": "They streamlined the workflow",
    "id": "Mereka menyederhanakan alur kerja"
  }
];

const SHADOWING_PHRASES = [
  {
    "cefr": "A0",
    "en": "Good morning, everyone!",
    "id": "Selamat pagi semuanya!",
    "pron": "gud mor-ning ev-ri-wan"
  },
  {
    "cefr": "A0",
    "en": "Nice to meet you!",
    "id": "Senang bertemu denganmu!",
    "pron": "nais tu mit yu"
  },
  {
    "cefr": "A0",
    "en": "Excuse me, can you help me?",
    "id": "Permisi, bisa bantu saya?",
    "pron": "iks-kyuz mi, ken yu help mi"
  },
  {
    "cefr": "A0",
    "en": "Thank you so much!",
    "id": "Terima kasih banyak!",
    "pron": "teng-kyu sou mach"
  },
  {
    "cefr": "A1",
    "en": "I am a student from Indonesia.",
    "id": "Saya siswa dari Indonesia.",
    "pron": "ai em e stu-dent from in-do-ni-sya"
  },
  {
    "cefr": "A1",
    "en": "She is very kind and smart.",
    "id": "Dia sangat baik dan pintar.",
    "pron": "shi iz ve-ri kaind en smart"
  },
  {
    "cefr": "A1",
    "en": "We were happy at the mall.",
    "id": "Kami senang di mall.",
    "pron": "wi wer he-pi et de mol"
  },
  {
    "cefr": "A1",
    "en": "Are you ready to go?",
    "id": "Apakah kamu siap berangkat?",
    "pron": "ar yu re-di tu go"
  },
  {
    "cefr": "A1",
    "en": "I drink coffee every morning.",
    "id": "Saya minum kopi tiap pagi.",
    "pron": "ai dringk ko-fi ev-ri mor-ning"
  },
  {
    "cefr": "A2",
    "en": "I woke up early today.",
    "id": "Saya bangun pagi hari ini.",
    "pron": "ai wouk ap er-li tu-dei"
  },
  {
    "cefr": "A2",
    "en": "Did you send the email yesterday?",
    "id": "Apakah kamu kirim email kemarin?",
    "pron": "did yu send di i-meil yes-ter-dei"
  },
  {
    "cefr": "A2",
    "en": "We bought some snacks together.",
    "id": "Kami membeli camilan bersama.",
    "pron": "wi bot sam sneks tu-ge-der"
  },
  {
    "cefr": "B1",
    "en": "I have never tried that food before.",
    "id": "Saya belum pernah coba makanan itu.",
    "pron": "ai hev ne-ver traid det fud bi-for"
  },
  {
    "cefr": "B1",
    "en": "I couldn't agree more.",
    "id": "Saya setuju sekali.",
    "pron": "ai ku-dent e-gri mor"
  },
  {
    "cefr": "B1",
    "en": "What do you think about this idea?",
    "id": "Apa pendapatmu soal ide ini?",
    "pron": "wot du yu tingk e-baut dis ai-di-e"
  },
  {
    "cefr": "B2",
    "en": "Let us schedule a quick sync tomorrow.",
    "id": "Mari jadwalkan diskusi singkat besok.",
    "pron": "let as ske-jul e kwik singk tu-mo-ro"
  },
  {
    "cefr": "B2",
    "en": "We resolved the issue quickly.",
    "id": "Kami menyelesaikan masalah dengan cepat.",
    "pron": "wi ri-zolvd di i-shu kwik-li"
  },
  {
    "cefr": "B2",
    "en": "We need to prioritize our tasks.",
    "id": "Kita perlu memprioritaskan tugas.",
    "pron": "wi nid tu prai-o-ri-taiz aur tasks"
  },
  {
    "cefr": "C1",
    "en": "Clear communication fosters strong trust.",
    "id": "Komunikasi jelas menumbuhkan kepercayaan kuat.",
    "pron": "klir ko-myu-ni-kei-syen fos-terz strong trast"
  },
  {
    "cefr": "C1",
    "en": "They have streamlined the entire workflow.",
    "id": "Mereka telah menyederhanakan seluruh alur kerja.",
    "pron": "dei hev strim-laind di in-tai-er werk-flou"
  }
];

const ROLEPLAYS = [
  {
    "id": "rp_greet",
    "level": "A0",
    "title": "Sapaan & Kenalan Pertama",
    "emoji": "👋",
    "desc": "Latihan sapaan santai dengan teman baru menggunakan TO BE!",
    "steps": [
      {
        "bot": "Hi! I am Mia. What is your name?",
        "hint": "Sebutkan namamu pakai 'I am ...'",
        "choices": [
          "Hello Mia! I am Dika.",
          "I am fine, thank you.",
          "Yes, I was there."
        ],
        "best": 0,
        "reply": "Nice to meet you! Where are you from?"
      },
      {
        "bot": "Where are you from?",
        "hint": "Sebutkan asal kotamu/negaramu.",
        "choices": [
          "I am from Indonesia.",
          "She is a student.",
          "He was happy."
        ],
        "best": 0,
        "reply": "Awesome! Are you a student?"
      },
      {
        "bot": "Are you a student?",
        "hint": "Pakai short answer dari Poster TO BE!",
        "choices": [
          "Yes, I am!",
          "Yes, I are!",
          "Yes, I were!"
        ],
        "best": 0,
        "reply": "Cool! It was fun chatting with you. See you!"
      }
    ]
  },
  {
    "id": "rp_family",
    "level": "A0",
    "title": "Cerita Singkat Tentang Keluarga",
    "emoji": "🏡",
    "desc": "Perkenalkan ayah, ibu & saudara pakai He/She/They + TO BE.",
    "steps": [
      {
        "bot": "Tell me about your family! Who is your father?",
        "hint": "Gunakan 'He is...' untuk ayahmu.",
        "choices": [
          "He is a doctor.",
          "She is my sister.",
          "They was happy."
        ],
        "best": 0,
        "reply": "Wow, that's great! Is your mother kind?"
      },
      {
        "bot": "Is your mother kind?",
        "hint": "Jawab dengan short answer 'she'!",
        "choices": [
          "Yes, she is!",
          "Yes, he is!",
          "Yes, we are!"
        ],
        "best": 0,
        "reply": "Lovely! Where are your parents now?"
      },
      {
        "bot": "Where are your parents now?",
        "hint": "Parents = jamak (they) + lokasi.",
        "choices": [
          "They are at home.",
          "They is at home.",
          "He are at home."
        ],
        "best": 0,
        "reply": "Say hi to them for me!"
      }
    ]
  },
  {
    "id": "rp_cafe",
    "level": "A1",
    "title": "Pesan Kopi di Kafe",
    "emoji": "☕",
    "desc": "Pesan minuman dengan sopan di coffee shop.",
    "steps": [
      {
        "bot": "Good morning! Welcome to FluenCafe. What would you like?",
        "hint": "Pesan dengan 'I would like...'",
        "choices": [
          "I would like an iced coffee, please.",
          "I went to sleep yesterday.",
          "They are my friends."
        ],
        "best": 0,
        "reply": "Sure! How much sugar would you like?"
      },
      {
        "bot": "How much sugar would you like?",
        "hint": "Pilih tingkat manis minumanmu.",
        "choices": [
          "Less sugar, please.",
          "Tomorrow is Monday.",
          "She is not sad."
        ],
        "best": 0,
        "reply": "Got it! Here is your iced coffee!"
      },
      {
        "bot": "That will be three dollars. Enjoy your coffee!",
        "hint": "Ucapkan terima kasih sopan.",
        "choices": [
          "Thank you very much!",
          "Excuse me, goodbye.",
          "No, I am not."
        ],
        "best": 0,
        "reply": "You're welcome! Have a great day!"
      }
    ]
  },
  {
    "id": "rp_past",
    "level": "A2",
    "title": "Cerita Liburan Kemarin (V2 & Was/Were)",
    "emoji": "✈️",
    "desc": "Gunakan Verb 2 dan was/were untuk menceritakan pengalaman.",
    "steps": [
      {
        "bot": "Hey! Where were you last weekend?",
        "hint": "Pakai 'I was...' atau Verb 2 'I went...'",
        "choices": [
          "I went to Bandung with my family.",
          "I go to Bandung every day.",
          "We are eating now."
        ],
        "best": 0,
        "reply": "Sounds fun! How was the weather?"
      },
      {
        "bot": "How was the weather?",
        "hint": "Gunakan 'It was...' untuk cuaca lampau.",
        "choices": [
          "It was cool and sunny!",
          "It is Monday today.",
          "They were buy a car."
        ],
        "best": 0,
        "reply": "Nice! Did you try any local food?"
      },
      {
        "bot": "Did you try any local food?",
        "hint": "Jawab dengan bentuk lampau V2 'ate'.",
        "choices": [
          "Yes, I ate delicious noodles!",
          "Yes, I eat yesterday.",
          "No, I am not eating."
        ],
        "best": 0,
        "reply": "Yum! I want to visit Bandung too!"
      }
    ]
  },
  {
    "id": "rp_team",
    "level": "B1",
    "title": "Diskusi Ide Proyek Tim",
    "emoji": "💬",
    "desc": "Sampaikan opini, setuju dengan sopan, dan buat keputusan.",
    "steps": [
      {
        "bot": "Should we launch the study club on Friday evening?",
        "hint": "Sampaikan persetujuan yang natural.",
        "choices": [
          "I couldn't agree more! Friday works best.",
          "I am a doctor yesterday.",
          "Yes, she were ready."
        ],
        "best": 0,
        "reply": "Awesome! Have you prepared the materials?"
      },
      {
        "bot": "Have you prepared the materials?",
        "hint": "Gunakan Present Perfect (have + V3).",
        "choices": [
          "Yes, I have finished the slides.",
          "I finish yesterday already.",
          "She am preparing."
        ],
        "best": 0,
        "reply": "Great! What do you think about inviting beginners too?"
      },
      {
        "bot": "What do you think about inviting beginners too?",
        "hint": "Beri tanggapan positif & jelas.",
        "choices": [
          "That is a brilliant idea! Everyone starts from zero.",
          "No, go sleep now.",
          "They ate a car."
        ],
        "best": 0,
        "reply": "Let's make it happen!"
      }
    ]
  },
  {
    "id": "rp_job",
    "level": "B2",
    "title": "Interview Kerja Singkat",
    "emoji": "💼",
    "desc": "Latihan menjawab pertanyaan recruiter secara profesional.",
    "steps": [
      {
        "bot": "Tell me about your greatest achievement in your last project.",
        "hint": "Gunakan Present Perfect (have/has + V3) atau Past.",
        "choices": [
          "I have delivered the project ahead of schedule.",
          "I am very sleepy yesterday.",
          "Me go work good."
        ],
        "best": 0,
        "reply": "Impressive! How do you handle tight deadlines?"
      },
      {
        "bot": "How do you handle tight deadlines?",
        "hint": "Tekankan prioritas dan kerja tim.",
        "choices": [
          "I prioritize key tasks and communicate clearly.",
          "I ignore the emails until Friday.",
          "I am not a doctor."
        ],
        "best": 0,
        "reply": "Great attitude! Do you have any questions for us?"
      },
      {
        "bot": "Do you have any questions for us?",
        "hint": "Tanyakan hal positif tentang tim.",
        "choices": [
          "Yes, how does the team collaborate daily?",
          "No, bye.",
          "Are you ready?"
        ],
        "best": 0,
        "reply": "Great question! Thank you for joining us today."
      }
    ]
  }
];

const BADGES = [
  {
    "id": "b_start",
    "icon": "🌱",
    "name": "Langkah Nol",
    "desc": "Buat akun & mulai perjalanan FluentLab.",
    "cond": "login"
  },
  {
    "id": "b_tobe",
    "icon": "🎯",
    "name": "Jago TO BE",
    "desc": "Selesaikan Unit 0E: Kelas TO BE.",
    "cond": "unit_f5"
  },
  {
    "id": "b_found",
    "icon": "🧱",
    "name": "Pondasi Kuat",
    "desc": "Tuntaskan semua 8 Unit Fondasi Pemula (0A–0H)!",
    "cond": "all_foundation"
  },
  {
    "id": "b_v123",
    "icon": "⚡",
    "name": "Hunter V1–V2–V3",
    "desc": "Selesaikan Unit 1: Verb 1, 2, 3 Dasar.",
    "cond": "unit_1"
  },
  {
    "id": "b_xp100",
    "icon": "🔥",
    "name": "Semangat 100 XP",
    "desc": "Kumpulkan minimal 100 XP total.",
    "cond": "xp_100"
  },
  {
    "id": "b_xp500",
    "icon": "👑",
    "name": "Bintang 500 XP",
    "desc": "Kumpulkan minimal 500 XP total.",
    "cond": "xp_500"
  },
  {
    "id": "b_xp1000",
    "icon": "💎",
    "name": "Legenda 1000 XP",
    "desc": "Kumpulkan minimal 1,000 XP total!",
    "cond": "xp_1000"
  },
  {
    "id": "b_game",
    "icon": "🎮",
    "name": "Juara Arena",
    "desc": "Mainkan & selesaikan 1 kali Arena Game.",
    "cond": "games_1"
  },
  {
    "id": "b_listen",
    "icon": "🎧",
    "name": "Telinga Tajam",
    "desc": "Selesaikan 1 cerita di Listening Gym.",
    "cond": "story_1"
  },
  {
    "id": "b_dict",
    "icon": "⌨️",
    "name": "Master Dikte",
    "desc": "Berhasil menjawab 3 kalimat dikte audio.",
    "cond": "dict_3"
  },
  {
    "id": "b_fav",
    "icon": "⭐",
    "name": "Kolektor Kata",
    "desc": "Simpan minimal 3 kata favorit di Vault 13K+.",
    "cond": "fav_3"
  },
  {
    "id": "b_talk",
    "icon": "🎤",
    "name": "Berani Bicara",
    "desc": "Selesaikan 1 skenario di Studio Bicara.",
    "cond": "rp_1"
  },
  {
    "id": "b_note",
    "icon": "📓",
    "name": "Rajin Mencatat",
    "desc": "Tulis minimal 1 catatan di Koleksi & Catatan.",
    "cond": "note_1"
  },
  {
    "id": "b_pro",
    "icon": "🏆",
    "name": "Tamat Semua!",
    "desc": "Tuntaskan seluruh 18 Unit (A0 → C1).",
    "cond": "all_units"
  }
];

const QUESTS = [
  {
    "id": "q_unit",
    "title": "Selesaikan 1 Unit Belajar",
    "target": 1,
    "metric": "unitsToday",
    "xp": 30,
    "coins": 20
  },
  {
    "id": "q_listen",
    "title": "Selesaikan 1 Cerita di Listening Gym",
    "target": 1,
    "metric": "storiesToday",
    "xp": 25,
    "coins": 20
  },
  {
    "id": "q_game",
    "title": "Main 1 Ronde Arena Game",
    "target": 1,
    "metric": "gamesToday",
    "xp": 20,
    "coins": 15
  },
  {
    "id": "q_flash",
    "title": "Hafalkan 5 Kartu Flashcard",
    "target": 5,
    "metric": "flashToday",
    "xp": 20,
    "coins": 15
  },
  {
    "id": "q_dict",
    "title": "Benar 2 Dikte Audio",
    "target": 2,
    "metric": "dictToday",
    "xp": 20,
    "coins": 15
  },
  {
    "id": "q_fav",
    "title": "Simpan 2 Kata di Vault 13K+",
    "target": 2,
    "metric": "favCount",
    "xp": 15,
    "coins": 10
  }
];

const SHOP_ITEMS = [
  {
    "id": "av_cat",
    "type": "avatar",
    "val": "🐱",
    "name": "Avatar Kucing",
    "price": 30
  },
  {
    "id": "av_fox",
    "type": "avatar",
    "val": "🦊",
    "name": "Avatar Rubah",
    "price": 45
  },
  {
    "id": "av_panda",
    "type": "avatar",
    "val": "🐼",
    "name": "Avatar Panda",
    "price": 50
  },
  {
    "id": "av_rocket",
    "type": "avatar",
    "val": "🚀",
    "name": "Avatar Roket",
    "price": 60
  },
  {
    "id": "av_unicorn",
    "type": "avatar",
    "val": "🦄",
    "name": "Avatar Unicorn",
    "price": 80
  },
  {
    "id": "av_crown",
    "type": "avatar",
    "val": "👑",
    "name": "Avatar Mahkota",
    "price": 100
  },
  {
    "id": "th_matcha",
    "type": "theme",
    "val": "matcha",
    "name": "Tema Matcha Santai",
    "price": 60
  },
  {
    "id": "th_sky",
    "type": "theme",
    "val": "sky",
    "name": "Tema Biru Langit",
    "price": 60
  },
  {
    "id": "pu_freeze",
    "type": "powerup",
    "val": "freeze",
    "name": "Streak Freeze (+1 Pelindung)",
    "price": 40
  },
  {
    "id": "pu_heart",
    "type": "powerup",
    "val": "heart",
    "name": "Nyawa Kuis Ekstra (+1 ❤️)",
    "price": 35
  }
];

const BOT_LEADERBOARD = [
  {
    "name": "Nadia Putri",
    "avatar": "🌸",
    "xp": 640,
    "level": "B1"
  },
  {
    "name": "Raka Pratama",
    "avatar": "🎧",
    "xp": 410,
    "level": "A2"
  },
  {
    "name": "Salsabila",
    "avatar": "✨",
    "xp": 285,
    "level": "A1"
  },
  {
    "name": "Bima Santoso",
    "avatar": "☕",
    "xp": 160,
    "level": "A1"
  },
  {
    "name": "Citra Ayu",
    "avatar": "📚",
    "xp": 95,
    "level": "A0"
  }
];

const AVATAR_OPTIONS = [
  "😊",
  "🎓",
  "🌸",
  "🦊",
  "🎧",
  "☕",
  "⚡",
  "🦋"
];

const DAILY_TIPS = [
  {
    "en": "I am ready!",
    "id": "Saya siap!",
    "tip": "Mulai pelan setiap hari — 5 menit konsisten jauh lebih ampuh daripada 2 jam sekali sebulan!"
  },
  {
    "en": "She is very kind.",
    "id": "Dia sangat baik hati.",
    "tip": "Ingat pasangan IS: He / She / It / nama tunggal."
  },
  {
    "en": "We were at the mall.",
    "id": "Kami berada di mall.",
    "tip": "Kejadian kemarin atau tadi malam? Ganti are jadi were!"
  },
  {
    "en": "Practice makes progress.",
    "id": "Latihan membawa kemajuan.",
    "tip": "Nggak usah takut salah ketik — setiap kesalahan masuk tab Remedial biar gampang diulang!"
  },
  {
    "en": "Did you eat today?",
    "id": "Sudah makan hari ini?",
    "tip": "Setelah kata 'Did', kata kerjanya selalu balik ke bentuk dasar (V1)."
  },
  {
    "en": "I have learned a lot!",
    "id": "Saya sudah belajar banyak!",
    "tip": "Pola 'have/has + V3' cocok banget buat cerita pencapaianmu."
  }
];

