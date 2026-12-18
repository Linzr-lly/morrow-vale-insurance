/**
 * 中文内容源。结构与 content.ts 完全一致。
 * 表单选项的 value 保持英文稳定标识，仅 label 翻译，切换语言不破坏已填答案。
 */
import type { Option } from './content';
import { brand, contact, images } from './content';

const opt = (...pairs: [string, string][]): Option[] => pairs.map(([value, label]) => ({ value, label }));

export const brandZh = {
  name: 'Morrow & Vale 保险',
  slug: brand.slug,
  audience: '房主、驾驶者与成长中的家庭',
  serviceArea: 'Alder Grove 及西侧社区',
  promise: '清晰的选择。一个真正站在你这边的顾问。',
  descriptor: '独立保险代理机构',
} as const;

export const contactZh = {
  address: 'Alder Grove 大道 418 号 6 室',
  phoneDisplay: '(503) 555-0148',
  phoneHref: contact.phoneHref,
  email: contact.email,
  hours: [
    { label: '周一至周五', value: '8:30–18:00' },
    { label: '周六', value: '9:00–13:00' },
  ],
} as const;

export const creditZh = {
  label: '模板来自 VibeFather',
  href: 'https://vibefather.ai/t/insurance-agency-quote-website',
  enabled: true,
} as const;

export const nav = {
  utility: `为${brandZh.audience}提供独立建议 · ${brandZh.serviceArea}`,
  utilityAux: '周一至周五 8:30–18 · 周六 9–13',
  links: [
    { label: '保障方案', href: './index.html#coverage' },
    { label: '服务流程', href: './index.html#process' },
    { label: '顾问团队', href: './index.html#agents' },
    { label: '理赔帮助', href: './claims.html' },
  ],
  cta: { label: '开始咨询', href: './quote.html' },
  menuLabel: '菜单',
  closeLabel: '关闭菜单',
} as const;

export const imagesZh = {
  hero: { ...images.hero, alt: '柔和晨光中温馨的绿色房屋与庭院' },
  advisor: { ...images.advisor, alt: '虚构顾问在木桌旁与客户轻松交谈' },
  claims: { ...images.claims, alt: '虚构的成年人双手在厨房桌前整理空白文件与笔记' },
  agents: {
    mara: { ...images.agents.mara, alt: '虚构顾问 Mara Ellison 坐在阳光充足的办公桌前' },
    theo: { ...images.agents.theo, alt: '虚构顾问 Theo Bennett 站在明亮的办公室窗边' },
    elena: { ...images.agents.elena, alt: '虚构顾问 Elena Ruiz 坐在布置绿植的温暖办公室里' },
  },
} as const;

export const pageTitlesZh = {
  home: 'Morrow & Vale 保险 — Alder Grove 独立保险顾问',
  quote: '生成咨询摘要 — Morrow & Vale 保险',
  claims: '理赔帮助 — Morrow & Vale 保险',
} as const;

export const footer = {
  disclaimer: '本页面仅提供一般信息。此静态演示不构成任何承保或保障承诺，咨询摘要也不会被发送。',
  navTitle: '浏览',
  contactTitle: '联系方式',
  links: [
    { label: '首页', href: './index.html' },
    { label: '咨询摘要', href: './quote.html' },
    { label: '理赔帮助', href: './claims.html' },
  ],
} as const;

/* HOME */

export const heroSection = {
  eyebrow: '独立 · 本地 · 站在你这边',
  heading: brandZh.promise,
  intro: `${brandZh.name}帮助${brandZh.serviceArea}的${brandZh.audience}在做决定之前，读懂房屋、汽车与人寿保障。带着问题来，带着更清晰的下一步走。`,
  primaryCta: { label: '开始我的咨询', href: './quote.html' },
  secondaryCta: { label: '认识顾问', href: './index.html#agents' },
  facts: ['房屋、汽车与人寿', '独立客观的建议', '没有压力的沟通'],
  quickStart: {
    title: '你想保障什么？',
    options: [
      { title: '房屋', subtitle: '住宅、公寓或租房', href: './quote.html?type=home', icon: 'house' },
      { title: '汽车', subtitle: '车辆与日常出行', href: './quote.html?type=auto', icon: 'car' },
      { title: '人寿', subtitle: '家人与未来规划', href: './quote.html?type=life', icon: 'heart' },
    ],
  },
} as const;

export const coverageSection = {
  id: 'coverage',
  eyebrow: '用大白话讲保障',
  heading: '从你想保障的东西开始。',
  intro: '交流之前你不需要懂那些术语。选一个起点，我们来把问题梳理清楚。',
  cards: [
    {
      icon: 'house' as const,
      eyebrow: '房屋与租客',
      title: '一个可以回来的地方',
      body: '无论你拥有住宅、公寓还是租房，都可以了解房屋结构、个人物品与责任保障的方案。',
      tags: ['房屋与物品', '个人责任', '无法居住的损失'],
      cta: { label: '开始房屋咨询', href: './quote.html?type=home' },
    },
    {
      icon: 'car' as const,
      eyebrow: '汽车',
      title: '为每一天的路程',
      body: '围绕你的实际驾驶方式，了解责任险、碰撞险、综合险与可选保障。',
      tags: ['责任保障', '碰撞与综合险', '道路救援选项'],
      cta: { label: '开始汽车咨询', href: './quote.html?type=auto' },
    },
    {
      icon: 'heart' as const,
      eyebrow: '定期人寿',
      title: '给所爱的人多一份确定',
      body: '探讨收入支持、房贷目标、育儿与身后费用，不做一刀切的建议。',
      tags: ['收入目标', '保障期限', '受益人规划'],
      cta: { label: '开始人寿咨询', href: './quote.html?type=life' },
    },
  ],
  note: '保障范围与定义因保单和承保公司而异。以下概述仅为一般信息，不构成保障承诺。',
} as const;

export const processSection = {
  id: 'process',
  eyebrow: '服务流程',
  heading: '先交流，再谈方案。',
  intro: '独立顾问帮你理清决策思路；而承保公司仍负责资格、定价与保障范围的最终判定。',
  imageCaption: '欢迎提问，细则讲清楚。',
  steps: [
    { number: '01', title: '说说你在意什么', body: '分享你关心的房屋、用车或家庭目标。用示例信息填写咨询指南大约只需两分钟。' },
    { number: '02', title: '看清取舍', body: '在真实的代理机构沟通中，顾问会解释保额、免赔额、除外责任，以及该向每家承保公司问什么。' },
    { number: '03', title: '决定下一步', body: '带上摘要去沟通、追问细节，或者慢慢想。现场没有任何必须决定的压力。' },
  ],
  cta: { label: '生成我的咨询摘要', href: './quote.html' },
} as const;

export interface AgentProfile {
  id: 'mara' | 'theo' | 'elena';
  name: string;
  specialty: string;
  bio: string;
  languages: string;
  image: { src: string; alt: string; position: string };
  ctaLabel: string;
}

export const agentsSection = {
  id: 'agents',
  eyebrow: '可以交谈的人',
  heading: '不同的问题，熟悉的面孔。',
  intro: '三个虚构的顾问档案，展示代理机构如何让专业方向与沟通风格一目了然。',
  note: '演示档案配虚构肖像；正式发布时请替换为贵机构真实员工信息与经核实的资质。',
  agents: [
    { id: 'mara' as const, name: 'Mara Ellison', specialty: '住宅与财产顾问', bio: '把房屋保额上限和免赔额转化为贴合真实预算的并排选项。', languages: '英语、西班牙语', image: images.agents.mara, ctaLabel: '咨询 Mara' },
    { id: 'theo' as const, name: 'Theo Bennett', specialty: '汽车与出行顾问', bio: '不用术语，帮日常驾驶者比较使用情况、里程、免赔额与可选保障。', languages: '英语、韩语', image: images.agents.theo, ctaLabel: '咨询 Theo' },
    { id: 'elena' as const, name: 'Elena Ruiz', specialty: '人寿与家庭规划', bio: '在家庭变化的季节，让保险期限与保障目标更容易开口讨论。', languages: '英语、西班牙语', image: images.agents.elena, ctaLabel: '咨询 Elena' },
  ] satisfies AgentProfile[],
} as const;

export const storiesSection = {
  eyebrow: '示例客户故事',
  heading: '好的建议，听起来是这样的',
  intro: '以下为独立顾问可能展开的对话示例。',
  note: '为本演示撰写的选择性评价；正式发布代理机构网站前，请替换为经过核实的客户反馈。',
  reviews: [
    { quote: 'Mara 在便签上画出两种免赔额，展示各自会如何影响我们的月度预算。我们终于理解了选择本身，而不是只挑便宜的那个。', name: 'Nina 与 Paul R.', context: '首次购房者' },
    { quote: '一次轻微剐蹭后，Theo 给了我一份清单，还帮我从保单里找到了理赔电话。我知道接下来该做什么了。', name: 'Celeste M.', context: '每日通勤者' },
    { quote: '我们本来想聊人寿保险，离开时带着的问题都贴合我们新的育儿预算。没有压力，只是一次清楚的交流。', name: 'Jordan 与 Sam T.', context: '新手父母' },
  ],
} as const;

export const claimsPreview = {
  eyebrow: '当事情出错时',
  heading: '从一份平静的清单开始',
  body: '先确保安全，记录发生了什么，找到保单，并联系负责理赔的承保公司。我们的一般指南帮你整理接下来几步，但不替代承保公司的指示。',
  steps: [
    { number: '01', title: '确保安全' },
    { number: '02', title: '记录现场' },
    { number: '03', title: '找到保单' },
    { number: '04', title: '报案并提问' },
  ],
  cta: { label: '打开理赔指南', href: './claims.html' },
  urgent: '如有人处于即时危险，请先联系当地急救服务。本演示不提供实时理赔支持。',
} as const;

/* QUOTE */

export const quotePage = {
  eyebrow: '咨询准备 · 大约两分钟',
  heading: '几个细节，一份清楚的摘要',
  intro: `选择保障路径并回答几个简短问题，为与${brandZh.name}的交流做好准备。请仅使用示例信息。这个纯浏览器演示不计算保费、不核查资格、不构成承保，也不会发送请求。`,
  privacyBar: '你的答案会留在本页，直到你主动选择提交。默认不发送任何内容，也不收集个人联系方式。',
  noticeCard: { label: '不是保险报价', body: '一次真实对话前的准备工具' },
  workspaceHeading: '生成咨询摘要',
  steps: [
    { index: 1, label: '保障类型' },
    { index: 2, label: '具体情况' },
    { index: 3, label: '核对' },
  ],
  reassurance: {
    selectedAgentLabel: '首选顾问',
    noPreference: '无偏好',
    title: '关于这个工具',
    doesTitle: '它能做什么',
    does: '帮你整理答案，为与独立顾问的真实交流做好准备。',
    doesNotTitle: '它不能做什么',
    doesNot: '它不计算保费、不核查资格、不构成承保，也不会发送请求。',
    note: '没有任何内容被提交。你的答案只存在于本页。',
  },
  fields: {
    coverageType: { label: '保障类型', options: opt(['Home', '房屋'], ['Auto', '汽车'], ['Life', '人寿']), help: '' },
    zip: { label: '邮编或邮政编码', help: '本演示请使用虚构邮编', placeholder: '例如 97201' },
    currentCoverage: { label: '当前保障情况', options: opt(['Yes', '有'], ['No', '没有'], ['Not sure', '不确定']) },
    preferredAgent: { label: '首选顾问' },
    priority: { label: '眼下最重要的是什么？', options: opt(['Lower monthly cost', '更低的月度成本'], ['Balanced cost and protection', '成本与保障平衡'], ['Broader protection', '更全面的保障'], ['Not sure', '不确定']) },
    home: {
      propertyType: { label: '房产类型', options: opt(['Single-family home', '独立住宅'], ['Condo', '公寓'], ['Rental unit', '出租单元']) },
      relationship: { label: '与房屋的关系', options: opt(['Own', '自有'], ['Rent', '租赁']) },
      yearBuilt: { label: '建造年份', options: opt(['Before 1970', '1970 年以前'], ['1970–1999', '1970–1999 年'], ['2000–2014', '2000–2014 年'], ['2015 or newer', '2015 年或之后']) },
    },
    auto: {
      ownership: { label: '车辆所有权', options: opt(['Own outright', '全款拥有'], ['Financed', '贷款中'], ['Leased', '租赁']) },
      usage: { label: '主要用途', options: opt(['Commuting', '通勤'], ['Personal errands', '日常个人出行'], ['Mixed personal and business', '个人与商务混用']) },
      mileage: { label: '年行驶里程', options: opt(['Under 5,000', '5,000 公里以下'], ['5,000–12,000', '5,000–12,000 公里'], ['12,001–20,000', '12,001–20,000 公里'], ['Over 20,000', '20,000 公里以上']) },
      drivers: { label: '持照驾驶员', options: opt(['1', '1 人'], ['2', '2 人'], ['3 or more', '3 人或以上']) },
    },
    life: {
      goal: { label: '保障目标', options: opt(['Income support', '收入支持'], ['Mortgage or housing', '房贷或住房'], ['Childcare or education', '育儿或教育'], ['Final expenses', '身后费用'], ['Not sure', '不确定']) },
      amount: { label: '保障金额', options: opt(['$100,000–$250,000', '10 万–25 万美元'], ['$250,001–$500,000', '25 万–50 万美元'], ['$500,001–$1,000,000', '50 万–100 万美元'], ['Over $1,000,000', '100 万美元以上'], ['Not sure', '不确定']) },
      age: { label: '年龄区间', options: opt(['18–29', '18–29 岁'], ['30–39', '30–39 岁'], ['40–49', '40–49 岁'], ['50–59', '50–59 岁'], ['60 or older', '60 岁或以上']) },
      term: { label: '期望期限', options: opt(['10 years', '10 年'], ['20 years', '20 年'], ['30 years', '30 年'], ['Not sure', '不确定']) },
    },
    nextStep: { label: '期望的下一步', options: opt(['Phone conversation', '电话沟通'], ['Email conversation', '邮件沟通']) },
    bestTime: { label: '方便的时间', options: opt(['Morning', '上午'], ['Afternoon', '下午'], ['Evening', '晚上']) },
  },
  review: { editLabel: '修改' },
  actions: { continue: '继续', back: '返回', create: '生成摘要' },
  errors: { summaryTitle: '请检查标红的字段。', required: '此项为必填。', chooseOne: '请选择一个选项。' },
  complete: {
    eyebrow: '摘要已就绪 · 未发送任何内容',
    heading: '你的对话准备清单已生成',
    disclosure: `本摘要不是保险报价，也不构成承保约束。你的答案会留在本页，直到你主动选择提交。如需了解真实方案，请直接联系${brandZh.name}。`,
    submit: {
      title: '要发给代理机构吗？',
      body: '可选。提交后摘要会存入代理机构收件箱，但它仍不是报价、投保申请或保障请求。我们不会收集姓名或联系方式。',
      button: '提交摘要',
      submitting: '提交中…',
      success: '已收到',
      successBody: '摘要已保存，编号：',
      errorPrefix: '提交失败',
      editAfterSend: '你仍可在下方修改或复制摘要。',
    },
    copy: '复制摘要',
    copied: '摘要已复制',
    print: '打印摘要',
    edit: '修改答案',
    reset: '重新开始',
    resetConfirm: '清除所有答案并重新开始？当前摘要将丢失。',
  },
  labels: {
    coveragePath: '保障路径',
    zip: '邮编 / 邮政编码',
    currentCoverage: '当前保障情况',
    preferredAgent: '首选顾问',
    nextStep: '期望的下一步',
    bestTime: '方便的时间',
    stepOf: (step: number) => `第 ${step} 步，共 3 步`,
    step1: '选择你的起点',
    step2: '再补充一些细节',
    step3: '核对你的答案',
    progress: (step: number) => `第 ${step} 步，共 3 步`,
    percentComplete: '已完成',
    about: '关于这个工具',
  },
} as const;

/* CLAIMS */

export const claimsPage = {
  eyebrow: '理赔帮助 · 一般指引',
  heading: '面对压力时刻的一份平静清单',
  intro: `先确保安全，再整理承保公司可能需要的信息。${brandZh.name}可以帮你理解流程，但理赔指示与保障判定由承保你保单的公司提供。`,
  primaryCta: { label: '从第一步开始', href: './claims.html#first-steps' },
  secondaryCta: { label: '致电示例代理机构', href: contact.phoneHref },
  urgent: '如有人受伤或处于危险，请先联系当地急救服务，再考虑文件事宜。',
  firstSteps: {
    id: 'first-steps',
    eyebrow: '最初几步',
    heading: '一次只做一件事',
    note: '具体要求因保单、承保公司和地区而异。本清单仅为一般信息，不构成法律或保障建议。',
    cards: [
      { number: '01', title: '确保所有人安全', body: '如可能，转移到安全地点，必要时联系急救服务。' },
      { number: '02', title: '仅在安全时防止损失扩大', body: '遵循急救指引和承保公司的指示。不要为了保护财产而冒险。' },
      { number: '03', title: '记录发生了什么', body: '在安全时拍照、写下记得的细节，并保留相关姓名与票据。避免猜测或承认责任。' },
      { number: '04', title: '找到保单并报案', body: '找到保单声明页与理赔联系方式，及时通知承保公司，并询问下一步需要什么。' },
    ],
  },
  documents: {
    eyebrow: '一个起点',
    heading: '准备适用于你的材料',
    intro: '使用标签页查看一般文件清单。承保公司可能要求更多、更少或不同的材料。',
    keepNote: '除非承保公司另有要求，请保留原件，并自行留存复印件。',
    checklistLabel: '清单',
    tabs: [
      { id: 'home' as const, label: '房屋', items: ['保单声明页', '损失现场的照片或视频', '简明的受损物品清单', '维修或清理估价单', '紧急处理或临时费用的票据'] },
      { id: 'auto' as const, label: '汽车', items: ['驾驶员与车辆信息', '如有，对方及证人信息', '车辆与现场照片', '如适用，警方报告信息', '维修估价单与拖车票据'] },
      { id: 'life' as const, label: '人寿', items: ['保单号与承保公司联系方式', '官方死亡证明', '索赔人身份证明', '承保公司理赔表格', '承保公司要求的受益人信息'] },
    ],
  },
  process: {
    eyebrow: '接下来通常会怎样',
    heading: '一个你可以追问的流程',
    stages: [
      { number: '01', title: '报案', body: '向承保公司说明事故的基本情况。' },
      { number: '02', title: '审核', body: '承保公司启动流程并要求提供信息。' },
      { number: '03', title: '评估', body: '视情况评估损失、文件与保单条款。' },
      { number: '04', title: '结案', body: '承保公司说明其决定及后续步骤。' },
    ],
    note: '时限与要求各不相同；此处不显示预计天数，也不承诺任何结果。',
    faqs: [
      { q: '我应该报案吗？', a: '如果不确定，请联系承保公司或顾问讨论情况。在假定一次对话就会立案之前，先问清楚正式理赔是如何开启的。' },
      { q: '报理会提高我的保费吗？', a: '这取决于保单、承保公司、地区、案件与核保规则。在承保公司审核之前，任何人都不应承诺答案。' },
      { q: '如果我没有齐全的文件怎么办？', a: '先从现有的材料开始，请承保公司给出具体的缺件清单和安全的提交方式。' },
      { q: '我可以自己选择维修厂吗？', a: '规则与网络选项各不相同。请询问承保公司，在你的保单与当地要求下，估价、维修厂选择与质保如何运作。' },
      { q: '理赔期间独立顾问能做什么？', a: '顾问可以帮助解释流程与沟通步骤，但理赔由承保公司管理，保障范围也由其判定。' },
    ],
  },
  contact: {
    heading: '带着问题，进行一次真实交流',
    body: '在这个虚构代理机构演示中，请使用示例联系方式查看预期布局。正式上线的代理机构必须替换为自有、有人值守的电话、安全的文件递交说明，以及非工作时间的承保公司信息。',
    cta: { label: '致电 (503) 555-0148', href: contact.phoneHref },
    secondaryCta: { label: '准备咨询摘要', href: './quote.html' },
    note: '请勿向本静态演示上传理赔文件。此处不提供应急响应或实时理赔状态。',
  },
} as const;
