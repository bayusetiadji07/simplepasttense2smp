import type { AssessmentQuestion } from '../types/app';

/**
 * 6-question Diagnostic Test (1 per competency) taken before starting the adventure.
 */
export const DIAGNOSTIC_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'diag_1',
    competency: 'function',
    prompt: 'Manakah penanda waktu (time expression) yang menunjukkan Simple Past Tense?',
    options: ['every morning', 'two days ago', 'tomorrow', 'right now'],
    correctIndex: 1,
    explanationId: '"two days ago" (dua hari lalu) menyatakan kejadian yang sudah selesai di masa lampau.',
  },
  {
    id: 'diag_2',
    competency: 'verbs',
    prompt: 'Bentuk Verb 2 (Past Tense) dari kata kerja “buy” adalah...',
    options: ['buyed', 'buys', 'bought', 'buying'],
    correctIndex: 2,
    explanationId: '"Buy" termasuk irregular verb, sehingga bentuk Verb 2-nya adalah "bought".',
  },
  {
    id: 'diag_3',
    competency: 'positive',
    prompt: 'Lengkapi kalimat positif: “She ___ her grandmother last Sunday.”',
    options: ['visit', 'visits', 'visited', 'visiting'],
    correctIndex: 2,
    explanationId: 'Kalimat positif masa lalu menggunakan pola Subject + Verb 2 → "visited".',
  },
  {
    id: 'diag_4',
    competency: 'negative_interrogative',
    prompt: 'Pilih kalimat negatif Simple Past Tense yang benar:',
    options: [
      'I didn’t went to school yesterday.',
      'I didn’t go to school yesterday.',
      'I don’t went to school yesterday.',
      'I wasn’t go to school yesterday.',
    ],
    correctIndex: 1,
    explanationId: 'Setelah "didn’t" atau "did not", kata kerja harus kembali ke Verb 1 ("go").',
  },
  {
    id: 'diag_5',
    competency: 'was_were',
    prompt: '“They ___ very tired after the football match.”',
    options: ['was', 'were', 'did', 'is'],
    correctIndex: 1,
    explanationId: 'Subjek jamak "They" berpasangan dengan to be lampau "were".',
  },
  {
    id: 'diag_6',
    competency: 'recount',
    prompt: 'Bagian teks recount yang memperkenalkan siapa, kapan, dan di mana peristiwa terjadi disebut...',
    options: ['Orientation', 'Events', 'Reorientation', 'Conclusion'],
    correctIndex: 0,
    explanationId: 'Orientation adalah bagian pembuka recount text yang memuat informasi who, when, dan where.',
  },
];

/**
 * 30-question Final Summative Assessment (exact 5 questions per competency).
 * Each question has 4 unique options and exactly 1 correct answer.
 */
export const FINAL_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // ===== 1. Fungsi & Penanda Waktu (5 soal) =====
  {
    id: 'f1',
    competency: 'function',
    prompt: 'Apa fungsi utama dari Simple Past Tense?',
    options: [
      'Menceritakan kejadian yang sudah selesai di masa lalu',
      'Menceritakan rencana yang akan dilakukan besok',
      'Menyatakan kebiasaan yang dilakukan setiap hari',
      'Menyatakan peristiwa yang sedang berlangsung sekarang',
    ],
    correctIndex: 0,
    explanationId: 'Simple Past Tense digunakan untuk menceritakan aktivitas atau kejadian yang terjadi dan selesai di masa lalu.',
  },
  {
    id: 'f2',
    competency: 'function',
    prompt: 'Manakah kalimat yang menggunakan Simple Past Tense?',
    options: [
      'I play badminton every Sunday.',
      'I played badminton last Sunday.',
      'I am playing badminton now.',
      'I will play badminton tomorrow.',
    ],
    correctIndex: 1,
    explanationId: '"I played badminton last Sunday" memakai Verb 2 (played) dan waktu lampau (last Sunday).',
  },
  {
    id: 'f3',
    competency: 'function',
    prompt: 'Kelompok kata keterangan waktu yang SEMUANYA menunjukkan masa lalu adalah...',
    options: [
      'yesterday, last night, a week ago',
      'today, tomorrow, next week',
      'every day, always, usually',
      'now, at the moment, next month',
    ],
    correctIndex: 0,
    explanationId: 'Yesterday (kemarin), last night (tadi malam), dan a week ago (seminggu lalu) semuanya merujuk pada masa lalu.',
  },
  {
    id: 'f4',
    competency: 'function',
    prompt: 'Perhatikan dua kalimat berikut:\n(1) Rina studies English every evening.\n(2) Rina studied English last night.\nApa perbedaan maknanya?',
    options: [
      'Kalimat (1) adalah kebiasaan rutin, kalimat (2) sudah selesai tadi malam',
      'Kalimat (1) terjadi kemarin, kalimat (2) terjadi besok',
      'Keduanya terjadi di masa depan',
      'Tidak ada perbedaan waktu di antara keduanya',
    ],
    correctIndex: 0,
    explanationId: '"studies every evening" adalah rutinitas saat ini, sedangkan "studied last night" selesai dilakukan tadi malam.',
  },
  {
    id: 'f5',
    competency: 'function',
    prompt: '“My uncle came from Surabaya ___.” Penanda waktu yang tepat untuk melengkapi kalimat adalah...',
    options: ['next Tuesday', 'every week', 'three days ago', 'right now'],
    correctIndex: 2,
    explanationId: 'Karena kata kerjanya "came" (Verb 2), gunakan penanda waktu lampau "three days ago".',
  },

  // ===== 2. Regular & Irregular Verbs (5 soal) =====
  {
    id: 'v1',
    competency: 'verbs',
    prompt: 'Manakah yang merupakan kelompok REGULAR VERBS (kata kerja beraturan)?',
    options: [
      'play, watch, visit, clean',
      'go, eat, buy, see',
      'take, write, have, make',
      'study, go, cook, come',
    ],
    correctIndex: 0,
    explanationId: 'Play→played, watch→watched, visit→visited, dan clean→cleaned semuanya berakhiran -ed (regular).',
  },
  {
    id: 'v2',
    competency: 'verbs',
    prompt: 'Pasangan Verb 1 dan Verb 2 untuk irregular verb yang BENAR adalah...',
    options: ['go — goed', 'eat — eated', 'see — saw', 'write — writed'],
    correctIndex: 2,
    explanationId: 'Bentuk Verb 2 dari "see" adalah "saw". Bentuk lainnya salah (seharusnya went, ate, wrote).',
  },
  {
    id: 'v3',
    competency: 'verbs',
    prompt: 'Bentuk Verb 2 dari kata kerja “study” adalah...',
    options: ['studyed', 'studied', 'studies', 'studying'],
    correctIndex: 1,
    explanationId: 'Kata kerja berakhiran huruf konsonan + y berubah menjadi -ied pada bentuk lampau: study → studied.',
  },
  {
    id: 'v4',
    competency: 'verbs',
    prompt: '“Yesterday, I ___ a story in my notebook.” Kata kerja yang tepat dari (write) adalah...',
    options: ['write', 'writed', 'wrote', 'written'],
    correctIndex: 2,
    explanationId: 'Verb 2 (Past Tense) dari "write" adalah "wrote". "Written" adalah Verb 3.',
  },
  {
    id: 'v5',
    competency: 'verbs',
    prompt: 'Pasangan yang TIDAK tepat di bawah ini adalah...',
    options: ['take — took', 'make — made', 'come — came', 'have — haved'],
    correctIndex: 3,
    explanationId: '"Have" adalah irregular verb, bentuk Verb 2-nya adalah "had", bukan "haved".',
  },

  // ===== 3. Kalimat Positif (5 soal) =====
  {
    id: 'p1',
    competency: 'positive',
    prompt: '“They ___ to the beach with their teacher last Saturday.”',
    options: ['go', 'went', 'goes', 'going'],
    correctIndex: 1,
    explanationId: 'Kalimat positif masa lalu menggunakan Subject + Verb 2 → "went".',
  },
  {
    id: 'p2',
    competency: 'positive',
    prompt: 'Susunan kalimat positif yang paling tepat dari kata acak: movie / last night / a / watched / We',
    options: [
      'We watched a movie last night.',
      'Watched we a movie last night.',
      'We a movie watched last night.',
      'Last night watched we a movie.',
    ],
    correctIndex: 0,
    explanationId: 'Pola kalimat positif Simple Past Tense: Subject (We) + Verb 2 (watched) + Object (a movie) + Time (last night).',
  },
  {
    id: 'p3',
    competency: 'positive',
    prompt: '“My sister ___ delicious fried rice yesterday morning.” (cook)',
    options: ['cook', 'cooks', 'cooked', 'cooking'],
    correctIndex: 2,
    explanationId: 'Karena waktu sudah berlalu ("yesterday morning"), gunakan Verb 2 "cooked".',
  },
  {
    id: 'p4',
    competency: 'positive',
    prompt: '“Dina ___ a new jacket at the market yesterday.” (buy)',
    options: ['bought', 'buyed', 'buys', 'buy'],
    correctIndex: 0,
    explanationId: 'Irregular verb "buy" berubah menjadi "bought" pada kalimat positif lampau.',
  },
  {
    id: 'p5',
    competency: 'positive',
    prompt: 'Manakah kalimat positif Simple Past Tense yang BENAR?',
    options: [
      'I visited my cousin two days ago.',
      'I visit my cousin two days ago.',
      'I visiting my cousin two days ago.',
      'I visits my cousin two days ago.',
    ],
    correctIndex: 0,
    explanationId: 'Hanya "I visited my cousin two days ago" yang memakai Verb 2 (visited) sesuai penanda waktu lampau.',
  },

  // ===== 4. Kalimat Negatif & Interogatif (5 soal) =====
  {
    id: 'ni1',
    competency: 'negative_interrogative',
    prompt: 'Ubahlah ke kalimat negatif: “She played chess yesterday.”',
    options: [
      'She did not played chess yesterday.',
      'She did not play chess yesterday.',
      'She does not play chess yesterday.',
      'She was not play chess yesterday.',
    ],
    correctIndex: 1,
    explanationId: 'Kalimat negatif: Subject + did not + Verb 1 ("play").',
  },
  {
    id: 'ni2',
    competency: 'negative_interrogative',
    prompt: '“___ you watch the football match last night?”',
    options: ['Do', 'Are', 'Did', 'Were'],
    correctIndex: 2,
    explanationId: 'Pertanyaan verbal tentang kejadian tadi malam ("watch" = Verb 1) menggunakan kata bantu "Did".',
  },
  {
    id: 'ni3',
    competency: 'negative_interrogative',
    prompt: 'Pilih kalimat yang BENAR secara tata bahasa:',
    options: [
      'We didn’t went to the zoo.',
      'We didn’t gone to the zoo.',
      'We didn’t go to the zoo.',
      'We didn’t going to the zoo.',
    ],
    correctIndex: 2,
    explanationId: 'Setelah "didn’t", kata kerja wajib kembali ke bentuk dasar (Verb 1): "go".',
  },
  {
    id: 'ni4',
    competency: 'negative_interrogative',
    prompt: '“Did Andi ___ his homework before dinner?”',
    options: ['do', 'did', 'done', 'does'],
    correctIndex: 0,
    explanationId: 'Karena sudah ada "Did" di awal kalimat tanya, gunakan Verb 1 "do".',
  },
  {
    id: 'ni5',
    competency: 'negative_interrogative',
    prompt: '“Did they buy souvenirs in Bali?” — Jawaban singkat negatif yang tepat:',
    options: ['No, they don’t.', 'No, they weren’t.', 'No, they didn’t.', 'No, they not.'],
    correctIndex: 2,
    explanationId: 'Pertanyaan dengan "Did" dijawab singkat negatif dengan "No, they didn’t."',
  },

  // ===== 5. Was / Were (5 soal) =====
  {
    id: 'ww1',
    competency: 'was_were',
    prompt: '“I ___ at the library yesterday afternoon.”',
    options: ['was', 'were', 'did', 'am'],
    correctIndex: 0,
    explanationId: 'Subjek "I" pada kalimat nominal lampau menggunakan "was".',
  },
  {
    id: 'ww2',
    competency: 'was_were',
    prompt: '“Sinta and Maya ___ very happy after winning the competition.”',
    options: ['was', 'were', 'did', 'is'],
    correctIndex: 1,
    explanationId: '"Sinta and Maya" adalah subjek jamak (setara "they"), sehingga menggunakan "were".',
  },
  {
    id: 'ww3',
    competency: 'was_were',
    prompt: '“___ you at home last night?” — “Yes, I was.”',
    options: ['Was', 'Did', 'Were', 'Are'],
    correctIndex: 2,
    explanationId: 'Subjek "you" selalu menggunakan "Were" dalam kalimat nominal Simple Past Tense.',
  },
  {
    id: 'ww4',
    competency: 'was_were',
    prompt: '“The test ___ very easy, so I ___ not ask for help.”',
    options: ['was — did', 'did — was', 'were — did', 'was — was'],
    correctIndex: 0,
    explanationId: '"easy" adalah kata sifat (kalimat nominal → was), sedangkan "ask" adalah kata kerja aksi (kalimat verbal negatif → did not ask).',
  },
  {
    id: 'ww5',
    competency: 'was_were',
    prompt: 'Kalimat yang menggunakan to be lampau secara TEPAT adalah...',
    options: [
      'He were my best friend in elementary school.',
      'They was in Jakarta last month.',
      'She was late for school yesterday.',
      'We was tired after cycling.',
    ],
    correctIndex: 2,
    explanationId: 'I/He/She/It memakai "was" (She was late), sedangkan You/We/They memakai "were".',
  },

  // ===== 6. Pemahaman Teks Recount (5 soal) =====
  {
    id: 'rc1',
    competency: 'recount',
    context:
      'Last Sunday, I went to the beach with my family. We arrived in the morning. I played in the sand and swam with my brother. We ate delicious food together. I felt very happy. It was a wonderful day.',
    prompt: 'When did the writer go to the beach?',
    options: ['Last Saturday', 'Last Sunday', 'Yesterday afternoon', 'Two weeks ago'],
    correctIndex: 1,
    explanationId: 'Kalimat pertama teks menyatakan: "Last Sunday, I went to the beach with my family."',
  },
  {
    id: 'rc2',
    competency: 'recount',
    context:
      'Last Sunday, I went to the beach with my family. We arrived in the morning. I played in the sand and swam with my brother. We ate delicious food together. I felt very happy. It was a wonderful day.',
    prompt: 'Who did the writer swim with?',
    options: ['His/her father', 'His/her friend', 'His/her brother', 'His/her cousin'],
    correctIndex: 2,
    explanationId: 'Di teks tertulis: "I played in the sand and swam with my brother."',
  },
  {
    id: 'rc3',
    competency: 'recount',
    context:
      'Last Sunday, I went to the beach with my family. We arrived in the morning. I played in the sand and swam with my brother. We ate delicious food together. I felt very happy. It was a wonderful day.',
    prompt: 'Kalimat “I felt very happy. It was a wonderful day.” termasuk bagian...',
    options: ['Orientation', 'Events', 'Reorientation', 'Resolution'],
    correctIndex: 2,
    explanationId: 'Bagian akhir yang berisi perasaan penulis dan kesan penutup disebut Reorientation.',
  },
  {
    id: 'rc4',
    competency: 'recount',
    context:
      'Last weekend, Bima visited his grandparents in Yogyakarta. First, he helped his grandfather water the plants. After that, he bought traditional snacks at the market. He really enjoyed his short trip.',
    prompt: 'What did Bima do FIRST after visiting his grandparents?',
    options: [
      'He bought traditional snacks',
      'He helped his grandfather water the plants',
      'He went back to school',
      'He swam at the beach',
    ],
    correctIndex: 1,
    explanationId: 'Teks menyebutkan: "First, he helped his grandfather water the plants."',
  },
  {
    id: 'rc5',
    competency: 'recount',
    prompt: 'Urutan struktur recount text yang BENAR adalah...',
    options: [
      'Events → Orientation → Reorientation',
      'Orientation → Reorientation → Events',
      'Orientation → Events → Reorientation',
      'Reorientation → Events → Orientation',
    ],
    correctIndex: 2,
    explanationId: 'Struktur baku recount text adalah Orientation (pembuka), Events (urutan kejadian), dan Reorientation (penutup/kesan).',
  },
];
