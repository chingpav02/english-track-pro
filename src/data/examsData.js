export const EXAM_CATALOG = [
  {
    id: 'exam-a1',
    title: 'ប្រឡងកម្រិត A1 — មូលដ្ឋានគ្រឹះ',
    englishTitle: 'A1 Foundation Diagnostic',
    level: 'A1',
    category: 'mixed',
    durationMin: 10,
    description: 'តេស្តពង្រឹងមូលដ្ឋានគ្រឹះ៖ Present Simple, ពាក្យប្រចាំថ្ងៃ, Prepositions និងរចនាសម្ព័ន្ធប្រយោគខ្លីៗ។',
    questions: [
      {
        id: 'a1-1',
        skill: 'grammar',
        prompt: 'She ___ English every evening for 45 minutes.',
        options: ['study', 'studies', 'studying', 'studied'],
        answer: 1,
        explanationKm: 'ជាមួយប្រធានឯកវចនៈ (He / She / It) ក្នុង Present Simple (ទម្លាប់ប្រចាំថ្ងៃ "every evening") កិរិយាស័ព្ទបញ្ចប់ដោយ ព្យញ្ជនៈ + y ត្រូវប្តូរ y ជា ies → studies។',
        example: 'He studies coding before work every morning.'
      },
      {
        id: 'a1-2',
        skill: 'grammar',
        prompt: 'I usually wake up ___ 6:30 AM.',
        options: ['in', 'on', 'at', 'to'],
        answer: 2,
        explanationKm: 'ប្រើ "at" ជាមួយម៉ោងជាក់លាក់ (at 6:30 AM, at noon)។ "on" ប្រើជាមួយថ្ងៃ (on Monday) និង "in" ប្រើជាមួយខែ/ឆ្នាំ/ពេលវេលាធំ (in the morning)។',
        example: 'My English study session starts at 7:30 PM.'
      },
      {
        id: 'a1-3',
        skill: 'vocabulary',
        prompt: 'If you do not understand a word, you should look it up in a ___.',
        options: ['calendar', 'dictionary', 'receipt', 'keyboard'],
        answer: 1,
        explanationKm: '"dictionary" មានន័យថា វចនានុក្រម។ "look up" មានន័យថា ស្វែងរកព័ត៌មាន ឬពាក្យក្នុងវចនានុក្រម។',
        example: 'I use an online dictionary to check pronunciation.'
      },
      {
        id: 'a1-4',
        skill: 'grammar',
        prompt: '___ you have time to practice speaking today?',
        options: ['Are', 'Is', 'Do', 'Does'],
        answer: 2,
        explanationKm: 'ពេលប្រើកិរិយាស័ព្ទធម្មតា (have) ជាសំណួរជាមួយ "you" ក្នុង Present Simple ត្រូវប្រើកិរិយាស័ព្ទជំនួយ "Do" (Do you have...?)។',
        example: 'Do you understand this sentence?'
      },
      {
        id: 'a1-5',
        skill: 'usage',
        prompt: 'Choose the most polite way to ask someone to repeat:',
        options: [
          'Say it again now!',
          'What? Talk louder.',
          'Could you please repeat that?',
          'You speak too fast.'
        ],
        answer: 2,
        explanationKm: '"Could you please repeat that?" គឺជាឃ្លាគួរសម និងធម្មជាតិបំផុតពេលសុំឱ្យអ្នកដទៃនិយាយឡើងវិញ។',
        example: 'Sorry, I missed the last word. Could you please repeat that?'
      },
      {
        id: 'a1-6',
        skill: 'grammar',
        prompt: 'There ___ many useful books on the desk.',
        options: ['is', 'are', 'am', 'be'],
        answer: 1,
        explanationKm: '"many useful books" ជាពហុវចនៈ (ច្រើន) ដូច្នេះត្រូវប្រើ "There are"។ ប្រើ "There is" សម្រាប់តែឯកវចនៈប៉ុណ្ណោះ។',
        example: 'There are twenty new words on my study sheet.'
      },
      {
        id: 'a1-7',
        skill: 'vocabulary',
        prompt: 'What is the opposite of "difficult"?',
        options: ['hard', 'easy', 'slow', 'heavy'],
        answer: 1,
        explanationKm: '"difficult" (ពិបាក) ផ្ទុយនឹង "easy" (ងាយស្រួល)។ ចំណែក "hard" មានន័យប្រហាក់ប្រហែលនឹង "difficult"។',
        example: 'At first English feels difficult, but daily practice makes it easy.'
      },
      {
        id: 'a1-8',
        skill: 'reading',
        passage: 'Sokha studies English from 7:00 PM to 8:00 PM every weekday. On Sunday, he reviews his printed notes at a coffee shop.',
        prompt: 'When does Sokha review his printed notes?',
        options: ['Every morning', 'From 7:00 PM to 8:00 PM', 'On Sunday', 'Every weekday'],
        answer: 2,
        explanationKm: 'ក្នុងអត្ថបទបញ្ជាក់ច្បាស់ថា "On Sunday, he reviews his printed notes..." (នៅថ្ងៃអាទិត្យ គាត់រំឭកកំណត់ត្រាដែលព្រីនទុក)។',
        example: 'Reviewing printed notes on weekends helps long-term memory.'
      },
      {
        id: 'a1-9',
        skill: 'grammar',
        prompt: 'My friend is very good ___ English pronunciation.',
        options: ['in', 'on', 'at', 'with'],
        answer: 2,
        explanationKm: 'រចនាសម្ព័ន្ធថេរ (Collocation) គឺ "good at + Noun / V-ing" (ពូកែខាងអ្វីមួយ)។',
        example: 'I want to become good at reading English documentation.'
      },
      {
        id: 'a1-10',
        skill: 'usage',
        prompt: 'Which sentence is grammatically correct?',
        options: [
          'I am agree with you.',
          'I agree with you.',
          'I agreeing with you.',
          'I am agreed you.'
        ],
        answer: 1,
        explanationKm: '"agree" ជាកិរិយាស័ព្ទ (Verb) មិនមែនគុណនាមទេ ដូច្នេះមិនត្រូវដាក់ "am" ពីមុខឡើយ! ប្រើ "I agree with you." ផ្ទាល់តែម្ដង។',
        example: 'I totally agree with your study plan.'
      }
    ]
  },
  {
    id: 'exam-a2',
    title: 'ប្រឡងកម្រិត A2 — ប្រចាំថ្ងៃ & ការងារ',
    englishTitle: 'A2 Elementary Progress Test',
    level: 'A2',
    category: 'mixed',
    durationMin: 12,
    description: 'តេស្តសម្រាប់កម្រិតបឋមឡើងមធ្យម៖ Past Simple, Future, Modal Verbs, និងភាសាប្រើក្នុងការងារ។',
    questions: [
      {
        id: 'a2-1',
        skill: 'grammar',
        prompt: 'Yesterday, I ___ 30 new English phrases before sleeping.',
        options: ['memorize', 'memorized', 'am memorizing', 'will memorize'],
        answer: 1,
        explanationKm: 'មានពាក្យសម្គាល់អតីតកាល "Yesterday" (ម្សិលមិញ) ដូច្នេះត្រូវប្រើ Past Simple (V2 → memorized)។',
        example: 'I finished two practice tests yesterday evening.'
      },
      {
        id: 'a2-2',
        skill: 'grammar',
        prompt: 'This grammar lesson is ___ than the one we did last week.',
        options: ['clear', 'clearer', 'clearest', 'more clearer'],
        answer: 1,
        explanationKm: 'ការប្រៀបធៀបវត្ថុពីរ (មាន "than") ជាមួយគុណនាមខ្លី ១ ព្យាង្គ (clear) ត្រូវថែម -er → clearer (មិនប្រើ "more clearer" ទេ)។',
        example: 'My listening is getting better than last month.'
      },
      {
        id: 'a2-3',
        skill: 'vocabulary',
        prompt: 'I need to ___ my English skills so I can catch up with my classmates.',
        options: ['improve', 'borrow', 'cancel', 'forget'],
        answer: 0,
        explanationKm: '"improve" មានន័យថា កែលម្អ / ធ្វើឱ្យរីកចម្រើន។ "catch up with" មានន័យថា តាមឱ្យទាន់។',
        example: 'Studying 45 minutes a day will quickly improve your confidence.'
      },
      {
        id: 'a2-4',
        skill: 'grammar',
        prompt: 'You ___ miss your scheduled study session without a good reason.',
        options: ['should', 'should not', 'must to', 'can to'],
        answer: 1,
        explanationKm: '"should not" (មិនគួរ) ប្រើសម្រាប់ដំបូន្មាន ឬវិន័យផ្ទាល់ខ្លួន។ ចំណាំ៖ ក្រោយ modal verbs (should, must, can) មិនដាក់ "to" ឡើយ។',
        example: 'You should review your mistake sheet before taking another test.'
      },
      {
        id: 'a2-5',
        skill: 'usage',
        prompt: 'What does "catch up with someone" mean?',
        options: [
          'To stop talking to them',
          'To reach the same level or standard as them',
          'To teach them a new skill',
          'To wait behind them forever'
        ],
        answer: 1,
        explanationKm: '"catch up with someone" មានន័យថា តាមឱ្យទាន់កម្រិត ឬល្បឿនរបស់គេ។',
        example: 'With a strict schedule, I can catch up with my team in three months.'
      },
      {
        id: 'a2-6',
        skill: 'grammar',
        prompt: 'While I ___ the article, I wrote down five useful expressions.',
        options: ['read', 'was reading', 'am reading', 'have read'],
        answer: 1,
        explanationKm: 'សកម្មភាពកំពុងកើតឡើងក្នុងអតីតកាល (Past Continuous: was reading) ហើយមានសកម្មភាពខ្លីមួយទៀតកើតឡើងស្របគ្នា (Past Simple: wrote down)។',
        example: 'While I was listening to the podcast, I practiced shadowing.'
      },
      {
        id: 'a2-7',
        skill: 'vocabulary',
        prompt: 'Please check the ___ before submitting your assignment.',
        options: ['deadline', 'umbrella', 'ceiling', 'pillow'],
        answer: 0,
        explanationKm: '"deadline" មានន័យថា កាលបរិច្ឆេទកំណត់ចុងក្រោយ។ ពាក្យនេះប្រើញឹកញាប់ណាស់ក្នុងការសិក្សា និងការងារ។',
        example: 'My deadline for memorizing 300 words is the end of this month.'
      },
      {
        id: 'a2-8',
        skill: 'reading',
        passage: 'Many learners fail to improve because they study only when they feel motivated. Successful learners set a fixed time every day and track their attendance strictly.',
        prompt: 'According to the passage, what do successful learners do?',
        options: [
          'They study only when they feel excited.',
          'They study for 5 hours once a month.',
          'They set a fixed daily schedule and track attendance.',
          'They never take any practice exams.'
        ],
        answer: 2,
        explanationKm: 'អត្ថបទប្រាប់ថា អ្នករៀនជោគជ័យ "set a fixed time every day and track their attendance strictly" (កំណត់ម៉ោងរៀនជាក់លាក់រាល់ថ្ងៃ និងតាមដានវត្តមានតឹងរ៉ឹង)។',
        example: 'Discipline beats motivation when building a language habit.'
      },
      {
        id: 'a2-9',
        skill: 'grammar',
        prompt: 'We are going ___ a mock test this Friday night.',
        options: ['take', 'taking', 'to take', 'took'],
        answer: 2,
        explanationKm: 'រចនាសម្ព័ន្ធ "be going to + V1" ប្រើសម្រាប់ផែនការដែលបានគ្រោងទុករួចហើយនាពេលអនាគត។',
        example: 'I am going to print my vocabulary list tomorrow morning.'
      },
      {
        id: 'a2-10',
        skill: 'usage',
        prompt: 'Which email opening is best for asking a coworker for help?',
        options: [
          'Hey, fix this fast.',
          'Could you help me check this sentence when you have a moment?',
          'I need help now, answer me.',
          'Why is English so hard?'
        ],
        answer: 1,
        explanationKm: 'ការប្រើ "Could you help me ... when you have a moment?" បង្ហាញពីវិជ្ជាជីវៈ និងភាពគួរសមក្នុងបរិយាកាសការងារ។',
        example: 'Hi Dara, could you help me review this report when you have a moment?'
      }
    ]
  },
  {
    id: 'exam-b1',
    title: 'ប្រឡងកម្រិត B1 — តាមឱ្យទាន់មិត្តភក្តិ',
    englishTitle: 'B1 Intermediate Catch-Up Challenge',
    level: 'B1',
    category: 'mixed',
    durationMin: 15,
    description: 'តេស្តកម្រិតមធ្យម៖ Present Perfect, Conditionals, Passive Voice, Phrasal Verbs និងការអានអត្ថបទការងារ/Tech។',
    questions: [
      {
        id: 'b1-1',
        skill: 'grammar',
        prompt: 'I ___ English consistently for two months, and I already notice a big difference.',
        options: ['study', 'studied', 'have studied', 'am studying'],
        answer: 2,
        explanationKm: 'ប្រើ Present Perfect (have/has + V3) ជាមួយ "for two months" ដើម្បីបង្ហាញសកម្មភាពចាប់ផ្ដើមពីអតីតកាល ហើយបន្តរហូតដល់បច្ចុប្បន្ន។',
        example: 'She has practiced listening every day since January.'
      },
      {
        id: 'b1-2',
        skill: 'grammar',
        prompt: 'If I ___ 60 minutes every day, I will reach B1 level within six months.',
        options: ['practice', 'practiced', 'will practice', 'would practice'],
        answer: 0,
        explanationKm: 'First Conditional (លក្ខខណ្ឌពិតអាចកើតឡើងបាន): If + Present Simple, S + will + V1។ មិនប្រើ "will" ក្នុងឃ្លា If ឡើយ!។',
        example: 'If you track your mistakes carefully, you will stop repeating them.'
      },
      {
        id: 'b1-3',
        skill: 'vocabulary',
        prompt: 'Even though the article was challenging, I did not ___.',
        options: ['give up', 'turn on', 'put away', 'look after'],
        answer: 0,
        explanationKm: '"give up" ជា Phrasal Verb មានន័យថា បោះបង់ចោល។ "Even though" = បើទោះបីជា។',
        example: 'Learning takes time, so never give up after a low exam score.'
      },
      {
        id: 'b1-4',
        skill: 'grammar',
        prompt: 'The weekly progress report ___ every Sunday evening.',
        options: ['prints', 'is printed', 'printed', 'is printing'],
        answer: 1,
        explanationKm: 'Passive Voice (ប្រយោគកម្ម) ក្នុង Present Simple: S + is/are + V3។ របាយការណ៍ "ត្រូវបានបោះពុម្ព" (is printed) មិនមែនបោះពុម្ពខ្លួនឯងទេ។',
        example: 'All exam mistakes are saved automatically for offline review.'
      },
      {
        id: 'b1-5',
        skill: 'vocabulary',
        prompt: 'Consistent daily habits are far more ___ than occasional cramming.',
        options: ['effective', 'expensive', 'fragile', 'crowded'],
        answer: 0,
        explanationKm: '"effective" = មានប្រសិទ្ធភាព។ "cramming" = ការបង្ខំទន្ទេញទាំងដុំៗមុនប្រឡង។',
        example: 'Active recall with flashcards is a very effective method.'
      },
      {
        id: 'b1-6',
        skill: 'grammar',
        prompt: 'Despite ___ tired after work, he still checked in on time for his study slot.',
        options: ['be', 'being', 'was', 'to be'],
        answer: 1,
        explanationKm: 'ក្រោយ "Despite" ឬ "In spite of" ត្រូវប្រើ Noun ឬ V-ing (Gerund) ជានិច្ច → Despite being tired...។',
        example: 'Despite having a busy week, she achieved 100% attendance.'
      },
      {
        id: 'b1-7',
        skill: 'reading',
        passage: 'Research on Spaced Repetition shows that reviewing new vocabulary on Day 1, Day 3, Day 7, and Day 21 dramatically reduces forgetting. Carrying a printed pocket sheet helps learners use small breaks productively.',
        prompt: 'Why does the passage recommend carrying a printed pocket sheet?',
        options: [
          'Because computers cannot display English text',
          'To use short breaks away from a computer productively',
          'Because writing by hand is forbidden',
          'To replace all listening practice'
        ],
        answer: 1,
        explanationKm: 'អត្ថបទបញ្ជាក់ថា "helps learners use small breaks productively" (ជួយឱ្យអ្នករៀនប្រើពេលទំនេរខ្លីៗឆ្ងាយពីកុំព្យូទ័រឱ្យមានប្រយោជន៍)។',
        example: 'Reading a pocket sheet for 5 minutes while waiting adds up fast.'
      },
      {
        id: 'b1-8',
        skill: 'usage',
        prompt: 'Choose the best connector: "My vocabulary is growing; ___, I still need more speaking practice."',
        options: ['therefore', 'however', 'because', 'for example'],
        answer: 1,
        explanationKm: '"however" (ទោះជាយ៉ាងណា / ប៉ុន្តែ) ប្រើសម្រាប់ភ្ជាប់គំនិតផ្ទុយគ្នាពីរ (ពាក្យកំពុងកើន តែនៅខ្វះការនិយាយ)។',
        example: 'Grammar rules are helpful; however, real-life usage matters more.'
      },
      {
        id: 'b1-9',
        skill: 'grammar',
        prompt: 'The teammate ___ helped me understand React docs speaks fluent English.',
        options: ['which', 'who', 'where', 'what'],
        answer: 1,
        explanationKm: 'Relative Pronoun សម្រាប់មនុស្ស ("The teammate") ត្រូវប្រើ "who" (ឬ that)។ "which" ប្រើសម្រាប់វត្ថុ/សត្វ។',
        example: 'The peer who ranks #1 studies 90 minutes every single day.'
      },
      {
        id: 'b1-10',
        skill: 'usage',
        prompt: 'What is the most natural way to ask for feedback on your English writing?',
        options: [
          'Is this wrong or right, tell me.',
          'Could you let me know if any part of this sounds unnatural?',
          'Change every word for me.',
          'My English is bad, sorry.'
        ],
        answer: 1,
        explanationKm: '"Could you let me know if any part of this sounds unnatural?" ជាសំណួរច្បាស់លាស់ ប្រកបដោយទំនុកចិត្ត និងជួយឱ្យអ្នកដទៃផ្តល់យោបល់ចំចំណុច។',
        example: 'Before sending the client email, I asked if anything sounded unnatural.'
      }
    ]
  },
  {
    id: 'exam-grammar',
    title: 'ប្រឡងវេយ្យាករណ៍ស្នូល (Grammar Drill)',
    englishTitle: 'Core Grammar & Tenses Focus',
    level: 'A2-B1',
    category: 'grammar',
    durationMin: 10,
    description: 'ផ្ដោតសុទ្ធលើ Tenses, Prepositions, Subject-Verb Agreement និងកំហុសវេយ្យាករណ៍ដែលជនជាតិខ្មែរច្រើនភ្លាត់។',
    questions: [
      {
        id: 'gr-1',
        skill: 'grammar',
        prompt: 'She ___ in Phnom Penh since 2022.',
        options: ['lives', 'lived', 'has lived', 'is living'],
        answer: 2,
        explanationKm: 'មានពាក្យ "since 2022" (ចាប់តាំងពីឆ្នាំ ២០២២ រហូតដល់ឥឡូវ) ត្រូវប្រើ Present Perfect (has lived)។',
        example: 'I have used this tracker since last month.'
      },
      {
        id: 'gr-2',
        skill: 'grammar',
        prompt: 'I am looking forward to ___ from you soon.',
        options: ['hear', 'hearing', 'heard', 'hears'],
        answer: 1,
        explanationKm: 'ចំណុចសំខាន់! "look forward to" ពាក្យ "to" នៅទីនេះជា Preposition ដូច្នេះត្រូវតាមដោយ V-ing (hearing) មិនមែន V1 ទេ។',
        example: 'I am looking forward to seeing my rank go up this week.'
      },
      {
        id: 'gr-3',
        skill: 'grammar',
        prompt: 'Neither my brother nor my friends ___ late today.',
        options: ['is', 'are', 'was', 'be'],
        answer: 1,
        explanationKm: 'ជាមួយ "Neither A nor B" កិរិយាស័ព្ទត្រូវតាមប្រធានដែលនៅជិតវាជាងគេ ("my friends" ជាពហុវចនៈ → are)។',
        example: 'Neither excuses nor delays help you reach your goal.'
      },
      {
        id: 'gr-4',
        skill: 'grammar',
        prompt: 'He didn’t ___ to the meeting because he was sick.',
        options: ['went', 'goes', 'go', 'going'],
        answer: 2,
        explanationKm: 'ក្រោយ "didn’t" (did not) កិរិយាស័ព្ទត្រូវត្រឡប់មករូបដើម V1 (go) ជានិច្ច មិនប្រើ V2 (went) ទៀតទេ!។',
        example: 'I didn’t miss a single study session this week.'
      },
      {
        id: 'gr-5',
        skill: 'grammar',
        prompt: 'I enjoy ___ English podcasts on my way to work.',
        options: ['listen', 'to listen', 'listening to', 'listened'],
        answer: 2,
        explanationKm: 'កិរិយាស័ព្ទ "enjoy" ត្រូវតាមដោយ V-ing ជានិច្ច ហើយ "listen" ត្រូវមាន "to" ពីក្រោយពេលមានកម្មបទ → listening to។',
        example: 'She enjoys reading short stories before bed.'
      },
      {
        id: 'gr-6',
        skill: 'grammar',
        prompt: 'There isn’t ___ time left before the exam ends.',
        options: ['many', 'much', 'a few', 'several'],
        answer: 1,
        explanationKm: '"time" (ពេលវេលា) ជានាមរាប់មិនបាន (Uncountable) ដូច្នេះក្នុងប្រយោគបដិសេធត្រូវប្រើ "much" (មិនប្រើ many/a few)។',
        example: 'How much time do you spend on vocabulary each day?'
      },
      {
        id: 'gr-7',
        skill: 'grammar',
        prompt: 'Can you tell me where ___?',
        options: ['is the library', 'the library is', 'does the library', 'is located library'],
        answer: 1,
        explanationKm: 'សំណួរប្រយោល (Indirect Question: Can you tell me where...) ត្រូវរៀបលំដាប់ដូចប្រយោគធម្មតា (Subject + Verb → the library is)។',
        example: 'Do you know what time the class starts?'
      },
      {
        id: 'gr-8',
        skill: 'grammar',
        prompt: 'By the time I arrived, the test ___ already ___.',
        options: ['has / started', 'had / started', 'was / starting', 'did / start'],
        answer: 1,
        explanationKm: 'សកម្មភាពមួយកើតឡើងមុនសកម្មភាពមួយទៀតក្នុងអតីតកាល ត្រូវប្រើ Past Perfect (had + V3)។',
        example: 'By 9 PM, I had already completed my daily target.'
      }
    ]
  },
  {
    id: 'exam-vocab',
    title: 'ប្រឡងវាក្យសព្ទការងារ & បច្ចេកវិទ្យា',
    englishTitle: 'High-Frequency & Workplace Vocabulary',
    level: 'A2-B1',
    category: 'vocabulary',
    durationMin: 8,
    description: 'ពាក្យសំខាន់ៗដែលជួបញឹកញាប់ក្នុងការសិក្សា ឯកសារបច្ចេកវិទ្យា និងការទំនាក់ទំនងប្រចាំថ្ងៃ។',
    questions: [
      {
        id: 'vc-1',
        skill: 'vocabulary',
        prompt: 'What does "consistent" mean?',
        options: [
          'Doing something regularly in the same steady way',
          'Stopping after two days',
          'Changing your mind every hour',
          'Working only on holidays'
        ],
        answer: 0,
        explanationKm: '"consistent" មានន័យថា ទៀងទាត់ / ស្ថិតស្ថេរ / ធ្វើជាប់លាប់។ ជាពាក្យគន្លឹះនៃការរៀនភាសា។',
        example: 'Being consistent for 20 minutes a day beats random 4-hour sessions.'
      },
      {
        id: 'vc-2',
        skill: 'vocabulary',
        prompt: 'Please ___ the file before sending it to the manager.',
        options: ['attach', 'climb', 'boil', 'fold'],
        answer: 0,
        explanationKm: '"attach" មានន័យថា ភ្ជាប់ឯកសារ (ដូចជាភ្ជាប់ File ក្នុង Email)។',
        example: 'I have attached my updated resume to this email.'
      },
      {
        id: 'vc-3',
        skill: 'vocabulary',
        prompt: 'A "milestone" in a study plan is ___.',
        options: [
          'a heavy rock on the road',
          'an important stage or achievement toward a bigger goal',
          'a spelling mistake',
          'a day off'
        ],
        answer: 1,
        explanationKm: '"milestone" មានន័យថា ចំណុចសំខាន់ ឬគោលដៅរងដែលត្រូវសម្រេចបានក្នុងផែនការធំមួយ។',
        example: 'Reaching 80% on the A2 test is my first major milestone.'
      },
      {
        id: 'vc-4',
        skill: 'vocabulary',
        prompt: 'Choose the closest synonym for "essential":',
        options: ['optional', 'necessary', 'boring', 'temporary'],
        answer: 1,
        explanationKm: '"essential" មានន័យថា សំខាន់ចាំបាច់បំផុត មានន័យដូច "necessary" ឬ "crucial"។',
        example: 'Listening practice is essential for understanding native speakers.'
      },
      {
        id: 'vc-5',
        skill: 'vocabulary',
        prompt: 'To "figure out" a problem means to ___.',
        options: [
          'ignore it completely',
          'find the answer or understand how to solve it',
          'create a bigger problem',
          'print it on paper'
        ],
        answer: 1,
        explanationKm: '"figure out" ជា Phrasal Verb ប្រើញឹកញាប់ខ្លាំងណាស់ មានន័យថា រកឃើញដំណោះស្រាយ ឬយល់ច្បាស់ពីអ្វីមួយ។',
        example: 'It took me ten minutes to figure out this bug in my code.'
      },
      {
        id: 'vc-6',
        skill: 'vocabulary',
        prompt: 'What does "fluent" describe?',
        options: [
          'Speaking a language easily, smoothly, and accurately',
          'Being afraid to speak',
          'Memorizing only single letters',
          'Reading very slowly'
        ],
        answer: 0,
        explanationKm: '"fluent" (ស្ទាត់ជំនាញ / រលូន) ប្រើសំដៅលើការនិយាយ ឬប្រើភាសាបានយ៉ាងរលូន និងធម្មជាតិ។',
        example: 'My external goal is to become fluent enough for international meetings.'
      }
    ]
  },
  {
    id: 'exam-listening',
    title: 'ប្រឡងការស្តាប់ (Audio) & ការអាន',
    englishTitle: 'Listening (TTS Audio) & Reading Lab',
    level: 'A2',
    category: 'listening',
    durationMin: 10,
    description: 'ហាត់ស្តាប់សំឡេងអង់គ្លេសផ្ទាល់ (អាចជ្រើសល្បឿនធម្មតា ឬយឺត 0.75x) រួមជាមួយអត្ថបទអានខ្លីៗ។',
    questions: [
      {
        id: 'ls-1',
        skill: 'listening',
        audioText: 'Please remember to scan your attendance QR code before seven thirty PM so you are not marked late.',
        prompt: 'Listen carefully. What time must you scan the QR code before?',
        options: ['6:30 PM', '7:15 PM', '7:30 PM', '8:30 PM'],
        answer: 2,
        explanationKm: 'សំឡេងអានថា "...before seven thirty PM" (មុនម៉ោង ៧:៣០ ល្ងាច) ដើម្បីកុំឱ្យជាប់ថា ចូលយឺត (marked late)។',
        example: 'Seven thirty PM = 7:30 PM.'
      },
      {
        id: 'ls-2',
        skill: 'listening',
        audioText: 'I printed two vocabulary sheets today so I can review twenty new phrases while commuting on the bus.',
        prompt: 'Where does the speaker plan to review the new phrases?',
        options: ['In the library', 'While commuting on the bus', 'At the gym', 'In a meeting room'],
        answer: 1,
        explanationKm: '"while commuting on the bus" មានន័យថា ពេលកំពុងធ្វើដំណើរតាមឡានក្រុង។ "commute" = ធ្វើដំណើរទៅ-មករវាងផ្ទះ និងកន្លែងធ្វើការ/សាលា។',
        example: 'Commuting time is great for reviewing pocket flashcards.'
      },
      {
        id: 'ls-3',
        skill: 'listening',
        audioText: 'My score jumped from sixty two percent to eighty four percent after I reviewed my mistake bank every weekend.',
        prompt: 'What was the speaker’s new score?',
        options: ['62%', '74%', '82%', '84%'],
        answer: 3,
        explanationKm: 'សំឡេងនិយាយថា "jumped from sixty-two percent to eighty-four percent" (ឡើងពី 62% ទៅ 84%)។',
        example: 'Sixty-two = 62, Eighty-four = 84.'
      },
      {
        id: 'ls-4',
        skill: 'listening',
        audioText: 'Do not compare your day one to someone else’s year three. Focus on beating your own record every week.',
        prompt: 'What is the main advice in this audio?',
        options: [
          'Quit if others are faster than you',
          'Focus on improving your own weekly progress',
          'Only study once every three years',
          'Never track your personal scores'
        ],
        answer: 1,
        explanationKm: 'ប្រយោគលើកទឹកចិត្ត៖ កុំប្រៀបធៀបថ្ងៃទី១ របស់អ្នកជាមួយឆ្នាំទី៣ របស់អ្នកដទៃ — ផ្ដោតលើការបំបែកកំណត់ត្រាខ្លួនឯងរៀងរាល់សប្ដាហ៍។',
        example: 'Focus on beating your own record every single week.'
      },
      {
        id: 'ls-5',
        skill: 'reading',
        passage: 'Notice: Study Group Meeting is moved from Tuesday at 6:00 PM to Thursday at 7:00 PM. Please bring your printed grammar sheet and complete the A2 quiz beforehand.',
        prompt: 'What two things must participants do before or for Thursday’s meeting?',
        options: [
          'Arrive at 6:00 PM on Tuesday',
          'Bring the printed grammar sheet and finish the A2 quiz',
          'Cancel the A2 quiz and write an essay',
          'Watch a movie without taking notes'
        ],
        answer: 1,
        explanationKm: '"beforehand" មានន័យថា ជាមុន។ អ្នកចូលរួមត្រូវយកក្រដាស Grammar ដែលព្រីន និងធ្វើតេស្ត A2 ឱ្យរួចជាមុន។',
        example: 'Please prepare your questions beforehand.'
      },
      {
        id: 'ls-6',
        skill: 'reading',
        passage: 'Tip of the Day: Reading English aloud for just 10 minutes trains your mouth muscles and helps your brain remember sentence rhythm much faster than silent reading.',
        prompt: 'Why is reading aloud helpful according to the tip?',
        options: [
          'It replaces the need to learn vocabulary',
          'It trains mouth muscles and builds sentence rhythm memory',
          'It makes reading take 10 times longer',
          'It only works for native speakers'
        ],
        answer: 1,
        explanationKm: 'ការអានឮៗ (Reading aloud) ជួយហ្វឹកហាត់សាច់ដុំមាត់ និងជួយខួរក្បាលចាំចង្វាក់ប្រយោគបានលឿនជាងការអានក្នុងចិត្ត។',
        example: 'Try reading your printed document aloud for 10 minutes tonight.'
      }
    ]
  }
];
