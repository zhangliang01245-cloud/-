/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KnowledgePoint, Subject, Question, DailyContent, LearningRecord } from './types';

export const mockKnowledgePoints: KnowledgePoint[] = [
  // Root Node
  {
    id: 'kp_root',
    name: '公务员',
    description: '公务员考试全量知识体系，涵盖行测与申论。',
    subjectId: 'all',
    isLit: true,
    progress: 45,
    relatedQuestions: [],
    relatedPoints: [],
    level: 1,
  },
  // 判断推理 (Level 2)
  {
    id: 'kp_pd',
    name: '判断推理',
    description: '公务员考试核心板块，考查逻辑思维与分析能力。',
    subjectId: 's_pd',
    parentId: 'kp_root',
    isLit: true,
    progress: 65,
    relatedQuestions: [],
    relatedPoints: [],
    level: 2,
  },
  // 图形推理 (Level 3)
  {
    id: 'kp_tx',
    name: '图形推理',
    description: '通过观察图形的变化规律进行推理。',
    subjectId: 's_pd',
    parentId: 'kp_pd',
    isLit: true,
    progress: 80,
    relatedQuestions: [],
    relatedPoints: [],
    level: 3,
    frequency: '必考',
    difficulty: 4,
  },
  { id: 'kp_tx_wz', name: '位置类', description: '平移、旋转、翻转。', subjectId: 's_pd', parentId: 'kp_tx', isLit: true, progress: 100, level: 4, frequency: '常考', difficulty: 2 },
  { id: 'kp_tx_yx', name: '样式类', description: '遍历、运算。', subjectId: 's_pd', parentId: 'kp_tx', isLit: true, progress: 90, level: 4, frequency: '常考', difficulty: 3 },
  { id: 'kp_tx_sx', name: '属性类', description: '对称性、曲直性、封闭性。', subjectId: 's_pd', parentId: 'kp_tx', isLit: true, progress: 70, level: 4, frequency: '常考', difficulty: 3 },
  { id: 'kp_tx_sl', name: '数量类', description: '点、线、角、面、素。', subjectId: 's_pd', parentId: 'kp_tx', isLit: false, progress: 40, level: 4, frequency: '必考', difficulty: 5 },
  { id: 'kp_tx_gn', name: '功能元素', description: '点、箭头等特殊元素。', subjectId: 's_pd', parentId: 'kp_tx', isLit: false, progress: 20, level: 4, frequency: '偶尔考', difficulty: 4 },
  { id: 'kp_tx_gx', name: '图形间关系', description: '相离、相接、相交。', subjectId: 's_pd', parentId: 'kp_tx', isLit: false, progress: 0, level: 4, frequency: '偶尔考', difficulty: 3 },
  { id: 'kp_tx_kj', name: '空间重构', description: '六面体、相对面、相邻面。', subjectId: 's_pd', parentId: 'kp_tx', isLit: false, progress: 10, level: 4, frequency: '必考', difficulty: 5 },
  { id: 'kp_tx_lt', name: '立体图形', description: '三视图、截面图。', subjectId: 's_pd', parentId: 'kp_tx', isLit: false, progress: 0, level: 4, frequency: '常考', difficulty: 4 },
  { id: 'kp_tx_ph', name: '拼合类', description: '平面拼合、立体拼合。', subjectId: 's_pd', parentId: 'kp_tx', isLit: false, progress: 0, level: 4, frequency: '偶尔考', difficulty: 3 },

  // 定义判断 (Level 3)
  {
    id: 'kp_dy',
    name: '定义判断',
    description: '根据给定定义，判断选项是否符合。',
    subjectId: 's_pd',
    parentId: 'kp_pd',
    isLit: true,
    progress: 75,
    relatedQuestions: [],
    relatedPoints: [],
    level: 3,
    frequency: '必考',
    difficulty: 3,
  },
  { id: 'kp_dy_tz', name: '题型特征', description: '单定义、多定义。', subjectId: 's_pd', parentId: 'kp_dy', isLit: true, progress: 100, level: 4, frequency: '常考', difficulty: 2 },
  { id: 'kp_dy_yz', name: '解题原则', description: '关键词法、排除法。', subjectId: 's_pd', parentId: 'kp_dy', isLit: true, progress: 80, level: 4, frequency: '常考', difficulty: 2 },
  { id: 'kp_dy_ff', name: '解题方法', description: '主客体、目的、手段。', subjectId: 's_pd', parentId: 'kp_dy', isLit: true, progress: 60, level: 4, frequency: '必考', difficulty: 3 },
  { id: 'kp_dy_jq', name: '解题技巧', description: '拆词法、归纳法。', subjectId: 's_pd', parentId: 'kp_dy', isLit: false, progress: 30, level: 4, frequency: '常考', difficulty: 4 },

  // 类比推理 (Level 3)
  {
    id: 'kp_lb',
    name: '类比推理',
    description: '分析词项间的逻辑关系。',
    subjectId: 's_pd',
    parentId: 'kp_pd',
    isLit: true,
    progress: 90,
    relatedQuestions: [],
    relatedPoints: [],
    level: 3,
    frequency: '必考',
    difficulty: 2,
  },
  { id: 'kp_lb_wy', name: '概念外延关系', description: '全同、并列、交叉。', subjectId: 's_pd', parentId: 'kp_lb', isLit: true, progress: 100, level: 4, frequency: '常考', difficulty: 2 },
  { id: 'kp_lb_nn', name: '概念内涵关系', description: '对应关系、属性关系。', subjectId: 's_pd', parentId: 'kp_lb', isLit: true, progress: 95, level: 4, frequency: '必考', difficulty: 3 },
  { id: 'kp_lb_yy', name: '语义关系', description: '近义、反义、象征。', subjectId: 's_pd', parentId: 'kp_lb', isLit: true, progress: 85, level: 4, frequency: '常考', difficulty: 2 },
  { id: 'kp_lb_yf', name: '语法关系', description: '主谓、动宾、偏正。', subjectId: 's_pd', parentId: 'kp_lb', isLit: true, progress: 80, level: 4, frequency: '偶尔考', difficulty: 3 },

  // 逻辑判断 (Level 3)
  {
    id: 'kp_lj',
    name: '逻辑判断',
    description: '必然性推理与可能性推理。',
    subjectId: 's_pd',
    parentId: 'kp_pd',
    isLit: false,
    progress: 45,
    relatedQuestions: [],
    relatedPoints: [],
    level: 3,
    frequency: '必考',
    difficulty: 5,
  },
  { id: 'kp_lj_fy', name: '翻译推理', description: '如果...那么...，只有...才...。', subjectId: 's_pd', parentId: 'kp_lj', isLit: true, progress: 70, level: 4, frequency: '必考', difficulty: 4 },
  { id: 'kp_lj_zj', name: '真假话', description: '矛盾关系、反对关系。', subjectId: 's_pd', parentId: 'kp_lj', isLit: false, progress: 40, level: 4, frequency: '常考', difficulty: 4 },
  { id: 'kp_lj_pl', name: '排列组合', description: '代入排除、列表法。', subjectId: 's_pd', parentId: 'kp_lj', isLit: false, progress: 30, level: 4, frequency: '偶尔考', difficulty: 4 },
  { id: 'kp_lj_rc', name: '日常结论', description: '无法推出、可能推出。', subjectId: 's_pd', parentId: 'kp_lj', isLit: false, progress: 50, level: 4, frequency: '常考', difficulty: 3 },
  { id: 'kp_lj_jq', name: '加强削弱', description: '论点、论据、论证过程。', subjectId: 's_pd', parentId: 'kp_lj', isLit: false, progress: 20, level: 4, frequency: '必考', difficulty: 5 },
  { id: 'kp_lj_yy', name: '原因解释', description: '解释矛盾现象。', subjectId: 's_pd', parentId: 'kp_lj', isLit: false, progress: 60, level: 4, frequency: '常考', difficulty: 3 },

  // 其他板块 (Level 2)
  { id: 'kp_sz', name: '时政', description: '最新时事政治要点。', subjectId: 's_sz', parentId: 'kp_root', isLit: true, progress: 100, level: 2, frequency: '必考', difficulty: 3 },
  { id: 'kp_cs', name: '常识判断', description: '法律、历史、地理等。', subjectId: 's_cs', parentId: 'kp_root', isLit: false, progress: 20, level: 2, frequency: '必考', difficulty: 4 },
  { id: 'kp_yy', name: '言语理解与表达', description: '逻辑填空、片段阅读。', subjectId: 's_yy', parentId: 'kp_root', isLit: false, progress: 15, level: 2, frequency: '必考', difficulty: 4 },
  { id: 'kp_sl', name: '数量关系', description: '数学运算、工程问题。', subjectId: 's_sl', parentId: 'kp_root', isLit: false, progress: 10, level: 2, frequency: '必考', difficulty: 5 },
  { id: 'kp_zl', name: '资料分析', description: '增长率、比重、倍数。', subjectId: 's_zl', parentId: 'kp_root', isLit: false, progress: 5, level: 2, frequency: '必考', difficulty: 4 },
  { id: 'kp_sln', name: '申论', description: '归纳概括、综合分析。', subjectId: 's_sln', parentId: 'kp_root', isLit: false, progress: 0, level: 2, frequency: '必考', difficulty: 5 },
  
  // 更多言语细节 (Level 3)
  { id: 'kp_yy_lj', name: '逻辑填空', description: '考查成语、实词辨析。', subjectId: 's_yy', parentId: 'kp_yy', isLit: true, progress: 70, level: 3, frequency: '必考', difficulty: 4 },
  { id: 'kp_yy_pd', name: '片段阅读', description: '主旨概括、意图判断。', subjectId: 's_yy', parentId: 'kp_yy', isLit: true, progress: 60, level: 3, frequency: '必考', difficulty: 4 },
  { id: 'kp_yy_yj', name: '语句表达', description: '语句排序、语句填空。', subjectId: 's_yy', parentId: 'kp_yy', isLit: false, progress: 40, level: 3, frequency: '常考', difficulty: 3 },

  // 更多数量细节 (Level 3)
  { id: 'kp_sl_ys', name: '数学运算', description: '行程、工程、排列组合。', subjectId: 's_sl', parentId: 'kp_sl', isLit: false, progress: 30, level: 3, frequency: '必考', difficulty: 5 },
  { id: 'kp_sl_sz', name: '数字推理', description: '等差、等比、幂次数列。', subjectId: 's_sl', parentId: 'kp_sl', isLit: false, progress: 10, level: 3, frequency: '偶尔考', difficulty: 4 },
];

export const mockSubjects: Subject[] = [
  {
    id: 's_sz',
    name: '时政',
    structure: [{ id: 'st_sz', name: '年度时政', points: ['kp_sz'] }],
  },
  {
    id: 's_pd',
    name: '判断推理',
    structure: [
      { id: 'st_tx', name: '图形推理', points: ['kp_tx', 'kp_tx_wz', 'kp_tx_yx', 'kp_tx_sx', 'kp_tx_sl', 'kp_tx_gn', 'kp_tx_gx', 'kp_tx_kj', 'kp_tx_lt', 'kp_tx_ph'] },
      { id: 'st_dy', name: '定义判断', points: ['kp_dy', 'kp_dy_tz', 'kp_dy_yz', 'kp_dy_ff', 'kp_dy_jq'] },
      { id: 'st_lb', name: '类比推理', points: ['kp_lb', 'kp_lb_wy', 'kp_lb_nn', 'kp_lb_yy', 'kp_lb_yf'] },
      { id: 'st_lj', name: '逻辑判断', points: ['kp_lj', 'kp_lj_fy', 'kp_lj_zj', 'kp_lj_pl', 'kp_lj_rc', 'kp_lj_jq', 'kp_lj_yy'] },
    ],
  },
  {
    id: 's_cs',
    name: '常识判断',
    structure: [{ id: 'st_cs', name: '综合常识', points: ['kp_cs'] }],
  },
  {
    id: 's_yy',
    name: '言语理解与表达',
    structure: [{ id: 'st_yy', name: '言语核心', points: ['kp_yy'] }],
  },
  {
    id: 's_sl',
    name: '数量关系',
    structure: [{ id: 'st_sl', name: '数学运算', points: ['kp_sl'] }],
  },
  {
    id: 's_zl',
    name: '资料分析',
    structure: [{ id: 'st_zl', name: '资料核心', points: ['kp_zl'] }],
  },
  {
    id: 's_sln',
    name: '申论',
    structure: [{ id: 'st_sln', name: '申论写作', points: ['kp_sln'] }],
  },
];

export const mockQuestions: Question[] = [
  {
    id: 'q1',
    type: 'written',
    content: '下列图形中，属于位置类平移变换的是？',
    options: ['图形A沿对角线移动', '图形B中心对称', '图形C轴对称', '图形D放大缩小'],
    answer: '图形A沿对角线移动',
    explanation: '位置类平移是指图形在平面内沿直线方向移动。',
    difficulty: 'easy',
    tags: ['图形推理', '位置类'],
  },
  {
    id: 'q3',
    type: 'written',
    content: '在定义判断中，如果题干要求选出“不符合”该定义的选项，通常采用什么方法最有效？',
    options: ['寻找核心客体', '排除法', '代入法', '找关键词并对比差异'],
    answer: '找关键词并对比差异',
    explanation: '对于选非题，最有效的方法是提取定义的多个关键词，逐一与选项比对，找出明显违背某一关键词的选项。',
    difficulty: 'medium',
    tags: ['定义判断', '解题技巧'],
  },
  {
    id: 'q4',
    type: 'written',
    content: '类比推理中，“医生：医院：治病”属于哪种逻辑关系？',
    options: ['主谓宾关系', '职业：工作场所：工作内容', '整体与部分', '必然属性'],
    answer: '职业：工作场所：工作内容',
    explanation: '医生是职业，医院是其工作场所，治病是其主要工作内容，属于典型的职业对应关系。',
    difficulty: 'easy',
    tags: ['类比推理', '对应关系'],
  },
  {
    id: 'q2',
    type: 'interview',
    content: '请谈谈你对“新质生产力”的理解。',
    answer: '新质生产力是创新起主导作用，摆脱传统经济增长方式、生产力发展路径，具有高科技、高效能、高质量特征...',
    explanation: '结合时政热点，从定义、特征、意义三个维度回答。',
    difficulty: 'hard',
    tags: ['时政', '面试'],
  },
  {
    id: 'q5',
    type: 'interview',
    content: '在日常工作中，如果领导交办了一项你从未接触过的任务，且时间紧迫，你会怎么处理？',
    answer: '首先，保持冷静，不推诿。其次，迅速梳理任务目标，查阅相关资料或请教有经验的同事。第三，制定初步计划并向领导汇报思路，确保方向正确。最后，加班加点推进，并在过程中及时反馈进度。',
    explanation: '考查应急应变能力、学习能力和沟通协调能力。回答需体现出责任心和解决问题的条理性。',
    difficulty: 'medium',
    tags: ['面试', '应急应变'],
  },
  {
    id: 'q6',
    type: 'interview',
    content: '有人说“细节决定成败”，也有人说“成大事者不拘小节”，你怎么看？',
    answer: '这两句话并不矛盾，而是适用于不同的情境。在执行具体任务、把控质量时，必须注重细节，因为千里之堤毁于蚁穴；而在制定宏观战略、把握大方向时，则需要有全局观，不能被细枝末节牵绊。作为公职人员，既要有统筹全局的视野，又要有精益求精的务实精神。',
    explanation: '考查综合分析能力和辩证思维。需要能够全面看待问题，并结合公职人员的实际工作进行升华。',
    difficulty: 'hard',
    tags: ['面试', '综合分析'],
  },
  {
    id: 'ex1',
    type: 'written',
    content: '【例题】某单位有50人，其中男同志30人，女同志20人。现要从中选出5人参加会议，要求至少有1名女同志，共有多少种选法？',
    options: ['C(50,5) - C(30,5)', 'C(50,5) - C(20,5)', 'C(30,4) * C(20,1)', 'C(30,1) * C(20,4)'],
    answer: 'C(50,5) - C(30,5)',
    explanation: '至少有1名女同志的反面是全是男同志。总选法减去全是男同志的选法即可。',
    difficulty: 'medium',
    tags: ['数量关系', '排列组合'],
  },
  {
    id: 'an1',
    type: 'written',
    content: '【举一反三】某班有40名学生，其中喜欢足球的有25人，喜欢篮球的有20人，两项都喜欢的有10人。问两项都不喜欢的有多少人？',
    options: ['5', '10', '15', '20'],
    answer: '5',
    explanation: '喜欢足球或篮球的人数 = 25 + 20 - 10 = 35人。两项都不喜欢的人数 = 40 - 35 = 5人。',
    difficulty: 'medium',
    tags: ['数量关系', '容斥原理'],
  },
  {
    id: 'mock1',
    type: 'mock',
    content: '【模拟题】2024年中央一号文件强调，要学习运用“千万工程”经验，有力有效推进乡村全面振兴。下列关于“千万工程”的说法错误的是？',
    options: ['起源于浙江', '全称是“千村示范、万村整治”工程', '核心在于改善农村人居环境', '目标是实现城乡完全等同'],
    answer: '目标是实现城乡完全等同',
    explanation: '“千万工程”的目标是建设和美乡村，缩小城乡差距，而非完全等同。',
    difficulty: 'medium',
    tags: ['时政', '乡村振兴'],
  }
];

export const mockDailyContents: DailyContent[] = [
  {
    id: 'd1',
    title: '【时政】2024年政府工作报告要点深度解读',
    source: '人民网',
    content: `2024年政府工作报告全面总结了过去一年的成就，并对新一年的工作进行了系统部署。报告指出，过去一年，面对复杂严峻的国际环境和艰巨繁重的国内改革发展稳定任务，以习近平同志为核心的党中央团结带领全党全国各族人民，顶住外部压力、克服内部困难，付出艰苦努力，全年经济社会发展主要目标任务圆满完成，高质量发展扎实推进，社会大局保持稳定，全面建设社会主义现代化国家迈出坚实步伐。

今年发展主要预期目标是：国内生产总值增长5%左右；城镇新增就业1200万人以上，城镇调查失业率5.5%左右；居民消费价格涨幅3%左右；居民收入增长与经济增长同步；国际收支保持基本平衡；粮食产量1.3万亿斤以上；单位国内生产总值能耗降低2.5%左右，生态环境质量持续改善。

实现今年预期目标，必须坚持稳中求进、以进促稳、先立后破。稳是大局和基础，进是方向和动力。我们要多出有利于稳预期、稳增长、稳就业的政策，审慎出台收缩性抑制性举措，清理废止有碍高质量发展的政策规定。

重点工作任务包括：
一、大力推进现代化产业体系建设，加快发展新质生产力。充分发挥创新主导作用，以科技创新推动产业创新，加快推进新型工业化，提高全要素生产率，不断塑造发展新动能新优势。
二、深入实施科教兴国战略，强化高质量发展基础支撑。坚持教育优先发展、科技自立自强、人才引领驱动，一体推进教育科技人才事业发展。
三、着力扩大国内需求，推动经济实现良性循环。把实施扩大内需战略同深化供给侧结构性改革有机结合起来，更好统筹消费和投资，增强对经济增长的拉动作用。
四、坚定不移深化改革，增强发展内生动力。推进重点领域和关键环节改革，加快建设全国统一大市场，完善产权保护、市场准入、公平竞争、社会信用等市场经济基础制度。
五、扩大高水平对外开放，促进互利共赢。主动对接高标准国际经贸规则，稳步扩大制度型开放，巩固外贸外资基本盘，培育国际经济合作和竞争新优势。

【深度解析】
从宏观经济角度看，5%左右的增速目标既考虑了促进就业增收、防范化解风险等需要，也同“十四五”规划目标和基本实现现代化的目标相衔接，也考虑了经济增长潜力。这一目标的设定，向市场传递了积极的信号，有助于增强信心、稳定预期。

在产业发展方面，新质生产力的提出具有里程碑意义。它强调的是全要素生产率的大幅提升，核心在于创新。这要求我们不仅要关注传统产业的改造升级，更要前瞻性布局战略性新兴产业和未来产业。通过数字化、智能化、绿色化转型，构建起更具竞争力的现代化产业体系。

科教兴国战略的深入实施，则是为高质量发展提供源头活水。教育、科技、人才是支撑现代化建设的基础性、战略性支撑。通过深化教育评价改革、完善科技创新体系、优化人才培养机制，可以有效解决“卡脖子”问题，提升国家核心竞争力。

扩大内需方面，报告强调了消费和投资的协同发力。消费是经济增长的主引擎，而有效投资则是稳增长的关键。通过激发民间投资活力、推进大规模设备更新和消费品以旧换新，可以形成需求牵引供给、供给创造需求的更高水平动态平衡。

深化改革开放则是发展的根本动力。通过建设全国统一大市场，打破地方保护和市场分割，可以降低制度性交易成本，释放市场活力。同时，高水平对外开放将使中国市场成为世界的大市场、共享的大市场，为全球经济复苏注入动力。

综上所述，2024年政府工作报告是一份求真务实、振奋人心的行动纲领。它不仅指明了前进的方向，更给出了具体的路径和措施。只要我们坚定信心、真抓实干，就一定能圆满完成全年目标任务。`,
    date: '2024-03-11',
    status: 'published',
    matchedQuestions: ['q2', 'q5', 'q6'],
    isRead: false,
    isCompleted: false,
    category: 'daily',
    type: 'current_affairs',
    summary: '深度解读2024年政府工作报告，关注5%增长目标、新质生产力及高质量发展路径。',
    coreElements: [
      '国内生产总值（GDP）增长5%左右',
      '城镇新增就业1200万人以上',
      '加快发展新质生产力（全要素生产率提升）',
      '实施科教兴国战略（教育、科技、人才一体化）',
      '扩大国内需求（消费与投资协同）',
      '深化改革开放（全国统一大市场）'
    ],
    expertInterpretation: '权威专家指出，2024年政府工作报告释放了强烈的稳增长、促转型信号。重点在于通过科技创新引领现代化产业体系建设，特别是“新质生产力”的提出，标志着我国经济增长动力正在从要素驱动转向创新驱动。从“量”的增长转向“质”的提升，是实现高质量发展的必然选择。同时，报告中关于民生保障、生态文明建设的部署，体现了以人民为中心的发展思想。建议考生重点关注新质生产力的内涵、科教兴国的战略意义以及扩大内需的具体举措。',
    displayFormats: { text: true, audio: true, video: true },
    frequency: '必考',
    difficulty: 5,
    exampleQuestions: ['ex1'],
    analogyQuestions: ['an1'],
    mockQuestions: ['mock1'],
  },
  {
    id: 'd2',
    title: '【知识】图形推理之位置类规律全解析',
    source: '智学系统',
    content: `图形推理是公考行测中的重难点，而位置类规律则是其中最基础也最常考的考点之一。位置类规律主要研究图形在平面内的移动、旋转和翻转。

一、平移
平移是指图形在平面内沿直线方向移动。在题目中，平移通常表现为某个小元素在九宫格或路径图中按一定步长移动。
1. 方向：上下、左右、对角线、顺逆时针。
2. 步长：恒定步长（每次移动1格）、递增步长（每次移动1、2、3格）。

二、旋转
旋转是指图形绕某一点按一定方向转动一定的角度。
1. 方向：顺时针、逆时针。
2. 角度：45°、90°、180°等。

三、翻转
翻转是指图形绕某一条直线（对称轴）进行180°的转动，类似于照镜子。
1. 方式：左右翻转（沿竖直轴）、上下翻转（沿水平轴）。

解题技巧：
观察图形组成元素是否完全相同。如果组成元素完全相同，只是位置发生了变化，那么优先考虑位置类规律。在分析时，可以采用“描点法”或“标号法”，追踪某个特定元素的移动轨迹，从而快速锁定规律。`,
    date: '2024-03-11',
    status: 'published',
    matchedQuestions: ['q1'],
    isRead: true,
    isCompleted: false,
    category: 'daily',
    type: 'knowledge',
    summary: '系统掌握位置类图形的变化特征与解题技巧。',
    coreElements: [
      '平移：方向与步长',
      '旋转：顺逆时针与角度',
      '翻转：上下与左右',
      '解题技巧：元素组成相同看位置'
    ],
    expertInterpretation: '资深公考讲师建议，位置类题目虽然基础，但变化多端。考生在练习时应重点培养空间想象能力，学会从动态的角度观察图形。特别是平移与旋转的结合考察，往往是区分度所在。建议通过大量刷题，形成对常见角度和步长的敏感度。',
    displayFormats: { text: true, audio: true, video: false },
    frequency: '常考',
    difficulty: 3,
    exampleQuestions: ['ex1'],
    analogyQuestions: ['an1'],
    mockQuestions: ['mock1'],
  },
  {
    id: 'd3',
    title: '【时政】新质生产力：引领高质量发展新引擎',
    source: '新华社',
    content: '新质生产力是代表先进生产力演进方向的新形态...',
    date: '2024-03-11',
    status: 'published',
    matchedQuestions: ['q2'],
    isRead: false,
    isCompleted: false,
    category: 'daily',
    type: 'current_affairs',
    summary: '理解新质生产力的内涵。',
  },
  {
    id: 'd4',
    title: '【知识】类比推理之语义关系详解',
    source: '智学系统',
    content: '语义关系包括近义词、反义词、象征义等。例如：老师：园丁（象征）...',
    date: '2024-03-11',
    status: 'published',
    matchedQuestions: [],
    isRead: false,
    isCompleted: false,
    category: 'daily',
    type: 'knowledge',
    summary: '掌握词项间的语义逻辑。',
  },
  {
    id: 'w1',
    title: '【周汇总】2024年3月第二周时政要点回顾',
    source: '智学系统',
    content: '本周核心关注：政府工作报告、新质生产力、人工智能+行动。政府工作报告中提到的5%增长目标是本周讨论的热点，同时新质生产力的内涵也被进一步解读。',
    date: '2024-03-10',
    status: 'published',
    matchedQuestions: ['q2'],
    isRead: true,
    isCompleted: true,
    category: 'weekly',
    type: 'current_affairs',
    summary: '本周时政热点全景回顾，涵盖GDP增长目标与新质生产力。',
  },
  {
    id: 'm1',
    title: '【月提炼】2024年2月核心知识体系精炼',
    source: '智学系统',
    content: '2月份重点攻克：判断推理全板块、言语理解核心技巧。通过对判断推理中图形推理、定义判断、类比推理和逻辑判断的系统复习，学员的逻辑思维能力有了显著提升。',
    date: '2024-02-29',
    status: 'published',
    matchedQuestions: ['q1', 'q3'],
    isRead: true,
    isCompleted: true,
    category: 'monthly',
    type: 'knowledge',
    summary: '月度知识点掌握情况深度提炼，重点在于判断推理板块。',
  },
];

export const mockLearningRecords: LearningRecord[] = [
  {
    userId: 'u1',
    date: '2024-03-11',
    duration: 60,
    pointsGained: 150,
    accuracy: 88,
    wrongQuestions: [],
  },
];
