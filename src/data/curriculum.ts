import type { LevelMeta } from '../types/app';

export const LEVELS_META: LevelMeta[] = [
  {
    id: 1,
    competency: 'function',
    title: 'Discover the Past',
    regionName: 'Desa Jam Waktu',
    shortDescId: 'Pahami fungsi Simple Past Tense dan penanda waktu lampau.',
    objectiveId: 'Membedakan aktivitas sekarang vs masa lalu dan mengenali time expressions lampau.',
    mapX: 25,
    mapY: 64,
    accentHex: '#1E3A8A',
    activityIds: ['l1_timeline', 'l1_time_expressions'],
    maxActivityScore: 10,
  },
  {
    id: 2,
    competency: 'verbs',
    title: 'Verb Explorer',
    regionName: 'Hutan Kata Kerja',
    shortDescId: 'Kuasai perubahan Regular dan Irregular Verbs (V1 → V2).',
    objectiveId: 'Mengelompokkan dan memasangkan Verb 1 dan Verb 2 dengan tepat.',
    mapX: 55,
    mapY: 75,
    accentHex: '#0D9488',
    activityIds: ['l2_matching', 'l2_classify', 'l2_guess'],
    maxActivityScore: 22,
  },
  {
    id: 3,
    competency: 'positive',
    title: 'Sentence Builder',
    regionName: 'Kota Jembatan Kalimat',
    shortDescId: 'Susun kalimat positif menggunakan pola Subject + Verb 2.',
    objectiveId: 'Membentuk kalimat positif Simple Past Tense yang runtut dan bermakna.',
    mapX: 50,
    mapY: 43,
    accentHex: '#0284C7',
    activityIds: ['l3_scramble', 'l3_pick_v2', 'l3_scene_fill'],
    maxActivityScore: 12,
  },
  {
    id: 4,
    competency: 'negative_interrogative',
    title: 'Grammar Detective',
    regionName: 'Alun-Alun Lentera Misteri',
    shortDescId: 'Temukan kesalahan umum dan kuasai kalimat negatif & tanya.',
    objectiveId: 'Menggunakan did not + Verb 1 dan Did + Subject + Verb 1 + ? tanpa jebakan V2.',
    mapX: 73,
    mapY: 53,
    accentHex: '#1E3A8A',
    activityIds: ['l4_find_mistake', 'l4_transform', 'l4_quiz'],
    maxActivityScore: 12,
  },
  {
    id: 5,
    competency: 'was_were',
    title: 'Was or Were?',
    regionName: 'Mercusuar Kembar',
    shortDescId: 'Bedakan penggunaan was/were dengan tepat pada kalimat nominal.',
    objectiveId: 'Menggunakan was/were sesuai subjek serta membedakan verbal (did) vs nominal (was/were).',
    mapX: 80,
    mapY: 27,
    accentHex: '#0D9488',
    activityIds: ['l5_was_were', 'l5_complete', 'l5_quiz'],
    maxActivityScore: 14,
  },
  {
    id: 6,
    competency: 'recount',
    title: 'My Story Challenge',
    regionName: 'Observatorium Cerita',
    shortDescId: 'Tulis cerita pengalaman masa lalu dalam bentuk Digital Story.',
    objectiveId: 'Memahami struktur Orientation, Events, Reorientation dan menulis recount text sederhana.',
    mapX: 31,
    mapY: 20,
    accentHex: '#D97706',
    activityIds: ['l6_order', 'l6_cloze'],
    maxActivityScore: 9,
  },
];

// ===== LEVEL 1: DISCOVER THE PAST =====
export const L1_TIMELINE_ITEMS = [
  {
    id: 'tl1',
    sentence: 'I played football yesterday.',
    translation: 'Saya bermain sepak bola kemarin.',
    clue: 'played · yesterday',
    scene: 'football',
    isPast: true,
    explanationId: 'Kata kerja "played" (V2) dan keterangan waktu "yesterday" menunjukkan kejadian sudah selesai di masa lalu.',
  },
  {
    id: 'tl2',
    sentence: 'I play football every day.',
    translation: 'Saya bermain sepak bola setiap hari.',
    clue: 'play · every day',
    scene: 'football',
    isPast: false,
    explanationId: '"play" (V1) dan "every day" menyatakan kebiasaan sekarang (Simple Present Tense).',
  },
  {
    id: 'tl3',
    sentence: 'She visited her grandmother last Sunday.',
    translation: 'Dia mengunjungi neneknya hari Minggu lalu.',
    clue: 'visited · last Sunday',
    scene: 'visit',
    isPast: true,
    explanationId: '"visited" (V2) dan "last Sunday" menandakan aktivitas berlangsung pada hari Minggu yang telah lewat.',
  },
  {
    id: 'tl4',
    sentence: 'They are studying English right now.',
    translation: 'Mereka sedang belajar bahasa Inggris sekarang.',
    clue: 'are studying · right now',
    scene: 'study',
    isPast: false,
    explanationId: '"are studying" dan "right now" menunjukkan aktivitas sedang terjadi saat ini.',
  },
  {
    id: 'tl5',
    sentence: 'We watched a movie two days ago.',
    translation: 'Kami menonton film dua hari yang lalu.',
    clue: 'watched · two days ago',
    scene: 'movie',
    isPast: true,
    explanationId: '"watched" (V2) dan "two days ago" menandakan peristiwa sudah selesai dua hari yang lalu.',
  },
];

export const L1_TIME_EXPRESSIONS = [
  { id: 'te1', phrase: 'yesterday', meaning: 'kemarin', isPast: true, explanationId: '"yesterday" adalah penanda waktu masa lalu.' },
  { id: 'te2', phrase: 'every morning', meaning: 'setiap pagi', isPast: false, explanationId: '"every morning" menunjukkan kebiasaan rutin saat ini.' },
  { id: 'te3', phrase: 'last week', meaning: 'minggu lalu', isPast: true, explanationId: '"last week" merujuk pada waktu yang sudah berlalu.' },
  { id: 'te4', phrase: 'tomorrow', meaning: 'besok', isPast: false, explanationId: '"tomorrow" merujuk pada masa depan (future).' },
  { id: 'te5', phrase: 'two days ago', meaning: 'dua hari yang lalu', isPast: true, explanationId: 'Pola "... ago" selalu menandakan Simple Past Tense.' },
];

// ===== LEVEL 2: VERB EXPLORER =====
export interface VerbEntry {
  v1: string;
  v2: string;
  meaningId: string;
  type: 'regular' | 'irregular';
  noteId: string;
}

export const REGULAR_VERBS: VerbEntry[] = [
  { v1: 'Play', v2: 'Played', meaningId: 'bermain', type: 'regular', noteId: 'Tambahkan -ed langsung setelah vokal + y.' },
  { v1: 'Watch', v2: 'Watched', meaningId: 'menonton', type: 'regular', noteId: 'Tambahkan akhiran -ed.' },
  { v1: 'Visit', v2: 'Visited', meaningId: 'mengunjungi', type: 'regular', noteId: 'Tambahkan akhiran -ed.' },
  { v1: 'Study', v2: 'Studied', meaningId: 'belajar', type: 'regular', noteId: 'Konsonan + y berubah menjadi -ied.' },
  { v1: 'Clean', v2: 'Cleaned', meaningId: 'membersihkan', type: 'regular', noteId: 'Tambahkan akhiran -ed.' },
  { v1: 'Cook', v2: 'Cooked', meaningId: 'memasak', type: 'regular', noteId: 'Tambahkan akhiran -ed.' },
  { v1: 'Walk', v2: 'Walked', meaningId: 'berjalan kaki', type: 'regular', noteId: 'Tambahkan akhiran -ed.' },
];

export const IRREGULAR_VERBS: VerbEntry[] = [
  { v1: 'Go', v2: 'Went', meaningId: 'pergi', type: 'irregular', noteId: 'Berubah bentuk tidak beraturan (bukan "goed").' },
  { v1: 'Eat', v2: 'Ate', meaningId: 'makan', type: 'irregular', noteId: 'Berubah bentuk menjadi ate.' },
  { v1: 'Buy', v2: 'Bought', meaningId: 'membeli', type: 'irregular', noteId: 'Berubah bentuk menjadi bought.' },
  { v1: 'See', v2: 'Saw', meaningId: 'melihat', type: 'irregular', noteId: 'Berubah bentuk menjadi saw.' },
  { v1: 'Take', v2: 'Took', meaningId: 'mengambil / memotret', type: 'irregular', noteId: 'Berubah bentuk menjadi took.' },
  { v1: 'Write', v2: 'Wrote', meaningId: 'menulis', type: 'irregular', noteId: 'Berubah bentuk menjadi wrote.' },
  { v1: 'Have', v2: 'Had', meaningId: 'memiliki / mengalami', type: 'irregular', noteId: 'Berubah bentuk menjadi had.' },
  { v1: 'Do', v2: 'Did', meaningId: 'mengerjakan', type: 'irregular', noteId: 'Berubah bentuk menjadi did.' },
  { v1: 'Make', v2: 'Made', meaningId: 'membuat', type: 'irregular', noteId: 'Berubah bentuk menjadi made.' },
  { v1: 'Come', v2: 'Came', meaningId: 'datang', type: 'irregular', noteId: 'Berubah bentuk menjadi came.' },
];

export const ALL_VERBS: VerbEntry[] = [...REGULAR_VERBS, ...IRREGULAR_VERBS];

export const L2_MATCH_SUBSET: VerbEntry[] = [
  REGULAR_VERBS[0], // Play -> Played
  REGULAR_VERBS[3], // Study -> Studied
  IRREGULAR_VERBS[0], // Go -> Went
  IRREGULAR_VERBS[1], // Eat -> Ate
  IRREGULAR_VERBS[2], // Buy -> Bought
  IRREGULAR_VERBS[3], // See -> Saw
];

export const L2_CLASSIFY_SUBSET: VerbEntry[] = [
  REGULAR_VERBS[1], // Watch
  IRREGULAR_VERBS[4], // Take
  REGULAR_VERBS[2], // Visit
  IRREGULAR_VERBS[5], // Write
  REGULAR_VERBS[4], // Clean
  IRREGULAR_VERBS[6], // Have
  REGULAR_VERBS[5], // Cook
  IRREGULAR_VERBS[8], // Make
  REGULAR_VERBS[6], // Walk
  IRREGULAR_VERBS[9], // Come
];

export const L2_GUESS_ITEMS = [
  {
    id: 'g1',
    v1: 'Study',
    meaning: 'belajar',
    options: ['Studyed', 'Studied', 'Studies', 'Studying'],
    answer: 'Studied',
    explanationId: 'Kata kerja berakhiran konsonan + y (study) berubah menjadi -ied → studied.',
  },
  {
    id: 'g2',
    v1: 'Go',
    meaning: 'pergi',
    options: ['Goed', 'Going', 'Went', 'Gone'],
    answer: 'Went',
    explanationId: '"Go" adalah irregular verb sehingga bentuk Verb 2-nya adalah "went".',
  },
  {
    id: 'g3',
    v1: 'Buy',
    meaning: 'membeli',
    options: ['Buyed', 'Bought', 'Brought', 'Buys'],
    answer: 'Bought',
    explanationId: 'Bentuk Verb 2 dari "buy" adalah "bought" (hati-hati: "brought" dari bring).',
  },
  {
    id: 'g4',
    v1: 'Write',
    meaning: 'menulis',
    options: ['Writed', 'Wrote', 'Written', 'Writes'],
    answer: 'Wrote',
    explanationId: 'Bentuk Verb 2 dari "write" adalah "wrote". "Written" adalah Verb 3.',
  },
  {
    id: 'g5',
    v1: 'Do',
    meaning: 'mengerjakan',
    options: ['Doed', 'Does', 'Did', 'Done'],
    answer: 'Did',
    explanationId: 'Bentuk Verb 2 dari "do" adalah "did".',
  },
  {
    id: 'g6',
    v1: 'Visit',
    meaning: 'mengunjungi',
    options: ['Visited', 'Visitted', 'Visits', 'Visit'],
    answer: 'Visited',
    explanationId: '"Visit" adalah regular verb — cukup tambahkan akhiran -ed → visited.',
  },
];

// ===== LEVEL 3: SENTENCE BUILDER =====
export const L3_SCRAMBLE_ITEMS = [
  {
    id: 'sc1',
    hintId: 'Saya mengunjungi nenek saya kemarin.',
    words: ['visited', 'I', 'yesterday.', 'grandmother', 'my'],
    answer: 'I visited my grandmother yesterday.',
    explanationId: 'Pola kalimat positif: Subject (I) + Verb 2 (visited) + Object (my grandmother) + Time (yesterday).',
  },
  {
    id: 'sc2',
    hintId: 'Dia (perempuan) menonton film tadi malam.',
    words: ['a movie', 'last night.', 'watched', 'She'],
    answer: 'She watched a movie last night.',
    explanationId: 'Subject (She) + Verb 2 (watched) + Object (a movie) + Time (last night).',
  },
  {
    id: 'sc3',
    hintId: 'Mereka pergi ke pantai minggu lalu.',
    words: ['to the beach', 'last week.', 'They', 'went'],
    answer: 'They went to the beach last week.',
    explanationId: 'Subject (They) + Irregular Verb 2 (went) + Complement (to the beach) + Time (last week).',
  },
  {
    id: 'sc4',
    hintId: 'Kami makan nasi goreng dua hari yang lalu.',
    words: ['fried rice', 'ate', 'two days ago.', 'We'],
    answer: 'We ate fried rice two days ago.',
    explanationId: 'Subject (We) + Irregular Verb 2 (ate) + Object (fried rice) + Time (two days ago).',
  },
];

export const L3_PICK_V2_ITEMS = [
  {
    id: 'pv1',
    before: 'Raka',
    after: 'a new notebook at the bookstore yesterday.',
    baseVerb: 'buy',
    options: ['buy', 'buys', 'bought', 'buyed'],
    answer: 'bought',
    explanationId: 'Kalimat positif masa lalu (yesterday) menggunakan Verb 2 dari buy, yaitu "bought".',
  },
  {
    id: 'pv2',
    before: 'Nadia',
    after: 'her bedroom before dinner last night.',
    baseVerb: 'clean',
    options: ['clean', 'cleaned', 'cleans', 'cleaning'],
    answer: 'cleaned',
    explanationId: '"Clean" adalah regular verb, sehingga bentuk Verb 2-nya adalah "cleaned".',
  },
  {
    id: 'pv3',
    before: 'My father',
    after: 'delicious soup last night.',
    baseVerb: 'cook',
    options: ['cooked', 'cook', 'cooks', 'cooking'],
    answer: 'cooked',
    explanationId: 'Untuk menceritakan kegiatan tadi malam (last night), gunakan Verb 2 "cooked".',
  },
  {
    id: 'pv4',
    before: 'We',
    after: 'beautiful photos at the museum last Sunday.',
    baseVerb: 'take',
    options: ['take', 'taked', 'took', 'taken'],
    answer: 'took',
    explanationId: '"Take" adalah irregular verb — bentuk Verb 2-nya adalah "took".',
  },
];

export const L3_SCENE_FILL_ITEMS = [
  {
    id: 'sf1',
    contextId: 'Situasi: Kemarin hujan turun sehingga Dina belajar di rumah.',
    prompt: 'Dina ___ for the English test at home yesterday.',
    options: ['studied', 'study', 'studies', 'studying'],
    answer: 'studied',
    explanationId: 'Gunakan Verb 2 dari study → "studied".',
  },
  {
    id: 'sf2',
    contextId: 'Situasi: Hari Minggu lalu, kami berjalan kaki di taman.',
    prompt: 'We ___ around the park last Sunday morning.',
    options: ['walk', 'walked', 'walks', 'walking'],
    answer: 'walked',
    explanationId: '"Last Sunday morning" menandakan masa lalu, sehingga pilih "walked".',
  },
  {
    id: 'sf3',
    contextId: 'Situasi: Kemarin pagi, ibu membuat kue ulang tahun untuk adik.',
    prompt: 'My mother ___ a birthday cake yesterday morning.',
    options: ['maked', 'makes', 'make', 'made'],
    answer: 'made',
    explanationId: 'Verb 2 dari irregular verb "make" adalah "made".',
  },
  {
    id: 'sf4',
    contextId: 'Situasi: Tadi malam, teman-temanku datang ke rumahku.',
    prompt: 'My friends ___ to my house last night.',
    options: ['came', 'come', 'comed', 'comes'],
    answer: 'came',
    explanationId: 'Verb 2 dari irregular verb "come" adalah "came".',
  },
];

// ===== LEVEL 4: GRAMMAR DETECTIVE =====
export const L4_MISTAKE_ITEMS = [
  {
    id: 'fm1',
    words: ['I', "didn't", 'went', 'to', 'school', 'yesterday.'],
    wrongIndex: 2,
    corrected: "I didn't go to school yesterday.",
    correctWord: 'go',
    explanationId: 'Setelah didn’t / did not, kata kerja wajib kembali ke Verb 1: "went" → "go".',
  },
  {
    id: 'fm2',
    words: ['Did', 'you', 'played', 'football', 'last', 'Sunday?'],
    wrongIndex: 2,
    corrected: 'Did you play football last Sunday?',
    correctWord: 'play',
    explanationId: 'Dalam kalimat tanya dengan Did, kata kerja kembali ke Verb 1: "played" → "play".',
  },
  {
    id: 'fm3',
    words: ['She', 'did', 'not', 'watched', 'TV', 'last', 'night.'],
    wrongIndex: 3,
    corrected: 'She did not watch TV last night.',
    correctWord: 'watch',
    explanationId: 'Setelah "did not", kata kerja harus Verb 1: "watched" → "watch".',
  },
  {
    id: 'fm4',
    words: ['Did', 'they', 'bought', 'snacks', 'at', 'the', 'canteen?'],
    wrongIndex: 2,
    corrected: 'Did they buy snacks at the canteen?',
    correctWord: 'buy',
    explanationId: 'Pada kalimat interogatif "Did + S + V1?", gunakan "buy", bukan "bought".',
  },
];

export const L4_TRANSFORM_ITEMS = [
  {
    id: 'tr1',
    positive: 'I played football yesterday.',
    targetType: 'Negatif (−)',
    options: [
      'I did not played football yesterday.',
      'I did not play football yesterday.',
      'I do not play football yesterday.',
      'I was not play football yesterday.',
    ],
    answer: 'I did not play football yesterday.',
    explanationId: 'Pola kalimat negatif: Subject + did not + Verb 1 + Object/Time.',
  },
  {
    id: 'tr2',
    positive: 'She went to the library.',
    targetType: 'Tanya (?)',
    options: [
      'Did she went to the library?',
      'Does she go to the library?',
      'Did she go to the library?',
      'Was she go to the library?',
    ],
    answer: 'Did she go to the library?',
    explanationId: 'Pola kalimat tanya: Did + Subject + Verb 1 + ? ("went" kembali menjadi "go").',
  },
  {
    id: 'tr3',
    positive: 'They ate pizza last night.',
    targetType: 'Negatif (−)',
    options: [
      'They didn’t eat pizza last night.',
      'They didn’t ate pizza last night.',
      'They don’t eat pizza last night.',
      'They weren’t eat pizza last night.',
    ],
    answer: 'They didn’t eat pizza last night.',
    explanationId: 'Setelah didn’t, gunakan Verb 1 dari ate yaitu "eat".',
  },
  {
    id: 'tr4',
    positive: 'Raka wrote a letter.',
    targetType: 'Tanya (?)',
    options: [
      'Did Raka wrote a letter?',
      'Did Raka write a letter?',
      'Was Raka write a letter?',
      'Do Raka wrote a letter?',
    ],
    answer: 'Did Raka write a letter?',
    explanationId: 'Pada kalimat tanya Simple Past, gunakan "Did" dan ubah "wrote" kembali menjadi "write".',
  },
];

export const L4_QUIZ_ITEMS = [
  {
    id: 'q4_1',
    prompt: 'Manakah kalimat negatif yang BENAR?',
    options: [
      'My brother didn’t saw the cat.',
      'My brother didn’t see the cat.',
      'My brother not saw the cat.',
      'My brother doesn’t saw the cat.',
    ],
    answer: 'My brother didn’t see the cat.',
    explanationId: 'Gunakan "didn’t" diikuti Verb 1 ("see").',
  },
  {
    id: 'q4_2',
    prompt: '“Did Budi finish his homework?” — Jawaban pendek yang tepat jika YA adalah...',
    options: ['Yes, he does.', 'Yes, he did.', 'Yes, he was.', 'Yes, he finished.'],
    answer: 'Yes, he did.',
    explanationId: 'Pertanyaan dengan "Did" dijawab singkat dengan "Yes, subject + did." atau "No, subject + didn’t."',
  },
  {
    id: 'q4_3',
    prompt: 'Lengkapi kalimat berikut: “We ___ visit the zoo last month because it rained.”',
    options: ['did not', 'do not', 'were not', 'are not'],
    answer: 'did not',
    explanationId: 'Karena ada kata kerja (Verb 1) "visit" dan waktu lampau "last month", gunakan "did not".',
  },
  {
    id: 'q4_4',
    prompt: 'Pilih kalimat tanya yang tepat secara tata bahasa:',
    options: [
      'Did your mother cooked dinner?',
      'Did your mother cooks dinner?',
      'Did your mother cook dinner?',
      'Was your mother cook dinner?',
    ],
    answer: 'Did your mother cook dinner?',
    explanationId: 'Pola kalimat tanya verbal masa lalu adalah Did + Subject + Verb 1 ("cook") + ?.',
  },
];

// ===== LEVEL 5: WAS OR WERE? =====
export const L5_WAS_WERE_CHALLENGE = [
  { id: 'ww1', subject: 'I', rest: 'happy yesterday.', answer: 'was', explanationId: 'Subjek "I" berpasangan dengan "was".' },
  { id: 'ww2', subject: 'She', rest: 'at home last night.', answer: 'was', explanationId: 'Subjek tunggal "She" berpasangan dengan "was".' },
  { id: 'ww3', subject: 'They', rest: 'tired after the match.', answer: 'were', explanationId: 'Subjek jamak "They" berpasangan dengan "were".' },
  { id: 'ww4', subject: 'We', rest: 'at school last Monday morning.', answer: 'were', explanationId: 'Subjek "We" berpasangan dengan "were".' },
  { id: 'ww5', subject: 'The weather', rest: 'very sunny last Sunday.', answer: 'was', explanationId: '"The weather" adalah subjek tunggal (it), sehingga menggunakan "was".' },
  { id: 'ww6', subject: 'You', rest: 'late for class yesterday.', answer: 'were', explanationId: 'Subjek "You" selalu berpasangan dengan "were".' },
];

export const L5_COMPLETE_ITEMS = [
  {
    id: 'wc1',
    prompt: '___ your parents at the beach yesterday?',
    options: ['Was', 'Were', 'Did', 'Are'],
    answer: 'Were',
    explanationId: 'Kalimat nominal tanpa kata kerja aksi + subjek jamak "your parents" (they) → "Were".',
  },
  {
    id: 'wc2',
    prompt: 'I ___ not angry with you last night.',
    options: ['was', 'were', 'did', 'do'],
    answer: 'was',
    explanationId: '"angry" adalah kata sifat (kalimat nominal) dengan subjek "I" → "was".',
  },
  {
    id: 'wc3',
    prompt: '___ they play badminton after school yesterday?',
    options: ['Was', 'Were', 'Did', 'Do'],
    answer: 'Did',
    explanationId: 'Ada kata kerja aksi "play" (kalimat verbal) dan penanda waktu lampau "yesterday", jadi gunakan "Did"!',
  },
  {
    id: 'wc4',
    prompt: 'The books ___ on the table two hours ago.',
    options: ['was', 'were', 'did', 'is'],
    answer: 'were',
    explanationId: '"The books" berbentuk jamak (lebih dari satu), sehingga gunakan "were".',
  },
];

export const L5_QUIZ_ITEMS = [
  {
    id: 'q5_1',
    prompt: 'Manakah yang merupakan kalimat NOMINAL (menggunakan was/were)?',
    options: [
      'He watched a movie yesterday.',
      'He did not come to school.',
      'He was very excited yesterday.',
      'Did he buy a book?',
    ],
    answer: 'He was very excited yesterday.',
    explanationId: 'Kalimat nominal menjelaskan kondisi/sifat/lokasi tanpa kata kerja aksi utama ("was excited").',
  },
  {
    id: 'q5_2',
    prompt: '“Were the students in the classroom?” — Jawaban negatif yang benar:',
    options: [
      'No, they didn’t.',
      'No, they wasn’t.',
      'No, they weren’t.',
      'No, they aren’t.',
    ],
    answer: 'No, they weren’t.',
    explanationId: 'Pertanyaan menggunakan "Were" dan subjek jamak "the students" (they) dijawab "No, they weren’t."',
  },
  {
    id: 'q5_3',
    prompt: 'Kalimat mana yang SALAH?',
    options: [
      'Sinta was at the library.',
      'We were not hungry.',
      'Did you went home early?',
      'Was he your classmate?',
    ],
    answer: 'Did you went home early?',
    explanationId: 'Seharusnya "Did you go home early?" karena setelah Did harus Verb 1.',
  },
  {
    id: 'q5_4',
    prompt: 'Pilih pasangan yang paling tepat: “I ___ sick yesterday, so I ___ not go to school.”',
    options: [
      'was — did',
      'did — was',
      'were — did',
      'was — was',
    ],
    answer: 'was — did',
    explanationId: '"sick" adalah kata sifat (nominal → was), sedangkan "go" adalah kata kerja aksi (verbal → did not go).',
  },
];

// ===== LEVEL 6: MY STORY CHALLENGE =====
export const SAMPLE_STORY = {
  title: 'My Last Holiday',
  orientation: 'Last Sunday, I went to the beach with my family.',
  events: 'We arrived in the morning. I played in the sand and swam with my brother. We ate delicious food together.',
  reorientation: 'I felt very happy. It was a wonderful day.',
  translation:
    'Hari Minggu lalu, saya pergi ke pantai bersama keluarga. Kami tiba di pagi hari. Saya bermain pasir dan berenang bersama adik/kakak laki-laki saya. Kami makan makanan lezat bersama. Saya merasa sangat senang. Itu adalah hari yang indah.',
};

export const L6_ORDER_ITEMS = [
  {
    id: 'ord_events',
    role: 'Events',
    labelHint: 'Rangkaian peristiwa yang terjadi secara berurutan',
    text: 'First, we visited the aquarium and saw colorful fish. After that, we bought souvenirs and ate lunch together.',
    correctPosition: 1,
  },
  {
    id: 'ord_reorientation',
    role: 'Reorientation',
    labelHint: 'Penutup dan kesan/perasaan akhir',
    text: 'Finally, we went home in the afternoon. I felt tired but very happy. It was an unforgettable trip.',
    correctPosition: 2,
  },
  {
    id: 'ord_orientation',
    role: 'Orientation',
    labelHint: 'Pembuka: siapa, kapan, dan di mana',
    text: 'Last Saturday, my family and I went to the city park by car.',
    correctPosition: 0,
  },
];

export const L6_CLOZE_ITEMS = [
  {
    id: 'cz1',
    before: 'Last weekend, I',
    after: 'to my uncle’s house in Bandung.',
    options: ['go', 'went', 'goed', 'gone'],
    answer: 'went',
  },
  {
    id: 'cz2',
    before: 'We',
    after: 'in the morning and greeted everyone.',
    options: ['arrive', 'arrives', 'arrived', 'arriving'],
    answer: 'arrived',
  },
  {
    id: 'cz3',
    before: 'In the afternoon, my cousin and I',
    after: 'many photos at the garden.',
    options: ['take', 'took', 'taken', 'taked'],
    answer: 'took',
  },
  {
    id: 'cz4',
    before: 'Then, we',
    after: 'local snacks together.',
    options: ['eat', 'eats', 'ate', 'eated'],
    answer: 'ate',
  },
  {
    id: 'cz5',
    before: 'At night, I',
    after: 'a short note in my diary.',
    options: ['wrote', 'write', 'writed', 'written'],
    answer: 'wrote',
  },
  {
    id: 'cz6',
    before: 'It',
    after: 'a really fun weekend!',
    options: ['were', 'did', 'is', 'was'],
    answer: 'was',
  },
];

export const STORY_THEMES = [
  {
    id: 'holiday',
    title: 'My Last Holiday',
    promptId: 'Ceritakan liburan terakhir kamu bersama keluarga atau teman.',
    starters: {
      orientation: 'Last holiday, I went to ___ with ___.',
      events: 'We arrived at ___. First, I ___. Then, we ___.',
      reorientation: 'I felt very ___. It was a ___ day.',
    },
  },
  {
    id: 'weekend',
    title: 'My Weekend',
    promptId: 'Bagaimana kamu menghabiskan akhir pekan lalu di rumah atau di luar rumah?',
    starters: {
      orientation: 'Last weekend, I stayed at ___ with ___.',
      events: 'In the morning, I ___. After that, I ___.',
      reorientation: 'It was a relaxing weekend and I felt ___.',
    },
  },
  {
    id: 'unforgettable',
    title: 'My Unforgettable Experience',
    promptId: 'Ceritakan satu pengalaman seru atau berkesan yang tidak pernah kamu lupakan.',
    starters: {
      orientation: 'Two months ago, I had an unforgettable experience at ___.',
      events: 'I ___ and saw ___. Suddenly, ___.',
      reorientation: 'I was so ___ and I will always remember that day.',
    },
  },
  {
    id: 'school',
    title: 'My School Activities Yesterday',
    promptId: 'Ceritakan kegiatan belajarmu atau aktivitas di sekolah kemarin.',
    starters: {
      orientation: 'Yesterday, I went to school with ___.',
      events: 'We studied ___ in the morning. During break time, we ___.',
      reorientation: 'After school, I went home and felt ___.',
    },
  },
];

export const STORY_WORD_BANK = [
  'went', 'visited', 'played', 'watched', 'ate', 'bought', 'saw', 'took',
  'studied', 'cleaned', 'cooked', 'walked', 'made', 'had', 'was', 'were',
  'yesterday', 'last Sunday', 'last weekend', 'first', 'then', 'after that', 'finally',
  'happy', 'excited', 'wonderful', 'delicious', 'unforgettable',
];
