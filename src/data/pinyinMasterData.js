// Comprehensive Mandarin Pinyin Mastery Data (Khmer-explained)
// Covers: 23 Initials, 36 Complete Finals, 16 Whole-Syllable Readings,
// Tone Sandhi Rules, 16 Tone Pairs, Minimal Pairs, Spelling Rules, & Audio Quiz.

export const PINYIN_ALL_FINALS = [
  // Group 1: Simple Finals (6)
  { sym: 'a', group: '១. ស្រៈទោល ៦ (Simple Finals / 单韵母)', kmSound: 'អា (ហាមាត់ធំច្បាស់)', mouthTip: 'បើកមាត់ធំ អណ្តាតដាក់រាបខាងក្រោម', hanzi: '啊', pinyin: 'ā', km: 'អា!' },
  { sym: 'o', group: '១. ស្រៈទោល ៦ (Simple Finals / 单韵母)', kmSound: 'អូ / អួ (បបូរមាត់មូល)', mouthTip: 'មូលបបូរមាត់ រាងចំហរបន្តិច (ក្រោយ b/p/m/f ឮដូច អួ)', hanzi: '哦', pinyin: 'ō', km: 'អូ!' },
  { sym: 'e', group: '១. ស្រៈទោល ៦ (Simple Finals / 单韵母)', kmSound: 'អឺ (មិនមូលមាត់)', mouthTip: 'ញញឹមតិចៗ អណ្តាតដកទៅក្រោយ', hanzi: '饿', pinyin: 'è', km: 'ឃ្លាន' },
  { sym: 'i', group: '១. ស្រៈទោល ៦ (Simple Finals / 单韵母)', kmSound: 'អ៊ី (ប្រយ័ត្ន៖ ក្រោយ z/c/s/zh/ch/sh/r អាន អឹ!)', mouthTip: 'ទាញជ្រុងមាត់ចេញ ដូចញញឹម', hanzi: '衣', pinyin: 'yī', km: 'អាវ' },
  { sym: 'u', group: '១. ស្រៈទោល ៦ (Simple Finals / 单韵母)', kmSound: 'អ៊ូ', mouthTip: 'បបូរមាត់មូលតូចលយទៅមុខ', hanzi: '五', pinyin: 'wǔ', km: 'លេខ ៥' },
  { sym: 'ü', group: '១. ស្រៈទោល ៦ (Simple Finals / 单韵母)', kmSound: 'អ៊ីវ (មាត់មូលដូច អ៊ូ តែអាន អ៊ី)', mouthTip: 'និយាយ "អ៊ី" រួចមូលមាត់ជា "អ៊ូ" ដោយកុំកម្រើកអណ្តាត!', hanzi: '鱼', pinyin: 'yú', km: 'ត្រី' },

  // Group 2: Compound Finals + special er (14)
  { sym: 'ai', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អាយ (a → i)', mouthTip: 'បើកមាត់ពី អា រំកិលលឿនទៅ អ៊ី', hanzi: '爱', pinyin: 'ài', km: 'ស្រឡាញ់' },
  { sym: 'ei', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អេយ / អី (e → i)', mouthTip: 'ចាប់ពី អេ រំកិលទៅ អ៊ី', hanzi: '杯', pinyin: 'bēi', km: 'កែវ' },
  { sym: 'ui', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អ៊ុយ (សរសេរកាត់ពី uei)', mouthTip: 'ចាប់ពី អ៊ូ → អេយ (សញ្ញាសំឡេងដាក់លើ i!)', hanzi: '水', pinyin: 'shuǐ', km: 'ទឹក' },
  { sym: 'ao', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អាវ (a → o)', mouthTip: 'ចាប់ពី អា បិទមាត់មូលទៅ អូ', hanzi: '好', pinyin: 'hǎo', km: 'ល្អ' },
  { sym: 'ou', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អូ / អូវ (o → u)', mouthTip: 'ចាប់ពី អូ រួចបិទបបូរមាត់តូចទៅ អ៊ូ', hanzi: '口', pinyin: 'kǒu', km: 'មាត់' },
  { sym: 'iu', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អ៊ីវ (សរសេរកាត់ពី iou)', mouthTip: 'ចាប់ពី អ៊ី → អូវ (សញ្ញាសំឡេងដាក់លើ u!)', hanzi: '六', pinyin: 'liù', km: 'លេខ ៦' },
  { sym: 'ie', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អៀ (i → ê)', mouthTip: 'អាន អ៊ី ខ្លីភ្ជាប់ អេ រហ័ស', hanzi: '写', pinyin: 'xiě', km: 'សរសេរ' },
  { sym: 'üe', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អ៊ីវែ (ü → ê)', mouthTip: 'ក្រោយ j/q/x/y សរសេរជា ue (គ្មានចុច ២)!', hanzi: '月', pinyin: 'yuè', km: 'ខែ / ព្រះច័ន្ទ' },
  { sym: 'er', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អឺរ (មូរអណ្តាតឡើងលើ)', mouthTip: 'មិនផ្សំជាមួយព្យញ្ជនៈទេ (ឈរតែឯងដូច 儿, 二, 耳)', hanzi: '二', pinyin: 'èr', km: 'លេខ ២' },
  { sym: 'ia', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អៀ / យ៉ា (i → a)', mouthTip: 'អាន អ៊ី ខ្លីភ្លាមទៅ អា (ដូច 家 jiā, 下 xià)', hanzi: '家', pinyin: 'jiā', km: 'ផ្ទះ / គ្រួសារ' },
  { sym: 'iao', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អៀវ / យ៉ាវ (i → ao)', mouthTip: 'អ៊ី + អាវ លឿនជាព្យាង្គតែ ១ (小 xiǎo, 叫 jiào)', hanzi: '小', pinyin: 'xiǎo', km: 'តូច' },
  { sym: 'ua', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អួ / វ៉ា (u → a)', mouthTip: 'អ៊ូ + អា (花 huā, 挂 guà)', hanzi: '花', pinyin: 'huā', km: 'ផ្កា' },
  { sym: 'uo', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អួ (u → o)', mouthTip: 'អ៊ូ + អូ (说 shuō, 国 guó, 做 zuò)', hanzi: '说', pinyin: 'shuō', km: 'និយាយ' },
  { sym: 'uai', group: '២. ស្រៈផ្សំ & ពិសេស ១៤ (Compound Finals / 复韵母)', kmSound: 'អួយ / វ៉ាយ (u → ai)', mouthTip: 'អ៊ូ + អាយ (快 kuài, 帅 shuài)', hanzi: '快', pinyin: 'kuài', km: 'លឿន' },

  // Group 3: Front Nasal Finals -n (8)
  { sym: 'an', group: '៣. ស្រៈច្រមុះមុខ ៨ (Front Nasal -n)', kmSound: 'អាន (ចុងអណ្តាតប៉ះធ្មេញលើ)', mouthTip: 'បញ្ចប់ដោយសំឡេង "ន" ច្បាស់នៅខាងមុខ', hanzi: '安', pinyin: 'ān', km: 'សុខសាន្ត' },
  { sym: 'en', group: '៣. ស្រៈច្រមុះមុខ ៨ (Front Nasal -n)', kmSound: 'អិន / អឹន', mouthTip: 'អឺ + ន (ខ្លី ចុងអណ្តាតប៉ះលើ)', hanzi: '本', pinyin: 'běn', km: 'ក្បាល (សៀវភៅ)' },
  { sym: 'in', group: '៣. ស្រៈច្រមុះមុខ ៨ (Front Nasal -n)', kmSound: 'អ៊ីន', mouthTip: 'អ៊ី + ន (កុំអានវែងដូច ing!)', hanzi: '新', pinyin: 'xīn', km: 'ថ្មី' },
  { sym: 'un', group: '៣. ស្រៈច្រមុះមុខ ៨ (Front Nasal -n)', kmSound: 'អ៊ុន / អ៊ួន (កាត់ពី uen)', mouthTip: 'សញ្ញាសំឡេងដាក់លើ u (春 chūn, 准 zhǔn)', hanzi: '春', pinyin: 'chūn', km: 'រដូវផ្ការីក' },
  { sym: 'ün', group: '៣. ស្រៈច្រមុះមុខ ៨ (Front Nasal -n)', kmSound: 'អ៊ីវន', mouthTip: 'ក្រោយ j/q/x/y សរសេរជា un (君 jūn, 云 yún)', hanzi: '云', pinyin: 'yún', km: 'ពពក' },
  { sym: 'ian', group: '៣. ស្រៈច្រមុះមុខ ៨ (Front Nasal -n)', kmSound: 'អៀន (ប្រយ័ត្ន៖ a ឮដូច អែ!)', mouthTip: '天 (tiān) អាន «ធៀន» មិនមែន «ធាន» ទេ!', hanzi: '天', pinyin: 'tiān', km: 'ថ្ងៃ / មេឃ' },
  { sym: 'uan', group: '៣. ស្រៈច្រមុះមុខ ៨ (Front Nasal -n)', kmSound: 'អួន / វ៉ាន', mouthTip: 'អ៊ូ + អាន (完 wán, 关 guān, 欢 huān)', hanzi: '关', pinyin: 'guān', km: 'បិទ' },
  { sym: 'üan', group: '៣. ស្រៈច្រមុះមុខ ៨ (Front Nasal -n)', kmSound: 'អ៊ីវែន', mouthTip: 'ក្រោយ j/q/x/y សរសេរ uan (全 quán, 元 yuán)', hanzi: '元', pinyin: 'yuán', km: 'យ័ន (លុយ)' },

  // Group 4: Back Nasal Finals -ng (8)
  { sym: 'ang', group: '៤. ស្រៈច្រមុះក្រោយ ៨ (Back Nasal -ng)', kmSound: 'អាង (ចំហមាត់ ខ្យល់ចេញច្រមុះ)', mouthTip: 'គល់អណ្តាតបិទក្រអូមមាត់ក្រោយ បន្លឺ "ង"', hanzi: '帮', pinyin: 'bāng', km: 'ជួយ' },
  { sym: 'eng', group: '៤. ស្រៈច្រមុះក្រោយ ៨ (Back Nasal -ng)', kmSound: 'អឹង', mouthTip: 'អឺ + ង (朋 péng, 等 děng, 冷 lěng)', hanzi: '朋', pinyin: 'péng', km: 'មិត្ត' },
  { sym: 'ing', group: '៤. ស្រៈច្រមុះក្រោយ ៨ (Back Nasal -ng)', kmSound: 'អ៊ីង (វែងនិងរន្ទឺជាង in)', mouthTip: 'អ៊ី + ង (听 tīng, 明 míng, 请 qǐng)', hanzi: '听', pinyin: 'tīng', km: 'ស្តាប់' },
  { sym: 'ong', group: '៤. ស្រៈច្រមុះក្រោយ ៨ (Back Nasal -ng)', kmSound: 'អុង (បបូរមាត់មូល)', mouthTip: 'អ៊ូ/អូ + ង (中 zhōng, 懂 dǒng, 红 hóng)', hanzi: '中', pinyin: 'zhōng', km: 'កណ្ដាល' },
  { sym: 'iang', group: '៤. ស្រៈច្រមុះក្រោយ ៨ (Back Nasal -ng)', kmSound: 'អៀង / យ៉ាង', mouthTip: 'អ៊ី + អាង (想 xiǎng, 两 liǎng, 亮 liàng)', hanzi: '想', pinyin: 'xiǎng', km: 'គិត / ចង់' },
  { sym: 'uang', group: '៤. ស្រៈច្រមុះក្រោយ ៨ (Back Nasal -ng)', kmSound: 'អួង / វ៉ាង', mouthTip: 'អ៊ូ + អាង (光 guāng, 窗 chuāng, 黄 huáng)', hanzi: '黄', pinyin: 'huáng', km: 'ពណ៌លឿង' },
  { sym: 'ueng', group: '៤. ស្រៈច្រមុះក្រោយ ៨ (Back Nasal -ng)', kmSound: 'អ៊ឹង (ប្រើតែឯងជា weng)', mouthTip: 'ឈរតែឯងសរសេរជា wēng (翁)', hanzi: '翁', pinyin: 'wēng', km: 'តា / លោក' },
  { sym: 'iong', group: '៤. ស្រៈច្រមុះក្រោយ ៨ (Back Nasal -ng)', kmSound: 'អ៊ីយុង (i → ong)', mouthTip: 'អ៊ី + អុង (用 yòng, 穷 qióng, 兄 xiōng)', hanzi: '用', pinyin: 'yòng', km: 'ប្រើប្រាស់' }
];

// 16 Whole-Syllable Readings (整体认读音节) — read as ONE unit without breaking apart!
export const WHOLE_SYLLABLES = [
  { syl: 'zhi', group: 'មូរអណ្តាត (i អាន អឹ)', hanzi: '知', pinyin: 'zhī', km: 'ដឹង', tip: 'មូរអណ្តាតឡើងលើ ហើយអាន អឹ វែង' },
  { syl: 'chi', group: 'មូរអណ្តាត (i អាន អឹ)', hanzi: '吃', pinyin: 'chī', km: 'ញ៉ាំ', tip: 'មូរអណ្តាត + ខ្យល់ខ្លាំង' },
  { syl: 'shi', group: 'មូរអណ្តាត (i អាន អឹ)', hanzi: '是', pinyin: 'shì', km: 'គឺជា', tip: 'មូរអណ្តាត + សំឡេង សឺ' },
  { syl: 'ri', group: 'មូរអណ្តាត (i អាន អឹ)', hanzi: '日', pinyin: 'rì', km: 'ថ្ងៃ', tip: 'មូរអណ្តាតញ័រតិច + អឹ' },
  { syl: 'zi', group: 'អណ្តាតត្រង់ (i អាន អឹ)', hanzi: '字', pinyin: 'zì', km: 'អក្សរ', tip: 'អណ្តាតត្រង់ទល់ធ្មេញ មិនមូរ' },
  { syl: 'ci', group: 'អណ្តាតត្រង់ (i អាន អឹ)', hanzi: '词', pinyin: 'cí', km: 'ពាក្យ', tip: 'អណ្តាតត្រង់ + ខ្យល់' },
  { syl: 'si', group: 'អណ្តាតត្រង់ (i អាន អឹ)', hanzi: '四', pinyin: 'sì', km: 'លេខ ៤', tip: 'អណ្តាតត្រង់ + សឹ' },
  { syl: 'yi', group: 'ក្រុម y / w', hanzi: '一', pinyin: 'yī', km: 'លេខ ១', tip: 'អាន «អ៊ី» ត្រង់' },
  { syl: 'wu', group: 'ក្រុម y / w', hanzi: '五', pinyin: 'wǔ', km: 'លេខ ៥', tip: 'អាន «អ៊ូ»' },
  { syl: 'yu', group: 'ក្រុម ü (គ្មានចុច ២)', hanzi: '鱼', pinyin: 'yú', km: 'ត្រី', tip: 'មាត់មូលអាន អ៊ីវ (y + ü = yu)' },
  { syl: 'ye', group: 'ក្រុម y / w', hanzi: '也', pinyin: 'yě', km: 'ក៏…ដែរ', tip: 'អាន «អៀ / យែ»' },
  { syl: 'yue', group: 'ក្រុម ü (គ្មានចុច ២)', hanzi: '月', pinyin: 'yuè', km: 'ខែ', tip: 'អាន «អ៊ីវែ» (y + üe = yue)' },
  { syl: 'yuan', group: 'ក្រុម ü (គ្មានចុច ២)', hanzi: '远', pinyin: 'yuǎn', km: 'ឆ្ងាយ', tip: 'អាន «អ៊ីវែន» (y + üan = yuan)' },
  { syl: 'yin', group: 'ក្រុម y / w', hanzi: '音', pinyin: 'yīn', km: 'សំឡេង', tip: 'អាន «អ៊ីន» (-n)' },
  { syl: 'yun', group: 'ក្រុម ü (គ្មានចុច ២)', hanzi: '云', pinyin: 'yún', km: 'ពពក', tip: 'អាន «អ៊ីវន» (y + ün = yun)' },
  { syl: 'ying', group: 'ក្រុម y / w', hanzi: '英', pinyin: 'yīng', km: 'អង់គ្លេស', tip: 'អាន «អ៊ីង» (-ng វែង)' }
];

// Confusing Sound Minimal Pairs (គូសំឡេងច្រឡំញឹកញាប់បំផុត)
export const PINYIN_MINIMAL_PAIRS = [
  {
    id: 'mp-1',
    title: 'គ្មានខ្យល់ vs បញ្ចេញខ្យល់ (b/p, d/t, g/k)',
    tip: 'ដាក់បាតដៃមុខមាត់! អាន p, t, k ត្រូវមានខ្យល់ផ្លុំមកប៉ះដៃខ្លាំង ឯ b, d, g គ្មានខ្យល់ទេ។',
    pairs: [
      { a: { hanzi: '八', pinyin: 'bā', km: 'លេខ ៨' }, b: { hanzi: '趴', pinyin: 'pā', km: 'ដេកផ្កាប់' } },
      { a: { hanzi: '大', pinyin: 'dà', km: 'ធំ' }, b: { hanzi: '他', pinyin: 'tā', km: 'គាត់' } },
      { a: { hanzi: '哥', pinyin: 'gē', km: 'បងប្រុស' }, b: { hanzi: '渴', pinyin: 'kě', km: 'ស្រេកទឹក' } }
    ]
  },
  {
    id: 'mp-2',
    title: 'មូរអណ្តាត vs អណ្តាតត្រង់ (zh/ch/sh vs z/c/s)',
    tip: 'zh/ch/sh ត្រូវមូរចុងអណ្តាតឡើងប៉ះក្រអូមមាត់លើ • z/c/s ដាក់អណ្តាតត្រង់ទល់ធ្មេញមុខ។',
    pairs: [
      { a: { hanzi: '知', pinyin: 'zhī', km: 'ដឹង' }, b: { hanzi: '资', pinyin: 'zī', km: 'ទុន/ព័ត៌មាន' } },
      { a: { hanzi: '吃', pinyin: 'chī', km: 'ញ៉ាំ' }, b: { hanzi: '词', pinyin: 'cí', km: 'ពាក្យ' } },
      { a: { hanzi: '十', pinyin: 'shí', km: 'លេខ ១០' }, b: { hanzi: '四', pinyin: 'sì', km: 'លេខ ៤' } }
    ]
  },
  {
    id: 'mp-3',
    title: 'ក្រុមផ្ទៃអណ្តាត (j / q / x)',
    tip: 'j/q/x ដាក់ចុងអណ្តាតចុះទល់ធ្មេញក្រោម រួចញញឹមតិចៗ — q បញ្ចេញខ្យល់ខ្លាំងជាង j!',
    pairs: [
      { a: { hanzi: '几', pinyin: 'jǐ', km: 'ប៉ុន្មាន' }, b: { hanzi: '七', pinyin: 'qī', km: 'លេខ ៧' } },
      { a: { hanzi: '七', pinyin: 'qī', km: 'លេខ ៧' }, b: { hanzi: '西', pinyin: 'xī', km: 'ទិសលិច' } },
      { a: { hanzi: '家', pinyin: 'jiā', km: 'ផ្ទះ' }, b: { hanzi: '下', pinyin: 'xià', km: 'ក្រោម' } }
    ]
  },
  {
    id: 'mp-4',
    title: 'ស្រៈច្រមុះមុខ -n vs ច្រមុះក្រោយ -ng',
    tip: '-n ចប់ដោយចុងអណ្តាតប៉ះលើ (ខ្លី) • -ng ចប់ដោយបើកមាត់ខ្យល់ចេញច្រមុះក្រោយ (រន្ទឺ)។',
    pairs: [
      { a: { hanzi: '班', pinyin: 'bān', km: 'ថ្នាក់រៀន' }, b: { hanzi: '帮', pinyin: 'bāng', km: 'ជួយ' } },
      { a: { hanzi: '真', pinyin: 'zhēn', km: 'ពិតមែន' }, b: { hanzi: '蒸', pinyin: 'zhēng', km: 'ចំហុយ' } },
      { a: { hanzi: '心', pinyin: 'xīn', km: 'បេះដូង' }, b: { hanzi: '星', pinyin: 'xīng', km: 'ផ្កាយ' } }
    ]
  },
  {
    id: 'mp-5',
    title: 'ស្រៈ u (អ៊ូ) vs ü (អ៊ីវ)',
    tip: 'u ដកអណ្តាតទៅក្រោយ • ü រុញអណ្តាតមកមុខដូចអាន «អ៊ី» តែមាត់មូលដូច «អ៊ូ»!',
    pairs: [
      { a: { hanzi: '路', pinyin: 'lù', km: 'ផ្លូវ' }, b: { hanzi: '绿', pinyin: 'lǜ', km: 'ពណ៌បៃតង' } },
      { a: { hanzi: '努', pinyin: 'nǔ', km: 'ប្រឹងប្រែង' }, b: { hanzi: '女', pinyin: 'nǚ', km: 'ស្រី' } },
      { a: { hanzi: '去', pinyin: 'qù', km: 'ទៅ (q+ü!)' }, b: { hanzi: '出', pinyin: 'chū', km: 'ចេញ' } }
    ]
  },
  {
    id: 'mp-6',
    title: 'ព្យញ្ជនៈ n vs l និង r vs y',
    tip: 'n ខ្យល់ចេញតាមច្រមុះ • l ខ្យល់ចេញតាមសងខាងអណ្តាត • r មូរអណ្តាតឡើងលើ។',
    pairs: [
      { a: { hanzi: '你', pinyin: 'nǐ', km: 'អ្នក' }, b: { hanzi: '理', pinyin: 'lǐ', km: 'ហេតុផល' } },
      { a: { hanzi: '南', pinyin: 'nán', km: 'ទិសត្បូង' }, b: { hanzi: '蓝', pinyin: 'lán', km: 'ពណ៌ខៀវ' } },
      { a: { hanzi: '人', pinyin: 'rén', km: 'មនុស្ស' }, b: { hanzi: '言', pinyin: 'yán', km: 'ពាក្យ' } }
    ]
  }
];

// Tone Sandhi (ច្បាប់ប្ដូរសំឡេងពេលនិយាយជាប់គ្នា — ការពារកុំឱ្យអានខុស!)
export const TONE_SANDHI_RULES = [
  {
    id: 'ts-33',
    badge: 'ច្បាប់សំខាន់ #1',
    title: 'សំឡេងទី ៣ + សំឡេងទី ៣ → តួមុខអានជាទី ២!',
    rule: '3 + 3  →  2 + 3  (សរសេររក្សាសញ្ញា 3+3 ដដែល តែពេលអានត្រូវឡើងសំឡេងទី ២!)',
    color: '#D97706',
    bg: '#FFFBEB',
    examples: [
      { hanzi: '你好', written: 'nǐ hǎo', spoken: 'ní hǎo', km: 'សួស្ដី' },
      { hanzi: '可以', written: 'kě yǐ', spoken: 'ké yǐ', km: 'អាច / បាន' },
      { hanzi: '很好', written: 'hěn hǎo', spoken: 'hén hǎo', km: 'ល្អណាស់' },
      { hanzi: '水果', written: 'shuǐ guǒ', spoken: 'shuí guǒ', km: 'ផ្លែឈើ' }
    ]
  },
  {
    id: 'ts-bu',
    badge: 'ច្បាប់សំខាន់ #2',
    title: 'ច្បាប់ប្ដូរសំឡេងពាក្យ «不 (bù)»',
    rule: '不 មុនសំឡេងទី ៤ → អាន bú (ទី ២!) • មុនសំឡេងទី ១/២/៣ → អាន bù (ទី ៤ ធម្មតា)',
    color: '#DC2626',
    bg: '#FEF2F2',
    examples: [
      { hanzi: '不是', written: 'bù shì', spoken: 'bú shì', km: 'មិនមែនទេ' },
      { hanzi: '不要', written: 'bù yào', spoken: 'bú yào', km: 'កុំ / មិនចង់' },
      { hanzi: '不对', written: 'bù duì', spoken: 'bú duì', km: 'មិនត្រូវទេ' },
      { hanzi: '不好', written: 'bù hǎo', spoken: 'bù hǎo', km: 'មិនល្អ (រក្សាទី ៤!)' }
    ]
  },
  {
    id: 'ts-yi',
    badge: 'ច្បាប់សំខាន់ #3',
    title: 'ច្បាប់ប្ដូរសំឡេងពាក្យ «一 (yī)»',
    rule: 'រាប់លេខ/ចុង → yī • មុនទី ៤ → yí (ទី ២) • មុនទី ១/២/៣ → yì (ទី ៤)',
    color: '#2563EB',
    bg: '#EFF6FF',
    examples: [
      { hanzi: '一个', written: 'yī gè', spoken: 'yí gè', km: 'មួយ (មុនទី ៤ → yí)' },
      { hanzi: '一天', written: 'yī tiān', spoken: 'yì tiān', km: 'មួយថ្ងៃ (មុនទី ១ → yì)' },
      { hanzi: '一起', written: 'yī qǐ', spoken: 'yì qǐ', km: 'ជាមួយគ្នា (មុនទី ៣ → yì)' },
      { hanzi: '第一', written: 'dì yī', spoken: 'dì yī', km: 'ទីមួយ (រាប់ → yī)' }
    ]
  },
  {
    id: 'ts-half3',
    badge: 'ច្បាប់សំខាន់ #4',
    title: 'សំឡេងទី ៣ កន្លះ (Half 3rd Tone)',
    rule: 'ពេលសំឡេងទី ៣ នៅមុខទី ១/២/៤ ឬស្រាល → ទម្លាក់ចុះទាបតែម៉្យាង មិនបាច់ងើបឡើងវិញ!',
    color: '#059669',
    bg: '#ECFDF5',
    examples: [
      { hanzi: '老师', written: 'lǎo shī', spoken: 'lǎo(ទាប) shī', km: 'គ្រូបង្រៀន' },
      { hanzi: '手机', written: 'shǒu jī', spoken: 'shǒu(ទាប) jī', km: 'ទូរសព្ទ' },
      { hanzi: '北京', written: 'běi jīng', spoken: 'běi(ទាប) jīng', km: 'ទីក្រុងប៉េកាំង' },
      { hanzi: '早上', written: 'zǎo shang', spoken: 'zǎo(ទាប) shang', km: 'ពេលព្រឹក' }
    ]
  }
];

// All 16 Tone-Pair Practice Matrix (4 x 4 combinations)
export const TONE_PAIR_MATRIX = [
  { pair: '1 + 1', hanzi: '今天', pinyin: 'jīntiān', km: 'ថ្ងៃនេះ' },
  { pair: '1 + 2', hanzi: '中国', pinyin: 'Zhōngguó', km: 'ប្រទេសចិន' },
  { pair: '1 + 3', hanzi: '喝水', pinyin: 'hē shuǐ', km: 'ផឹកទឹក' },
  { pair: '1 + 4', hanzi: '吃饭', pinyin: 'chīfàn', km: 'ញ៉ាំបាយ' },
  { pair: '2 + 1', hanzi: '明天', pinyin: 'míngtiān', km: 'ថ្ងៃស្អែក' },
  { pair: '2 + 2', hanzi: '同学', pinyin: 'tóngxué', km: 'មិត្តរួមថ្នាក់' },
  { pair: '2 + 3', hanzi: '牛奶', pinyin: 'niúnǎi', km: 'ទឹកដោះគោ' },
  { pair: '2 + 4', hanzi: '学校', pinyin: 'xuéxiào', km: 'សាលារៀន' },
  { pair: '3 + 1', hanzi: '老师', pinyin: 'lǎoshī', km: 'គ្រូបង្រៀន' },
  { pair: '3 + 2', hanzi: '语言', pinyin: 'yǔyán', km: 'ភាសា' },
  { pair: '3 + 3', hanzi: '你好', pinyin: 'nǐ hǎo (ní hǎo)', km: 'សួស្ដី' },
  { pair: '3 + 4', hanzi: '好看', pinyin: 'hǎokàn', km: 'ស្អាត/គួរឱ្យមើល' },
  { pair: '4 + 1', hanzi: '面包', pinyin: 'miànbāo', km: 'នំប៉័ង' },
  { pair: '4 + 2', hanzi: '问题', pinyin: 'wèntí', km: 'សំណួរ/បញ្ហា' },
  { pair: '4 + 3', hanzi: '电脑', pinyin: 'diànnǎo', km: 'កុំព្យូទ័រ' },
  { pair: '4 + 4', hanzi: '再见', pinyin: 'zàijiàn', km: 'លាហើយ' }
];

// Crucial Pinyin Spelling & Tone-Mark Placement Rules
export const PINYIN_SPELLING_RULES = [
  {
    id: 'sr-mark',
    title: '១. ក្បួនដាក់សញ្ញាសំឡេងលើស្រៈ (Tone Mark Priority)',
    formula: 'a  >  o  >  e  >  i / u (ដាក់លើតួក្រោយ!)  >  ü',
    descKm: 'បើមាន «a» ដាក់លើ a ជានិច្ច។ គ្មាន a រក o ឬ e។ បើមាន i និង u ជាប់គ្នា ដាក់សញ្ញាលើ «តួខាងក្រោយ»!',
    examples: ['hǎo (លើ a)', 'duō (លើ o)', 'xiě (លើ e)', 'liù (iu → លើ u)', 'shuǐ (ui → លើ i)']
  },
  {
    id: 'sr-jqx',
    title: '២. ព្យញ្ជនៈ j, q, x ជួប ü → លុបចុច ២ ចោល!',
    formula: 'j/q/x + ü  →  ju / qu / xu   (តែនៅតែអាន អ៊ីវ ដដែល!)',
    descKm: 'j, q, x មិនដែលជួបស្រៈ u ធម្មតាទេ! ដូច្នេះពេលឃើញ ju, qu, xu, jue, que, xue, juan, quan, xuan, jun, qun, xun គឺសុទ្ធតែជាស្រៈ ü ទាំងអស់!',
    examples: ['去 qù (q+ǜ)', '学 xué (x+üé)', '句 jù (j+ǜ)', '全 quán (q+üán)']
  },
  {
    id: 'sr-yw',
    title: '៣. កំណត់ចំណាំ i, u, ü ពេលគ្មានព្យញ្ជនៈមុខ',
    formula: 'i→yi, in→yin, ing→ying  |  u→wu, ua→wa  |  ü→yu (លុបចុច ២!)',
    descKm: 'ពេលស្រៈ i, u, ü ចាប់ផ្ដើមព្យាង្គតែឯង គេបន្ថែម y ឬ w នៅខាងមុខ ហើយលុបចុចលើ ü។',
    examples: ['衣 yī', '五 wǔ', '鱼 yú', '月 yuè', '云 yún']
  },
  {
    id: 'sr-abbr',
    title: '៤. ស្រៈ ៣ ដែលសរសេរកាត់ក្នុង Pinyin',
    formula: 'iou → iu   |   uei → ui   |   uen → un',
    descKm: 'ពេលផ្សំជាមួយព្យញ្ជនៈ គេកាត់ស្រៈកណ្ដាលចោល តែពេលអានត្រូវបន្លឺសំឡេងស្រាលៗរបស់វានៅខាងក្នុង!',
    examples: ['六 liù (ពី liòu)', '对 duì (ពី duèi)', '论 lùn (ពី luèn)']
  }
];

// Interactive Syllable Blender Table (curated real syllables with authentic Hanzi & meanings)
export const BLENDER_INITIALS = ['b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'z', 'c', 's'];

export const BLENDER_FINALS = ['a', 'o', 'e', 'i', 'u', 'ü', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong'];

// Real example mapping for [initial][final] -> { hanzi, tones: [t1, t2, t3, t4] }
// Each tone entry is [hanzi, pinyin, km]
export const BLENDER_EXAMPLES = {
  ba: [['八', 'bā', 'លេខ ៨'], ['拔', 'bá', 'ដក'], ['把', 'bǎ', 'កាន់/យក'], ['爸', 'bà', 'ប៉ា']],
  bo: [['波', 'bō', 'រលក'], ['伯', 'bó', 'ពូ'], ['跛', 'bǒ', 'ខ្វិនជើង'], ['薄', 'bò', 'ជីអង្កាម']],
  bi: [['逼', 'bī', 'បង្ខំ'], ['鼻', 'bí', 'ច្រមុះ'], ['笔', 'bǐ', 'ប៊ិច'], ['币', 'bì', 'កាក់/លុយ']],
  bu: [['逋', 'bū', 'គេច'], null, ['补', 'bǔ', 'ជួសជុល'], ['不', 'bù', 'មិន']],
  bai: [['掰', 'bāi', 'បំបែក'], ['白', 'bái', 'ពណ៌ស'], ['百', 'bǎi', 'មួយរយ'], ['拜', 'bài', 'សំពះ/លា']],
  bei: [['杯', 'bēi', 'កែវ'], null, ['北', 'běi', 'ទិសជើង'], ['被', 'bèi', 'ត្រូវបាន']],
  bao: [['包', 'bāo', 'កាបូប'], ['薄', 'báo', 'ស្ដើង'], ['饱', 'bǎo', 'ឆ្អែត'], ['报', 'bào', 'កាសែត/របាយ']],
  ban: [['班', 'bān', 'ថ្នាក់'], null, ['板', 'bǎn', 'ក្ដារ'], ['半', 'bàn', 'ពាក់កណ្ដាល']],
  ben: [['奔', 'bēn', 'រត់'], null, ['本', 'běn', 'ក្បាល/សៀវភៅ'], ['笨', 'bèn', 'ល្ងង់']],
  bang: [['帮', 'bāng', 'ជួយ'], null, ['绑', 'bǎng', 'ចង'], ['棒', 'bàng', 'ពូកែ/អស្ចារ្យ']],
  ma: [['妈', 'mā', 'ម៉ាក់'], ['麻', 'má', 'ស្ពឹក'], ['马', 'mǎ', 'សេះ'], ['骂', 'mà', 'ជេរ']],
  mo: [['摸', 'mō', 'ប៉ះ/អង្អែល'], ['模', 'mó', 'គំរូ'], ['抹', 'mǒ', 'ជូត'], ['墨', 'mò', 'ទឹកខ្មៅ']],
  mi: [['眯', 'mī', 'ញញឹមភ្នែក'], ['迷', 'mí', 'វង្វេង'], ['米', 'mǐ', 'អង្ករ/ម៉ែត្រ'], ['蜜', 'mì', 'ទឹកឃ្មុំ']],
  mu: [null, ['模', 'mú', 'ទម្រង់'], ['母', 'mǔ', 'ម្ដាយ'], ['木', 'mù', 'ឈើ']],
  mai: [null, ['埋', 'mái', 'កប់'], ['买', 'mǎi', 'ទិញ'], ['卖', 'mài', 'លក់']],
  mao: [['猫', 'māo', 'ឆ្មា'], ['毛', 'máo', 'រោម/កាក់'], ['卯', 'mǎo', 'ម៉ោងឆ្លូវ'], ['帽', 'mào', 'មួក']],
  man: [null, ['瞒', 'mán', 'លាក់បាំង'], ['满', 'mǎn', 'ពេញ'], ['慢', 'màn', 'យឺត']],
  men: [['闷', 'mēn', 'ថប់ដង្ហើម'], ['门', 'mén', 'ទ្វារ'], null, ['闷', 'mèn', 'អផ្សុក']],
  mang: [null, ['忙', 'máng', 'រវល់'], ['莽', 'mǎng', 'ច្រឡំបូក'], null],
  da: [['搭', 'dā', 'ជិះ/ផ្គុំ'], ['答', 'dá', 'ឆ្លើយ'], ['打', 'dǎ', 'វាយ/តេ'], ['大', 'dà', 'ធំ']],
  de: [null, ['德', 'dé', 'គុណធម៌'], null, null],
  di: [['低', 'dī', 'ទាប'], ['笛', 'dí', 'ខ្លុយ'], ['底', 'dǐ', 'បាត'], ['地', 'dì', 'ដី']],
  du: [['都', 'dū', 'រាជធានី'], ['读', 'dú', 'អាន'], ['赌', 'dǔ', 'លេងល្បែង'], ['肚', 'dù', 'ពោះ']],
  dai: [['呆', 'dāi', 'ភាំង'], null, ['歹', 'dǎi', 'អាក្រក់'], ['带', 'dài', 'យកមក/ខ្សែ']],
  dao: [['刀', 'dāo', 'កាំបិត'], null, ['岛', 'dǎo', 'កោះ'], ['到', 'dào', 'ដល់']],
  dan: [['单', 'dān', 'តែមួយ'], null, ['胆', 'dǎn', 'ភាពក្លាហាន'], ['蛋', 'dàn', 'ស៊ុត']],
  dong: [['东', 'dōng', 'ទិសកើត'], null, ['懂', 'dǒng', 'យល់'], ['动', 'dòng', 'កម្រើក']],
  ta: [['他', 'tā', 'គាត់ (ប្រុស)'], null, ['塔', 'tǎ', 'ប៉ម/ចេតិយ'], ['踏', 'tà', 'ជាន់']],
  ti: [['踢', 'tī', 'ទាត់'], ['题', 'tí', 'សំណួរ/ប្រធាន'], ['体', 'tǐ', 'រាងកាយ'], ['替', 'tì', 'ជំនួស']],
  tu: [['突', 'tū', 'ភ្លាមៗ'], ['图', 'tú', 'រូបភាព'], ['土', 'tǔ', 'ដី'], ['兔', 'tù', 'ទន្សាយ']],
  tai: [['胎', 'tāi', 'សំបកកង់'], ['台', 'tái', 'តុ/ឆាក'], null, ['太', 'tài', 'ពេក/ខ្លាំង']],
  tao: [['涛', 'tāo', 'រលកធំ'], ['桃', 'táo', 'ផ្លែប៉េស'], ['讨', 'tǎo', 'សុំ/ទាមទារ'], ['套', 'tào', 'ឈុត']],
  tan: [['摊', 'tān', 'តូប'], ['谈', 'tán', 'ជជែក'], ['坦', 'tǎn', 'ត្រង់'], ['叹', 'tàn', 'ដកដង្ហើមធំ']],
  tong: [['通', 'tōng', 'ឆ្លងកាត់'], ['同', 'tóng', 'ដូចគ្នា'], ['统', 'tǒng', 'បង្រួបបង្រួម'], ['痛', 'tòng', 'ឈឺ']],
  pa: [['趴', 'pā', 'ផ្កាប់'], ['爬', 'pá', 'វារ/ឡើង'], null, ['怕', 'pà', 'ខ្លាច']],
  po: [['坡', 'pō', 'ជម្រាល'], ['婆', 'pó', 'យាយ'], ['叵', 'pǒ', 'ពិបាក'], ['破', 'pò', 'បែក/រហែក']],
  pi: [['批', 'pī', 'ក្រុម/អនុម័ត'], ['皮', 'pí', 'ស្បែក'], ['匹', 'pǐ', 'ក្បាល(សេះ)'], ['屁', 'pì', 'ខ្យល់']],
  pu: [['铺', 'pū', 'ក្រាល'], ['葡', 'pú', 'ទំពាំងបាយជូរ'], ['普', 'pǔ', 'ទូទៅ'], ['瀑', 'pù', 'ទឹកធ្លាក់']],
  fa: [['发', 'fā', 'ផ្ញើ'], ['乏', 'fá', 'ខ្វះ'], ['法', 'fǎ', 'ច្បាប់/វិធី'], ['发', 'fà', 'សក់']],
  fo: [null, ['佛', 'fó', 'ព្រះពុទ្ធ'], null, null],
  fu: [['夫', 'fū', 'ប្ដី'], ['服', 'fú', 'សម្លៀកបំពាក់'], ['府', 'fǔ', 'ការិយាល័យ'], ['富', 'fù', 'អ្នកមាន']],
  fei: [['飞', 'fēi', 'ហោះ'], ['肥', 'féi', 'ធាត់'], ['匪', 'fěi', 'ចោរ'], ['费', 'fèi', 'ថ្លៃ/ចំណាយ']],
  fan: [['翻', 'fān', 'ត្រឡប់/បកប្រែ'], ['烦', 'fán', 'ធុញទ្រាន់'], ['反', 'fǎn', 'ផ្ទុយ'], ['饭', 'fàn', 'បាយ']],
  fen: [['分', 'fēn', 'ពិន្ទុ/នាទី'], ['坟', 'fén', 'ផ្នូរ'], ['粉', 'fěn', 'ម្សៅ'], ['份', 'fèn', 'ចំណែក/ច្បាប់']],
  fang: [['方', 'fāng', 'ទិស/វិធី'], ['房', 'fáng', 'បន្ទប់/ផ្ទះ'], ['访', 'fǎng', 'សួរសុខទុក្ខ'], ['放', 'fàng', 'ដាក់/លែង']],
  feng: [['风', 'fēng', 'ខ្យល់'], ['逢', 'féng', 'ជួប'], ['讽', 'fěng', 'ចំអក'], ['凤', 'fèng', 'ហង្ស']],
  na: [null, ['拿', 'ná', 'កាន់/យក'], ['哪', 'nǎ', 'ណា?'], ['那', 'nà', 'នោះ']],
  ni: [['妮', 'nī', 'កូនស្រី'], ['泥', 'ní', 'ភក់'], ['你', 'nǐ', 'អ្នក'], ['逆', 'nì', 'បញ្ច្រាស']],
  nu: [null, ['奴', 'nú', 'ទាសករ'], ['努', 'nǔ', 'ប្រឹងប្រែង'], ['怒', 'nù', 'ខឹង']],
  nü: [null, null, ['女', 'nǚ', 'ស្រី'], null],
  nan: [null, ['难', 'nán', 'ពិបាក'], ['腩', 'nǎn', 'សាច់ពោះ'], ['难', 'nàn', 'គ្រោះថ្នាក់']],
  la: [['拉', 'lā', 'ទាញ'], null, ['喇', 'lǎ', 'ត្រែ'], ['辣', 'là', 'ហឹរ']],
  li: [null, ['梨', 'lí', 'ផ្លែសារី'], ['里', 'lǐ', 'ខាងក្នុង'], ['力', 'lì', 'កម្លាំង']],
  lu: [null, ['炉', 'lú', 'ចង្ក្រាន'], ['鲁', 'lǔ', 'រឹងរូស'], ['路', 'lù', 'ផ្លូវ']],
  lü: [null, ['驴', 'lǘ', 'សត្វលា'], ['旅', 'lǚ', 'ធ្វើដំណើរ'], ['绿', 'lǜ', 'ពណ៌បៃតង']],
  lai: [null, ['来', 'lái', 'មក'], null, ['赖', 'lài', 'ពឹង']],
  lan: [null, ['蓝', 'lán', 'ពណ៌ខៀវ'], ['懒', 'lǎn', 'ខ្ជិល'], ['烂', 'làn', 'រលួយ']],
  lang: [null, ['狼', 'láng', 'ចចក'], ['朗', 'lǎng', 'ច្បាស់'], ['浪', 'làng', 'រលក']],
  leng: [null, ['棱', 'léng', 'ជ្រុង'], ['冷', 'lěng', 'ត្រជាក់'], ['愣', 'lèng', 'ភាំង']],
  ga: [['嘎', 'gā', 'សំឡេង'], null, null, ['尬', 'gà', 'អៀន']],
  ge: [['哥', 'gē', 'បងប្រុស'], ['格', 'gé', 'ក្រឡា'], ['葛', 'gě', 'នាមត្រកូល'], ['个', 'gè', 'ឯកតារាប់']],
  gu: [['姑', 'gū', 'មីង'], null, ['古', 'gǔ', 'បុរាណ'], ['故', 'gù', 'រឿង/ចាស់']],
  gai: [['该', 'gāi', 'គួរតែ'], null, ['改', 'gǎi', 'កែប្រែ'], ['盖', 'gài', 'គម្រប']],
  gao: [['高', 'gāo', 'ខ្ពស់'], null, ['搞', 'gǎo', 'ធ្វើ/ចាត់ចែង'], ['告', 'gào', 'ប្រាប់']],
  gan: [['干', 'gān', 'ស្ងួត'], null, ['感', 'gǎn', 'អារម្មណ៍'], ['干', 'gàn', 'ធ្វើ']],
  gang: [['刚', 'gāng', 'ទើបតែ'], null, ['港', 'gǎng', 'កំពង់ផែ'], ['杠', 'gàng', 'របារ']],
  gong: [['工', 'gōng', 'ការងារ'], null, ['巩', 'gǒng', 'ពង្រឹង'], ['共', 'gòng', 'សរុប/រួម']],
  ka: [['咖', 'kā', 'កាហ្វេ'], null, ['卡', 'kǎ', 'កាត'], null],
  ke: [['科', 'kē', 'វិទ្យាសាស្ត្រ'], ['咳', 'ké', 'ក្អក'], ['渴', 'kě', 'ស្រេកទឹក'], ['课', 'kè', 'មេរៀន']],
  ku: [['哭', 'kū', 'យំ'], null, ['苦', 'kǔ', 'ល្វីង/លំបាក'], ['裤', 'kù', 'ខោ']],
  kai: [['开', 'kāi', 'បើក'], null, ['凯', 'kǎi', 'ជ័យ'], null],
  kan: [['刊', 'kān', 'បោះពុម្ព'], null, ['砍', 'kǎn', 'កាប់'], ['看', 'kàn', 'មើល']],
  kong: [['空', 'kōng', 'ទំនេរ/ទទេ'], null, ['恐', 'kǒng', 'ខ្លាច'], ['空', 'kòng', 'ពេលទំនេរ']],
  ha: [['哈', 'hā', 'ហាហា'], null, null, null],
  he: [['喝', 'hē', 'ផឹក'], ['和', 'hé', 'និង'], null, ['贺', 'hè', 'អបអរ']],
  hu: [['呼', 'hū', 'ដកដង្ហើម'], ['湖', 'hú', 'បឹង'], ['虎', 'hǔ', 'ខ្លា'], ['户', 'hù', 'គណនី']],
  hai: [['嗨', 'hāi', 'ហាយ!'], ['还', 'hái', 'នៅតែ'], ['海', 'hǎi', 'សមុទ្រ'], ['害', 'hài', 'ប៉ះពាល់']],
  hao: [['蒿', 'hāo', 'ស្មៅ'], ['豪', 'háo', 'ក្លាហាន'], ['好', 'hǎo', 'ល្អ'], ['号', 'hào', 'លេខ/ថ្ងៃ']],
  han: [['憨', 'hān', 'ស្លូត'], ['寒', 'hán', 'រងា'], ['喊', 'hǎn', 'ស្រែក'], ['汉', 'hàn', 'ជនជាតិហាន/ចិន']],
  hong: [['轰', 'hōng', 'ផ្ទុះ'], ['红', 'hóng', 'ពណ៌ក្រហម'], ['哄', 'hǒng', 'លួង'], null],
  ji: [['机', 'jī', 'ម៉ាស៊ីន'], ['急', 'jí', 'ប្រញាប់'], ['几', 'jǐ', 'ប៉ុន្មាន'], ['记', 'jì', 'ចាំ/កត់']],
  ju: [['居', 'jū', 'រស់នៅ'], ['局', 'jú', 'ការិយាល័យ'], ['举', 'jǔ', 'លើក'], ['句', 'jù', 'ប្រយោគ']],
  qi: [['七', 'qī', 'លេខ ៧'], ['骑', 'qí', 'ជិះ'], ['起', 'qǐ', 'ក្រោក/ឡើង'], ['气', 'qì', 'ខ្យល់/កំហឹង']],
  qu: [['区', 'qū', 'តំបន់'], ['渠', 'qú', 'ប្រឡាយ'], ['取', 'qǔ', 'យក'], ['去', 'qù', 'ទៅ']],
  xi: [['西', 'xī', 'ទិសលិច'], ['习', 'xí', 'រៀន/ហាត់'], ['洗', 'xǐ', 'លាង'], ['细', 'xì', 'ល្អិត']],
  xu: [['虚', 'xū', 'ទទេ'], ['徐', 'xú', 'យឺតៗ'], ['许', 'xǔ', 'អនុញ្ញាត'], ['续', 'xù', 'បន្ត']],
  zha: [['渣', 'zhā', 'កាក'], ['炸', 'zhá', 'បំពង'], ['眨', 'zhǎ', 'ព្រិចភ្នែក'], ['炸', 'zhà', 'ផ្ទុះ']],
  zhe: [['遮', 'zhē', 'បាំង'], ['折', 'zhé', 'បត់'], ['者', 'zhě', 'អ្នក'], ['这', 'zhè', 'នេះ']],
  zhi: [['知', 'zhī', 'ដឹង'], ['直', 'zhí', 'ត្រង់'], ['纸', 'zhǐ', 'ក្រដាស'], ['至', 'zhì', 'ដល់']],
  zhu: [['猪', 'zhū', 'ជ្រូក'], ['竹', 'zhú', 'ឫស្សី'], ['煮', 'zhǔ', 'ស្ងោរ'], ['住', 'zhù', 'រស់នៅ']],
  zhao: [['招', 'zhāo', 'ហៅ'], ['着', 'zháo', 'ប៉ះ'], ['找', 'zhǎo', 'រក'], ['照', 'zhào', 'ថត/បញ្ចាំង']],
  zhan: [['沾', 'zhān', 'ប៉ះ/ប្រឡាក់'], null, ['展', 'zhǎn', 'បង្ហាញ'], ['站', 'zhàn', 'ឈរ']],
  zhen: [['真', 'zhēn', 'ពិត'], null, ['枕', 'zhěn', 'ខ្នើយ'], ['阵', 'zhèn', 'មួយភ្លែត']],
  zhong: [['中', 'zhōng', 'កណ្ដាល'], null, ['种', 'zhǒng', 'ប្រភេទ'], ['重', 'zhòng', 'ធ្ងន់']],
  cha: [['插', 'chā', 'ដោត'], ['茶', 'chá', 'តែ'], null, ['差', 'chà', 'ខ្វះ/អន់']],
  che: [['车', 'chē', 'ឡាន'], null, ['扯', 'chě', 'ទាញ'], ['彻', 'chè', 'សព្វ']],
  chi: [['吃', 'chī', 'ញ៉ាំ'], ['池', 'chí', 'ស្រះ'], ['尺', 'chǐ', 'បន្ទាត់'], ['翅', 'chì', 'ស្លាប']],
  chu: [['出', 'chū', 'ចេញ'], ['除', 'chú', 'ក្រៅពី'], ['楚', 'chǔ', 'ច្បាស់'], ['处', 'chù', 'កន្លែង']],
  chang: [['昌', 'chāng', 'រុងរឿង'], ['长', 'cháng', 'វែង'], ['厂', 'chǎng', 'រោងចក្រ'], ['唱', 'chàng', 'ច្រៀង']],
  sha: [['沙', 'shā', 'ខ្សាច់'], ['啥', 'shá', 'អី?'], ['傻', 'shǎ', 'ល្ងង់'], ['厦', 'shà', 'អគារ']],
  she: [['奢', 'shē', 'ប្រណីត'], ['蛇', 'shé', 'ពស់'], ['舍', 'shě', 'លះបង់'], ['社', 'shè', 'សង្គម']],
  shi: [['师', 'shī', 'គ្រូ'], ['十', 'shí', 'លេខ ១០'], ['史', 'shǐ', 'ប្រវត្តិ'], ['是', 'shì', 'គឺជា']],
  shu: [['书', 'shū', 'សៀវភៅ'], ['熟', 'shú', 'ទុំ/ស្គាល់'], ['数', 'shǔ', 'រាប់'], ['树', 'shù', 'ដើមឈើ']],
  shan: [['山', 'shān', 'ភ្នំ'], null, ['闪', 'shǎn', 'ផ្លេក'], ['善', 'shàn', 'ល្អ/ចិត្តល្អ']],
  shang: [['商', 'shāng', 'ពាណិជ្ជកម្ម'], null, ['赏', 'shǎng', 'រង្វាន់'], ['上', 'shàng', 'លើ']],
  sheng: [['生', 'shēng', 'កើត/ថ្មី'], ['绳', 'shéng', 'ខ្សែ'], ['省', 'shěng', 'ខេត្ត/សន្សំ'], ['胜', 'shèng', 'ឈ្នះ']],
  za: [['匝', 'zā', 'ជុំ'], ['杂', 'zá', 'ចម្រុះ'], ['咋', 'zǎ', 'ម៉េច?'], null],
  zi: [['资', 'zī', 'ធនធាន'], null, ['子', 'zǐ', 'កូន'], ['字', 'zì', 'អក្សរ']],
  zu: [['租', 'zū', 'ជួល'], ['足', 'zú', 'ជើង/គ្រប់'], ['组', 'zǔ', 'ក្រុម'], null],
  zai: [['灾', 'zāi', 'គ្រោះថ្នាក់'], null, ['宰', 'zǎi', 'កាប់'], ['在', 'zài', 'នៅ']],
  zao: [['糟', 'zāo', 'អាក្រក់'], ['凿', 'záo', 'ដាប់'], ['早', 'zǎo', 'ព្រឹក'], ['造', 'zào', 'បង្កើត']],
  zou: [['邹', 'zōu', 'នាមត្រកូល'], null, ['走', 'zǒu', 'ដើរ'], ['奏', 'zòu', 'លេងភ្លេង']],
  ca: [['擦', 'cā', 'ជូត/លុប'], null, null, null],
  ci: [['差', 'cī', 'មិនស្មើ'], ['词', 'cí', 'ពាក្យ'], ['此', 'cǐ', 'នេះ'], ['次', 'cì', 'ដង/លើក']],
  cu: [['粗', 'cū', 'គ្រើម/ក្រាស់'], null, null, ['醋', 'cù', 'ទឹកខ្មេះ']],
  cai: [['猜', 'cāi', 'ទាយ'], ['才', 'cái', 'ទើបតែ'], ['踩', 'cǎi', 'ជាន់'], ['菜', 'cài', 'ម្ហូប/បន្លែ']],
  sa: [['撒', 'sā', 'បាច'], null, ['洒', 'sǎ', 'ប្រោះ'], ['萨', 'sà', 'នាម']],
  si: [['司', 'sī', 'ក្រុមហ៊ុន'], null, ['死', 'sǐ', 'ស្លាប់'], ['四', 'sì', 'លេខ ៤']],
  su: [['苏', 'sū', 'ស្រស់'], ['俗', 'sú', 'ទំនៀម'], null, ['速', 'sù', 'លឿន']],
  san: [['三', 'sān', 'លេខ ៣'], null, ['伞', 'sǎn', 'ឆ័ត្រ'], ['散', 'sàn', 'បំបែក']],
  song: [['松', 'sōng', 'ធូរ'], null, ['耸', 'sǒng', 'ខ្ពស់'], ['送', 'sòng', 'ជូន/ផ្ញើ']]
};

// Ear Training Tone Quiz Pool (real unambiguous 4-tone contrasts!)
export const TONE_QUIZ_POOL = [
  { base: 'ma', tone: 1, hanzi: '妈', pinyin: 'mā', km: 'ម៉ាក់' },
  { base: 'ma', tone: 2, hanzi: '麻', pinyin: 'má', km: 'ស្ពឹក / ល្ង' },
  { base: 'ma', tone: 3, hanzi: '马', pinyin: 'mǎ', km: 'សេះ' },
  { base: 'ma', tone: 4, hanzi: '骂', pinyin: 'mà', km: 'ជេរ' },
  { base: 'ba', tone: 1, hanzi: '八', pinyin: 'bā', km: 'លេខ ៨' },
  { base: 'ba', tone: 2, hanzi: '拔', pinyin: 'bá', km: 'ដក' },
  { base: 'ba', tone: 3, hanzi: '把', pinyin: 'bǎ', km: 'កាន់/យក' },
  { base: 'ba', tone: 4, hanzi: '爸', pinyin: 'bà', km: 'ប៉ា' },
  { base: 'shu', tone: 1, hanzi: '书', pinyin: 'shū', km: 'សៀវភៅ' },
  { base: 'shu', tone: 2, hanzi: '熟', pinyin: 'shú', km: 'ទុំ / ស្គាល់' },
  { base: 'shu', tone: 3, hanzi: '数', pinyin: 'shǔ', km: 'រាប់' },
  { base: 'shu', tone: 4, hanzi: '树', pinyin: 'shù', km: 'ដើមឈើ' },
  { base: 'mai', tone: 3, hanzi: '买', pinyin: 'mǎi', km: 'ទិញ' },
  { base: 'mai', tone: 4, hanzi: '卖', pinyin: 'mài', km: 'លក់' },
  { base: 'shi', tone: 1, hanzi: '师', pinyin: 'shī', km: 'គ្រូ' },
  { base: 'shi', tone: 2, hanzi: '十', pinyin: 'shí', km: 'លេខ ១០' },
  { base: 'shi', tone: 3, hanzi: '史', pinyin: 'shǐ', km: 'ប្រវត្តិ' },
  { base: 'shi', tone: 4, hanzi: '是', pinyin: 'shì', km: 'គឺជា' },
  { base: 'yi', tone: 1, hanzi: '衣', pinyin: 'yī', km: 'អាវ' },
  { base: 'yi', tone: 2, hanzi: '姨', pinyin: 'yí', km: 'មីង' },
  { base: 'yi', tone: 3, hanzi: '椅', pinyin: 'yǐ', km: 'កៅអី' },
  { base: 'yi', tone: 4, hanzi: '意', pinyin: 'yì', km: 'ន័យ/ចិត្ត' },
  { base: 'wen', tone: 1, hanzi: '温', pinyin: 'wēn', km: 'ក្ដៅឧណ្ហៗ' },
  { base: 'wen', tone: 2, hanzi: '文', pinyin: 'wén', km: 'អក្សរ' },
  { base: 'wen', tone: 3, hanzi: '吻', pinyin: 'wěn', km: 'ថើប' },
  { base: 'wen', tone: 4, hanzi: '问', pinyin: 'wèn', km: 'សួរ' },
  { base: 'da', tone: 1, hanzi: '搭', pinyin: 'dā', km: 'ជិះ' },
  { base: 'da', tone: 2, hanzi: '答', pinyin: 'dá', km: 'ឆ្លើយ' },
  { base: 'da', tone: 3, hanzi: '打', pinyin: 'dǎ', km: 'វាយ / តេ' },
  { base: 'da', tone: 4, hanzi: '大', pinyin: 'dà', km: 'ធំ' }
];
