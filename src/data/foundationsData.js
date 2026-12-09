export const PRONOUNS_TABLE = [
  { subject: 'I', object: 'me', possAdj: 'my (+ N)', possPron: 'mine', reflexive: 'myself', km: 'ខ្ញុំ' },
  { subject: 'You', object: 'you', possAdj: 'your (+ N)', possPron: 'yours', reflexive: 'yourself', km: 'អ្នក / ពួកអ្នក' },
  { subject: 'He', object: 'him', possAdj: 'his (+ N)', possPron: 'his', reflexive: 'himself', km: 'គាត់ (ប្រុស)' },
  { subject: 'She', object: 'her', possAdj: 'her (+ N)', possPron: 'hers', reflexive: 'herself', km: 'នាង / គាត់ (ស្រី)' },
  { subject: 'It', object: 'it', possAdj: 'its (+ N)', possPron: '—', reflexive: 'itself', km: 'វា (សត្វ/វត្ថុ)' },
  { subject: 'We', object: 'us', possAdj: 'our (+ N)', possPron: 'ours', reflexive: 'ourselves', km: 'ពួកយើង' },
  { subject: 'They', object: 'them', possAdj: 'their (+ N)', possPron: 'theirs', reflexive: 'themselves', km: 'ពួកគេ' }
];

export const WH_QUESTIONS_TABLE = [
  { word: 'What', km: 'អ្វី / តើអ្វី', usage: 'សួរពីវត្ថុ ព័ត៌មាន ឬសកម្មភាព', example: 'What do you study every evening?' },
  { word: 'Where', km: 'នៅឯណា', usage: 'សួរពីទីកន្លែង', example: 'Where did you put the printed sheet?' },
  { word: 'When', km: 'នៅពេលណា', usage: 'សួរពីពេលវេលា ថ្ងៃ ខែ', example: 'When does your study timer start?' },
  { word: 'Why', km: 'ហេតុអ្វី', usage: 'សួរពីមូលហេតុ (ឆ្លើយដោយ Because...)', example: 'Why do you want to reach level B1?' },
  { word: 'Who', km: 'នរណា', usage: 'សួរពីមនុស្ស', example: 'Who ranks #1 on your leaderboard?' },
  { word: 'Whose', km: 'របស់នរណា', usage: 'សួរពីកម្មសិទ្ធិ', example: 'Whose notebook is on the table?' },
  { word: 'Which', km: 'មួយណា', usage: 'សួរជ្រើសរើសក្នុងចំណោមជម្រើសកំណត់', example: 'Which lesson should I study first?' },
  { word: 'How', km: 'យ៉ាងដូចម្ដេច', usage: 'សួរពីវិធីសាស្ត្រ ឬស្ថានភាព', example: 'How can I improve my listening fast?' },
  { word: 'How much', km: 'ប៉ុន្មាន (រាប់មិនបាន / តម្លៃ)', usage: 'នាមរាប់មិនបាន (time, money, water)', example: 'How much time do you study each day?' },
  { word: 'How many', km: 'ប៉ុន្មាន (រាប់បាន)', usage: 'នាមរាប់បានពហុវចនៈ (words, books)', example: 'How many new words did you learn today?' },
  { word: 'How long', km: 'រយៈពេលប៉ុន្មាន', usage: 'សួរពីរយៈពេល', example: 'How long have you studied English?' },
  { word: 'How often', km: 'ញឹកញាប់ប៉ុណ្ណា', usage: 'សួរពីភាពញឹកញាប់', example: 'How often do you take mock exams?' }
];

export const WORD_ORDER_TRAPS = [
  {
    title: 'គុណនាមនៅ «មុខ» នាម (Adjective + Noun)',
    khmer: 'ផ្ទះធំ / ឯកសារអង់គ្លេសសំខាន់',
    wrong: 'house big / document English important',
    right: 'big house / important English document',
    explain: 'ភាសាខ្មែរដាក់គុណនាមពីក្រោយនាម តែអង់គ្លេសត្រូវដាក់គុណនាមនៅ «ពីមុខ» នាមជានិច្ច!'
  },
  {
    title: 'ពាក្យ «ខ្លាំងណាស់» ជាមួយកិរិយាស័ព្ទ (like ... very much)',
    khmer: 'ខ្ញុំចូលចិត្តអង់គ្លេសខ្លាំងណាស់',
    wrong: 'I very like English.',
    right: 'I like English very much. (ឬ I really like English.)',
    explain: 'ហាមដាក់ "very" ផ្ទាល់ពីមុខកិរិយាស័ព្ទ (like/want/need)! ប្រើ "really + V" ឬ "... very much" នៅចុងប្រយោគ។'
  },
  {
    title: 'ទីកន្លែងនៅមុនពេលវេលា (Place before Time)',
    khmer: 'ម្សិលមិញខ្ញុំរៀននៅផ្ទះ',
    wrong: 'I studied yesterday at home.',
    right: 'I studied at home yesterday.',
    explain: 'លំដាប់ធម្មជាតិអង់គ្លេស៖ Subject + Verb + Object + Place + Time (កន្លែងមុន ពេលវេលាក្រោយ)។'
  },
  {
    title: 'Adverbs ភាពញឹកញាប់ (always / usually / never)',
    khmer: 'ខ្ញុំតែងតែស្គេនចូលទាន់ម៉ោង',
    wrong: 'I scan always on time.',
    right: 'I always scan on time. (តែ I am always on time.)',
    explain: 'always / usually / often / never ដាក់ «មុខ» កិរិយាស័ព្ទធម្មតា តែដាក់ «ក្រោយ» Verb to be (am/is/are)!'
  },
  {
    title: 'កុំដាក់កិរិយាស័ព្ទ ២ ជាប់គ្នាគ្មាន to ឬ -ing',
    khmer: 'ខ្ញុំចង់រៀនអង់គ្លេស',
    wrong: 'I want study English.',
    right: 'I want to study English. (ឬ I enjoy studying English.)',
    explain: 'want / need / plan / decide + to V1  |  enjoy / finish / avoid / keep + V-ing។'
  }
];

export const ARTICLES_AND_EXTRA_RULES = [
  {
    topic: 'Articles: a / an / the',
    formula: 'a + សំឡេងព្យញ្ជនៈ | an + សំឡេងស្រៈ (a,e,i,o,u) | the = ជាក់លាក់ដឹងទាំងសងខាង',
    km: 'a book, a university (/juː/) | an apple, an hour (h មិនអានសំឡេង!) | the sun, the lesson we studied yesterday។'
  },
  {
    topic: 'Countable vs Uncountable (រាប់បាន vs រាប់មិនបាន)',
    formula: 'រាប់បាន៖ many, a few, several  |  រាប់មិនបាន៖ much, a little (advice, information, time, homework)',
    km: '⚠️ ចំណាំ៖ information, advice, homework, equipment ជានាមរាប់មិនបាន (ហាមថែម s ដូច informations / advices)!'
  },
  {
    topic: 'If-Conditionals (លក្ខខណ្ឌ 0, 1, 2, 3)',
    formula: 'Type 0 (ពិតជានិច្ច): If + V1, V1  |  Type 1 (អាចកើតពិត): If + V1, will + V1  |  Type 2 (ស្រមៃឥឡូវ): If + V2, would + V1',
    km: 'ឧ. Type 1: If I study daily, I will catch up soon. | Type 2: If I were fluent, I would lead global meetings.'
  },
  {
    topic: 'Passive Voice (ប្រយោគកម្ម៖ ត្រូវបានគេធ្វើ)',
    formula: 'S + be (am/is/are/was/were/will be/has been) + V3 (+ by ...)',
    km: 'Active: I print the notes. → Passive: The notes are printed every Sunday. (ប្រើ V3 ជានិច្ច!)'
  }
];

export const SENTENCE_PUZZLES = [
  {
    id: 'sp-1',
    level: 'A1',
    khmer: 'ខ្ញុំរៀនភាសាអង់គ្លេសនៅម៉ោង ៧:៣០ ល្ងាចរៀងរាល់ថ្ងៃ។',
    words: ['I', 'study', 'English', 'at', '7:30 PM', 'every day.'],
    hint: 'ប្រធាន + កិរិយាស័ព្ទ + កម្មបទ + at ម៉ោង + ពេលវេលា'
  },
  {
    id: 'sp-2',
    level: 'A1',
    khmer: 'នាងមានសៀវភៅអង់គ្លេសថ្មីមួយក្បាល។',
    words: ['She', 'has', 'a', 'new', 'English', 'book.'],
    hint: 'គុណនាម (new, English) ត្រូវដាក់នៅ «មុខ» នាម (book)!'
  },
  {
    id: 'sp-3',
    level: 'A1',
    khmer: 'ខ្ញុំចូលចិត្តការហាត់ស្តាប់ខ្លាំងណាស់។',
    words: ['I', 'really', 'like', 'listening', 'practice.'],
    hint: 'ប្រើ really ពីមុខកិរិយាស័ព្ទ like (មិនប្រើ very like ទេ)។'
  },
  {
    id: 'sp-4',
    level: 'A1',
    khmer: 'តើអ្នកតែងតែស្គេន QR កូដទាន់ម៉ោងទេ?',
    words: ['Do', 'you', 'always', 'scan', 'the QR code', 'on time?'],
    hint: 'សំណួរ៖ Do + you + always + V1...'
  },
  {
    id: 'sp-5',
    level: 'A1',
    khmer: 'សុំទោស តើអ្នកអាចនិយាយម្ដងទៀតយឺតៗបានទេ?',
    words: ['Excuse me,', 'could', 'you', 'please', 'repeat', 'that', 'slowly?'],
    hint: 'ឃ្លាសុំគួរសម៖ Could you please + V1...?'
  },
  {
    id: 'sp-6',
    level: 'A2',
    khmer: 'ម្សិលមិញខ្ញុំមិនបានរំលងម៉ោងរៀនរបស់ខ្ញុំទេ។',
    words: ['I', 'didn’t', 'skip', 'my', 'study session', 'yesterday.'],
    hint: 'ក្រោយ didn’t ត្រូវប្រើ V1 (skip) ហើយពេលវេលា (yesterday) ដាក់ចុងប្រយោគ!'
  },
  {
    id: 'sp-7',
    level: 'A2',
    khmer: 'ខ្ញុំចង់តាមឱ្យទាន់មិត្តរួមថ្នាក់របស់ខ្ញុំ។',
    words: ['I', 'want', 'to', 'catch up', 'with', 'my classmates.'],
    hint: 'want + to + V1 — "catch up with" = តាមឱ្យទាន់'
  },
  {
    id: 'sp-8',
    level: 'A2',
    khmer: 'អ្នកគួរតែរំឭកកំហុសរបស់អ្នកមុនពេលប្រឡង។',
    words: ['You', 'should', 'review', 'your mistakes', 'before', 'the exam.'],
    hint: 'ក្រោយ should ប្រើ V1 ផ្ទាល់ (គ្មាន to ទេ!)។'
  },
  {
    id: 'sp-9',
    level: 'A2',
    khmer: 'ម្សិលមិញខ្ញុំបានព្រីនក្រដាសវាក្យសព្ទនៅផ្ទះ។',
    words: ['I', 'printed', 'a vocabulary sheet', 'at home', 'yesterday.'],
    hint: 'ទីកន្លែង (at home) ដាក់មុនពេលវេលា (yesterday)!'
  },
  {
    id: 'sp-10',
    level: 'A2',
    khmer: 'ពេលខ្ញុំកំពុងអាន ខ្ញុំបានកត់ពាក្យថ្មី ៥ ពាក្យ។',
    words: ['While', 'I', 'was reading,', 'I', 'wrote down', 'five new words.'],
    hint: 'While + Past Continuous (was reading), Past Simple (wrote down)។'
  },
  {
    id: 'sp-11',
    level: 'B1',
    khmer: 'ខ្ញុំបានរៀនអង់គ្លេសជាប់លាប់អស់រយៈពេល ២ ខែហើយ។',
    words: ['I', 'have', 'studied', 'English', 'consistently', 'for', 'two months.'],
    hint: 'Present Perfect: have + V3 + for (រយៈពេល)។'
  },
  {
    id: 'sp-12',
    level: 'B1',
    khmer: 'បើខ្ញុំហាត់រាល់ថ្ងៃ ខ្ញុំនឹងវ៉ាដាច់គោលដៅរបស់ខ្ញុំឆាប់ៗ។',
    words: ['If', 'I', 'practice', 'every day,', 'I', 'will', 'reach', 'my goal', 'soon.'],
    hint: 'First Conditional: If + V1, S + will + V1 (គ្មាន will ក្នុងឃ្លា If)។'
  },
  {
    id: 'sp-13',
    level: 'B1',
    khmer: 'បើទោះបីជាហត់ក្រោយធ្វើការ គាត់នៅតែរៀនបាន ៣០ នាទី។',
    words: ['Despite', 'being', 'tired', 'after work,', 'he', 'still', 'studied', 'for 30 minutes.'],
    hint: 'Despite + V-ing (being tired)។'
  },
  {
    id: 'sp-14',
    level: 'B1',
    khmer: 'ខ្ញុំទន្ទឹងរង់ចាំមតិកែលម្អពីអ្នកឆាប់ៗនេះ។',
    words: ['I', 'look forward', 'to', 'hearing', 'your feedback', 'soon.'],
    hint: 'look forward to + V-ing (hearing)!'
  },
  {
    id: 'sp-15',
    level: 'B1',
    khmer: 'តើអ្នកអាចប្រាប់ខ្ញុំបានទេ ថាតើម៉ោងប្រឡងចាប់ផ្ដើមម៉ោងប៉ុន្មាន?',
    words: ['Could', 'you', 'tell me', 'what time', 'the exam', 'starts?'],
    hint: 'សំណួរប្រយោល៖ what time + Subject + Verb (the exam starts)។'
  },
  {
    id: 'sp-16',
    level: 'B1',
    khmer: 'កំហុសទាំងអស់ត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្តិសម្រាប់ព្រីនមើល។',
    words: ['All mistakes', 'are', 'saved', 'automatically', 'for', 'offline review.'],
    hint: 'Passive Voice: are + V3 (saved)។'
  }
];

export const GRADED_READERS = [
  {
    id: 'rd-1',
    level: 'A1',
    title: 'My Evening English Routine',
    titleKm: 'ទម្លាប់រៀនអង់គ្លេសពេលល្ងាចរបស់ខ្ញុំ',
    readingTime: '2 នាទី',
    text: 'Every evening at 7:30 PM, I sit at my desk and scan my QR code. First, I review ten flashcards from yesterday. Next, I study one short grammar lesson and read the example sentences aloud. At first, English felt difficult and slow. Now, my daily routine feels natural, and I enjoy making steady progress every single week.',
    translationKm: 'រៀងរាល់ល្ងាចម៉ោង ៧:៣០ ខ្ញុំអង្គុយនៅតុរបស់ខ្ញុំ ហើយស្គេន QR កូដ។ ដំបូង ខ្ញុំរំឭកបណ្ណពាក្យ Flashcards ១០ ពាក្យពីម្សិលមិញ។ បន្ទាប់មក ខ្ញុំរៀនមេរៀនវេយ្យាករណ៍ខ្លីមួយ ហើយអានប្រយោគឧទាហរណ៍ឮៗ។ ដំបូងឡើយ អង់គ្លេសហាក់ពិបាក និងយឺត។ ឥឡូវនេះ ទម្លាប់ប្រចាំថ្ងៃរបស់ខ្ញុំក្លាយជាធម្មជាតិ ហើយខ្ញុំរីករាយនឹងការរីកចម្រើនជាលំដាប់រៀងរាល់សប្ដាហ៍។',
    glossary: {
      routine: { pron: '/ruːˈtiːn/', km: 'ទម្លាប់ប្រចាំថ្ងៃ', example: 'A simple routine is easy to keep.' },
      review: { pron: '/rɪˈvjuː/', km: 'រំឭកឡើងវិញ', example: 'I review my notes before bed.' },
      aloud: { pron: '/əˈlaʊd/', km: 'ឮៗ (អានបញ្ចេញសំឡេង)', example: 'Reading aloud improves pronunciation.' },
      difficult: { pron: '/ˈdɪf.ɪ.kəlt/', km: 'ពិបាក', example: 'Nothing stays difficult if you practice.' },
      natural: { pron: '/ˈnætʃ.ər.əl/', km: 'ធម្មជាតិ / ស៊ាំ', example: 'Speaking becomes natural over time.' },
      steady: { pron: '/ˈsted.i/', km: 'ថេរ / ជាលំដាប់ / មិនដាច់', example: 'Steady daily work beats cramming.' },
      progress: { pron: '/ˈprɒɡ.res/', km: 'ការរីកចម្រើន', example: 'Track your progress every week.' }
    },
    question: {
      prompt: 'What does the writer do FIRST after scanning the QR code?',
      options: ['Takes a 2-hour exam', 'Reviews ten flashcards from yesterday', 'Watches an action movie'],
      answer: 1
    }
  },
  {
    id: 'rd-2',
    level: 'A2',
    title: 'Studying Away From the Computer',
    titleKm: 'រៀនអង់គ្លេសពេលនៅឆ្ងាយពីកុំព្យូទ័រ',
    readingTime: '3 នាទី',
    text: 'Many people think you can only learn English in front of a laptop. However, small pockets of free time during the day are extremely valuable. On Sunday morning, Dara prints two A4 sheets: a table of irregular verbs and a page of pocket flashcards. He cuts the cards along the dashed lines and carries them in his bag. While waiting for coffee or riding the bus, he flips through five cards instead of scrolling social media.',
    translationKm: 'មនុស្សជាច្រើនគិតថា អ្នកអាចរៀនអង់គ្លេសបានតែនៅមុខកុំព្យូទ័រ។ ប៉ុន្តែ ពេលទំនេរខ្លីៗក្នុងអំឡុងថ្ងៃមានតម្លៃខ្លាំងណាស់។ នៅព្រឹកថ្ងៃអាទិត្យ ដារ៉ាព្រីនក្រដាស A4 ពីរសន្លឹក៖ តារាងកិរិយាស័ព្ទមិនទៀងទាត់ និងទំព័របណ្ណកាត់ Flashcards។ គាត់កាត់បណ្ណតាមបន្ទាត់ដាច់ៗ ហើយដាក់តាមកាបូប។ ពេលរង់ចាំកាហ្វេ ឬជិះឡាន គាត់បើកមើលបណ្ណ ៥ សន្លឹកជំនួសឱ្យការអូសបណ្ដាញសង្គម។',
    glossary: {
      however: { pron: '/haʊˈev.ər/', km: 'ប៉ុន្តែ / ទោះជាយ៉ាងណា', example: 'I was tired; however, I finished my sheet.' },
      extremely: { pron: '/ɪkˈstriːm.li/', km: 'ខ្លាំងណាស់ / ក្រៃលែង', example: 'Short daily breaks are extremely useful.' },
      valuable: { pron: '/ˈvæl.jʊ.bəl/', km: 'មានតម្លៃ', example: 'Your time is very valuable.' },
      irregular: { pron: '/ɪˈreɡ.jə.lər/', km: 'មិនទៀងទាត់ (ឧ. V1-V2-V3)', example: 'Go-went-gone is an irregular verb.' },
      carries: { pron: '/ˈkær.iz/', km: 'យកតាមខ្លួន / ដាក់តាមខ្លួន', example: 'He carries flashcards in his pocket.' },
      instead: { pron: '/ɪnˈsted/', km: 'ជំនួសឱ្យ (instead of)', example: 'Read 5 cards instead of scrolling.' }
    },
    question: {
      prompt: 'What does Dara do while waiting for coffee?',
      options: ['Plays video games', 'Flips through five printed flashcards', 'Writes a 10-page essay'],
      answer: 1
    }
  },
  {
    id: 'rd-3',
    level: 'A2-B1',
    title: 'How to Catch Up Without Burning Out',
    titleKm: 'វិធីតាមឱ្យទាន់មិត្តភក្តិដោយមិនបាក់ទឹកចិត្ត',
    readingTime: '3 នាទី',
    text: 'When your friends already speak and read English comfortably, it is easy to feel behind. Yet comparing your weakness to someone else’s strength only creates stress. Instead, treat your peers as benchmarks that inspire you. Break down the gap into clear weekly targets: master twenty verbs, complete two lessons, and never miss your scheduled check-in. Despite starting later, consistent learners often overtake talented people who stop practicing.',
    translationKm: 'ពេលមិត្តភក្តិរបស់អ្នកចេះនិយាយ និងអានអង់គ្លេសរលូនស្រាប់ វាងាយធ្វើឱ្យអ្នកមានអារម្មណ៍ថាយឺតជាងគេ។ ប៉ុន្តែការប្រៀបធៀបចំណុចខ្សោយខ្លួនឯងទៅនឹងចំណុចខ្លាំងអ្នកដទៃ នាំឱ្យតែតានតឹងប៉ុណ្ណោះ។ ជំនួសមកវិញ ចូរចាត់ទុកពួកគាត់ជាគោលដៅជំរុញទឹកចិត្ត។ បំបែកគម្លាតនោះជាគោលដៅតូចៗប្រចាំសប្ដាហ៍៖ ចាំកិរិយាស័ព្ទ ២០ ពាក្យ រៀនចប់ ២ មេរៀន និងកុំខកខានស្គេនចូល។ បើទោះបីចាប់ផ្ដើមក្រោយ អ្នករៀនទៀងទាត់ច្រើនតែវ៉ាដាច់អ្នកពូកែដែលឈប់ហាត់។',
    glossary: {
      comfortably: { pron: '/ˈkʌm.fə.tə.bli/', km: 'យ៉ាងស្រួល / រលូន', example: 'Soon you will read English comfortably.' },
      behind: { pron: '/bɪˈhaɪnd/', km: 'នៅពីក្រោយ / យឺតជាងគេ', example: 'Never feel ashamed if you start behind.' },
      benchmarks: { pron: '/ˈbentʃ.mɑːks/', km: 'គោលដៅប្រៀបធៀប / ស្តង់ដារ', example: 'Peers are great benchmarks on your leaderboard.' },
      inspire: { pron: '/ɪnˈspaɪər/', km: 'ជំរុញទឹកចិត្ត / បំផុសគំនិត', example: 'Strong teammates inspire me to grow.' },
      despite: { pron: '/dɪˈspaɪt/', km: 'បើទោះបីជា (+ V-ing/Noun)', example: 'Despite starting late, he reached B1.' },
      consistent: { pron: '/kənˈsɪs.tənt/', km: 'ទៀងទាត់ / ជាប់លាប់', example: 'Consistent action builds mastery.' },
      overtake: { pron: '/ˌəʊ.vəˈteɪk/', km: 'វ៉ាដាច់ / នាំមុខ', example: 'Keep studying and you will overtake rank #2.' }
    },
    question: {
      prompt: 'According to the passage, who often overtakes talented people who stop practicing?',
      options: ['People who study once a year', 'Consistent learners who never miss their schedule', 'People who buy 100 textbooks'],
      answer: 1
    }
  },
  {
    id: 'rd-4',
    level: 'B1',
    title: 'Reading Tech Documentation Faster',
    titleKm: 'គន្លឹះអានឯកសារបច្ចេកវិទ្យា (Tech Docs) ឱ្យឆាប់យល់',
    readingTime: '4 នាទី',
    text: 'Developers often struggle with English documentation because they try to translate every single word into Khmer. A smarter strategy is to scan headings, code examples, and keywords like "requires", "returns", "deprecated", or "optional". If an unfamiliar word appears repeatedly, figure out its meaning from context and save it to your Spaced Repetition deck. Within a few months, technical English repeats the same 400 core words, so reading docs becomes effortless.',
    translationKm: 'អ្នកសរសេរកូដច្រើនពិបាកអានឯកសារបច្ចេកវិទ្យាអង់គ្លេស ព្រោះព្យាយាមបកប្រែគ្រប់ពាក្យទាំងអស់ជាខ្មែរ។ យុទ្ធសាស្ត្រឆ្លាតវៃជាងគឺអានចំណងជើង ឧទាហរណ៍កូដ និងពាក្យគន្លឹះដូច "requires", "returns", "deprecated", ឬ "optional"។ បើពាក្យមិនស្គាល់ណាលេចឡើងញឹកញាប់ ចូរទាយន័យតាមបរិបទ រួចរក្សាទុកក្នុង Flashcards SRS។ ក្នុងរយៈពេលប៉ុន្មានខែ ភាសាបច្ចេកវិទ្យាប្រើពាក្យស្នូលដដែលៗប្រមាណ ៤០០ ពាក្យ ដូច្នេះការអាន Docs នឹងក្លាយជារឿងងាយស្រួល។',
    glossary: {
      struggle: { pron: '/ˈstrʌɡ.əl/', km: 'ពិបាក / តស៊ូជាមួយ', example: 'I used to struggle with long articles.' },
      strategy: { pron: '/ˈstræt.ə.dʒi/', km: 'យុទ្ធសាស្ត្រ', example: 'Use a smart reading strategy.' },
      requires: { pron: '/rɪˈkwaɪəz/', km: 'តម្រូវឱ្យមាន', example: 'This function requires two parameters.' },
      deprecated: { pron: '/ˈdep.rə.keɪ.tɪd/', km: 'លែងប្រើ / ចាស់ហួសសម័យ (ក្នុងកូដ)', example: 'Avoid deprecated APIs in new apps.' },
      optional: { pron: '/ˈɒp.ʃən.əl/', km: 'ដាក់ក៏បានមិនដាក់ក៏បាន (ជម្រើស)', example: 'The second argument is optional.' },
      repeatedly: { pron: '/rɪˈpiː.tɪd.li/', km: 'ញឹកញាប់ / ម្ដងហើយម្ដងទៀត', example: 'Focus on words that appear repeatedly.' },
      effortless: { pron: '/ˈef.ət.ləs/', km: 'ងាយស្រួលដោយមិនបាច់ប្រឹងខ្លាំង', example: 'Daily reading makes comprehension effortless.' }
    },
    question: {
      prompt: 'Why does reading tech docs become much easier after a few months?',
      options: [
        'Because technical English repeats roughly the same 400 core words',
        'Because code stops using English',
        'Because you memorize the whole dictionary'
      ],
      answer: 0
    }
  }
];
