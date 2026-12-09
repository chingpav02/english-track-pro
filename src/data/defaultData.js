export function formatDateISO(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateISO(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return formatDateISO(d);
}

export const DAY_LABELS_KM = [
  { key: 0, short: 'អា', full: 'អាទិត្យ', en: 'Sun' },
  { key: 1, short: 'ច', full: 'ច័ន្ទ', en: 'Mon' },
  { key: 2, short: 'អ', full: 'អង្គារ', en: 'Tue' },
  { key: 3, short: 'ព', full: 'ពុធ', en: 'Wed' },
  { key: 4, short: 'ព្រ', full: 'ព្រហស្បតិ៍', en: 'Thu' },
  { key: 5, short: 'សុ', full: 'សុក្រ', en: 'Fri' },
  { key: 6, short: 'ស', full: 'សៅរ៍', en: 'Sat' }
];

export const SKILL_META = {
  vocabulary: { label: 'វាក្យសព្ទ', en: 'Vocabulary', color: '#2563EB', bg: '#EFF6FF' },
  grammar: { label: 'វេយ្យាករណ៍', en: 'Grammar', color: '#7C3AED', bg: '#F5F3FF' },
  reading: { label: 'ការអាន', en: 'Reading', color: '#059669', bg: '#ECFDF5' },
  listening: { label: 'ការស្តាប់', en: 'Listening', color: '#D97706', bg: '#FFFBEB' },
  usage: { label: 'ការប្រើប្រាស់ប្រយោគ', en: 'Sentence Usage', color: '#E11D48', bg: '#FFF1F2' }
};

export const GRAMMAR_CHEAT_SHEET = [
  {
    tense: 'Present Simple',
    khmer: 'បច្ចុប្បន្នកាលធម្មតា',
    formula: 'S + V1 (s/es)',
    usage: 'ទម្លាប់ប្រចាំថ្ងៃ ការពិតទូទៅ កាលវិភាគថេរ',
    signals: 'every day, usually, always, often',
    example: 'I study English at 7:30 PM every day.'
  },
  {
    tense: 'Present Continuous',
    khmer: 'បច្ចុប្បន្នកាលកំពុងបន្ត',
    formula: 'S + am/is/are + V-ing',
    usage: 'សកម្មភាពកំពុងកើតឡើងពេលនេះ ឬផែនការជិតៗ',
    signals: 'now, right now, at the moment',
    example: 'I am practicing English pronunciation right now.'
  },
  {
    tense: 'Past Simple',
    khmer: 'អតីតកាលធម្មតា',
    formula: 'S + V2 / did + V1',
    usage: 'សកម្មភាពបានកើតឡើង និងចប់រួចរាល់ក្នុងអតីតកាល',
    signals: 'yesterday, last week, ago, in 2024',
    example: 'Yesterday, I completed a grammar exam.'
  },
  {
    tense: 'Past Continuous',
    khmer: 'អតីតកាលកំពុងបន្ត',
    formula: 'S + was/were + V-ing',
    usage: 'កំពុងធ្វើអ្វីមួយនៅម៉ោងជាក់លាក់ក្នុងអតីតកាល',
    signals: 'while, when, at 8 PM yesterday',
    example: 'While I was reading, I noted five new words.'
  },
  {
    tense: 'Present Perfect',
    khmer: 'បច្ចុប្បន្នកាលបរិបូរណ៍',
    formula: 'S + have/has + V3',
    usage: 'ចាប់ផ្ដើមពីអតីតកាល បន្តមកដល់ឥឡូវ ឬបទពិសោធន៍',
    signals: 'since, for, already, yet, ever',
    example: 'I have studied consistently for three weeks.'
  },
  {
    tense: 'Future (Will / Going to)',
    khmer: 'អនាគតកាល',
    formula: 'S + will + V1 / am-is-are going to + V1',
    usage: 'ការសម្រេចចិត្តភ្លាមៗ (will) ឬគម្រោងច្បាស់លាស់ (going to)',
    signals: 'tomorrow, next month, soon',
    example: 'I am going to catch up with my team this quarter.'
  },
  {
    tense: 'First Conditional',
    khmer: 'លក្ខខណ្ឌប្រភេទ ១',
    formula: 'If + Present Simple, S + will + V1',
    usage: 'លក្ខខណ្ឌពិតដែលអាចកើតឡើងបាននាពេលអនាគត',
    signals: 'If ..., unless ...',
    example: 'If I follow my schedule, my score will improve fast.'
  },
  {
    tense: 'Passive Voice (Present)',
    khmer: 'ប្រយោគកម្ម (ត្រូវបានគេធ្វើ)',
    formula: 'S + am/is/are + V3 (+ by ...)',
    usage: 'ផ្ដោតលើកម្មបទដែលទទួលរងអំពើ',
    signals: 'is made, is printed, are saved',
    example: 'My exam mistakes are saved for printing.'
  }
];

export function createInitialState() {
  const schedule = [
    { day: 1, enabled: true, startTime: '19:30', endTime: '20:30', targetMinutes: 60, focus: 'វាក្យសព្ទ & ប្រយោគប្រចាំថ្ងៃ (Vocab)' },
    { day: 2, enabled: true, startTime: '19:30', endTime: '20:30', targetMinutes: 60, focus: 'វេយ្យាករណ៍ស្នូល (Grammar Drill)' },
    { day: 3, enabled: true, startTime: '19:30', endTime: '20:30', targetMinutes: 60, focus: 'ការអានអត្ថបទ & Tech Docs (Reading)' },
    { day: 4, enabled: true, startTime: '19:30', endTime: '20:30', targetMinutes: 60, focus: 'ការស្តាប់ & Shadowing (Listening)' },
    { day: 5, enabled: true, startTime: '19:30', endTime: '20:30', targetMinutes: 60, focus: 'ប្រឡងតេស្តវាស់កម្រិត (Weekly Exam)' },
    { day: 6, enabled: true, startTime: '09:00', endTime: '10:30', targetMinutes: 90, focus: 'រំឭកកំហុស & ព្រីនឯកសារក្រដាស (Review)' },
    { day: 0, enabled: false, startTime: '09:00', endTime: '09:45', targetMinutes: 45, focus: 'ថ្ងៃសម្រាក / អានក្រដាសខាងក្រៅស្រាលៗ' }
  ];

  // Build realistic past 14 days of attendance records (not including today, so user can check in live today!)
  const samplePattern = [
    { offset: -14, status: 'present', checkIn: '19:26', minutes: 62, method: 'qr', note: 'ស្គេនទាន់ម៉ោង — រៀនពាក្យថ្មី ១៥ ពាក្យ' },
    { offset: -13, status: 'present', checkIn: '19:29', minutes: 60, method: 'qr', note: 'ហាត់ Present vs Past Simple' },
    { offset: -12, status: 'late', checkIn: '19:48', minutes: 45, lateMinutes: 18, method: 'qr', note: 'ចូលយឺតបន្តិចដោយសារស្ទះផ្លូវ' },
    { offset: -11, status: 'present', checkIn: '19:25', minutes: 65, method: 'qr', note: 'ស្តាប់ Podcast និង Shadowing ២០ នាទី' },
    { offset: -10, status: 'absent', checkIn: null, minutes: 0, method: 'auto', note: 'អវត្តមាន — ជាប់រវល់ការងារដល់យប់ជ្រៅ' },
    { offset: -9, status: 'present', checkIn: '08:55', minutes: 95, method: 'qr', note: 'សងម៉ោងថ្ងៃម្សិលមិញ + រំឭកក្រដាស' },
    { offset: -8, status: 'rest', checkIn: null, minutes: 20, method: 'manual', note: 'ថ្ងៃសម្រាក — អានក្រដាសពាក្យនៅហាងកាហ្វេ' },
    { offset: -7, status: 'present', checkIn: '19:28', minutes: 60, method: 'qr', note: 'ចាប់ផ្ដើមសប្តាហ៍ថ្មីដោយវិន័យ!' },
    { offset: -6, status: 'present', checkIn: '19:32', minutes: 58, method: 'qr', note: 'ហាត់លំហាត់ Prepositions & Tenses' },
    { offset: -5, status: 'late', checkIn: '19:52', minutes: 50, lateMinutes: 22, method: 'manual', note: 'យឺត ២២ នាទី តែព្យាយាមបញ្ចប់មេរៀន' },
    { offset: -4, status: 'present', checkIn: '19:22', minutes: 70, method: 'qr', note: 'អានឯកសារ Tech អង់គ្លេស ២ ទំព័រ' },
    { offset: -3, status: 'present', checkIn: '19:27', minutes: 64, method: 'qr', note: 'ប្រឡង A2 Mock Test បាន 80%' },
    { offset: -2, status: 'present', checkIn: '08:58', minutes: 90, method: 'qr', note: 'ព្រីនក្រដាស Flashcards កាត់ទុកមើលខាងក្រៅ' },
    { offset: -1, status: 'present', checkIn: '19:24', minutes: 60, method: 'qr', note: 'រក្សា Streak ជាប់ ៦ ថ្ងៃ!' }
  ];

  const attendance = {};
  for (const item of samplePattern) {
    const dateKey = getOffsetDateISO(item.offset);
    attendance[dateKey] = {
      date: dateKey,
      status: item.status,
      checkInTime: item.checkIn,
      checkOutTime: item.checkIn ? '20:30' : null,
      minutesStudied: item.minutes,
      lateMinutes: item.lateMinutes || 0,
      method: item.method,
      note: item.note
    };
  }

  const examHistory = [
    {
      id: 'eh-1',
      examId: 'exam-a1',
      title: 'ប្រឡងកម្រិត A1 — មូលដ្ឋានគ្រឹះ',
      level: 'A1',
      date: getOffsetDateISO(-13),
      score: 60,
      correct: 6,
      total: 10,
      xpEarned: 90,
      source: 'built-in',
      skillBreakdown: { grammar: 50, vocabulary: 75, reading: 100, usage: 50 }
    },
    {
      id: 'eh-2',
      examId: 'exam-grammar',
      title: 'ប្រឡងវេយ្យាករណ៍ស្នូល (Grammar Drill)',
      level: 'A2-B1',
      date: getOffsetDateISO(-8),
      score: 63,
      correct: 5,
      total: 8,
      xpEarned: 100,
      source: 'built-in',
      skillBreakdown: { grammar: 63 }
    },
    {
      id: 'eh-3',
      examId: 'exam-vocab',
      title: 'ប្រឡងវាក្យសព្ទការងារ & បច្ចេកវិទ្យា',
      level: 'A2-B1',
      date: getOffsetDateISO(-5),
      score: 83,
      correct: 5,
      total: 6,
      xpEarned: 130,
      source: 'built-in',
      skillBreakdown: { vocabulary: 83 }
    },
    {
      id: 'eh-4',
      examId: 'exam-a2',
      title: 'ប្រឡងកម្រិត A2 — ប្រចាំថ្ងៃ & ការងារ',
      level: 'A2',
      date: getOffsetDateISO(-3),
      score: 80,
      correct: 8,
      total: 10,
      xpEarned: 150,
      source: 'built-in',
      skillBreakdown: { grammar: 75, vocabulary: 100, reading: 100, usage: 50 }
    }
  ];

  const mistakeBank = [
    {
      id: 'mk-1',
      date: getOffsetDateISO(-8),
      skill: 'grammar',
      prompt: 'I am looking forward to ___ from you soon.',
      yourAnswer: 'hear',
      correctAnswer: 'hearing',
      explanationKm: '"look forward to" ពាក្យ "to" ជា Preposition ដូច្នេះត្រូវតាមដោយ V-ing (hearing) ជានិច្ច។',
      example: 'I am looking forward to seeing my rank go up this week.',
      mastered: false
    },
    {
      id: 'mk-2',
      date: getOffsetDateISO(-8),
      skill: 'grammar',
      prompt: 'Can you tell me where ___?',
      yourAnswer: 'is the library',
      correctAnswer: 'the library is',
      explanationKm: 'សំណួរប្រយោល (Indirect Question) ត្រូវរៀបលំដាប់ Subject + Verb → "where the library is"។',
      example: 'Do you know what time the class starts?',
      mastered: false
    },
    {
      id: 'mk-3',
      date: getOffsetDateISO(-3),
      skill: 'usage',
      prompt: 'Which sentence is grammatically correct?',
      yourAnswer: 'I am agree with you.',
      correctAnswer: 'I agree with you.',
      explanationKm: '"agree" ជាកិរិយាស័ព្ទ (Verb) មិនប្រើ "am" ពីមុខឡើយ! និយាយថា "I agree with you." ផ្ទាល់។',
      example: 'I totally agree with your study plan.',
      mastered: false
    }
  ];

  const peers = [
    {
      id: 'peer-1',
      name: 'វិបុល (Vibol)',
      role: 'Senior / ក្រុមការងារ',
      level: 'B2',
      xp: 3150,
      avgScore: 91,
      weeklyHours: 10.5,
      streak: 24,
      note: 'អានឯកសារបច្ចេកវិទ្យា និងប្រជុំជាអង់គ្លេសរលូន'
    },
    {
      id: 'peer-2',
      name: 'សុខា (Sokha)',
      role: 'មិត្តរួមថ្នាក់ / ក្រុមរៀន',
      level: 'B1',
      xp: 2520,
      avgScore: 84,
      weeklyHours: 8.5,
      streak: 16,
      note: 'គោលដៅធំដែលខ្ញុំចង់តាមឱ្យទាន់ក្នុងត្រីមាសនេះ!'
    },
    {
      id: 'peer-3',
      name: 'ដារ៉ា (Dara)',
      role: 'មិត្តរួមការងារ',
      level: 'A2+',
      xp: 2040,
      avgScore: 78,
      weeklyHours: 7.0,
      streak: 9,
      note: 'នៅលើខ្ញុំតែបន្តិច — អាចវ៉ាដាច់បានក្នុង ១–២ សប្ដាហ៍!'
    },
    {
      id: 'peer-4',
      name: 'លីណា (Lina)',
      role: 'មិត្តរួមថ្នាក់',
      level: 'A2',
      xp: 1580,
      avgScore: 71,
      weeklyHours: 5.5,
      streak: 5,
      note: 'ពូកែវាក្យសព្ទ តែហាត់មិនសូវទៀងម៉ោង'
    },
    {
      id: 'peer-5',
      name: 'ពិសិដ្ឋ (Piseth)',
      role: 'អ្នកចាប់ផ្ដើមថ្មី',
      level: 'A1+',
      xp: 1120,
      avgScore: 64,
      weeklyHours: 4.0,
      streak: 3,
      note: 'ទើបចាប់ផ្ដើមរៀន ៣ សប្ដាហ៍'
    }
  ];

  const goals = [
    {
      id: 'goal-1',
      title: 'តាមឱ្យទាន់ សុខា & ដារ៉ា — ឡើងកម្រិត B1',
      category: 'catchup',
      priority: 'high',
      deadline: getOffsetDateISO(60),
      currentValue: 18,
      targetValue: 40,
      unit: 'មេរៀន/តេស្ត',
      note: 'រៀនឱ្យទៀងម៉ោង 19:30 រាល់ល្ងាច និងធ្វើតេស្តរៀងរាល់ថ្ងៃសុក្រ',
      milestones: [
        { id: 'm1', text: 'ប្រឡង A1 ឱ្យបានលើស 80%', done: true },
        { id: 'm2', text: 'ប្រឡង A2 ឱ្យបានលើស 80%', done: true },
        { id: 'm3', text: 'វ៉ាដាច់ ដារ៉ា ក្នុងតារាងចំណាត់ថ្នាក់', done: false },
        { id: 'm4', text: 'ប្រឡង B1 ឱ្យបានយ៉ាងតិច 75%', done: false }
      ]
    },
    {
      id: 'goal-2',
      title: 'ទន្ទេញ 300 ពាក្យ & ប្រយោគការងារ (Print ដាក់តាមខ្លួន)',
      category: 'vocab',
      priority: 'high',
      deadline: getOffsetDateISO(30),
      currentValue: 115,
      targetValue: 300,
      unit: 'ពាក្យ',
      note: 'ព្រីនក្រដាស ១ សន្លឹករៀងរាល់សប្ដាហ៍ ដើម្បីមើលពេលនៅឆ្ងាយពីកុំព្យូទ័រ',
      milestones: [
        { id: 'm5', text: 'ចាំ 100 ពាក្យដំបូង + ឧទាហរណ៍', done: true },
        { id: 'm6', text: 'ព្រីនបណ្ណ Flashcards កាត់ទុកហោប៉ៅ', done: true },
        { id: 'm7', text: 'ចាំដល់ 200 ពាក្យ (សាកតេស្ត Vocab 85%+)', done: false },
        { id: 'm8', text: 'បញ្ចប់ 300 ពាក្យពេញលេញ', done: false }
      ]
    },
    {
      id: 'goal-3',
      title: 'អានឯកសារ Tech / Documentation ដោយមិនបាច់បកប្រែគ្រប់ពាក្យ',
      category: 'work',
      priority: 'medium',
      deadline: getOffsetDateISO(45),
      currentValue: 6,
      targetValue: 20,
      unit: 'អត្ថបទ',
      note: 'អានយ៉ាងតិច ៣ អត្ថបទ/សប្ដាហ៍ ហើយកត់ពាក្យពិបាកចូលឯកសារ Print',
      milestones: [
        { id: 'm9', text: 'អានអត្ថបទខ្លី ៥ អត្ថបទដំបូង', done: true },
        { id: 'm10', text: 'សង្ខេបអត្ថបទជាភាសាអង់គ្លេសខ្លីៗ ៣ ប្រយោគ', done: false }
      ]
    }
  ];

  const printableDocs = [
    {
      id: 'doc-vocab-daily',
      title: 'វាក្យសព្ទ & ប្រយោគសំខាន់ប្រចាំថ្ងៃ (សប្ដាហ៍ទី ១)',
      subtitle: 'សម្រាប់ព្រីនទុកមើលពេលនៅឆ្ងាយពីកុំព្យូទ័រ — អាន ១០ នាទីពេលព្រឹក និងមុនគេង',
      category: 'vocab',
      layout: 'table',
      updatedAt: getOffsetDateISO(-1),
      items: [
        {
          id: 'vi-1',
          en: 'catch up with',
          pronunciation: '/kætʃ ʌp wɪð/',
          km: 'តាមឱ្យទាន់ (កម្រិត ឬល្បឿនអ្នកដទៃ)',
          example: 'I study every night to catch up with my team.',
          checked: false
        },
        {
          id: 'vi-2',
          en: 'consistent',
          pronunciation: '/kənˈsɪs.tənt/',
          km: 'ទៀងទាត់ / ជាប់លាប់ / ស្ថិតស្ថេរ',
          example: 'Consistent daily habits build strong English.',
          checked: false
        },
        {
          id: 'vi-3',
          en: 'figure out',
          pronunciation: '/ˈfɪɡ.ər aʊt/',
          km: 'រកឃើញដំណោះស្រាយ / យល់ច្បាស់',
          example: 'Let me figure out how this function works.',
          checked: false
        },
        {
          id: 'vi-4',
          en: 'essential',
          pronunciation: '/ɪˈsen.ʃəl/',
          km: 'ចាំបាច់ / សំខាន់បំផុត',
          example: 'Listening practice is essential for fluency.',
          checked: false
        },
        {
          id: 'vi-5',
          en: 'make progress',
          pronunciation: '/meɪk ˈprɒɡ.res/',
          km: 'មានការរីកចម្រើន',
          example: 'Even 30 minutes a day helps you make progress.',
          checked: false
        },
        {
          id: 'vi-6',
          en: 'deadline',
          pronunciation: '/ˈded.laɪn/',
          km: 'កាលបរិច្ឆេទកំណត់ចុងក្រោយ',
          example: 'We must finish the project before the Friday deadline.',
          checked: false
        },
        {
          id: 'vi-7',
          en: 'look forward to (+ V-ing)',
          pronunciation: '/lʊk ˈfɔː.wəd tuː/',
          km: 'ទន្ទឹងរង់ចាំដោយរីករាយ',
          example: 'I look forward to hearing your feedback.',
          checked: false
        },
        {
          id: 'vi-8',
          en: 'improve gradually',
          pronunciation: '/ɪmˈpruːv ˈɡrædʒ.u.ə.li/',
          km: 'រីកចម្រើនបន្តិចម្តងៗ',
          example: 'My reading speed is improving gradually.',
          checked: false
        },
        {
          id: 'vi-9',
          en: 'Clarify',
          pronunciation: '/ˈklær.ɪ.faɪ/',
          km: 'បញ្ជាក់ឱ្យច្បាស់លាស់',
          example: 'Could you clarify what you mean by that?',
          checked: false
        },
        {
          id: 'vi-10',
          en: 'stay on track',
          pronunciation: '/steɪ ɒn træk/',
          km: 'ដើរតាមផែនការឱ្យត្រឹមត្រូវ (កុំវង្វេងគោលដៅ)',
          example: 'Tracking attendance keeps me on track every week.',
          checked: false
        }
      ]
    },
    {
      id: 'doc-work-phrases',
      title: 'ឃ្លាសន្ទនាការងារ & សួរសំណួរធម្មជាតិ (Pocket Phrases)',
      subtitle: 'ឃ្លាខ្លីៗងាយចាំ ប្រើបានភ្លាមៗក្នុងការឆាត ការងារ និងការសិក្សា',
      category: 'phrases',
      layout: 'flashcards',
      updatedAt: getOffsetDateISO(-2),
      items: [
        {
          id: 'wp-1',
          en: 'Could you please repeat that slowly?',
          pronunciation: 'សុំឱ្យគេនិយាយម្តងទៀតយឺតៗ',
          km: 'សូមមេត្តានិយាយម្តងទៀតយឺតៗបានទេ?',
          example: 'Use when someone speaks too fast.',
          checked: false
        },
        {
          id: 'wp-2',
          en: 'Let me double-check and get back to you.',
          pronunciation: 'ឆ្លើយតបក្នុងការងារ',
          km: 'សុំខ្ញុំពិនិត្យឡើងវិញឱ្យច្បាស់ រួចឆ្លើយតបទៅវិញ។',
          example: 'Professional way to buy time to think.',
          checked: false
        },
        {
          id: 'wp-3',
          en: 'Does that make sense?',
          pronunciation: 'សួរបញ្ជាក់ការយល់',
          km: 'តើអ្វីដែលខ្ញុំពន្យល់នោះសមហេតុផល / ងាយយល់ទេ?',
          example: 'Great for checking understanding.',
          checked: false
        },
        {
          id: 'wp-4',
          en: 'I’m working on improving my English.',
          pronunciation: 'ប្រាប់ដោយទំនុកចិត្ត',
          km: 'ខ្ញុំកំពុងខិតខំកែលម្អភាសាអង់គ្លេសរបស់ខ្ញុំ។',
          example: 'Better than saying "my English is bad".',
          checked: false
        },
        {
          id: 'wp-5',
          en: 'How do you say "..." in English?',
          pronunciation: 'សួរពាក្យថ្មី',
          km: 'តើពាក្យ "..." និយាយជាភាសាអង់គ្លេសថាម៉េច?',
          example: 'Ask friends or coworkers anytime.',
          checked: false
        },
        {
          id: 'wp-6',
          en: 'Thanks for pointing that out!',
          pronunciation: 'អរគុណពេលគេជួយកែ',
          km: 'អរគុណដែលបានជួយប្រាប់/កែចំណុចនោះ!',
          example: 'Polite response when someone corrects you.',
          checked: false
        },
        {
          id: 'wp-7',
          en: 'I’m almost done with this task.',
          pronunciation: 'រាយការណ៍វឌ្ឍនភាព',
          km: 'ខ្ញុំជិតធ្វើកិច្ចការនេះរួចរាល់ហើយ។',
          example: 'Useful in daily standups or chat.',
          checked: false
        },
        {
          id: 'wp-8',
          en: 'Could you share an example?',
          pronunciation: 'សុំឧទាហរណ៍បន្ថែម',
          km: 'តើអ្នកអាចជួយលើកឧទាហរណ៍មួយបានទេ?',
          example: 'Helps understand difficult explanations.',
          checked: false
        }
      ]
    }
  ];

  return {
    profile: {
      name: 'សិស្សអង់គ្លេស (You)',
      targetLevel: 'B1',
      currentLevel: 'A2',
      gracePeriodMinutes: 10,
      qrSecretToken: 'ENGT-PERSONAL-2026',
      dailyXpTarget: 120,
      alarmEnabled: true,
      autoAbsentEnabled: true
    },
    schedule,
    attendance,
    examHistory,
    mistakeBank,
    peers,
    goals,
    printableDocs,
    customQuestions: [],
    completedLessons: ['lesson-a1-1', 'lesson-a1-2'],
    masteredCards: ['lesson-a1-1-v-0', 'lesson-a1-1-v-1', 'lesson-a1-2-v-3'],
    srsProgress: {},
    customWords: [],
    solvedPuzzles: [],
    completedReaders: [],
    writingJournal: [
      {
        id: 'wj-init-1',
        date: getOffsetDateISO(-1),
        promptTitle: 'សរសេរអំពីទម្លាប់រៀនរបស់អ្នក (Present Simple)',
        text: 'I usually study English at 7:30 PM and review my flashcards before sleeping.',
        score: 90,
        tips: ['ល្អណាស់! រចនាសម្ព័ន្ធប្រយោគស្អាត និងប្រើពាក្យគន្លឹះបានត្រឹមត្រូវ។']
      }
    ]
  };
}
