import { ZH_ADVANCED_PUZZLES, CHINESE_ADVANCED_EXAMS } from './chineseAdvancedData';

export const ZH_PHRASE_CATEGORIES = [
  { id: 'greetings', label: 'សួរសុខទុក្ខ & ជជែកលេង', zh: '打招呼', color: '#DC2626', bg: '#FEF2F2' },
  { id: 'clarity', label: 'ស្តាប់មិនទាន់ & រៀនសូត្រ', zh: '学习提问', color: '#7C3AED', bg: '#F5F3FF' },
  { id: 'polite', label: 'សុំជំនួយ អរគុណ & សុំទោស', zh: '礼貌用语', color: '#059669', bg: '#ECFDF5' },
  { id: 'work', label: 'ការងារ & ឆាតក្រុម', zh: '工作交流', color: '#2563EB', bg: '#EFF6FF' },
  { id: 'daily', label: 'ហាងកាហ្វេ អាហារ & ទិញអីវ៉ាន់', zh: '日常生活', color: '#D97706', bg: '#FFFBEB' },
  { id: 'feelings', label: 'អារម្មណ៍ & លើកទឹកចិត្ត', zh: '鼓励心情', color: '#EA580C', bg: '#FFF7ED' }
];

export const ZH_DAILY_PHRASES = [
  // ============ 1. GREETINGS (10) ============
  { id: 'zhp-1', category: 'greetings', hanzi: '你好！最近怎么样？', pinyin: 'Nǐ hǎo! Zuìjìn zěnmeyàng?', km: 'សួស្ដី! មួយរយៈនេះសុខសប្បាយទេ?', tip: 'ប្រើសួរសុខទុក្ខមិត្តភក្តិ ឬមិត្តរួមការងារ', replyHanzi: '还不错，你呢？', replyPinyin: 'Hái búcuò, nǐ ne?' },
  { id: 'zhp-2', category: 'greetings', hanzi: '好久不见！', pinyin: 'Hǎojiǔ bújiàn!', km: 'ខានជួបគ្នាយូរហើយ!', tip: 'ដូច Long time no see!', replyHanzi: '是啊，最近太忙了！', replyPinyin: 'Shì a, zuìjìn tài máng le!' },
  { id: 'zhp-3', category: 'greetings', hanzi: '早上好！吃早饭了吗？', pinyin: 'Zǎoshang hǎo! Chī zǎofàn le ma?', km: 'អរុណសួស្ដី! ញ៉ាំអាហារពេលព្រឹកហើយឬនៅ?', tip: 'ជនជាតិចិនចូលចិត្តសួររឿងញ៉ាំបាយជាការរាក់ទាក់', replyHanzi: '吃了，谢谢！', replyPinyin: 'Chī le, xièxie!' },
  { id: 'zhp-4', category: 'greetings', hanzi: '你忙什么呢？', pinyin: 'Nǐ máng shénme ne?', km: 'អ្នកកំពុងរវល់ធ្វើអីហ្នឹង?', tip: 'សួរមិត្តភក្តិបែបស្និទ្ធស្នាល', replyHanzi: '我在复习中文呢。', replyPinyin: 'Wǒ zài fùxí Zhōngwén ne.' },
  { id: 'zhp-5', category: 'greetings', hanzi: '老样子，挺好的。', pinyin: 'Lǎo yàngzi, tǐng hǎo de.', km: 'ដូចធម្មតា សុខសប្បាយល្អទេ។', tip: '老样子 = Same as usual', replyHanzi: '那就好！', replyPinyin: 'Nà jiù hǎo!' },
  { id: 'zhp-6', category: 'greetings', hanzi: '认识你很高兴！', pinyin: 'Rènshi nǐ hěn gāoxìng!', km: 'រីករាយណាស់ដែលបានស្គាល់អ្នក!', tip: 'ជួបមនុស្សថ្មីលើកដំបូង', replyHanzi: '我也很高兴认识你！', replyPinyin: 'Wǒ yě hěn gāoxìng rènshi nǐ!' },
  { id: 'zhp-7', category: 'greetings', hanzi: '周末过得怎么样？', pinyin: 'Zhōumò guò de zěnmeyàng?', km: 'ចុងសប្ដាហ៍របស់អ្នកម៉េចដែរ?', tip: 'សួរព្រឹកថ្ងៃច័ន្ទ', replyHanzi: '很开心，我在家休息了。', replyPinyin: 'Hěn kāixīn, wǒ zài jiā xiūxi le.' },
  { id: 'zhp-8', category: 'greetings', hanzi: '拜拜，明天见！', pinyin: 'Bàibài, míngtiān jiàn!', km: 'បាយបាយ ជួបគ្នាថ្ងៃស្អែក!', tip: 'លាគ្នាប្រចាំថ្ងៃ', replyHanzi: '明天见，路上小心！', replyPinyin: 'Míngtiān jiàn, lùshang xiǎoxīn!' },
  { id: 'zhp-9', category: 'greetings', hanzi: '路上小心！', pinyin: 'Lùshang xiǎoxīn!', km: 'ធ្វើដំណើរតាមផ្លូវប្រយ័ត្នប្រយែងផង!', tip: 'ជូនពរមិត្តពេលចេញទៅផ្ទះ', replyHanzi: '好的，谢谢你！', replyPinyin: 'Hǎo de, xièxie nǐ!' },
  { id: 'zhp-10', category: 'greetings', hanzi: '保持联系！', pinyin: 'Bǎochí liánxì!', km: 'កុំភ្លេចទាក់ទងគ្នាផង!', tip: 'Keep in touch!', replyHanzi: '没问题，微信联系！', replyPinyin: 'Méi wèntí, Wēixìn liánxì!' },

  // ============ 2. CLARITY & LEARNING (10) ============
  { id: 'zhp-11', category: 'clarity', hanzi: '不好意思，我没听清楚。', pinyin: 'Bù hǎoyìsi, wǒ méi tīng qīngchu.', km: 'សុំទោស ខ្ញុំស្ដាប់មិនច្បាស់ទេ។', tip: 'ប្រើពេលស្តាប់មិនទាន់', replyHanzi: '没关系，我再说一遍。', replyPinyin: 'Méi guānxi, wǒ zài shuō yíbiàn.' },
  { id: 'zhp-12', category: 'clarity', hanzi: '请说慢一点，可以吗？', pinyin: 'Qǐng shuō màn yìdiǎn, kěyǐ ma?', km: 'សូមនិយាយយឺតបន្តិចបានទេ?', tip: 'ឃ្លាសំខាន់បំផុតសម្រាប់អ្នកទើបរៀនចិន!', replyHanzi: '好的，没问题。', replyPinyin: 'Hǎo de, méi wèntí.' },
  { id: 'zhp-13', category: 'clarity', hanzi: '这个词是什么意思？', pinyin: 'Zhège cí shì shénme yìsi?', km: 'តើពាក្យនេះមានន័យដូចម្ដេច?', tip: 'សួរន័យពាក្យថ្មី', replyHanzi: '它的意思是“坚持”。', replyPinyin: 'Tā de yìsi shì "jiānchí".' },
  { id: 'zhp-14', category: 'clarity', hanzi: '这个字怎么读？', pinyin: 'Zhège zì zěnme dú?', km: 'តើអក្សរនេះអានថាម៉េច?', tip: 'សួររបៀបអានអក្សរចិន (怎么读)', replyHanzi: '这个字读“xué”。', replyPinyin: 'Zhège zì dú "xué".' },
  { id: 'zhp-15', category: 'clarity', hanzi: '这个用中文怎么说？', pinyin: 'Zhège yòng Zhōngwén zěnme shuō?', km: 'តើអាហ្នឹងនិយាយជាភាសាចិនថាម៉េច?', tip: 'សួរពាក្យពីមិត្តចិនបានគ្រប់ពេល', replyHanzi: '这个叫“打卡”。', replyPinyin: 'Zhège jiào "dǎkǎ".' },
  { id: 'zhp-16', category: 'clarity', hanzi: '我明白了，谢谢！', pinyin: 'Wǒ míngbai le, xièxie!', km: 'ខ្ញុំយល់ហើយ អរគុណ!', tip: 'Got it, thanks!', replyHanzi: '不客气！', replyPinyin: 'Bú kèqi!' },
  { id: 'zhp-17', category: 'clarity', hanzi: '你再说一遍好吗？', pinyin: 'Nǐ zài shuō yíbiàn hǎo ma?', km: 'សុំនិយាយម្ដងទៀតបានទេ?', tip: '再说一遍 = និយាយម្ដងទៀត', replyHanzi: '好的，听好了。', replyPinyin: 'Hǎo de, tīng hǎo le.' },
  { id: 'zhp-18', category: 'clarity', hanzi: '我的中文还在学习中。', pinyin: 'Wǒ de Zhōngwén hái zài xuéxí zhōng.', km: 'ភាសាចិនខ្ញុំកំពុងរៀននៅឡើយ។', tip: 'ប្រាប់ដោយទំនុកចិត្ត', replyHanzi: '你说得已经很好了！', replyPinyin: 'Nǐ shuō de yǐjīng hěn hǎo le!' },
  { id: 'zhp-19', category: 'clarity', hanzi: '可以举个例子吗？', pinyin: 'Kěyǐ jǔ ge lìzi ma?', km: 'តើអាចលើកឧទាហរណ៍មួយបានទេ?', tip: '举个例子 = លើកឧទាហរណ៍', replyHanzi: '当然可以！', replyPinyin: 'Dāngrán kěyǐ!' },
  { id: 'zhp-20', category: 'clarity', hanzi: '让我想一下。', pinyin: 'Ràng wǒ xiǎng yíxià.', km: 'សុំខ្ញុំគិតមួយភ្លែតសិន។', tip: 'ទុកពេលគិតពាក្យចិន ២–៣ វិនាទី', replyHanzi: '慢慢来，不着急。', replyPinyin: 'Mànmàn lái, bù zháojí.' },

  // ============ 3. POLITE & APOLOGIES (10) ============
  { id: 'zhp-21', category: 'polite', hanzi: '请问，可以帮我一个忙吗？', pinyin: 'Qǐngwèn, kěyǐ bāng wǒ yíge máng ma?', km: 'សុំសួរ តើអាចជួយខ្ញុំរឿងមួយបានទេ?', tip: '帮忙 = ជួយ', replyHanzi: '当然可以，什么事？', replyPinyin: 'Dāngrán kěyǐ, shénme shì?' },
  { id: 'zhp-22', category: 'polite', hanzi: '非常感谢你的帮助！', pinyin: 'Fēicháng gǎnxiè nǐ de bāngzhù!', km: 'អរគុណខ្លាំងណាស់សម្រាប់ជំនួយរបស់អ្នក!', tip: 'គួរសមជាង 谢谢 ធម្មតា', replyHanzi: '别客气，应该的！', replyPinyin: 'Bié kèqi, yīnggāi de!' },
  { id: 'zhp-23', category: 'polite', hanzi: '不客气 / 没关系。', pinyin: 'Bú kèqi / Méi guānxi.', km: 'មិនអីទេ (តបអរគុណ / តបសុំទោស)។', tip: '不客气 តបអរគុណ • 没关系 តបសុំទោស', replyHanzi: '你真热心！', replyPinyin: 'Nǐ zhēn rèxīn!' },
  { id: 'zhp-24', category: 'polite', hanzi: '不好意思，回复晚了。', pinyin: 'Bù hǎoyìsi, huífù wǎn le.', km: 'សុំទោសដែលឆ្លើយសារយឺត។', tip: 'ប្រើញឹកញាប់បំផុតក្នុងឆាត!', replyHanzi: '没事，不着急。', replyPinyin: 'Méishì, bù zháojí.' },
  { id: 'zhp-25', category: 'polite', hanzi: '不好意思，打扰一下。', pinyin: 'Bù hǎoyìsi, dǎrǎo yíxià.', km: 'សុំទោស រំខានបន្តិចណា។', tip: 'និយាយមុនសួរគេពេលគេកំពុងរវល់', replyHanzi: '没关系，请问吧！', replyPinyin: 'Méi guānxi, qǐngwèn ba!' },
  { id: 'zhp-26', category: 'polite', hanzi: '对不起，我迟到了。', pinyin: 'Duìbuqǐ, wǒ chídào le.', km: 'សុំទោស ខ្ញុំមកយឺតហើយ។', tip: '迟到 (chídào) = មកយឺត', replyHanzi: '没事，快进来吧。', replyPinyin: 'Méishì, kuài jìnlái ba.' },
  { id: 'zhp-27', category: 'polite', hanzi: '麻烦你了！', pinyin: 'Máfan nǐ le!', km: 'រំខានអ្នកហើយ! (អរគុណដែលជួយ)', tip: 'ឃ្លាគួរសមជនជាតិចិនប្រើរាល់ថ្ងៃ', replyHanzi: '不麻烦，小事一桩！', replyPinyin: 'Bù máfan, xiǎoshì yìzhuāng!' },
  { id: 'zhp-28', category: 'polite', hanzi: '谢谢你等我。', pinyin: 'Xièxie nǐ děng wǒ.', km: 'អរគុណដែលបានរង់ចាំខ្ញុំ។', tip: '等 (děng) = រង់ចាំ', replyHanzi: '我也刚到。', replyPinyin: 'Wǒ yě gāng dào.' },
  { id: 'zhp-29', category: 'polite', hanzi: '有什么问题随时问我。', pinyin: 'Yǒu shénme wèntí suíshí wèn wǒ.', km: 'មានសំណួរអ្វីសួរខ្ញុំបានគ្រប់ពេល។', tip: '随时 = គ្រប់ពេល', replyHanzi: '好的，太谢谢了！', replyPinyin: 'Hǎo de, tài xièxie le!' },
  { id: 'zhp-30', category: 'polite', hanzi: '没问题！包在我身上。', pinyin: 'Méi wèntí! Bāo zài wǒ shēnshang.', km: 'គ្មានបញ្ហាទេ! ទុកឱ្យខ្ញុំចាត់ការ!', tip: 'បង្ហាញទំនុកចិត្តខ្ពស់', replyHanzi: '太感谢你了！', replyPinyin: 'Tài gǎnxiè nǐ le!' },

  // ============ 4. WORK & TECH CHAT (10) ============
  { id: 'zhp-31', category: 'work', hanzi: '我正在做这个任务。', pinyin: 'Wǒ zhèngzài zuò zhège rènwu.', km: 'ខ្ញុំកំពុងធ្វើកិច្ចការនេះនៅពេលនេះ។', tip: '任务 = Task / កិច្ចការ', replyHanzi: '好的，做好了告诉我。', replyPinyin: 'Hǎo de, zuò hǎo le gàosu wǒ.' },
  { id: 'zhp-32', category: 'work', hanzi: '我快做完了。', pinyin: 'Wǒ kuài zuò wán le.', km: 'ខ្ញុំជិតធ្វើរួចរាល់ហើយ។', tip: '快…了 = ជិត…ហើយ', replyHanzi: '辛苦了！', replyPinyin: 'Xīnkǔ le!' },
  { id: 'zhp-33', category: 'work', hanzi: '我再确认一下再回复你。', pinyin: 'Wǒ zài quèrèn yíxià zài huífù nǐ.', km: 'សុំខ្ញុំពិនិត្យបញ្ជាក់ឡើងវិញ រួចឆ្លើយទៅអ្នកវិញ។', tip: '确认 = ផ្ទៀងផ្ទាត់/បញ្ជាក់', replyHanzi: '好的，谢谢！', replyPinyin: 'Hǎo de, xièxie!' },
  { id: 'zhp-34', category: 'work', hanzi: '这个截止日期是什么时候？', pinyin: 'Zhège jiézhǐ rìqī shì shénme shíhou?', km: 'តើ Deadline របស់កិច្ចការនេះថ្ងៃណា?', tip: '截止日期 = Deadline', replyHanzi: '这周五下午五点前。', replyPinyin: 'Zhè zhōuwǔ xiàwǔ wǔ diǎn qián.' },
  { id: 'zhp-35', category: 'work', hanzi: '可以帮我看一下这个吗？', pinyin: 'Kěyǐ bāng wǒ kàn yíxià zhège ma?', km: 'តើអ្នកអាចជួយមើលអាហ្នឹងបន្តិចបានទេ?', tip: 'សុំមិត្តរួមការងារ Review', replyHanzi: '没问题，发给我吧。', replyPinyin: 'Méi wèntí, fā gěi wǒ ba.' },
  { id: 'zhp-36', category: 'work', hanzi: '我遇到一个小问题。', pinyin: 'Wǒ yùdào le yíge xiǎo wèntí.', km: 'ខ្ញុំជួបបញ្ហាតូចមួយ។', tip: '遇到 = ជួបប្រទះ', replyHanzi: '怎么了？一起看看。', replyPinyin: 'Zěnme le? Yìqǐ kànkan.' },
  { id: 'zhp-37', category: 'work', hanzi: '问题解决了！', pinyin: 'Wèntí jiějué le!', km: 'បញ្ហាត្រូវបានដោះស្រាយហើយ!', tip: '解决 = ដោះស្រាយ', replyHanzi: '太棒了！', replyPinyin: 'Tài bàng le!' },
  { id: 'zhp-38', category: 'work', hanzi: '我同意你的想法。', pinyin: 'Wǒ tóngyì nǐ de xiǎngfǎ.', km: 'ខ្ញុំយល់ស្របនឹងគំនិតរបស់អ្នក។', tip: '同意 = យល់ស្រប', replyHanzi: '那就这么定了！', replyPinyin: 'Nà jiù zhème dìng le!' },
  { id: 'zhp-39', category: 'work', hanzi: '收到，马上处理！', pinyin: 'Shōudào, mǎshàng chǔlǐ!', km: 'ទទួលបានហើយ នឹងចាត់ការភ្លាម!', tip: '收到 = Got it / Received (ប្រើរាល់ថ្ងៃក្នុងឆាតការងារចិន!)', replyHanzi: '谢谢配合！', replyPinyin: 'Xièxie pèihé!' },
  { id: 'zhp-40', category: 'work', hanzi: '辛苦了！今天先到这里。', pinyin: 'Xīnkǔ le! Jīntiān xiān dào zhèlǐ.', km: 'ហត់នឿយហើយ! ថ្ងៃនេះបញ្ចប់ត្រឹមនេះសិន។', tip: '辛苦了 = អរគុណការខិតខំ', replyHanzi: '大家辛苦了，明天见！', replyPinyin: 'Dàjiā xīnkǔ le, míngtiān jiàn!' },

  // ============ 5. DAILY LIFE, FOOD & SHOPPING (10) ============
  { id: 'zhp-41', category: 'daily', hanzi: '我要一杯冰咖啡，少糖。', pinyin: 'Wǒ yào yì bēi bīng kāfēi, shǎo táng.', km: 'ខ្ញុំយកកាហ្វេទឹកកក ១ កែវ ផ្អែមតិច។', tip: '少糖 = ផ្អែមតិច • 不加糖 = គ្មានស្ករ', replyHanzi: '好的，请稍等。', replyPinyin: 'Hǎo de, qǐng shāoděng.' },
  { id: 'zhp-42', category: 'daily', hanzi: '在这里喝还是打包？', pinyin: 'Zài zhèlǐ hē háishi dǎbāo?', km: 'ផឹកនៅទីនេះ ឬខ្ចប់យកទៅ?', tip: '打包 (dǎbāo) = ខ្ចប់ (To go)', replyHanzi: '打包，谢谢。', replyPinyin: 'Dǎbāo, xièxie.' },
  { id: 'zhp-43', category: 'daily', hanzi: '这个多少钱？', pinyin: 'Zhège duōshao qián?', km: 'តើអាហ្នឹងថ្លៃប៉ុន្មាន?', tip: 'សួរតម្លៃងាយបំផុត', replyHanzi: '二十块钱。', replyPinyin: 'Èrshí kuài qián.' },
  { id: 'zhp-44', category: 'daily', hanzi: '可以便宜一点吗？', pinyin: 'Kěyǐ piányi yìdiǎn ma?', km: 'តើអាចចុះថ្លៃបន្តិចបានទេ?', tip: 'ឃ្លាតថ្លៃពេលទិញអីវ៉ាន់!', replyHanzi: '好吧，算你十八块。', replyPinyin: 'Hǎo ba, suàn nǐ shíbā kuài.' },
  { id: 'zhp-45', category: 'daily', hanzi: '可以扫码付款吗？', pinyin: 'Kěyǐ sǎomǎ fùkuǎn ma?', km: 'តើអាចស្គេន QR បង់លុយបានទេ?', tip: '扫码 = ស្គេន QR • 付款 = បង់លុយ', replyHanzi: '可以，扫这里就行。', replyPinyin: 'Kěyǐ, sǎo zhèlǐ jiù xíng.' },
  { id: 'zhp-46', category: 'daily', hanzi: '服务员，买单！', pinyin: 'Fúwùyuán, mǎidān!', km: 'បុគ្គលិក សុំគិតលុយ!', tip: '买单 (mǎidān) = គិតលុយ', replyHanzi: '来了，一共五十块。', replyPinyin: 'Lái le, yígòng wǔshí kuài.' },
  { id: 'zhp-47', category: 'daily', hanzi: '我饿了，我们去吃饭吧！', pinyin: 'Wǒ è le, wǒmen qù chīfàn ba!', km: 'ខ្ញុំឃ្លានហើយ តោះពួកយើងទៅញ៉ាំបាយ!', tip: '饿 = ឃ្លាន • 吧 = តោះ (សំណើ)', replyHanzi: '好啊，你想吃什么？', replyPinyin: 'Hǎo a, nǐ xiǎng chī shénme?' },
  { id: 'zhp-48', category: 'daily', hanzi: '今天我请客！', pinyin: 'Jīntiān wǒ qǐngkè!', km: 'ថ្ងៃនេះខ្ញុំប៉ាវ!', tip: '请客 = ប៉ាវ (It’s on me!)', replyHanzi: '太客气了，下次我请！', replyPinyin: 'Tài kèqi le, xiàcì wǒ qǐng!' },
  { id: 'zhp-49', category: 'daily', hanzi: '请问，洗手间在哪里？', pinyin: 'Qǐngwèn, xǐshǒujiān zài nǎlǐ?', km: 'សុំសួរ បន្ទប់ទឹកនៅឯណា?', tip: '洗手间 = បន្ទប់ទឹក (គួរសម)', replyHanzi: '直走左转就到了。', replyPinyin: 'Zhízǒu zuǒzhuǎn jiù dào le.' },
  { id: 'zhp-50', category: 'daily', hanzi: '我先回家了。', pinyin: 'Wǒ xiān huíjiā le.', km: 'ខ្ញុំទៅផ្ទះមុនហើយ។', tip: '先 = មុន • 回家 = ត្រឡប់ទៅផ្ទះ', replyHanzi: '好的，到家发个消息！', replyPinyin: 'Hǎo de, dàojiā fā ge xiāoxi!' },

  // ============ 6. FEELINGS & ENCOURAGEMENT (10) ============
  { id: 'zhp-51', category: 'feelings', hanzi: '加油！你一定可以的！', pinyin: 'Jiāyóu! Nǐ yídìng kěyǐ de!', km: 'ស៊ូៗឡើង! អ្នកប្រាកដជាធ្វើបាន!', tip: '加油 (Jiāyóu) = ឃ្លាលើកទឹកចិត្តល្បីបំផុតរបស់ចិន!', replyHanzi: '谢谢，我会努力的！', replyPinyin: 'Xièxie, wǒ huì nǔlì de!' },
  { id: 'zhp-52', category: 'feelings', hanzi: '别担心，慢慢来。', pinyin: 'Bié dānxīn, mànmàn lái.', km: 'កុំបារម្ភអី ធ្វើម្ដងបន្តិចៗចុះ។', tip: '慢慢来 = ធ្វើតាមសម្រួល/បន្តិចម្ដងៗ', replyHanzi: '嗯，我会坚持下去。', replyPinyin: 'Ng, wǒ huì jiānchí xiàqù.' },
  { id: 'zhp-53', category: 'feelings', hanzi: '太棒了！恭喜你！', pinyin: 'Tài bàng le! Gōngxǐ nǐ!', km: 'អស្ចារ្យណាស់! អបអរសាទរផង!', tip: '恭喜 = អបអរសាទរ', replyHanzi: '谢谢你的祝福！', replyPinyin: 'Xièxie nǐ de zhùfú!' },
  { id: 'zhp-54', category: 'feelings', hanzi: '今天好累啊！', pinyin: 'Jīntiān hǎo lèi a!', km: 'ថ្ងៃនេះហត់ខ្លាំងណាស់!', tip: '好 + Adj + 啊 = …ខ្លាំងណាស់!', replyHanzi: '早点休息吧！', replyPinyin: 'Zǎodiǎn xiūxi ba!' },
  { id: 'zhp-55', category: 'feelings', hanzi: '不要放弃！', pinyin: 'Búyào fàngqì!', km: 'កុំបោះបង់ចោលឱ្យសោះ!', tip: '放弃 = Give up', replyHanzi: '我绝对不会放弃！', replyPinyin: 'Wǒ juéduì búhuì fàngqì!' },
  { id: 'zhp-56', category: 'feelings', hanzi: '一步一步来，一定能赶上！', pinyin: 'Yíbù yíbù lái, yídìng néng gǎnshàng!', km: 'ម្ដងមួយជំហានៗ ប្រាកដជាតាមទាន់!', tip: '一步一步 = Step by step', replyHanzi: '一起加油吧！', replyPinyin: 'Yìqǐ jiāyóu ba!' },
  { id: 'zhp-57', category: 'feelings', hanzi: '我今天非常开心！', pinyin: 'Wǒ jīntiān fēicháng kāixīn!', km: 'ថ្ងៃនេះខ្ញុំសប្បាយចិត្តខ្លាំងណាស់!', tip: '开心 = សប្បាយចិត្ត', replyHanzi: '发生什么好事了？', replyPinyin: 'Fāshēng shénme hǎoshì le?' },
  { id: 'zhp-58', category: 'feelings', hanzi: '随便，我都行。', pinyin: 'Suíbiàn, wǒ dōu xíng.', km: 'តាមចិត្តចុះ មួយណាក៏ខ្ញុំបានដែរ។', tip: '我都行 = I’m fine with anything', replyHanzi: '那我们去喝奶茶吧！', replyPinyin: 'Nà wǒmen qù hē nǎichá ba!' },
  { id: 'zhp-59', category: 'feelings', hanzi: '真的吗？太厉害了！', pinyin: 'Zhēn de ma? Tài lìhai le!', km: 'មែនអ្ហេ៎? ពូកែខ្លាំងណាស់!', tip: '厉害 (lìhai) = ពូកែ/ខ្លាំង', replyHanzi: '哪里哪里，还要多练习。', replyPinyin: 'Nǎli nǎli, hái yào duō liànxí.' },
  { id: 'zhp-60', category: 'feelings', hanzi: '没关系，下次继续努力！', pinyin: 'Méi guānxi, xiàcì jìxù nǔlì!', km: 'មិនអីទេ លើកក្រោយបន្តខិតខំទៀត!', tip: 'ប្រើលើកទឹកចិត្តពេលពិន្ទុប្រឡងមិនទាន់ខ្ពស់', replyHanzi: '好的，我一定会的！', replyPinyin: 'Hǎo de, wǒ yídìng huì de!' }
];

export const ZH_SENTENCE_PUZZLES = [
  {
    id: 'zsp-1',
    level: 'HSK 1',
    khmer: 'ខ្ញុំជាជនជាតិកម្ពុជា។',
    words: ['我', '是', '柬埔寨', '人。'],
    pinyin: 'Wǒ shì Jiǎnpǔzhài rén.',
    hint: 'ប្រធាន (我) + 是 + ប្រទេស (柬埔寨) + 人'
  },
  {
    id: 'zsp-2',
    level: 'HSK 1',
    khmer: 'ខ្ញុំសុខសប្បាយទេ អរគុណ។',
    words: ['我', '很', '好，', '谢谢。'],
    pinyin: 'Wǒ hěn hǎo, xièxie.',
    hint: 'មុខគុណនាម 好 ត្រូវដាក់ 很 (គ្មាន 是 ទេ!)'
  },
  {
    id: 'zsp-3',
    level: 'HSK 1',
    khmer: 'ខ្ញុំមានសៀវភៅភាសាចិនមួយក្បាល។',
    words: ['我', '有', '一本', '中文', '书。'],
    pinyin: 'Wǒ yǒu yì běn Zhōngwén shū.',
    hint: '我 + 有 + ចំនួន/ឯកតា (一本) + 中文 + 书'
  },
  {
    id: 'zsp-4',
    level: 'HSK 1',
    khmer: 'សូមឱ្យកាហ្វេទឹកកកខ្ញុំមួយកែវ។',
    words: ['请', '给我', '一杯', '冰', '咖啡。'],
    pinyin: 'Qǐng gěi wǒ yì bēi bīng kāfēi.',
    hint: '请 (សូម) + 给我 (ឱ្យខ្ញុំ) + 一杯 (១ កែវ) + 冰咖啡'
  },
  {
    id: 'zsp-5',
    level: 'HSK 2',
    khmer: 'ពេលល្ងាចខ្ញុំរៀនភាសាចិននៅផ្ទះ។',
    words: ['我', '晚上', '在家', '学习', '中文。'],
    pinyin: 'Wǒ wǎnshang zài jiā xuéxí Zhōngwén.',
    hint: 'ច្បាប់មាស៖ S + ពេលវេលា (晚上) + ទីកន្លែង (在家) + កិរិយាស័ព្ទ (学习中文)!'
  },
  {
    id: 'zsp-6',
    level: 'HSK 2',
    khmer: 'ម្សិលមិញខ្ញុំមិនបានទៅក្រុមហ៊ុនទេ។',
    words: ['昨天', '我', '没', '去', '公司。'],
    pinyin: 'Zuótiān wǒ méi qù gōngsī.',
    hint: 'អតីតកាលបដិសេធ៖ 昨天 + 我 + 没 + 去 + 公司 (គ្មាន 了!)'
  },
  {
    id: 'zsp-7',
    level: 'HSK 2',
    khmer: 'ភាសាចិនខ្ញុំល្អជាងខែមុនច្រើនណាស់។',
    words: ['我的中文', '比', '上个月', '好', '多了。'],
    pinyin: 'Wǒ de Zhōngwén bǐ shàng ge yuè hǎo duō le.',
    hint: 'A + 比 + B + គុណនាម (好) + 多了'
  },
  {
    id: 'zsp-8',
    level: 'HSK 2',
    khmer: 'ខ្ញុំកំពុងហាត់បញ្ចេញសំឡេងចិន។',
    words: ['我', '正在', '练习', '中文', '发音。'],
    pinyin: 'Wǒ zhèngzài liànxí Zhōngwén fāyīn.',
    hint: '我 + 正在 (កំពុង) + 练习 + 中文发音'
  },
  {
    id: 'zsp-9',
    level: 'HSK 3',
    khmer: 'ព្រោះខ្ញុំរំឭករាល់ថ្ងៃ ដូច្នេះខ្ញុំរីកចម្រើនលឿន។',
    words: ['因为', '我每天复习，', '所以', '进步', '很快。'],
    pinyin: 'Yīnwèi wǒ měitiān fùxí, suǒyǐ jìnbù hěn kuài.',
    hint: '因为…所以… (ព្រោះ…ដូច្នេះ…)'
  },
  {
    id: 'zsp-10',
    level: 'HSK 3',
    khmer: 'បើអ្នកព្យាយាមរៀន អ្នកនឹងតាមទាន់ពួកគាត់។',
    words: ['如果', '你努力学习，', '就会', '赶上', '他们。'],
    pinyin: 'Rúguǒ nǐ nǔlì xuéxí, jiù huì gǎnshàng tāmen.',
    hint: '如果…就会… (បើសិន…នោះនឹង…)'
  },
  {
    id: 'zsp-11',
    level: 'HSK 3',
    khmer: 'សូមព្រីនឯកសារនេះចេញមក។',
    words: ['请', '把', '这份文件', '打印', '出来。'],
    pinyin: 'Qǐng bǎ zhè fèn wénjiàn dǎyìn chūlái.',
    hint: '请 + 把 + កម្មបទ (这份文件) + 打印出来'
  },
  {
    id: 'zsp-12',
    level: 'HSK 3',
    khmer: 'បើទោះបីហត់ ប៉ុន្តែខ្ញុំនៅតែស្គេនចូលរៀន។',
    words: ['虽然', '很累，', '但是', '我还是', '坚持打卡。'],
    pinyin: 'Suīrán hěn lèi, dànshì wǒ háishi jiānchí dǎkǎ.',
    hint: '虽然…但是… (បើទោះបី…ប៉ុន្តែ…)'
  },
  ...ZH_ADVANCED_PUZZLES
];

export const CHINESE_EXAMS = [
  {
    id: 'exam-zh-hsk1',
    lang: 'zh',
    title: 'ប្រឡងភាសាចិន HSK 1 — មូលដ្ឋានគ្រឹះ',
    englishTitle: 'HSK 1 Foundation Test',
    level: 'HSK 1',
    category: 'mixed',
    durationMin: 10,
    description: 'តេស្តពង្រឹងមូលដ្ឋានចិន៖ ភីនអ៊ីន, លេខ/ម៉ោង, 是/有/没有, ឯកតា (个/本/杯) និងឃ្លាសួស្ដី។',
    questions: [
      {
        id: 'zh1-1',
        skill: 'grammar',
        prompt: 'ជ្រើសប្រយោគត្រឹមត្រូវសម្រាប់ «ខ្ញុំគ្មានពេលទេ»៖',
        options: ['我不有时间。', '我没有时间。(Wǒ méiyǒu shíjiān.)', '我不是时间。', '我没是时间。'],
        answer: 1,
        explanationKm: 'បដិសេធរបស់ 有 (មាន) ត្រូវប្រើ 没 (méi) ជានិច្ច → 没有 (méiyǒu)។ ហាមប្រើ 不有 ដាច់ខាត!',
        example: '今天我没有时间，明天吧。'
      },
      {
        id: 'zh1-2',
        skill: 'grammar',
        prompt: '我有一___中文书。(Wǒ yǒu yì ___ Zhōngwén shū.)',
        options: ['杯 (bēi)', '本 (běn)', '张 (zhāng)', '点 (diǎn)'],
        answer: 1,
        explanationKm: '本 (běn) គឺជាឯកតាសម្រាប់រាប់សៀវភៅ (一本书 = សៀវភៅ ១ ក្បាល)។ 杯 សម្រាប់កែវ, 张 សម្រាប់សន្លឹកក្រដាស។',
        example: '我买了两本中文书。'
      },
      {
        id: 'zh1-3',
        skill: 'vocabulary',
        prompt: 'តើ «两点半 (liǎng diǎn bàn)» ជាម៉ោងប៉ុន្មាន?',
        options: ['12:30', '2:15', '2:30', '2:00'],
        answer: 2,
        explanationKm: '两点 = ម៉ោង ២ • 半 (bàn) = កន្លះ (៣០ នាទី) → ម៉ោង ២:៣០!',
        example: '我下午两点半有课。'
      },
      {
        id: 'zh1-4',
        skill: 'grammar',
        prompt: 'តើសួរ «អ្នកឈ្មោះអ្វី?» និយាយយ៉ាងដូចម្ដេច?',
        options: ['你叫什么名字吗？', '你叫什么名字？', '你是叫什么？', '什么你叫名字？'],
        answer: 1,
        explanationKm: 'ពេលមានពាក្យសួរ 什么 (អ្វី) រួចហើយ ហាមដាក់ 吗 នៅចុងប្រយោគទៀត! → 你叫什么名字？ (Nǐ jiào shénme míngzi?)។',
        example: '你好，请问你叫什么名字？'
      },
      {
        id: 'zh1-5',
        skill: 'usage',
        prompt: 'ពេលគេនិយាយ «谢谢你！(Xièxie nǐ!)» តើគួរឆ្លើយតបថាម៉េច?',
        options: ['对不起 (Duìbuqǐ)', '不客气 (Bú kèqi)', '再见 (Zàijiàn)', '请问 (Qǐngwèn)'],
        answer: 1,
        explanationKm: '不客气 (Bú kèqi = កុំគួរសមអី / You’re welcome) ប្រើឆ្លើយតបពេលគេអរគុណ (谢谢)។',
        example: '谢谢你的帮助！— 不客气！'
      },
      {
        id: 'zh1-6',
        skill: 'vocabulary',
        prompt: 'តើលេខ «四十五 (sìshíwǔ)» គឺជាលេខប៉ុន្មាន?',
        options: ['54', '45', '15', '40'],
        answer: 1,
        explanationKm: '四 (4) + 十 (10) + 五 (5) = 45។',
        example: '我每天学习四十五分钟。'
      },
      {
        id: 'zh1-7',
        skill: 'grammar',
        prompt: 'ជ្រើសប្រយោគត្រឹមត្រូវសម្រាប់ «ថ្ងៃនេះខ្ញុំរវល់ណាស់»៖',
        options: ['今天我是很忙。', '今天我很忙。(Jīntiān wǒ hěn máng.)', '我很忙今天是。', '今天忙我很。'],
        answer: 1,
        explanationKm: 'មុខគុណនាម (忙 រវល់ / 好 ល្អ) មិនប្រើ 是 (shì) ទេ — ប្រើ 很 (hěn) ផ្ទាល់ → 今天我很忙。',
        example: '虽然今天很忙，但是我坚持学习。'
      },
      {
        id: 'zh1-8',
        skill: 'reading',
        passage: '我叫大卫，我是学生。每天晚上七点半，我学习中文一个小时。',
        prompt: 'អានអត្ថបទខាងលើ៖ តើ大卫 (Dàwèi) រៀនភាសាចិននៅម៉ោងប៉ុន្មាន?',
        options: ['ម៉ោង ៧:០០ ព្រឹក', 'ម៉ោង ៧:៣០ ល្ងាច', 'ម៉ោង ៨:៣០ ល្ងាច', 'ម៉ោង ១:០០ រសៀល'],
        answer: 1,
        explanationKm: '晚上七点半 (wǎnshang qī diǎn bàn) = ពេលល្ងាចម៉ោង ៧:៣០! 一个小时 = ១ ម៉ោង។',
        example: '晚上七点半 = 7:30 PM។'
      }
    ]
  },
  {
    id: 'exam-zh-hsk2',
    lang: 'zh',
    title: 'ប្រឡងភាសាចិន HSK 2 — ប្រចាំថ្ងៃ & ការងារ',
    englishTitle: 'HSK 2 Elementary Test',
    level: 'HSK 2',
    category: 'mixed',
    durationMin: 12,
    description: 'តេស្តលំដាប់ពាក្យ 在+កន្លែង, អតីតកាល 了/没, ប្រៀបធៀប 比, កិរិយាស័ព្ទ 会/可以 និងការទិញអីវ៉ាន់។',
    questions: [
      {
        id: 'zh2-1',
        skill: 'grammar',
        prompt: 'ជ្រើសលំដាប់ពាក្យត្រឹមត្រូវសម្រាប់ «ពេលល្ងាចខ្ញុំរៀនចិននៅផ្ទះ»៖',
        options: [
          '我学习中文在家晚上。',
          '我晚上在家学习中文。',
          '在家我学习中文晚上。',
          '我学习晚上在家中文。'
        ],
        answer: 1,
        explanationKm: 'ច្បាប់មាសភាសាចិន៖ S (我) + ពេលវេលា (晚上) + ទីកន្លែង (在家) + កិរិយាស័ព្ទ (学习中文)។',
        example: '我晚上在家学习中文。'
      },
      {
        id: 'zh2-2',
        skill: 'grammar',
        prompt: '昨天我___去公司，因为我生病了。(ម្សិលមិញខ្ញុំមិនបានទៅក្រុមហ៊ុនទេ)',
        options: ['不', '没 (méi)', '没了', '不是'],
        answer: 1,
        explanationKm: 'បដិសេធសកម្មភាពក្នុងអតីតកាលប្រើ 没 + កិរិយាស័ព្ទ (គ្មាន 了) → 昨天我没去公司។',
        example: '昨天我没去上班。'
      },
      {
        id: 'zh2-3',
        skill: 'grammar',
        prompt: '今天___昨天冷多了。(ថ្ងៃនេះត្រជាក់ជាងម្សិលមិញច្រើនណាស់)',
        options: ['很', '比 (bǐ)', '跟', '在'],
        answer: 1,
        explanationKm: 'A + 比 + B + គុណនាម + 多了 ប្រើសម្រាប់ប្រៀបធៀប «A ...ជាង B ច្រើនណាស់»។',
        example: '我的中文比上个月好多了。'
      },
      {
        id: 'zh2-4',
        skill: 'vocabulary',
        prompt: 'តើឃ្លា «可以便宜一点吗？(Kěyǐ piányi yìdiǎn ma?)» ប្រើនៅពេលណា?',
        options: ['ពេលណែនាំឈ្មោះ', 'ពេលតថ្លៃទិញអីវ៉ាន់', 'ពេលសួរម៉ោង', 'ពេលសុំទោសមកយឺត'],
        answer: 1,
        explanationKm: '便宜 (piányi) = ថោក • 一点 = បន្តិច → «តើអាចចុះថ្លៃបន្តិចបានទេ?»។',
        example: '老板，可以便宜一点吗？'
      },
      {
        id: 'zh2-5',
        skill: 'grammar',
        prompt: '你去___中国吗？(តើអ្នកធ្លាប់ទៅប្រទេសចិនទេ?)',
        options: ['正在', '过 (guo)', '比', '很'],
        answer: 1,
        explanationKm: 'V + 过 (guo) ប្រើសម្រាប់បទពិសោធន៍ថា «ធ្លាប់ធ្វើអ្វីមួយ» → 你去过中国吗？',
        example: '我吃过北京烤鸭。'
      },
      {
        id: 'zh2-6',
        skill: 'usage',
        prompt: 'ពេលជនជាតិចិននិយាយលឿនពេក តើអ្នកគួរនិយាយថាម៉េច?',
        options: [
          '请说快一点。',
          '请说慢一点，可以吗？(Qǐng shuō màn yìdiǎn, kěyǐ ma?)',
          '我不要听。',
          '买单！'
        ],
        answer: 1,
        explanationKm: '慢 (màn) = យឺត • 一点 = បន្តិច → «សូមនិយាយយឺតបន្តិចបានទេ?»។',
        example: '不好意思，请说慢一点，可以吗？'
      }
    ]
  },
  {
    id: 'exam-zh-hsk3',
    lang: 'zh',
    title: 'ប្រឡងភាសាចិន HSK 3 — កម្រិតមធ្យម តាមទាន់មិត្ត',
    englishTitle: 'HSK 3 Intermediate Catch-Up',
    level: 'HSK 3',
    category: 'mixed',
    durationMin: 12,
    description: 'តេស្តពាក្យភ្ជាប់ 因为…所以…, 虽然…但是…, 如果…就… និងប្រយោគ 把 (bǎ) ក្នុងការងារ។',
    questions: [
      {
        id: 'zh3-1',
        skill: 'grammar',
        prompt: '___汉字有点难，___我非常喜欢学习。(បើទោះបីអក្សរចិនរាងពិបាក ប៉ុន្តែខ្ញុំចូលចិត្តរៀនណាស់)',
        options: ['因为 / 所以', '虽然 / 但是 (Suīrán / dànshì)', '如果 / 就', '除了 / 以外'],
        answer: 1,
        explanationKm: '虽然…但是… (បើទោះបីជា…ប៉ុន្តែ…) ប្រើភ្ជាប់គំនិតផ្ទុយគ្នា។',
        example: '虽然工作很忙，但是我每天坚持复习。'
      },
      {
        id: 'zh3-2',
        skill: 'grammar',
        prompt: '请___这份文件打印出来。(សូមព្រីនឯកសារនេះចេញមក)',
        options: ['比', '把 (bǎ)', '在', '跟'],
        answer: 1,
        explanationKm: 'រចនាសម្ព័ន្ធ 把៖ S + 把 + កម្មបទ (这份文件) + កិរិយាស័ព្ទ + លទ្ធផល (打印出来)។',
        example: '我已经把错题打印出来了。'
      },
      {
        id: 'zh3-3',
        skill: 'grammar',
        prompt: '如果每天坚持练习，你___能赶上他们。',
        options: ['就 (jiù)', '所以', '但是', '虽然'],
        answer: 0,
        explanationKm: '如果 (បើសិនជា) ត្រូវគូជាមួយ 就 (នោះ/នឹង) ហើយ 就 ដាក់ក្រោយប្រធាន (你就)។',
        example: '如果你有问题，就随时问我。'
      },
      {
        id: 'zh3-4',
        skill: 'vocabulary',
        prompt: 'តើពាក្យ «坚持 (jiānchí)» មានន័យដូចម្ដេច?',
        options: ['បោះបង់ចោល', 'តស៊ូ / ធ្វើជាប់លាប់មិនបោះបង់', 'ភ្លេច', 'មកយឺត'],
        answer: 1,
        explanationKm: '坚持 (jiānchí) = តស៊ូ / ព្យាយាមជាប់លាប់ (ពាក្យសំខាន់បំផុតក្នុង HSK 3!)។',
        example: '坚持就是胜利！(ភាពជាប់លាប់គឺជាជ័យជម្នះ!)'
      },
      {
        id: 'zh3-5',
        skill: 'reading',
        passage: '小王以前中文不好，但是他每天晚上坚持打卡复习三十分钟。半年以后，他把常用对话都记住了。',
        prompt: 'តើ小王 (Xiǎo Wáng) ធ្វើដូចម្ដេចទើបភាសាចិនគាត់រីកចម្រើន?',
        options: [
          'គាត់រៀនតែ ១ ថ្ងៃក្នុងមួយខែ',
          'គាត់ស្គេនវត្តមាន និងរំឭក ៣០ នាទីរាល់ល្ងាចជាប់លាប់',
          'គាត់មិនដែលរំឭកមេរៀនទេ',
          'គាត់ឈប់រៀនក្រោយ ២ ថ្ងៃ'
        ],
        answer: 1,
        explanationKm: '每天晚上坚持打卡复习三十分钟 = រៀងរាល់ល្ងាចតស៊ូស្គេនវត្តមានរំឭក ៣០ នាទី។',
        example: '半年以后 (bànnián yǐhòu) = កន្លះឆ្នាំក្រោយមក។'
      }
    ]
  },
  {
    id: 'exam-zh-listening',
    lang: 'zh',
    title: 'ប្រឡងស្តាប់សំឡេងចិន & ភីនអ៊ីន (Audio Test)',
    englishTitle: 'Mandarin Listening & Tones Lab',
    level: 'HSK 1–2',
    category: 'listening',
    durationMin: 8,
    description: 'ហាត់ស្តាប់សំឡេងចិន MP3 ផ្ទាល់ (ធម្មតា 1.0x ឬយឺត 0.7x) ដើម្បីចាប់សំឡេងទាំង ៤ និងប្រយោគប្រចាំថ្ងៃ។',
    questions: [
      {
        id: 'zhls-1',
        skill: 'listening',
        audioLang: 'zh',
        audioText: '我要一杯冰咖啡，少糖。',
        prompt: 'ស្តាប់សំឡេងចិន៖ តើអ្នកនិយាយកុម្ម៉ង់អ្វី?',
        options: ['តែក្ដៅ ២ កែវ', 'កាហ្វេទឹកកក ១ កែវ ផ្អែមតិច', 'ទឹកសុទ្ធ ១ ដប', 'បាយឆា ១ ចាន'],
        answer: 1,
        explanationKm: '我要一杯冰咖啡，少糖 (Wǒ yào yì bēi bīng kāfēi, shǎo táng) = ខ្ញុំយកកាហ្វេទឹកកក ១ កែវ ផ្អែមតិច។',
        example: '少糖 (shǎo táng) = ផ្អែមតិច។'
      },
      {
        id: 'zhls-2',
        skill: 'listening',
        audioLang: 'zh',
        audioText: '不好意思，请说慢一点，可以吗？',
        prompt: 'ស្តាប់សំឡេងចិន៖ តើអ្នកនិយាយសុំឱ្យធ្វើអ្វី?',
        options: ['សុំគិតលុយ', 'សុំឱ្យនិយាយយឺតបន្តិច', 'សុំចុះថ្លៃ', 'សុំទៅផ្ទះមុន'],
        answer: 1,
        explanationKm: '不好意思，请说慢一点，可以吗？(Bù hǎoyìsi, qǐng shuō màn yìdiǎn, kěyǐ ma?) = សុំទោស សូមនិយាយយឺតបន្តិចបានទេ?',
        example: '说慢一点 = និយាយយឺតបន្តិច។'
      },
      {
        id: 'zhls-3',
        skill: 'listening',
        audioLang: 'zh',
        audioText: '我每天晚上七点半在家学习中文。',
        prompt: 'ស្តាប់សំឡេងចិន៖ តើអ្នកនិយាយរៀនភាសាចិននៅម៉ោងប៉ុន្មាន និងនៅទីណា?',
        options: ['ម៉ោង ៧:៣០ ល្ងាច នៅផ្ទះ', 'ម៉ោង ៨:០០ ព្រឹក នៅក្រុមហ៊ុន', 'ម៉ោង ៦:៣០ ល្ងាច នៅហាងកាហ្វេ', 'ម៉ោង ៩:០០ យប់ នៅសាលា'],
        answer: 0,
        explanationKm: '晚上七点半 (៧:៣០ ល្ងាច) + 在家 (នៅផ្ទះ) + 学习中文 (រៀនចិន)។',
        example: '每天晚上七点半 = 7:30 PM រាល់ល្ងាច។'
      },
      {
        id: 'zhls-4',
        skill: 'listening',
        audioLang: 'zh',
        audioText: '加油！一步一步来，你一定能赶上！',
        prompt: 'ស្តាប់សំឡេងចិន៖ តើអត្ថន័យនៃប្រយោគនេះគឺជាអ្វី?',
        options: [
          'ថ្ងៃនេះខ្ញុំហត់ណាស់ ចង់គេង',
          'ស៊ូៗឡើង! ម្ដងមួយជំហានៗ អ្នកប្រាកដជាតាមទាន់!',
          'សុំទោស ខ្ញុំមកយឺតហើយ',
          'ថ្ងៃនេះខ្ញុំប៉ាវ!'
        ],
        answer: 1,
        explanationKm: '加油！一步一步来，你一定能赶上！(Jiāyóu! Yíbù yíbù lái, nǐ yídìng néng gǎnshàng!) = ស៊ូៗឡើង! ម្ដងមួយជំហានៗ អ្នកប្រាកដជាតាមទាន់!',
        example: '加油 (Jiāyóu) = ស៊ូៗឡើង!'
      }
    ]
  },
  ...CHINESE_ADVANCED_EXAMS
];
