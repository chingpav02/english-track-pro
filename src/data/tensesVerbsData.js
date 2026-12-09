export const ALL_12_TENSES = [
  // ================= PRESENT (4) =================
  {
    id: 'present-simple',
    group: 'present',
    groupKm: 'បច្ចុប្បន្នកាល (Present)',
    core: true,
    importance: 'សំខាន់បំផុត (ប្រើរាល់ថ្ងៃ)',
    name: '1. Present Simple',
    khmer: 'បច្ចុប្បន្នកាលធម្មតា',
    positive: 'S + V1 (s/es)',
    negative: 'S + do/does + not + V1',
    question: 'Do/Does + S + V1?',
    usageKm: 'ទម្លាប់ប្រចាំថ្ងៃ, ការពិតទូទៅ, កាលវិភាគថេរ (He/She/It ថែម s/es)',
    signals: 'every day, always, usually, often, sometimes, never',
    examples: {
      pos: 'I study English every evening.',
      neg: 'She doesn’t skip her study session.',
      q: 'Do you practice speaking every day?',
      km: 'ខ្ញុំរៀនអង់គ្លេសរៀងរាល់ល្ងាច។'
    },
    tipKm: 'ចងចាំ៖ ពេលមាន does/doesn’t កិរិយាស័ព្ទត្រូវត្រឡប់មក V1 (គ្មាន s ទៀតទេ)!'
  },
  {
    id: 'present-continuous',
    group: 'present',
    groupKm: 'បច្ចុប្បន្នកាល (Present)',
    core: true,
    importance: 'សំខាន់បំផុត (ប្រើរាល់ថ្ងៃ)',
    name: '2. Present Continuous',
    khmer: 'បច្ចុប្បន្នកាលកំពុងបន្ត',
    positive: 'S + am/is/are + V-ing',
    negative: 'S + am/is/are + not + V-ing',
    question: 'Am/Is/Are + S + V-ing?',
    usageKm: 'សកម្មភាពកំពុងកើតឡើងនៅពេលនិយាយនេះ ឬផែនការជិតៗដែលបានណាត់រួច',
    signals: 'now, right now, at the moment, currently, Look!, Listen!',
    examples: {
      pos: 'I am memorizing irregular verbs right now.',
      neg: 'He isn’t watching TV at the moment.',
      q: 'Are you working on your English goal today?',
      km: 'ខ្ញុំកំពុងទន្ទេញកិរិយាស័ព្ទមិនទៀងទាត់នៅពេលនេះ។'
    },
    tipKm: 'I → am | He/She/It → is | You/We/They → are + V-ing។'
  },
  {
    id: 'present-perfect',
    group: 'present',
    groupKm: 'បច្ចុប្បន្នកាល (Present)',
    core: true,
    importance: 'សំខាន់បំផុត (A2–B1)',
    name: '3. Present Perfect',
    khmer: 'បច្ចុប្បន្នកាលបរិបូរណ៍',
    positive: 'S + have/has + V3',
    negative: 'S + have/has + not + V3',
    question: 'Have/Has + S + V3?',
    usageKm: 'សកម្មភាពចាប់ផ្ដើមពីអតីតកាល បន្តដល់ឥឡូវ, បទពិសោធន៍ជីវិត, ឬទើបបញ្ចប់ដែលមានលទ្ធផលដល់ឥឡូវ',
    signals: 'since, for, already, yet, just, ever, never, recently',
    examples: {
      pos: 'I have studied English consistently for two months.',
      neg: 'She hasn’t taken the B1 exam yet.',
      q: 'Have you ever read a tech book in English?',
      km: 'ខ្ញុំបានរៀនអង់គ្លេសជាប់លាប់អស់ ២ ខែហើយ (ហើយនៅបន្តរៀន)។'
    },
    tipKm: 'ត្រូវការ V3 (Past Participle)! for + រយៈពេល | since + ចំណុចចាប់ផ្ដើម។'
  },
  {
    id: 'present-perfect-continuous',
    group: 'present',
    groupKm: 'បច្ចុប្បន្នកាល (Present)',
    core: false,
    importance: 'កម្រិតមធ្យម (B1)',
    name: '4. Present Perfect Continuous',
    khmer: 'បច្ចុប្បន្នកាលបរិបូរណ៍កំពុងបន្ត',
    positive: 'S + have/has + been + V-ing',
    negative: 'S + have/has + not + been + V-ing',
    question: 'Have/Has + S + been + V-ing?',
    usageKm: 'សង្កត់ធ្ងន់លើ «រយៈពេលបន្តជាប់» នៃសកម្មភាពពីអតីតកាលរហូតដល់ឥឡូវ (នៅតែកំពុងធ្វើ)',
    signals: 'for 2 hours, since morning, all day, how long',
    examples: {
      pos: 'I have been practicing listening for 45 minutes.',
      neg: 'He hasn’t been sleeping well this week.',
      q: 'How long have you been learning English?',
      km: 'ខ្ញុំបាននិងកំពុងហាត់ស្តាប់ជាប់រហូតអស់ ៤៥ នាទីហើយ។'
    },
    tipKm: 'ស្រដៀង Present Perfect តែសង្កត់ធ្ងន់លើការធ្វើបន្តជាប់មិនឈប់ (been + V-ing)។'
  },

  // ================= PAST (4) =================
  {
    id: 'past-simple',
    group: 'past',
    groupKm: 'អតីតកាល (Past)',
    core: true,
    importance: 'សំខាន់បំផុត (ប្រើរាល់ថ្ងៃ)',
    name: '5. Past Simple',
    khmer: 'អតីតកាលធម្មតា',
    positive: 'S + V2 (ed / មិនទៀងទាត់)',
    negative: 'S + did + not (didn’t) + V1',
    question: 'Did + S + V1?',
    usageKm: 'សកម្មភាពបានកើតឡើង និងចប់រួចរាល់ទាំងស្រុងក្នុងអតីតកាល (ដឹងពេលវេលាច្បាស់)',
    signals: 'yesterday, last night/week, ... ago, in 2024',
    examples: {
      pos: 'Yesterday, I wrote twenty new English sentences.',
      neg: 'I didn’t go out last night because I studied.',
      q: 'Did you pass the grammar quiz yesterday?',
      km: 'ម្សិលមិញ ខ្ញុំបានសរសេរប្រយោគអង់គ្លេសថ្មី ២០ ប្រយោគ។'
    },
    tipKm: '⚠️ ក្រោយ didn’t និង Did ត្រូវប្រើ V1 ជានិច្ច! (I didn’t go — ហាម didn’t went)'
  },
  {
    id: 'past-continuous',
    group: 'past',
    groupKm: 'អតីតកាល (Past)',
    core: true,
    importance: 'សំខាន់ (A2)',
    name: '6. Past Continuous',
    khmer: 'អតីតកាលកំពុងបន្ត',
    positive: 'S + was/were + V-ing',
    negative: 'S + was/were + not + V-ing',
    question: 'Was/Were + S + V-ing?',
    usageKm: 'កំពុងធ្វើអ្វីមួយនៅម៉ោងជាក់លាក់ក្នុងអតីតកាល ឬកំពុងធ្វើស្រាប់តែមានរឿងមួយទៀតកើតកាត់',
    signals: 'while, when, at 8 PM yesterday, all evening',
    examples: {
      pos: 'While I was reading, I found five useful words.',
      neg: 'They weren’t playing games at 8 PM yesterday.',
      q: 'What were you doing when I called you?',
      km: 'ពេលខ្ញុំកំពុងអាន ខ្ញុំបានឃើញពាក្យមានប្រយោជន៍ ៥ ពាក្យ។'
    },
    tipKm: 'I/He/She/It → was | You/We/They → were + V-ing។'
  },
  {
    id: 'past-perfect',
    group: 'past',
    groupKm: 'អតីតកាល (Past)',
    core: false,
    importance: 'សំខាន់ (B1)',
    name: '7. Past Perfect',
    khmer: 'អតីតកាលបរិបូរណ៍',
    positive: 'S + had + V3',
    negative: 'S + had + not (hadn’t) + V3',
    question: 'Had + S + V3?',
    usageKm: 'សកម្មភាពមួយបានចប់រួច «មុន» សកម្មភាពមួយទៀតក្នុងអតីតកាល (អតីតកាលមុនអតីតកាល)',
    signals: 'before, after, by the time, already (ក្នុងរឿងអតីតកាល)',
    examples: {
      pos: 'By the time I arrived, the test had already started.',
      neg: 'I hadn’t seen that word before yesterday.',
      q: 'Had you finished your notes before the class began?',
      km: 'ពេលខ្ញុំទៅដល់ ការប្រឡងបានចាប់ផ្ដើមរួចទៅហើយ។'
    },
    tipKm: 'ព្រឹត្តិការណ៍កើតមុនប្រើ had + V3 ព្រឹត្តិការណ៍កើតក្រោយប្រើ Past Simple (V2)។'
  },
  {
    id: 'past-perfect-continuous',
    group: 'past',
    groupKm: 'អតីតកាល (Past)',
    core: false,
    importance: 'កម្រិតខ្ពស់ (B1–B2)',
    name: '8. Past Perfect Continuous',
    khmer: 'អតីតកាលបរិបូរណ៍កំពុងបន្ត',
    positive: 'S + had + been + V-ing',
    negative: 'S + had + not + been + V-ing',
    question: 'Had + S + been + V-ing?',
    usageKm: 'សកម្មភាពបានកំពុងធ្វើបន្តជាប់មួយរយៈ រហូតដល់ចំណុចមួយក្នុងអតីតកាល',
    signals: 'for ... before, all day before, how long ... before',
    examples: {
      pos: 'She had been studying for two hours before she took a break.',
      neg: 'He hadn’t been practicing long before he saw results.',
      q: 'Had you been waiting long before the meeting started?',
      km: 'នាងបានកំពុងរៀនអស់ ២ ម៉ោងមុនពេលនាងសម្រាក។'
    },
    tipKm: 'ប្រើគ្រប់ប្រធានទាំងអស់ជាមួយ had been + V-ing។'
  },

  // ================= FUTURE (4) =================
  {
    id: 'future-simple',
    group: 'future',
    groupKm: 'អនាគតកាល (Future)',
    core: true,
    importance: 'សំខាន់បំផុត (ប្រើរាល់ថ្ងៃ)',
    name: '9. Future Simple (Will / Going to)',
    khmer: 'អនាគតកាលធម្មតា',
    positive: 'S + will + V1   |   S + am/is/are going to + V1',
    negative: 'S + will not (won’t) + V1',
    question: 'Will + S + V1?   |   Are you going to + V1?',
    usageKm: 'will = សម្រេចចិត្តភ្លាមៗ, សន្យា, ព្យាករណ៍ | going to = គម្រោងដែលបានគ្រោងទុកច្បាស់ហើយ',
    signals: 'tomorrow, next week/month, soon, in the future',
    examples: {
      pos: 'I will catch up with my team this year.',
      neg: 'I won’t give up when grammar feels hard.',
      q: 'Are you going to print your study sheet tomorrow?',
      km: 'ខ្ញុំនឹងតាមឱ្យទាន់ក្រុមរបស់ខ្ញុំក្នុងឆ្នាំនេះ។'
    },
    tipKm: 'ក្រោយ will / won’t ត្រូវប្រើ V1 ដើមជានិច្ច (គ្មាន to, គ្មាន s)។'
  },
  {
    id: 'future-continuous',
    group: 'future',
    groupKm: 'អនាគតកាល (Future)',
    core: false,
    importance: 'កម្រិតមធ្យម (B1)',
    name: '10. Future Continuous',
    khmer: 'អនាគតកាលកំពុងបន្ត',
    positive: 'S + will + be + V-ing',
    negative: 'S + won’t + be + V-ing',
    question: 'Will + S + be + V-ing?',
    usageKm: 'សកម្មភាពដែលនឹងកំពុងកើតឡើងនៅម៉ោងជាក់លាក់ណាមួយនាពេលអនាគត',
    signals: 'at 8 PM tomorrow, this time next week',
    examples: {
      pos: 'At 8 PM tomorrow, I will be practicing English listening.',
      neg: 'I won’t be working late this Friday.',
      q: 'Will you be attending the English club tonight?',
      km: 'នៅម៉ោង ៨ យប់ស្អែក ខ្ញុំនឹងកំពុងហាត់ស្តាប់អង់គ្លេស។'
    },
    tipKm: 'ចងចាំ៖ will + be + V-ing (កុំភ្លេចពាក្យ "be"!)។'
  },
  {
    id: 'future-perfect',
    group: 'future',
    groupKm: 'អនាគតកាល (Future)',
    core: false,
    importance: 'កម្រិតខ្ពស់ (B1–B2)',
    name: '11. Future Perfect',
    khmer: 'អនាគតកាលបរិបូរណ៍',
    positive: 'S + will + have + V3',
    negative: 'S + won’t + have + V3',
    question: 'Will + S + have + V3?',
    usageKm: 'សកម្មភាពដែលនឹងបានបញ្ចប់រួចរាល់ «ត្រឹម/មុន» ពេលវេលាជាក់លាក់មួយក្នុងអនាគត',
    signals: 'by next month, by the end of this year, by Friday',
    examples: {
      pos: 'By the end of this month, I will have learned 300 words.',
      neg: 'We won’t have finished the report by noon.',
      q: 'Will you have completed level A2 by next month?',
      km: 'ត្រឹមចុងខែនេះ ខ្ញុំនឹងបានរៀនចប់ ៣០០ ពាក្យរួចរាល់ហើយ។'
    },
    tipKm: 'ល្អណាស់សម្រាប់កំណត់គោលដៅ Deadline ("By..., I will have + V3")!'
  },
  {
    id: 'future-perfect-continuous',
    group: 'future',
    groupKm: 'អនាគតកាល (Future)',
    core: false,
    importance: 'កម្រិតខ្ពស់ (B2)',
    name: '12. Future Perfect Continuous',
    khmer: 'អនាគតកាលបរិបូរណ៍កំពុងបន្ត',
    positive: 'S + will + have + been + V-ing',
    negative: 'S + won’t + have + been + V-ing',
    question: 'Will + S + have + been + V-ing?',
    usageKm: 'បញ្ជាក់រយៈពេលបន្តជាប់នៃសកម្មភាពរហូតដល់ពេលវេលាមួយក្នុងអនាគត',
    signals: 'by next year ... for 2 years, by 9 PM ... for 2 hours',
    examples: {
      pos: 'By December, I will have been studying English daily for one year.',
      neg: 'He won’t have been living here long by May.',
      q: 'How long will you have been working here by next year?',
      km: 'ត្រឹមខែធ្នូ ខ្ញុំនឹងបាននិងកំពុងរៀនអង់គ្លេសរាល់ថ្ងៃគ្រប់ ១ ឆ្នាំហើយ។'
    },
    tipKm: 'កាលនេះមិនសូវប្រើញឹកទេក្នុងជីវិតប្រចាំថ្ងៃ តែល្អដឹងពេលអាន និងប្រឡងខ្ពស់។'
  }
];

export const VERB_PATTERNS = {
  AAA: { label: 'ក្រុម A-A-A (ដូចគ្នាទាំង ៣)', short: 'A-A-A', color: '#059669', bg: '#ECFDF5' },
  ABB: { label: 'ក្រុម A-B-B (V2 និង V3 ដូចគ្នា)', short: 'A-B-B', color: '#2563EB', bg: '#EFF6FF' },
  ABC: { label: 'ក្រុម A-B-C (ខុសគ្នាទាំង ៣)', short: 'A-B-C', color: '#7C3AED', bg: '#F5F3FF' },
  ABA: { label: 'ក្រុម A-B-A (V1 និង V3 ដូចគ្នា)', short: 'A-B-A', color: '#D97706', bg: '#FFFBEB' }
};

export const REGULAR_ED_RULES = [
  { rule: 'ទូទៅថែម -ed ផ្ទាល់', example: 'work → worked, learn → learned, check → checked' },
  { rule: 'បញ្ចប់ដោយ -e ថែមតែ -d', example: 'live → lived, practice → practiced, improve → improved' },
  { rule: 'ព្យញ្ជនៈ + y ប្តូរ y ជា -ied', example: 'study → studied, try → tried, clarify → clarified' },
  { rule: 'ស្រៈ + y រក្សា y ថែម -ed', example: 'play → played, stay → stayed, enjoy → enjoyed' },
  { rule: '១ ព្យាង្គ (CVC) ទ្វេព្យញ្ជនៈចុង + ed', example: 'stop → stopped, plan → planned, scan → scanned' }
];

export const VERBS_V1_V2_V3 = [
  // ===== PATTERN A-A-A (All 3 same) =====
  { id: 'v-cut', pattern: 'AAA', v1: 'cut', v2: 'cut', v3: 'cut', ving: 'cutting', km: 'កាត់', example: 'I cut out the flashcards to put in my pocket.' },
  { id: 'v-put', pattern: 'AAA', v1: 'put', v2: 'put', v3: 'put', ving: 'putting', km: 'ដាក់', example: 'She put the study schedule on the wall.' },
  { id: 'v-read', pattern: 'AAA', v1: 'read', v2: 'read', v3: 'read', ving: 'reading', km: 'អាន (V2/V3 អានថា /red/)', example: 'Yesterday, I read two English articles.' },
  { id: 'v-set', pattern: 'AAA', v1: 'set', v2: 'set', v3: 'set', ving: 'setting', km: 'កំណត់ / រៀបចំ', example: 'I have set a clear daily timer.' },
  { id: 'v-let', pattern: 'AAA', v1: 'let', v2: 'let', v3: 'let', ving: 'letting', km: 'អនុញ្ញាត / ឱ្យ', example: 'He let me borrow his English notebook.' },
  { id: 'v-cost', pattern: 'AAA', v1: 'cost', v2: 'cost', v3: 'cost', ving: 'costing', km: 'មានតម្លៃ / អស់ថ្លៃ', example: 'Good habits cost discipline, not money.' },
  { id: 'v-hit', pattern: 'AAA', v1: 'hit', v2: 'hit', v3: 'hit', ving: 'hitting', km: 'វាយ / ប៉ះ / សម្រេចដល់គោលដៅ', example: 'I hit my 60-minute target today!' },

  // ===== PATTERN A-B-B (V2 = V3) =====
  { id: 'v-have', pattern: 'ABB', v1: 'have', v2: 'had', v3: 'had', ving: 'having', km: 'មាន', example: 'I had a productive English session last night.' },
  { id: 'v-make', pattern: 'ABB', v1: 'make', v2: 'made', v3: 'made', ving: 'making', km: 'ធ្វើ / បង្កើត', example: 'I have made real progress this month.' },
  { id: 'v-get', pattern: 'ABB', v1: 'get', v2: 'got', v3: 'got', ving: 'getting', km: 'ទទួលបាន / ក្លាយជា', example: 'I got 85% on the A2 practice exam.' },
  { id: 'v-say', pattern: 'ABB', v1: 'say', v2: 'said', v3: 'said', ving: 'saying', km: 'និយាយ / ថា', example: 'The teacher said practice beats talent.' },
  { id: 'v-tell', pattern: 'ABB', v1: 'tell', v2: 'told', v3: 'told', ving: 'telling', km: 'ប្រាប់', example: 'My friend told me how to learn faster.' },
  { id: 'v-find', pattern: 'ABB', v1: 'find', v2: 'found', v3: 'found', ving: 'finding', km: 'រកឃើញ', example: 'I found the mistake and fixed it immediately.' },
  { id: 'v-think', pattern: 'ABB', v1: 'think', v2: 'thought', v3: 'thought', ving: 'thinking', km: 'គិត', example: 'I thought grammar was hard, but now it is clear.' },
  { id: 'v-buy', pattern: 'ABB', v1: 'buy', v2: 'bought', v3: 'bought', ving: 'buying', km: 'ទិញ', example: 'She bought a small notebook for vocabulary.' },
  { id: 'v-bring', pattern: 'ABB', v1: 'bring', v2: 'brought', v3: 'brought', ving: 'bringing', km: 'យកមក', example: 'I brought my printed sheet to the coffee shop.' },
  { id: 'v-teach', pattern: 'ABB', v1: 'teach', v2: 'taught', v3: 'taught', ving: 'teaching', km: 'បង្រៀន', example: 'This lesson taught me the difference between since and for.' },
  { id: 'v-catch', pattern: 'ABB', v1: 'catch', v2: 'caught', v3: 'caught', ving: 'catching', km: 'ចាប់ / តាមទាន់', example: 'I finally caught up with my classmates!' },
  { id: 'v-build', pattern: 'ABB', v1: 'build', v2: 'built', v3: 'built', ving: 'building', km: 'សាងសង់ / បង្កើត', example: 'I built a personal tool to track my English.' },
  { id: 'v-send', pattern: 'ABB', v1: 'send', v2: 'sent', v3: 'sent', ving: 'sending', km: 'ផ្ញើ', example: 'I sent an email in English to the client.' },
  { id: 'v-spend', pattern: 'ABB', v1: 'spend', v2: 'spent', v3: 'spent', ving: 'spending', km: 'ចំណាយ (ពេល/លុយ)', example: 'I spent 60 minutes practicing reading today.' },
  { id: 'v-leave', pattern: 'ABB', v1: 'leave', v2: 'left', v3: 'left', ving: 'leaving', km: 'ចាកចេញ / ទុកចោល', example: 'I left my phone away while studying.' },
  { id: 'v-keep', pattern: 'ABB', v1: 'keep', v2: 'kept', v3: 'kept', ving: 'keeping', km: 'រក្សាទុក / បន្តរក្សា', example: 'I have kept my 14-day study streak alive.' },
  { id: 'v-feel', pattern: 'ABB', v1: 'feel', v2: 'felt', v3: 'felt', ving: 'feeling', km: 'មានអារម្មណ៍', example: 'I felt much more confident after the test.' },
  { id: 'v-meet', pattern: 'ABB', v1: 'meet', v2: 'met', v3: 'met', ving: 'meeting', km: 'ជួប', example: 'We met online to practice speaking English.' },
  { id: 'v-hear', pattern: 'ABB', v1: 'hear', v2: 'heard', v3: 'heard', ving: 'hearing', km: 'ឮ / ស្តាប់ឮ', example: 'I heard that phrase in a podcast yesterday.' },
  { id: 'v-pay', pattern: 'ABB', v1: 'pay', v2: 'paid', v3: 'paid', ving: 'paying', km: 'បង់ប្រាក់ / យកចិត្តទុកដាក់', example: 'I paid close attention to the pronunciation.' },
  { id: 'v-sell', pattern: 'ABB', v1: 'sell', v2: 'sold', v3: 'sold', ving: 'selling', km: 'លក់', example: 'The bookstore sold out of grammar guides.' },
  { id: 'v-understand', pattern: 'ABB', v1: 'understand', v2: 'understood', v3: 'understood', ving: 'understanding', km: 'យល់', example: 'I understood 80% of the English video without subtitles!' },
  { id: 'v-stand', pattern: 'ABB', v1: 'stand', v2: 'stood', v3: 'stood', ving: 'standing', km: 'ឈរ', example: 'He stood up and presented in English.' },
  { id: 'v-sit', pattern: 'ABB', v1: 'sit', v2: 'sat', v3: 'sat', ving: 'sitting', km: 'អង្គុយ', example: 'I sat at my desk at 7:30 PM sharp.' },
  { id: 'v-sleep', pattern: 'ABB', v1: 'sleep', v2: 'slept', v3: 'slept', ving: 'sleeping', km: 'គេង', example: 'I slept early so I could review words at 6 AM.' },
  { id: 'v-win', pattern: 'ABB', v1: 'win', v2: 'won', v3: 'won', ving: 'winning', km: 'ឈ្នះ', example: 'Consistency won me rank #1 this month.' },
  { id: 'v-lose', pattern: 'ABB', v1: 'lose', v2: 'lost', v3: 'lost', ving: 'losing', km: 'ចាញ់ / បាត់បង់', example: 'Don’t lose focus when the topic gets tricky.' },
  { id: 'v-mean', pattern: 'ABB', v1: 'mean', v2: 'meant', v3: 'meant', ving: 'meaning', km: 'មានន័យថា', example: 'I finally learned what that idiom meant.' },
  { id: 'v-hold', pattern: 'ABB', v1: 'hold', v2: 'held', v3: 'held', ving: 'holding', km: 'កាន់ / រៀបចំ', example: 'We held a quick review session on Friday.' },

  // ===== PATTERN A-B-C (All 3 different) =====
  { id: 'v-be', pattern: 'ABC', v1: 'be (am/is/are)', v2: 'was / were', v3: 'been', ving: 'being', km: 'គឺជា / នៅ / ជា', example: 'I have been consistent for three weeks.' },
  { id: 'v-do', pattern: 'ABC', v1: 'do', v2: 'did', v3: 'done', ving: 'doing', km: 'ធ្វើ', example: 'I have done all my scheduled tasks today.' },
  { id: 'v-go', pattern: 'ABC', v1: 'go', v2: 'went', v3: 'gone', ving: 'going', km: 'ទៅ', example: 'Yesterday, I went to a quiet café to study.' },
  { id: 'v-see', pattern: 'ABC', v1: 'see', v2: 'saw', v3: 'seen', ving: 'seeing', km: 'ឃើញ / មើលឃើញ', example: 'I have seen a big jump in my exam scores.' },
  { id: 'v-write', pattern: 'ABC', v1: 'write', v2: 'wrote', v3: 'written', ving: 'writing', km: 'សរសេរ', example: 'I have written five English journal entries this week.' },
  { id: 'v-speak', pattern: 'ABC', v1: 'speak', v2: 'spoke', v3: 'spoken', ving: 'speaking', km: 'និយាយ (ភាសា)', example: 'She spoke clearly during the meeting.' },
  { id: 'v-take', pattern: 'ABC', v1: 'take', v2: 'took', v3: 'taken', ving: 'taking', km: 'យក / ប្រឡង / ចំណាយពេល', example: 'I have taken four practice exams so far.' },
  { id: 'v-give', pattern: 'ABC', v1: 'give', v2: 'gave', v3: 'given', ving: 'giving', km: 'ឱ្យ / ផ្តល់ឱ្យ', example: 'He gave me great feedback on my writing.' },
  { id: 'v-know', pattern: 'ABC', v1: 'know', v2: 'knew', v3: 'known', ving: 'knowing', km: 'ដឹង / ស្គាល់', example: 'I knew the answer because I reviewed my sheet.' },
  { id: 'v-choose', pattern: 'ABC', v1: 'choose', v2: 'chose', v3: 'chosen', ving: 'choosing', km: 'ជ្រើសរើស', example: 'I chose B1 as my main target level.' },
  { id: 'v-break', pattern: 'ABC', v1: 'break', v2: 'broke', v3: 'broken', ving: 'breaking', km: 'បំបែក / បាក់ / ដាច់', example: 'I have never broken my weekly study schedule.' },
  { id: 'v-begin', pattern: 'ABC', v1: 'begin', v2: 'began', v3: 'begun', ving: 'beginning', km: 'ចាប់ផ្ដើម', example: 'My English journey began with 15 minutes a day.' },
  { id: 'v-eat', pattern: 'ABC', v1: 'eat', v2: 'ate', v3: 'eaten', ving: 'eating', km: 'ញ៉ាំ / បរិភោគ', example: 'I ate dinner quickly before my 7:30 PM session.' },
  { id: 'v-drink', pattern: 'ABC', v1: 'drink', v2: 'drank', v3: 'drunk', ving: 'drinking', km: 'ផឹក', example: 'I drank coffee while reviewing vocabulary.' },
  { id: 'v-forget', pattern: 'ABC', v1: 'forget', v2: 'forgot', v3: 'forgotten', ving: 'forgetting', km: 'ភ្លេច', example: 'I almost forgot to scan my QR code today!' },
  { id: 'v-wake', pattern: 'ABC', v1: 'wake', v2: 'woke', v3: 'woken', ving: 'waking', km: 'ភ្ញាក់ពីគេង', example: 'I woke up early to read English notes.' },
  { id: 'v-grow', pattern: 'ABC', v1: 'grow', v2: 'grew', v3: 'grown', ving: 'growing', km: 'លូតលាស់ / កើនឡើង', example: 'My vocabulary has grown a lot this month.' },
  { id: 'v-show', pattern: 'ABC', v1: 'show', v2: 'showed', v3: 'shown', ving: 'showing', km: 'បង្ហាញ', example: 'The analytics chart showed my steady improvement.' },
  { id: 'v-drive', pattern: 'ABC', v1: 'drive', v2: 'drove', v3: 'driven', ving: 'driving', km: 'បើកបរ', example: 'He drove home while listening to an English podcast.' },
  { id: 'v-fall', pattern: 'ABC', v1: 'fall', v2: 'fell', v3: 'fallen', ving: 'falling', km: 'ធ្លាក់ / ដួល', example: 'My mistakes have fallen from 50% down to 15%.' },
  { id: 'v-fly', pattern: 'ABC', v1: 'fly', v2: 'flew', v3: 'flown', ving: 'flying', km: 'ហោះហើរ', example: 'Time flew fast during the 60-minute study timer.' },
  { id: 'v-wear', pattern: 'ABC', v1: 'wear', v2: 'wore', v3: 'worn', ving: 'wearing', km: 'ស្លៀកពាក់ / ពាក់', example: 'I wore headphones to practice shadowing.' },

  // ===== PATTERN A-B-A (V1 = V3) =====
  { id: 'v-come', pattern: 'ABA', v1: 'come', v2: 'came', v3: 'come', ving: 'coming', km: 'មក', example: 'A new study habit has come naturally to me.' },
  { id: 'v-become', pattern: 'ABA', v1: 'become', v2: 'became', v3: 'become', ving: 'becoming', km: 'ក្លាយទៅជា', example: 'Reading English docs has become much easier.' },
  { id: 'v-run', pattern: 'ABA', v1: 'run', v2: 'ran', v3: 'run', ving: 'running', km: 'រត់ / ដំណើរការ', example: 'I ran the code and fixed the error quickly.' }
];
