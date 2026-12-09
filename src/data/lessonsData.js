export const LESSONS_DATA = [
  // ===================== A1 FOUNDATION =====================
  {
    id: 'lesson-a1-1',
    level: 'A1',
    order: 1,
    durationMin: 12,
    skill: 'grammar',
    title: 'មេរៀនទី ១៖ Present Simple & ទម្លាប់ប្រចាំថ្ងៃ',
    englishTitle: 'Present Simple for Daily Routines',
    summary: 'រៀននិយាយអំពីទម្លាប់ប្រចាំថ្ងៃរបស់អ្នក និងរបៀបថែម s / es ជាមួយ He, She, It ឱ្យត្រូវ ១០០%។',
    formula: 'I / You / We / They + V1   |   He / She / It + V1(s / es)',
    explanationKm: [
      'ប្រើ Present Simple ដើម្បីនិយាយពីអ្វីដែលអ្នកធ្វើជារៀងរាល់ថ្ងៃ (ទម្លាប់) ឬការពិតទូទៅ។',
      'ជាមួយប្រធាន I, You, We, They កិរិយាស័ព្ទរក្សារូបដើម (V1)៖ I study, They work។',
      'ជាមួយប្រធានឯកវចនៈ He, She, It ត្រូវថែម s ឬ es ពីក្រោយកិរិយាស័ព្ទ (បើបញ្ចប់ដោយ ព្យញ្ជនៈ+y ប្តូរជា ies → study → studies)។',
      'ពេលបង្កើតប្រយោគបដិសេធ ឬសំណួរ ប្រើ don’t / do (I, You, We, They) និង doesn’t / does (He, She, It) រួចកិរិយាស័ព្ទត្រឡប់មក V1 វិញ!'
    ],
    commonMistakes: [
      { wrong: 'She study English every night.', right: 'She studies English every night.', reason: 'ប្រធាន She ត្រូវប្តូរ study → studies។' },
      { wrong: 'He doesn’t works on Sunday.', right: 'He doesn’t work on Sunday.', reason: 'ក្រោយ doesn’t កិរិយាស័ព្ទត្រូវមក V1 (គ្មាន s ទៀតទេ)។' }
    ],
    sentences: [
      { en: 'I study English for 45 minutes every evening.', km: 'ខ្ញុំរៀនភាសាអង់គ្លេស ៤៥ នាទីរៀងរាល់ល្ងាច។', note: 'ប្រើ I + V1 (study)' },
      { en: 'She reviews her vocabulary notes before sleeping.', km: 'នាងរំឭកកំណត់ត្រាវាក្យសព្ទមុនពេលចូលគេង។', note: 'She + V1(s) → reviews' },
      { en: 'Do you practice listening on your way to work?', km: 'តើអ្នកហាត់ស្តាប់ពេលធ្វើដំណើរទៅធ្វើការទេ?', note: 'សំណួរ៖ Do + you + V1?' },
      { en: 'He doesn’t skip his scheduled study time.', km: 'គាត់មិនដែលរំលងម៉ោងរៀនដែលបានកំណត់ទេ។', note: 'បដិសេធ៖ doesn’t + V1' }
    ],
    vocab: [
      { en: 'routine', pron: '/ruːˈtiːn/', km: 'ទម្លាប់ប្រចាំថ្ងៃ', example: 'A clear daily routine helps you improve faster.' },
      { en: 'review', pron: '/rɪˈvjuː/', km: 'រំឭកឡើងវិញ / ពិនិត្យឡើងវិញ', example: 'I review my printed sheet every morning.' },
      { en: 'schedule', pron: '/ˈʃed.juːl/', km: 'កាលវិភាគ', example: 'My English schedule starts at 7:30 PM.' },
      { en: 'habit', pron: '/ˈhæb.ɪt/', km: 'ទម្លាប់', example: 'Reading aloud is a great learning habit.' }
    ],
    miniQuiz: [
      {
        q: 'My teammate ___ English documentation every day.',
        options: ['read', 'reads', 'reading'],
        answer: 1,
        tip: 'My teammate = He/She (ឯកវចនៈ) → ត្រូវថែម s ជា reads។'
      },
      {
        q: '___ she wake up early to study?',
        options: ['Do', 'Is', 'Does'],
        answer: 2,
        tip: 'សំណួរជាមួយកិរិយាស័ព្ទធម្មតា (wake up) និងប្រធាន she → ប្រើ Does។'
      }
    ]
  },
  {
    id: 'lesson-a1-2',
    level: 'A1',
    order: 2,
    durationMin: 10,
    skill: 'grammar',
    title: 'មេរៀនទី ២៖ ប្រើ Prepositions (at / on / in) ឱ្យច្បាស់',
    englishTitle: 'Mastering AT, ON, IN for Time & Place',
    summary: 'រូបមន្តត្រីកោណងាយចាំបំផុតដើម្បីប្រើ at, on, in ជាមួយម៉ោង ថ្ងៃ ខែ ឆ្នាំ និងទីកន្លែងមិនឱ្យច្រឡំ។',
    formula: 'AT (ជាក់លាក់បំផុត: ម៉ោង)  <  ON (ថ្ងៃ / កាលបរិច្ឆេទ)  <  IN (ធំទូលាយ: ខែ / ឆ្នាំ / ពេលព្រឹក-ល្ងាច)',
    explanationKm: [
      'AT ប្រើសម្រាប់ពេលវេលាជាក់លាក់៖ at 7:30 PM, at noon, at night, at the weekend។',
      'ON ប្រើសម្រាប់ថ្ងៃ និងកាលបរិច្ឆេទ៖ on Monday, on Friday evening, on December 9th។',
      'IN ប្រើសម្រាប់រយៈពេលធំ៖ in the morning, in the afternoon, in May, in 2026, in two weeks។',
      'សម្រាប់ទីកន្លែង៖ at work / at home / at the desk (ចំណុចជាក់លាក់), on the table / on the screen (លើផ្ទៃ), in Phnom Penh / in the room (ខាងក្នុង)។'
    ],
    commonMistakes: [
      { wrong: 'I study English in 7:30 PM.', right: 'I study English at 7:30 PM.', reason: 'ជាមួយម៉ោងជាក់លាក់ ត្រូវប្រើ at ជានិច្ច!' },
      { wrong: 'We have an exam in Friday.', right: 'We have an exam on Friday.', reason: 'ជាមួយឈ្មោះថ្ងៃ (Monday–Sunday) ត្រូវប្រើ on ជានិច្ច!' }
    ],
    sentences: [
      { en: 'My class starts at 7:30 PM sharp.', km: 'ម៉ោងរៀនរបស់ខ្ញុំចាប់ផ្ដើមនៅម៉ោង ៧:៣០ ល្ងាចគត់។', note: 'at + ម៉ោង' },
      { en: 'I take a mock exam on Friday night.', km: 'ខ្ញុំធ្វើតេស្តសាកល្បងនៅយប់ថ្ងៃសុក្រ។', note: 'on + ថ្ងៃ' },
      { en: 'I want to reach B1 level in six months.', km: 'ខ្ញុំចង់ឡើងដល់កម្រិត B1 ក្នុងរយៈពេល ៦ ខែ។', note: 'in + រយៈពេល' },
      { en: 'My QR code is taped on the desk.', km: 'QR Code របស់ខ្ញុំត្រូវបានបិទនៅលើតុ។', note: 'on + ផ្ទៃខាងលើ' }
    ],
    vocab: [
      { en: 'sharp (time)', pron: '/ʃɑːp/', km: 'គត់ / ទាន់ម៉ោងបេះបិទ', example: 'Be ready at 8:00 AM sharp.' },
      { en: 'weekday', pron: '/ˈwiːk.deɪ/', km: 'ថ្ងៃធ្វើការ (ច័ន្ទ–សុក្រ)', example: 'I study every weekday evening.' },
      { en: 'weekend', pron: '/ˌwiːkˈend/', km: 'ចុងសប្ដាហ៍ (សៅរ៍–អាទិត្យ)', example: 'I print new flashcards on the weekend.' },
      { en: 'on time', pron: '/ɒn taɪm/', km: 'ទាន់ពេលវេលា', example: 'Scanning on time earns 50 XP.' }
    ],
    miniQuiz: [
      {
        q: 'I always review my flashcards ___ the morning.',
        options: ['at', 'on', 'in'],
        answer: 2,
        tip: 'in the morning / in the afternoon / in the evening → ប្រើ in។'
      },
      {
        q: 'Our English test is ___ Monday.',
        options: ['on', 'in', 'at'],
        answer: 0,
        tip: 'ឈ្មោះថ្ងៃ (Monday) ប្រើ on ជានិច្ច។'
      }
    ]
  },
  {
    id: 'lesson-a1-3',
    level: 'A1',
    order: 3,
    durationMin: 12,
    skill: 'usage',
    title: 'មេរៀនទី ៣៖ ឃ្លាសន្ទនាគួរសម & ការសួរពេលមិនយល់',
    englishTitle: 'Polite Survival Phrases & Asking Clearly',
    summary: 'ឃ្លាជួយសង្គ្រោះពេលស្ដាប់គេមិនទាន់ ឬមិនស្គាល់ពាក្យ ដើម្បីឱ្យអ្នកហ៊ាននិយាយអង់គ្លេសដោយទំនុកចិត្ត។',
    formula: 'Could you please + V1...?   |   What does "..." mean?   |   How do you say "..." in English?',
    explanationKm: [
      'អ្នករៀនថ្មីច្រើនភ័យខ្លាចពេលស្តាប់មិនទាន់ តែជនជាតិដើមក៏ប្រើឃ្លាសុំឱ្យនិយាយម្ដងទៀតដែរ!',
      'ប្រើ "Could you please...?" ជំនួសឱ្យការបញ្ជាផ្ទាល់ ដើម្បីឱ្យស្តាប់ទៅគួរសម និងវិជ្ជាជីវៈ។',
      'កុំភ្លេច៖ "I agree with you" មិនប្រើ "am" ទេ! ហើយ "I don’t understand" ប្រើជំនួស "I no understand"។'
    ],
    commonMistakes: [
      { wrong: 'I am agree with your idea.', right: 'I agree with your idea.', reason: 'agree ជាកិរិយាស័ព្ទ (Verb) មិនដាក់ am ពីមុខឡើយ។' },
      { wrong: 'Say again please!', right: 'Could you please repeat that?', reason: '"Could you please repeat that?" គួរសម និងធម្មជាតិជាងច្រើន។' }
    ],
    sentences: [
      { en: 'Excuse me, could you speak a little more slowly?', km: 'សុំទោស តើអ្នកអាចនិយាយយឺតជាងនេះបន្តិចបានទេ?', note: 'សុំឱ្យនិយាយយឺត' },
      { en: 'Sorry, I didn’t catch that. Could you repeat it?', km: 'សុំទោស ខ្ញុំស្ដាប់មិនទាន់ទេ។ សុំនិយាយម្ដងទៀតបានទេ?', note: 'didn’t catch that = ស្ដាប់មិនទាន់' },
      { en: 'What does this word mean in this context?', km: 'តើពាក្យនេះមានន័យដូចម្ដេចក្នុងបរិបទនេះ?', note: 'សួរន័យពាក្យថ្មី' },
      { en: 'Thanks for explaining! That makes sense now.', km: 'អរគុណដែលបានពន្យល់! ឥឡូវខ្ញុំយល់ច្បាស់ហើយ។', note: 'That makes sense = យល់ហើយ/សមហេតុផល' }
    ],
    vocab: [
      { en: 'repeat', pron: '/rɪˈpiːt/', km: 'និយាយឡើងវិញ / ធ្វើម្ដងទៀត', example: 'Please repeat the sentence after me.' },
      { en: 'clarify', pron: '/ˈklær.ɪ.faɪ/', km: 'បញ្ជាក់ឱ្យច្បាស់', example: 'Could you clarify step number two?' },
      { en: 'context', pron: '/ˈkɒn.tekst/', km: 'បរិបទ / សាច់រឿងជុំវិញ', example: 'Learning words in context makes them easy to remember.' },
      { en: 'make sense', pron: '/meɪk sens/', km: 'សមហេតុផល / ងាយយល់', example: 'Now this grammar rule makes total sense!' }
    ],
    miniQuiz: [
      {
        q: 'Which sentence is natural when you didn’t hear someone clearly?',
        options: ['Talk louder now!', 'Sorry, I didn’t catch that. Could you repeat it?', 'I am no understand.'],
        answer: 1,
        tip: '"Sorry, I didn’t catch that" ជាឃ្លាធម្មជាតិបំផុតដែលជនជាតិដើមប្រើរាល់ថ្ងៃ។'
      },
      {
        q: 'Choose the correct sentence:',
        options: ['I am agree with you.', 'I agreeing with you.', 'I agree with you.'],
        answer: 2,
        tip: 'agree ជាកិរិយាស័ព្ទ → I agree with you។'
      }
    ]
  },

  // ===================== A2 ELEMENTARY =====================
  {
    id: 'lesson-a2-1',
    level: 'A2',
    order: 4,
    durationMin: 15,
    skill: 'grammar',
    title: 'មេរៀនទី ៤៖ Past Simple — រៀបរាប់រឿងអតីតកាល',
    englishTitle: 'Past Simple: Regular & Irregular Verbs',
    summary: 'រៀននិយាយពីអ្វីដែលអ្នកបានធ្វើម្សិលមិញ ឬសប្ដាហ៍មុន និងច្បាប់សំខាន់ក្រោយ didn’t / Did។',
    formula: 'ប្រយោគស្រប៖ S + V2   |   បដិសេធ៖ S + didn’t + V1   |   សំណួរ៖ Did + S + V1?',
    explanationKm: [
      'ប្រើ Past Simple សម្រាប់សកម្មភាពដែលបានចាប់ផ្ដើម និងបញ្ចប់រួចរាល់ក្នុងអតីតកាល (yesterday, last night, two days ago)។',
      'កិរិយាស័ព្ទទៀងទាត់ (Regular) ថែម -ed៖ finish → finished, study → studied, print → printed។',
      'កិរិយាស័ព្ទមិនទៀងទាត់ (Irregular) ត្រូវចាំរូប V2៖ go → went, take → took, write → wrote, speak → spoke, make → made។',
      '⚠️ ច្បាប់ដែក៖ ពេលមាន didn’t ឬ Did ក្នុងប្រយោគ កិរិយាស័ព្ទត្រូវត្រឡប់មក V1 ជានិច្ច (ឧ. I didn’t go — ហាមប្រើ didn’t went)!'
    ],
    commonMistakes: [
      { wrong: 'I didn’t went to class yesterday.', right: 'I didn’t go to class yesterday.', reason: 'ក្រោយ didn’t ត្រូវប្រើ V1 (go) មិនប្រើ V2 (went) ទេ!' },
      { wrong: 'Did you studied last night?', right: 'Did you study last night?', reason: 'ក្រោយ Did ត្រូវប្រើ V1 (study)។' }
    ],
    sentences: [
      { en: 'Yesterday, I finished two English lessons on time.', km: 'ម្សិលមិញ ខ្ញុំបានបញ្ចប់មេរៀនអង់គ្លេស ២ ទាន់ពេលវេលា។', note: 'Regular V2: finished' },
      { en: 'I wrote down ten new expressions in my notebook.', km: 'ខ្ញុំបានកត់ត្រាឃ្លាថ្មី ១០ ចូលក្នុងសៀវភៅកំណត់ត្រា។', note: 'Irregular V2: write → wrote' },
      { en: 'I didn’t miss a single study session last week.', km: 'សប្ដាហ៍មុន ខ្ញុំមិនបានខកខានម៉ោងរៀនសូម្បីតែមួយដង។', note: 'didn’t + V1 (miss)' },
      { en: 'Did you take the A2 practice test last Friday?', km: 'តើអ្នកបានធ្វើតេស្ត A2 កាលពីថ្ងៃសុក្រមុនទេ?', note: 'Did + S + V1 (take)?' }
    ],
    vocab: [
      { en: 'expression', pron: '/ɪkˈspreʃ.ən/', km: 'ឃ្លា / កន្សោមពាក្យ', example: 'Learn useful expressions instead of isolated words.' },
      { en: 'session', pron: '/ˈseʃ.ən/', km: 'វគ្គ / ម៉ោងសិក្សា', example: 'My evening study session lasts 60 minutes.' },
      { en: 'memorize', pron: '/ˈmem.ə.raɪz/', km: 'ទន្ទេញឱ្យចាំ', example: 'I memorized fifteen phrases yesterday.' },
      { en: 'mistake', pron: '/mɪˈsteɪk/', km: 'កំហុស', example: 'Every mistake teaches you something valuable.' }
    ],
    miniQuiz: [
      {
        q: 'She ___ her exam score by 15% last month.',
        options: ['improve', 'improved', 'improving'],
        answer: 1,
        tip: 'មាន "last month" (អតីតកាល) → ប្រើ V2 (improved)។'
      },
      {
        q: 'Why didn’t he ___ the QR code yesterday?',
        options: ['scan', 'scanned', 'scanning'],
        answer: 0,
        tip: 'ក្រោយ didn’t ត្រូវប្រើ V1 (scan) ជានិច្ច។'
      }
    ]
  },
  {
    id: 'lesson-a2-2',
    level: 'A2',
    order: 5,
    durationMin: 14,
    skill: 'vocabulary',
    title: 'មេរៀនទី ៥៖ Modal Verbs & ភាសាទំនាក់ទំនងការងារ',
    englishTitle: 'Can, Should, Must & Workplace Communication',
    summary: 'ប្រើ can, could, should, must, have to ឱ្យត្រឹមត្រូវ រួមជាមួយឃ្លាឆាតការងារដែលគេប្រើញឹកញាប់។',
    formula: 'S + can / could / should / must + V1 (គ្មាន to និងគ្មាន s!)',
    explanationKm: [
      'Can / Could = អាច (សមត្ថភាព ឬសំណើគួរសម៖ Could you check this?)។',
      'Should / Shouldn’t = គួរ / មិនគួរ (ដំបូន្មាន ឬផែនការល្អ៖ You should practice daily)។',
      'Must / Have to = ត្រូវតែ (កាតព្វកិច្ចសំខាន់៖ I must finish before the deadline)។',
      'ចំណាំសំខាន់៖ ក្រោយ Modal Verbs (can, should, must) មិនដែលដាក់ "to" ឡើយ (ឧ. must go មិនមែន must to go)!'
    ],
    commonMistakes: [
      { wrong: 'You must to practice every day.', right: 'You must practice every day.', reason: 'ក្រោយ must ហាមដាក់ "to"!' },
      { wrong: 'He cans speak good English.', right: 'He can speak good English.', reason: 'Modal verb (can/should/must) មិនថែម s ឡើយ ទោះប្រធានជា He/She!' }
    ],
    sentences: [
      { en: 'You should read aloud for 10 minutes every day.', km: 'អ្នកគួរអានឮៗរយៈពេល ១០ នាទីជារៀងរាល់ថ្ងៃ។', note: 'should + V1 (ដំបូន្មាន)' },
      { en: 'I must stay consistent if I want to catch up.', km: 'ខ្ញុំត្រូវតែរក្សាភាពទៀងទាត់ បើខ្ញុំចង់តាមឱ្យទាន់។', note: 'must + V1 (ការប្តេជ្ញាចិត្ត)' },
      { en: 'Could you let me know when you have a moment?', km: 'តើអ្នកអាចប្រាប់ខ្ញុំបានទេ ពេលអ្នកមានពេលទំនេរ?', note: 'ឃ្លាឆាតការងារគួរសម' },
      { en: 'I can already understand most of this article.', km: 'ខ្ញុំអាចយល់អត្ថបទនេះភាគច្រើនរួចទៅហើយ។', note: 'can + V1 (សមត្ថភាព)' }
    ],
    vocab: [
      { en: 'consistent', pron: '/kənˈsɪs.tənt/', km: 'ទៀងទាត់ / ជាប់លាប់', example: 'Stay consistent even on busy days.' },
      { en: 'deadline', pron: '/ˈded.laɪn/', km: 'ថ្ងៃកំណត់ចុងក្រោយ', example: 'We need to submit the task before the deadline.' },
      { en: 'feedback', pron: '/ˈfiːd.bæk/', km: 'មតិកែលម្អ / យោបល់', example: 'Thank you for your helpful feedback.' },
      { en: 'priority', pron: '/praɪˈɒr.ə.ti/', km: 'អាទិភាព (រឿងសំខាន់មុនគេ)', example: 'Improving English is my top priority this year.' }
    ],
    miniQuiz: [
      {
        q: 'You ___ review your mistakes before taking the next test.',
        options: ['should to', 'should', 'shoulds'],
        answer: 1,
        tip: 'ក្រោយ should ប្រើ V1 ផ្ទាល់ មិនដាក់ to និងមិនថែម s ឡើយ។'
      },
      {
        q: 'Which is the best workplace message?',
        options: ['Check this fast.', 'Could you review this when you have a moment?', 'You must to answer now.'],
        answer: 1,
        tip: 'Could you ... when you have a moment? បង្ហាញភាពវិជ្ជាជីវៈ និងគួរសម។'
      }
    ]
  },

  // ===================== B1 INTERMEDIATE CATCH-UP =====================
  {
    id: 'lesson-b1-1',
    level: 'B1',
    order: 6,
    durationMin: 16,
    skill: 'grammar',
    title: 'មេរៀនទី ៦៖ Present Perfect vs Past Simple (តាមទាន់ B1)',
    englishTitle: 'Present Perfect (Since / For / Already)',
    summary: 'ភាពខុសគ្នាច្បាស់លាស់រវាង Present Perfect (have/has + V3) និង Past Simple ដើម្បីនិយាយពីវឌ្ឍនភាពខ្លួនឯងបានល្អដូចកម្រិត B1។',
    formula: 'S + have / has + V3   (+ since [ចំណុចចាប់ផ្ដើម] / for [រយៈពេល])',
    explanationKm: [
      'ប្រើ Present Perfect (have/has + V3) ពេលសកម្មភាពចាប់ផ្ដើមពីអតីតកាល ហើយនៅតែបន្ត ឬមានឥទ្ធិពលដល់បច្ចុប្បន្ន!',
      'FOR + រយៈពេលសរុប៖ for 3 weeks, for 2 months, for 1 hour។',
      'SINCE + ចំណុចពេលចាប់ផ្ដើម៖ since Monday, since January, since 2025។',
      'ប្រៀបធៀប៖ "I studied English yesterday" (Past Simple - ចប់ហើយ) vs "I have studied English for two months" (Present Perfect - កំពុងបន្តរៀនរហូតដល់ថ្ងៃនេះ)!'
    ],
    commonMistakes: [
      { wrong: 'I study English since January.', right: 'I have studied English since January.', reason: 'មាន since / for បន្តដល់ឥឡូវ ត្រូវប្រើ Present Perfect (have studied)!' },
      { wrong: 'I have lived here for 2022.', right: 'I have lived here since 2022.', reason: '2022 ជាចំណុចឆ្នាំចាប់ផ្ដើម ត្រូវប្រើ since (មិនមែន for ទេ)។' }
    ],
    sentences: [
      { en: 'I have practiced English consistently for three weeks.', km: 'ខ្ញុំបានហាត់អង់គ្លេសជាប់លាប់អស់រយៈពេល ៣ សប្ដាហ៍ហើយ។', note: 'have + V3 + for (រយៈពេល)' },
      { en: 'My exam scores have improved a lot since last month.', km: 'ពិន្ទុប្រឡងរបស់ខ្ញុំបានរីកចម្រើនច្រើនតាំងពីខែមុនមក។', note: 'have + V3 + since (ចំណុចពេល)' },
      { en: 'Have you ever read a full English tech article?', km: 'តើអ្នកធ្លាប់អានអត្ថបទបច្ចេកវិទ្យាអង់គ្លេសពេញមួយអត្ថបទទេ?', note: 'Have you ever + V3 (បទពិសោធន៍)' },
      { en: 'I have already printed my weekly study sheet.', km: 'ខ្ញុំបានព្រីនក្រដាសរៀនប្រចាំសប្ដាហ៍រួចរាល់ហើយ។', note: 'already = រួចរាល់ហើយ' }
    ],
    vocab: [
      { en: 'gradually', pron: '/ˈɡrædʒ.u.ə.li/', km: 'បន្តិចម្តងៗ / ជាលំដាប់', example: 'Your listening will improve gradually every week.' },
      { en: 'achievement', pron: '/əˈtʃiːv.mənt/', km: 'សមិទ្ធផល / ជោគជ័យ', example: 'Passing the B1 mock test is a huge achievement.' },
      { en: 'confidence', pron: '/ˈkɒn.fɪ.dəns/', km: 'ទំនុកចិត្ត', example: 'Daily speaking practice builds real confidence.' },
      { en: 'milestone', pron: '/ˈmaɪl.stəʊn/', km: 'គោលដៅរងដ៏សំខាន់', example: 'We celebrated reaching our 30-day streak milestone.' }
    ],
    miniQuiz: [
      {
        q: 'She ___ in this study group ___ two months.',
        options: ['is / since', 'has been / for', 'was / for'],
        answer: 1,
        tip: 'រយៈពេល "two months" ប្រើ for និងកំពុងបន្តដល់ឥឡូវប្រើ Present Perfect (has been)។'
      },
      {
        q: 'I ___ already ___ all ten words on the sheet.',
        options: ['have / memorized', 'did / memorized', 'am / memorize'],
        answer: 0,
        tip: 'already ប្រើជាមួយ Present Perfect → have already memorized។'
      }
    ]
  },
  {
    id: 'lesson-b1-2',
    level: 'B1',
    order: 7,
    durationMin: 15,
    skill: 'vocabulary',
    title: 'មេរៀនទី ៧៖ Phrasal Verbs ការងារ & Tech ដែលគេប្រើរាល់ថ្ងៃ',
    englishTitle: 'Essential Phrasal Verbs for Work & Catching Up',
    summary: 'រៀន Phrasal Verbs ៨ ពាក្យស្នូលដែលជួបញឹកញាប់បំផុតក្នុងការងារ ឯកសារកូដ និងការសន្ទនាធម្មជាតិ។',
    formula: 'Verb + Preposition/Adverb  →  ន័យថ្មីធម្មជាតិ (ឧ. figure + out = រកឃើញដំណោះស្រាយ)',
    explanationKm: [
      'ជនជាតិដើមចូលចិត្តប្រើ Phrasal Verbs ខ្លាំងណាស់ជំនួសពាក្យផ្លូវការវែងៗ! បើយល់ពាក្យទាំងនេះ ការស្តាប់ និងការអានរបស់អ្នកនឹងលោតឡើងលឿន។',
      'catch up with = តាមឱ្យទាន់ | figure out = រកឃើញដំណោះស្រាយ/យល់ | give up = បោះបង់ | look up = ស្វែងរកពាក្យ/ព័ត៌មាន។',
      'follow up = តាមដានបន្ត | break down = បំបែកជាផ្នែកតូចៗ | keep up = រក្សាល្បឿនឱ្យជាប់ | look forward to (+V-ing) = ទន្ទឹងរង់ចាំ។'
    ],
    commonMistakes: [
      { wrong: 'I look forward to hear from you.', right: 'I look forward to hearing from you.', reason: 'look forward to ត្រូវតាមដោយ V-ing (hearing) ជានិច្ច!' },
      { wrong: 'Don’t give in your dream!', right: 'Don’t give up on your dream!', reason: '"give up" = បោះបង់។' }
    ],
    sentences: [
      { en: 'I am working hard to catch up with my classmates.', km: 'ខ្ញុំកំពុងខិតខំប្រឹងប្រែងដើម្បីតាមឱ្យទាន់មិត្តរួមថ្នាក់។', note: 'catch up with = តាមឱ្យទាន់' },
      { en: 'Let’s break down this big goal into weekly milestones.', km: 'តោះបំបែកគោលដៅធំនេះជាជំហានរងប្រចាំសប្ដាហ៍។', note: 'break down = បំបែកជាផ្នែកតូចៗ' },
      { en: 'It took me 20 minutes to figure out the error.', km: 'ខ្ញុំចំណាយពេល ២០ នាទីទើបរកឃើញដំណោះស្រាយបញ្ហានេះ។', note: 'figure out = រកឃើញ/ដោះស្រាយ' },
      { en: 'Keep up the great work! Your rank is rising fast.', km: 'បន្តការខិតខំដ៏ល្អនេះទៀត! ចំណាត់ថ្នាក់របស់អ្នកកំពុងឡើងលឿនណាស់។', note: 'keep up = បន្តរក្សាឱ្យល្អ' }
    ],
    vocab: [
      { en: 'catch up with', pron: '/kætʃ ʌp wɪð/', km: 'តាមឱ្យទាន់', example: 'Daily discipline helps me catch up with stronger peers.' },
      { en: 'figure out', pron: '/ˈfɪɡ.ər aʊt/', km: 'រកឃើញដំណោះស្រាយ / យល់ច្បាស់', example: 'Can you help me figure out this grammar rule?' },
      { en: 'break down', pron: '/breɪk daʊn/', km: 'បំបែកបញ្ហាធំជាផ្នែកតូចៗ', example: 'Break down your study session into 25-minute blocks.' },
      { en: 'follow up', pron: '/ˈfɒl.əʊ ʌp/', km: 'តាមដានបន្ត / សួរបញ្ជាក់បន្ថែម', example: 'I will follow up with the team tomorrow morning.' }
    ],
    miniQuiz: [
      {
        q: 'This lesson is huge, so let’s ___ it ___ into smaller parts.',
        options: ['give / up', 'break / down', 'look / after'],
        answer: 1,
        tip: 'break down = បំបែកជាផ្នែកតូចៗងាយរៀន។'
      },
      {
        q: 'I am looking forward to ___ my B1 exam soon.',
        options: ['pass', 'passed', 'passing'],
        answer: 2,
        tip: 'look forward to + V-ing → passing។'
      }
    ]
  },
  {
    id: 'lesson-b1-3',
    level: 'B1',
    order: 8,
    durationMin: 15,
    skill: 'reading',
    title: 'មេរៀនទី ៨៖ ពាក្យភ្ជាប់ប្រយោគ (Connectors) & ការអានអត្ថបទ',
    englishTitle: 'Linking Ideas: However, Therefore, Despite & Reading Strategy',
    summary: 'រៀនប្រើពាក្យភ្ជាប់ប្រយោគកម្រិត B1 ដើម្បីអានឯកសារវែងៗបានឆាប់យល់ និងសរសេរប្រយោគឱ្យមានទម្ងន់។',
    formula: 'However (ប៉ុន្តែ)  |  Therefore (ដូច្នេះ)  |  Despite + Noun/V-ing (បើទោះបីជា)  |  Although + S+V',
    explanationKm: [
      'However (ទោះជាយ៉ាងណា / ប៉ុន្តែ)៖ ភ្ជាប់គំនិតផ្ទុយគ្នា (ភាគច្រើនដាក់ក្បៀសពីក្រោយ៖ However, ...)។',
      'Therefore / As a result (ដូច្នេះ / ជាលទ្ធផល)៖ បង្ហាញលទ្ធផលពីប្រយោគមុន។',
      'Although + Subject + Verb vs Despite + Noun / V-ing៖ ទាំងពីរមានន័យថា "បើទោះបីជា" តែរចនាសម្ព័ន្ធខុសគ្នា!',
      'គន្លឹះអានឯកសារអង់គ្លេសលឿន៖ កុំបកប្រែគ្រប់ពាក្យ — អានប្រយោគដើមនៃកថាខណ្ឌ (Topic Sentence) និងចាប់ពាក្យភ្ជាប់ដូច However / Therefore ជាមុន!'
    ],
    commonMistakes: [
      { wrong: 'Despite I was tired, I studied.', right: 'Despite being tired, I studied. (ឬ Although I was tired, ...)', reason: 'ក្រោយ Despite ប្រើ V-ing/Noun — បើមាន Subject + Verb ត្រូវប្រើ Although!' },
      { wrong: 'Although it rained, but I went out.', right: 'Although it rained, I went out.', reason: 'ក្នុងភាសាអង់គ្លេស ហាមប្រើ Although និង but ក្នុងប្រយោគតែមួយ!' }
    ],
    sentences: [
      { en: 'English felt hard at first; however, daily practice made it clearer.', km: 'ដំបូងអង់គ្លេសដូចពិបាក ប៉ុន្តែការហាត់រាល់ថ្ងៃធ្វើឱ្យវាកាន់តែច្បាស់។', note: 'however = ប៉ុន្តែ/ទោះជាយ៉ាងណា' },
      { en: 'I tracked every mistake; therefore, my score jumped to 85%.', km: 'ខ្ញុំតាមដានគ្រប់កំហុស ដូច្នេះពិន្ទុខ្ញុំលោតដល់ 85%។', note: 'therefore = ដូច្នេះ' },
      { en: 'Despite being busy after work, he still studied for 30 minutes.', km: 'បើទោះបីរវល់ក្រោយម៉ោងការងារ គាត់នៅតែរៀនបាន ៣០ នាទី។', note: 'Despite + V-ing (being)' },
      { en: 'Although I started later than my peers, I am catching up fast.', km: 'បើទោះបីខ្ញុំចាប់ផ្ដើមក្រោយមិត្តភក្តិ ខ្ញុំកំពុងតាមទាន់យ៉ាងលឿន។', note: 'Although + S + V (គ្មាន but!)' }
    ],
    vocab: [
      { en: 'therefore', pron: '/ˈðeə.fɔːr/', km: 'ដូច្នេះ / ហេតុដូច្នេះហើយ', example: 'She practiced daily; therefore, she became fluent.' },
      { en: 'however', pron: '/haʊˈev.ər/', km: 'ទោះជាយ៉ាងណា / ប៉ុន្តែ', example: 'The test was tough; however, I passed with a B.' },
      { en: 'despite', pron: '/dɪˈspaɪt/', km: 'បើទោះបីជា (+ Noun / V-ing)', example: 'Despite the difficult vocabulary, I understood the main idea.' },
      { en: 'strategy', pron: '/ˈstræt.ə.dʒi/', km: 'យុទ្ធសាស្ត្រ / វិធីសាស្ត្រ', example: 'Printing pocket sheets is a smart study strategy.' }
    ],
    miniQuiz: [
      {
        q: '___ having a long workday, I never break my study streak.',
        options: ['Although', 'Despite', 'However'],
        answer: 1,
        tip: 'ក្រោយប្រឡោះជា "having" (V-ing) → ត្រូវប្រើ Despite!'
      },
      {
        q: 'Choose the grammatically correct sentence:',
        options: [
          'Although English is hard, but I enjoy it.',
          'Although English is hard, I enjoy it.',
          'Despite English is hard, I enjoy it.'
        ],
        answer: 1,
        tip: 'ហាមប្រើ Although ជាមួយ but ក្នុងប្រយោគតែមួយ!'
      }
    ]
  }
];

export const SHADOWING_PACKS = [
  {
    id: 'sh-daily',
    title: 'សន្ទនាប្រចាំថ្ងៃ & ការរៀន (Daily Mindset)',
    level: 'A1-A2',
    lines: [
      { en: 'Good morning! Today I am going to study English for one full hour.', km: 'អរុណសួស្ដី! ថ្ងៃនេះខ្ញុំនឹងរៀនភាសាអង់គ្លេសពេញមួយម៉ោង។' },
      { en: 'I want to improve my English step by step so I can catch up with my team.', km: 'ខ្ញុំចង់កែលម្អអង់គ្លេសម្ដងបន្តិចៗ ដើម្បីតាមឱ្យទាន់ក្រុមរបស់ខ្ញុំ។' },
      { en: 'Sorry, could you please speak a bit slower? I am still practicing listening.', km: 'សុំទោស តើអ្នកអាចនិយាយយឺតជាងនេះបន្តិចបានទេ? ខ្ញុំកំពុងហាត់ស្តាប់នៅឡើយ។' },
      { en: 'Even when I feel tired, fifteen minutes of practice keeps my habit alive.', km: 'ទោះពេលខ្ញុំហត់ ការហាត់ ១៥ នាទីជួយរក្សាទម្លាប់របស់ខ្ញុំឱ្យនៅរស់រវើក។' }
    ]
  },
  {
    id: 'sh-work',
    title: 'ការងារ & បច្ចេកវិទ្យា (Work & Tech Standup)',
    level: 'A2-B1',
    lines: [
      { en: 'Yesterday, I finished the layout design and fixed two minor bugs.', km: 'ម្សិលមិញ ខ្ញុំបានបញ្ចប់ការរចនា Layout និងជួសជុល Bug តូចៗពីរ។' },
      { en: 'Today, I am working on the dashboard analytics and printable documents.', km: 'ថ្ងៃនេះ ខ្ញុំកំពុងធ្វើការលើផ្ទាំងវិភាគ និងឯកសារសម្រាប់ព្រីន។' },
      { en: 'Could you clarify this requirement? I want to make sure I understand it correctly.', km: 'តើអ្នកអាចបញ្ជាក់តម្រូវការនេះឱ្យច្បាស់បន្តិចបានទេ? ខ្ញុំចង់ប្រាកដថាខ្ញុំយល់ត្រូវ។' },
      { en: 'Let me double-check the documentation and follow up with you this afternoon.', km: 'សុំខ្ញុំពិនិត្យឯកសារឡើងវិញឱ្យច្បាស់ រួចនឹងរាយការណ៍ទៅអ្នកវិញនៅរសៀលនេះ។' }
    ]
  }
];

export const DAILY_WRITING_PROMPTS = [
  {
    id: 'wp-1',
    title: 'សរសេរអំពីទម្លាប់រៀនរបស់អ្នក (Present Simple)',
    instructionKm: 'សរសេរ ១–២ ប្រយោគអំពីម៉ោងដែលអ្នករៀនអង់គ្លេស និងអ្វីដែលអ្នកធ្វើរាល់ថ្ងៃ (ប្រើ at + ម៉ោង)។',
    model: 'I usually study English at 7:30 PM. I review ten new words and listen to short dialogues.',
    targetWords: ['usually', 'at', 'review']
  },
  {
    id: 'wp-2',
    title: 'សរសេរអំពីអ្វីដែលអ្នកបានធ្វើម្សិលមិញ (Past Simple)',
    instructionKm: 'សរសេរ ១–២ ប្រយោគរៀបរាប់ពីអ្វីដែលអ្នកបានរៀន ឬធ្វើកាលពីម្សិលមិញ (ប្រើ V2)។',
    model: 'Yesterday, I finished a grammar lesson and printed a vocabulary sheet for offline review.',
    targetWords: ['yesterday', 'finished', 'learned']
  },
  {
    id: 'wp-3',
    title: 'សរសេរពីគោលដៅតាមឱ្យទាន់ក្រុម (Catch-up Goal)',
    instructionKm: 'សរសេរប្រយោគប្រើឃ្លា "catch up with" ឬ "If I practice..., I will..." អំពីគោលដៅរបស់អ្នក។',
    model: 'If I practice consistently for 60 minutes every day, I will catch up with my classmates soon.',
    targetWords: ['catch up with', 'consistent', 'will']
  },
  {
    id: 'wp-4',
    title: 'សរសេរឆាតសុំជំនួយការងារគួរសម (Polite Message)',
    instructionKm: 'សាកសរសេរសារខ្លីមួយសុំឱ្យមិត្តភក្តិ ឬមិត្តរួមការងារជួយពិនិត្យកិច្ចការ ឬពន្យល់ចំណុចពិបាក។',
    model: 'Hi Sokha, could you help me clarify this paragraph when you have a moment? Thanks a lot!',
    targetWords: ['Could you', 'clarify', 'moment']
  }
];
