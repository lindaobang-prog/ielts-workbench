const modules = [
  {id:0,title:"模块 0：我的高频错题本",subtitle:"只看真实扣分点，先消除个人痛点",subgroups:["写作核心语法痛点","Task 1 数据与格式痛点","词汇搭配与代词痛点"],featured:true},
  {id:1,title:"模块 1：语法骨架与句式升级",subtitle:"从句型基础到高级句式",subgroups:["句型与时态","从句与分词","倒装与强调","条件句与 Wish"]},
  {id:2,title:"模块 2：Task 1 图表与数据",subtitle:"按写题顺序，从核查到完整范文",subgroups:["写题流程","趋势与极值","比例与对比","介词与格式"]},
  {id:3,title:"模块 3：Writing Task 2",subtitle:"用段落逻辑组织学术议论",subgroups:["开头与立场","PEEL 论证","让步与反驳","对策与结尾"]},
  {id:4,title:"模块 4：口语、发音与母语思维",subtitle:"口语模板、发音肌肉记忆和地道表达",subgroups:["口语模板","发音流利度","日常与职场拓展"]},
  {id:5,title:"模块 5：核心词汇与地道搭配",subtitle:"雅思学术词与日常实用词分开学习",subgroups:["因果与推动","增减与变化","问题与危机","解决与改善","评价与特征","论证与逻辑","日常拓展"]},
  {id:6,title:"模块 6：考前冲刺升级对照表",subtitle:"最后一轮只看高频失分与 Band 升级",subgroups:["语法 10 大错误","致命伤 8 项","Band 升级","中式→母语表达"]}
];

const oldMastered = new Set(JSON.parse(localStorage.getItem("ielts-mastered") || "[]"));
const oldWeak = new Set(JSON.parse(localStorage.getItem("ielts-weak-cards") || "[]"));

const mastered = new Set(oldMastered);
const weakCards = new Set(oldWeak);

const aliasMap = {
  sv5:"g-sentence",
  sva:"g-agreement",
  tense:"g-tense",
  article:"g-article",
  nouncount:"g-countability",
  relative:"g-relative",
  cleft:"g-cleft",
  concession:"g-concession",
  nounclause:"g-noun-clause",
  participle:"g-participle",
  inversion:"g-inversion",
  dangling:"e-dangling",
  preposition:"e-preposition",
  pronouns:"e-pronouns",
  verbstack:"e-verbstack",
  t1numbers:"t1-prepositions",
  t1trends:"t1-trend",
  t1overview:"t1-overview",
  t1structure:"t1-flow",
  t2body:"t2-peel",
  t2intro:"t2-intro",
  t2conclusion:"t2-conclusion",
  t2concession:"t2-concession",
  speaking1:"sp-part1",
  speaking2:"sp-part2",
  speaking3:"sp-conditional",
  "native-turnon":"sp-traps"
};
for (const [oldId,newId] of Object.entries(aliasMap)) {
  if (oldMastered.has(oldId)) mastered.add(newId);
  if (oldWeak.has(oldId)) weakCards.add(newId);
}
localStorage.setItem("ielts-mastered", JSON.stringify([...mastered]));
localStorage.setItem("ielts-weak-cards", JSON.stringify([...weakCards]));

function c(id,module,subgroup,title,priority,formula,wrong,right,example,meaning,details,source,filters=[]){
  return {id,module:Number(module),subgroup,title,priority,formula,wrong,right,example,meaning,details,source,filters};
}

const cards = [
  c("e-gerund","0","写作核心语法痛点","介词后动词必须加 -ing","高频必背","介词 + 动词-ing","issue of take risks","the issue of taking risks","The drawback of taking risks is that failure can reduce confidence.","介词后面的动词要转为动名词。","常见介词：of / in / by / for / about / from / with / without。来源：IELTS gramma.docx、ITLTS Writing 2 notes.docx。","IELTS gramma.docx | ITLTS Writing 2 notes.docx",["语法","我的错题"]),
  c("e-leadto","0","写作核心语法痛点","lead to / instead of 后的动名词","高频必背","lead to + 动名词；instead of + 动名词","lead to lose income","lead to losing income","Poor planning may lead to losing income.","这类搭配不是 to + 动词原形，而是 to 介词。","Taking into account of 是拼贴笔记中的错式；正确是 taking into account 或 into account。","IELTS gramma.docx",["语法","我的错题"]),
  c("e-wordforms","0","写作核心语法痛点","名词、动词、形容词不能混用","易错警示","名词：loss / 财务收入：financial income","lose finance income","lose financial income","They will lose financial income if the factory closes.","动词用 lose，形容词用 financial，不是 finance。","shop / medical：shops and a medical centre。","IELTS gramma.docx",["语法","我的错题"]),
  c("e-passive-v3","0","写作核心语法痛点","被动语态必须用 V3","高频必背","modal + be + V3","should be provide","should be provided","A school should be built near residential areas.","should / will / can 后接 be，再接过去分词。","Build → built；remove → removed；construct → constructed。","ITLTS Writing 2 notes.docx",["语法","我的错题"]),
  c("e-tense-mix","0","写作核心语法痛点","Task 1 过去时保持一致","易错警示","过去数据：V-ed + V-ed","rose in 2010 and then drops","rose in 2010 and then dropped","The line rose in 2010 and then dropped in 2015.","同一段历史数据不要混用现在时和过去时。","一般事实、图表现状和历史变化要按时间分开。","IELTS gramma.docx",["语法","Task 1","我的错题"]),
  c("e-pronouns","0","词汇搭配与代词痛点","代词必须与主语数一致","易错警示","individual(s) → themselves；data → it/them","individuals take risks ... improve itself","individuals may improve themselves","Individuals may improve themselves by taking risks.","复数主语不能使用 itself。","正式学术语境中的一致性比口语习惯更严格。","ITLTS Writing 2 notes.docx",["语法","我的错题"]),
  c("e-dangling","0","写作核心语法痛点","分词短语的逻辑主语必须一致","易错警示","分词短语，主句主语","Having considered both sides, the benefits are clear","Having considered both sides, I find the benefits clear","Having considered both sides, I am inclined to agree.","分词的动作应由主句主语执行。","悬垂分词会让句子语义失去逻辑主语。","Writing Masterclass",["语法","我的错题"]),
  c("e-double-clause","0","写作核心语法痛点","Although 与 but 不双重使用","易错警示","Although A, B / A, but B","Although it is costly, but it helps","Although it is costly, it may help","Although the policy is costly, it may benefit society.","不要同时保留 Although 和 but。","同理，because 与 so 不要成对使用。","IELTS_Grammar_Masterclass.docx",["语法","我的错题"]),
  c("e-typhoon","0","写作核心语法痛点","台风例句：修正介词与动词搭配","易错警示","来源于不充分的风险预测，台风威胁城市","Stemming from the underestimated of bad weather, the typhoon will be jeoparzide the city","Stemming from inadequate weather forecasting, the typhoon may threaten the city","Stemming from inadequate weather forecasting, the typhoon may threaten coastal cities.","原句混入拼写、词性和非自然搭配，不能当作范例。","反面教材用于提醒：always / greatly 不等于自动合成好句。","IELTS_Grammar_Masterclass.docx",["语法","我的错题"]),
  c("e-t1-chart","0","Task 1 数据与格式痛点","图表类型、单位和数据逐项核对","易错警示","30 秒核查：图表 / 单位 / 类别 / 小数点","It was a pie chart; clothing fell 15%","It was a bar chart; clothing expenditure fell from 10% to 5%","The table shows expenditure on leisure and other goods between 1968 and 2018.","视觉类型、单位、数值和类别都必须核对原图。","0,5 是中文小数格式，英文应写 0.5；单位前加空格。","ITLTS TASK 1 NOTES.docx",["Task 1","我的错题"]),
  c("e-t1-verbstack","0","Task 1 数据与格式痛点","不要把系动词与名词动词堆在一起","易错警示","was remain → remained；has growth → experienced growth","transport experience / there was a fell","transport experienced / there was a fall","Transport experienced a steady decrease, while leisure spending remained stable.","主句只保留一个主要谓语，名词和动词不要混堆。","稳定句型：experienced a steady decrease / there was a steady decline。","ITLTS TASK 1 NOTES.docx",["Task 1","我的错题"]),
  c("e-t1-prepositions","0","Task 1 数据与格式痛点","at / from-to / by / between-and","易错警示","固定值 at；幅度 by；起止 from-to；时间 between-and","stable in 17% / rose in 1968 and 2018","stable at 17% / between 1968 and 2018","The figure increased from 8% to 22% between 1968 and 2018.","at 接固定水平，by 接变化幅度。","数字单位：120 tonnes、£175.5 million，保留标准空格与小数点。","ITLTS TASK 1 NOTES.docx",["Task 1","我的错题"]),
  c("e-t1-words","0","Task 1 数据与格式痛点","Task 1 常见直译和词性错用","易错警示","In contrast / spending / declined / largest proportion","In difference / the spent on / biggest rate","In contrast / spending on / largest proportion","In contrast, leisure spending declined, whereas transport spending remained stable.","用完整名词短语代替口语直译。","other / resource：复数形式要与类别一致。","ITLTS TASK 1 NOTES.docx",["Task 1","词汇","我的错题"]),
  c("e-collocation","0","词汇搭配与代词痛点","吸收经验、削弱信心等搭配重写","易错警示","gain experience / erode confidence / be undeniable","absorb experience / deteriorate confidence / it is unshakable","gain experience / erode confidence / it is undeniable","Individuals can gain experience and erode their fear of failure.","固定搭配比逐词翻译更可靠。","deteriorate 多用于状况、健康等自主动词变化。","ITLTS Writing 2 notes.docx",["词汇","我的错题"]),
  c("e-taking","0","词汇搭配与代词痛点","Taking into account 的介词不能重复","易错警示","Taking into account + 名词 / 介词短语","Taking into account of the risks","Taking into account the risks","Taking into account the risks, governments should introduce safeguards.","taking into account 已包含介词，后面不加 of。","动名词作主语时保持句首逻辑一致。","ITLTS Writing 2 notes.docx",["词汇","我的错题"]),

  c("g-sentence","1","句型与时态","英语五大句型骨架","高频必背","SV / SVO / SVC / SVOO / SVOC","句子堆动词或从句","先确定主语和主要谓语，再扩展成分","Air pollution remains a serious problem.","复杂句也由五种基础句型扩展而来。","写作前先圈主语与谓语，避免动词堆叠。","IELTS Writing Masterclass",["语法"]),
  c("g-agreement","1","句型与时态","主谓一致与数量名词","高频必背","The number of ... is；A number of ... are","The number of tourists are rising","The number of tourists is rising","The number of tourists is rising, but a number of visitors are staying longer.","判断真正主语，不受介词短语干扰。","Gerund 作主语时看作单数；不可数名词用单数。","IELTS Writing Masterclass",["语法"]),
  c("g-tense","1","句型与时态","三大核心时态与时间轴","高频必背","过去 V-ed；现在 am/is/are；完成 have/has + V3","The line has rose","The line rose / has risen","In 2010, the figure stood at 20%. It has risen since 2010.","年份、since、普遍事实分别决定时态。","Task 1 需匹配图表时间；Task 2 看论证是否持续到现在。","IELTS Writing Masterclass",["语法","Task 1","Task 2"]),
  c("g-article","1","句型与时态","冠词：泛指、某一类、特指","易错警示","zero / a-an / the","a information / an university","information / a university / the university","Education is important. The education system in Finland is strong.","不可数名词不能随意加冠词和复数。","an hour、a university 看读音。","Grammar Masterclass",["语法"]),
  c("g-countability","1","句型与时态","可数与不可数名词","高频必背","much + 不可数；many + 可数","much students / many information","many students / much information","The report provides useful information.","不可数名词可用 pieces of、a piece of、a number of 等处理。","information、advice、research、evidence、equipment 均为不可数。","Grammar Masterclass",["语法"]),
  c("g-relative","1","从句与分词","限制性定语从句","进阶加分","名词 + who/which/that/whose + 完整从句","..., which it puts pressure","..., which puts pressure","Many cities introduced charges that reduced traffic significantly.","关系代词已经作主语时不能重复主语。","whose 表所属；先行词与从句动词保持一致。","IELTS Writing Masterclass",["语法"]),
  c("g-noun-clause","1","从句与分词","名词性从句","进阶加分","It is + adj + that... / Whether... depends on...","It is essential that governments takes action","It is essential that governments take action","It is essential that governments take immediate action.","虚拟结构后用动词原形。","主语从句、宾语从句和 whether 从句可提升句子密度。","IELTS Writing Masterclass",["语法"]),
  c("g-participle","1","从句与分词","分词短语压缩句子","进阶加分","Having done... / Compared with... / Once implemented","Having considered both sides, the benefits are clear","Having considered both sides, I find the benefits clear","Having considered both sides, I am inclined to agree.","分词逻辑主语必须与主句主语一致。","完成分词表先后，过去分词表被动或条件。","IELTS Writing Masterclass",["语法"]),
  c("g-concession","1","倒装与强调","让步与反驳","进阶加分","Although A, B / Despite + 名词","Although it is costly, but it helps","Although it is costly, it may help","Although remote work is convenient, it cannot replace face-to-face interaction.","先让步，再用主句明确立场。","Despite 后接名词或名词短语，不接完整句。","IELTS Writing Masterclass",["语法","Task 2"]),
  c("g-cleft","1","倒装与强调","Cleft 与强调句","进阶加分","It is...that... / What...is...","It is housing that it determines stability","It is housing that determines stability","It is affordable housing that ultimately determines social stability.","把核心观点放在句首强调位置。","Cleft 可替代普通句式，避免重复。","IELTS Writing Masterclass",["语法"]),
  c("g-inversion","1","倒装与强调","否定副词倒装","进阶加分","Not only does S V, but S also V","Not only it does generate revenue","Not only does tourism generate revenue, but it also creates pressure","Not only does tourism generate revenue, but it also puts pressure on ecosystems.","句首否定副词触发倒装，只影响前半句。","No sooner...than、rarely/hardly...when 属同类结构。","Grammar Masterclass",["语法"]),
  c("g-v2","1","句型与时态","used to 与 would 的口语对比","进阶加分","used to + base：过去状态；would：过去重复动作","I would have a car","I used to have a car","I used to live near the sea, and I would take a walk every evening.","would 不用于表达过去状态。","present perfect continuous 可描述持续到现在的行动。","IELTS_Grammar_Masterclass.docx",["口语","语法"]),
  c("g-cond-zero","1","条件句与 Wish","Zero / First Conditional","高频必背","If + present, present / will + base","If it rains, I would stay","If it rains, I stay / If it rains, I will stay","If students practise daily, they improve.","零条件表真理；第一条件表真实未来可能。","if 从句不用 would。","Full Theory Reacp.docx",["语法"]),
  c("g-cond-second","1","条件句与 Wish","Second Conditional 与 Wish-present","进阶加分","If + past / were, would/could/might + base","If I will have time, I would go","If I had time, I would go","If I were more confident, I would speak in public.","表与现在或未来相反的假设。","正式写法中 to be 多用 were。","Full Theory Reacp.docx",["语法","口语"]),
  c("g-cond-third","1","条件句与 Wish","Third Conditional 与 Wish-past","进阶加分","If + had + V3, would have + V3","I wish I practiced more before","I wish I had practised more","If I had practised earlier, I would have spoken more naturally.","表过去遗憾。","wish + had + V3 不用简单过去。","Full Theory Reacp.docx",["语法","口语"]),
  c("g-mixed-cond","1","条件句与 Wish","Mixed Conditional","进阶加分","Past condition + present result / present condition + past result","If I was fit, I would win yesterday","If I were fitter, I would have won","If I had trained harder, I would feel fitter today.","过去原因与现在结果，或现在状态与过去结果分开处理。","不要用 will/would 进入 if 从句。","Full Theory Reacp.docx",["语法"]),
  c("g-passive","1","句型与时态","被动语态与不规则 V3","高频必背","be + V3","should be provide","should be provided","New infrastructure must be constructed.","被动强调动作对象而非执行者。","make-made-made、give-given-given、choose-chosen-chosen、build-built-built。","IELTS Writing Masterclass",["语法","Task 2"]),

  c("t1-flow","2","写题流程","Task 1 30 秒核查清单","高频必背","图表名→单位→类别→起止时间→最大对比","bar chart / 175.5 / omitted category","bar chart / £175.5 million / complete categories","The bar chart compares weekly expenditure in five categories between 1968 and 2018.","先核查视觉、单位、类别和时间再写。","遗漏单位或类别会直接影响 Task Achievement。","ITLTS TASK 1 NOTES.docx",["Task 1"]),
  c("t1-intro","2","写题流程","首段改写公式","高频必背","The [图表] [动词] [主题] [时间地点单位]","The chart is about the chart","The chart illustrates changes in ...","The line graph illustrates how international student numbers changed between 2000 and 2020.","用 illustrate、compare、depict、present 替代 show。","改写题目，不照抄原句，也不加入观点。","IELTS Writing Masterclass",["Task 1"]),
  c("t1-overview","2","写题流程","Overview 万能句","高频必背","Overall, it is clear that [趋势]，whereas [对比]","Overall, the chart has many changes","Overall, it is clear that A rose, whereas B remained stable","Overall, it is clear that car ownership rose dramatically, whereas public transport use remained stable.","只写最大趋势和最大对比，不堆数字。","可以放在第二段，避免个人观点和原因推测。","IELTS Writing Masterclass",["Task 1"]),
  c("t1-trend","2","趋势与极值","趋势：动词与副词","高频必背","Subject + rose/fell/fluctuated + sharply/steadily","increased 20%","increased by 20%","The number of tourists rose sharply between 2010 and 2020.","rise/increase/grow 为不及物动词；幅度用 by。","极值用 peaked at、reached a peak of、stood at。","IELTS Writing Masterclass",["Task 1"]),
  c("t1-noun","2","趋势与极值","趋势：形容词与名词","进阶加分","There was a + adj + noun + in + subject","There was a sharply rise","There was a sharp rise","There was a dramatic increase in the number of visitors.","动词句与名词句交替使用可以避免重复。","rose sharply → sharp rise；declined slightly → slight decline。","IELTS Writing Masterclass",["Task 1"]),
  c("t1-fluctuation","2","趋势与极值","波动、峰值和谷值","进阶加分","fluctuated between...and... / peaked at / bottomed out at","was peaked at","peaked at","Visitor numbers peaked at 1,200 before falling to 600.","be peaked 是错误结构；peak 可以作不及物动词。","波动幅度可用 wildly / slightly / marginally。","ITLTS Writing 2 notes.docx",["Task 1"]),
  c("t1-proportion","2","比例与对比","比例与占比","高频必背","X accounted for/made up [比例] of Y","X takes 30% of Y","X accounted for 30% of Y","Renewable sources accounted for 30% of total energy production.","account for / make up 表比例。","comprise 的主语通常是整体。","IELTS Writing Masterclass",["Task 1"]),
  c("t1-comparison","2","比例与对比","倍数、比较与占比对称","进阶加分","X was twice that of Y / those of Y","UK was twice of France","UK was twice that of France","The figure for the UK was twice that of France.","单数用 that of，复数用 those of。","完整名词比较比重复数字更自然。","IELTS Writing Masterclass",["Task 1"]),
  c("t1-prepositions","2","介词与格式","数据介词铁律","高频必背","at 固定值；by 幅度；from-to 起止；between-and 时间","rose 20 from 10 to 30","rose from 10 to 30, an increase of 20","The figure stood at 30% after rising by 20 percentage points.","不同介词对应不同数学含义。","固定值用 at；幅度用 by；起止用 from-to；跨时段用 between-and。","ITLTS TASK 1 NOTES.docx",["Task 1"]),
  c("t1-format","2","介词与格式","数值、小数和单位格式","易错警示","0.5 / 120 tonnes / £175.5 million","0,5 / 120tons / £ 175 million","0.5 / 120 tonnes / £175.5 million","The category recorded £175.5 million in 2018.","英文使用小数点，单位和数值保留空格。","percentage 用百分点；金额、重量和人数要保持单位一致。","ITLTS TASK 1 NOTES.docx",["Task 1"]),
  c("t1-skeleton","2","写题流程","完整 Task 1 范文骨架","进阶加分","Introduction → Overview → Body 1 → Body 2","写满四段但不分功能","改写题目；概括趋势；分组描述；补充对比","Overall, two clear patterns emerged.","前两段必须概括，主体段按时间或类别分组。","不写个人观点，不做无据原因分析。","IELTS Writing Masterclass",["Task 1"]),

  c("t2-intro","3","开头与立场","Task 2 开头三句公式","高频必背","背景句 → 争议句 → thesis","This essay will discuss both sides and maybe","While some argue X, others believe Y. This essay argues Z.","While some argue that remote work improves productivity, this essay contends that it weakens cohesion.","第一句引入话题，第二句呈现争议，第三句表明立场。","立场可以使用限定条件。","IELTS Writing Masterclass",["Task 2"]),
  c("t2-peel","3","PEEL 论证","主体段 PEEL 四步","高频必背","Point → Explanation → Example → Link","一个段落塞进多个观点","主题句只围绕一个论点展开","Remote work can improve productivity. As a result, employees retain more energy.","Point 给观点，Explanation 解原因，Example 举例，Link 回扣。","例子应服务论点，不要编造明显不可信的细节。","IELTS Writing Masterclass",["Task 2"]),
  c("t2-cause","3","PEEL 论证","因果与学术衔接动词","进阶加分","trigger / result in / stem from / be attributed to","cause a lot of problems","precipitate a severe crisis","Rapid urbanization may precipitate severe housing shortages.","选择不同强度的因果动词，避免重复 cause。","trigger 表直接引发；stem from 表源于；attributable to 表归因。","Vocabulary & Writing Masterclass",["Task 2","词汇"]),
  c("t2-concession","3","让步与反驳","让步与反驳三段式","进阶加分","Admittedly X / However Y / overlooks Z","They are wrong","Admittedly, X is useful. However, it overlooks Y.","Admittedly, face-to-face work helps cohesion. However, it often wastes commuting time.","承认对方合理之处，再指出忽略的更重要因素。","反驳论点，不攻击持观点的人。","IELTS Writing Masterclass",["Task 2"]),
  c("t2-policy","3","对策与结尾","提出对策与虚拟语气","进阶加分","If + active condition, policy + should be + V3","If government implement it","If governments implemented it, more funding would be allocated","If universities lower tuition fees, more students will be able to enrol.","对策可用 will/should/could；第二条件表较低确定性。","be + V3 强调政策对象：should be allocated / should be provided。","Full Theory Reacp.docx",["Task 2","语法"]),
  c("t2-conclusion","3","对策与结尾","结尾三句公式","高频必背","In conclusion / While... / It is recommended","结尾加入全新论点","重述立场并概括主要论点，不重复开头原句","In conclusion, the advantages outweigh the drawbacks, provided that boundaries are clear.","结论不复制原句，也不增加新论据。","最后可给限定、建议或展望。","IELTS Writing Masterclass",["Task 2"]),
  c("t2-advanced","3","让步与反驳","进阶语法模板","进阶加分","The reason why...is that... / Notwithstanding...","Because...，so...","The reason why people move is that opportunities are more abundant.","The reason why young people feel disengaged is that institutions appear unresponsive.","原因强调句和让步从句可提升句式密度。","Notwithstanding + 名词或完整名词短语，不滥用。","ITLTS Writing 2 notes.docx",["Task 2","语法"]),

  c("sp-part1","4","口语模板","Part 1：原因加例子","高频必背","I ... because ... For example ...","I like reading","I prefer reading because it helps me relax. For example, I read before bed.","I prefer public transport because it is affordable.","三到四句回答即可，先直接表态再解释。","避免只回答 yes/no 或单词。","Native English Masterclass",["口语"]),
  c("sp-part2","4","口语模板","Part 2：STAR-L叙事","进阶加分","Situation → Task → Action → Result → Learning","一堆无关联过去时","用场景、任务、行动、结果、收获组织叙事","I once struggled with public speaking. I joined a club and practiced weekly.","自然切换过去时、过去进行时和现在完成时。","收尾说明现在学到什么。","Native English Masterclass",["口语"]),
  c("sp-part3","4","口语模板","Part 3：分析、假设、让步","进阶加分","I think... / If... / Although... / On balance","I think yes","In theory, X could help. However, it depends on Y.","If governments invested more, the quality of public services might improve.","用假设、让步和对比展开抽象讨论。","避免机械背诵模板。","Native English Masterclass",["口语"]),
  c("sp-markers","4","口语模板","话语标记与胶水词","进阶加分","to be honest / as a matter of fact / if you ask me / that said","Uh / um / I don't know","To be honest, I would choose the countryside.","To be honest, I think it is a practical option.","功能词比机械 oh、um 更自然。","Take...for example / at the end of the day 可用于例证和总结。","Native English Masterclass",["口语"]),
  c("ph-stress","4","发音流利度","重音计时与节奏","易错警示","content words clear / function words weak","逐词机械朗读","I wanna go ta the store","I wanna go to the store.","英语是重音计时语言，重读实词，弱读功能词。","重音、弱读和连音共同决定流利度。","Native English Masterclass",["口语与发音"]),
  c("ph-linking","4","发音流利度","连音三规则","易错警示","子音接母音 / 相同子音合并 / tail t-d弱化","逐字拼读","turn on the light / ta-kit / a-napple","Turn on the light.","相邻词之间自然黏连，不在书写中拼接。","take it 可听成 ta-kit；an apple 可听成 a-napple。","Native English Masterclass",["口语与发音"]),
  c("ph-weak","4","发音流利度","6 个功能词弱读","进阶加分","and / to / for / can / of / have","强读全部功能词","I want to go to the store","I wanna go ta the store.","听整体节奏，不逐词拼读。","弱读形式会因语速和语境变化。","Native English Masterclass",["口语与发音"]),
  c("ph-chunk","4","发音流利度","意群切分 Chunking","易错警示","When I woke up / I realized / I had overslept","When / I / woke / up / this / morning","When I woke up this morning, I realized I had overslept.","按意义完整意群停顿。","one thought, one chunk。","Native English Masterclass",["口语与发音"]),
  c("ph-3rd-s","4","发音流利度","三单 -s 肌肉记忆","易错警示","He likes / She goes / He doesn't like","He go / She don't like","He goes to school every day.","三单现在时动词加 s，否定时 s 积极地移到助动词。","反复朗读 likes/goes 的尾音。","Native English Masterclass",["口语与发音"]),
  c("ph-he-she","4","发音流利度","he/she 视觉锚定","易错警示","先确认人物性别，再选择代词","He/She 混用","My mother is a teacher. She is kind.","My mother is a teacher. She is kind.","不确定或泛指时可使用 they。","先画人物，再决定代词。","Native English Masterclass",["口语与发音"]),
  c("sp-traps","4","日常与职场拓展","10 大中式英文陷阱","易错警示","There is/are / turn on / be interested in","There have many people / open the light / I have interest","There are many people / turn on the light / I'm interested","There are many people in the room.","存在用 there，拥有用 have；电器用 turn on。","另包括 borrow/lend、very/really、-ed/-ing、完整疑问句。","Native English Masterclass",["日常拓展","口语"]),
  c("sp-phrasal","4","日常与职场拓展","Phrasal Verbs 与正式动词对照","进阶加分","figure out / look into / get on it / investigate","deal with / solve","look into / figure out / investigate","We need to look into the issue and figure out a solution.","口语短语自然；正式语境可用 investigate、determine、resolve。","日常与工作场合的多组短语可作为拓展。","Native English Masterclass",["日常拓展","口语"]),

  c("cr-grammar10","6","语法 10 大错误","考前 10 大语法错误","易错警示","主谓一致 / 时态 / 冠词 / 分词 / 可数不可数 / 介词 / 比较 / 虚拟 / 关系代词 / 杂糅","逐句凭感觉检查","逐条核对上述 10 项，再读一遍全文","The number of tourists is rising.","每句话只检查一个常见规则。","来源：IELTS_Grammar_Masterclass.docx 的 Common Error Checklist。","IELTS_Grammar_Masterclass.docx",["冲刺对照"]),
  c("cr-task1fatal","6","致命伤 8 项","Task 1 致命伤对照","易错警示","图表名 / 单位 / 类别 / 数值 / 小数点 / 总趋势 / 介词 / 时态","195.5 / missing unit / wrong chart name","£195.5 million / correct chart name / complete overview","The bar chart compares five categories between 1968 and 2018.","最容易丢分的是漏单位、漏类别、误读数值和混时态。","写完后逐项复核原图。","ITLTS TASK 1 NOTES.docx",["冲刺对照","Task 1"]),
  c("cr-band","6","Band 升级","Band 6 vs Band 8 句型对照","进阶加分","Band 6：直接；Band 8：多样且精确","Many problems are caused by pollution","Pollution is one of several factors that have precipitated environmental decline.","Pollution may precipitate serious environmental consequences.","Band 8 不等于堆高级词，而是结构准确、观点有细节。","同一观点可对比不同句式层次。","IELTS Writing Masterclass",["冲刺对照","Task 2"]),
  c("cr-vocab30","6","中式→母语表达","30组词汇升级路标","进阶加分","simple → precise / academic / native","very important / solve / show","crucial / tackle / illustrate","The policy is crucial because it can alleviate inequality.","只选择能自然融入句子的高分词。","模块 5 可自测全部词汇。","Vocabulary.pdf",["冲刺对照","词汇"]),
  c("cr-native30","6","中式→母语表达","中式→母语社交、工作、观点、日常表达","进阶加分","long time no see → it's been a while","I don't know / I don't have time","I have no idea / I'm swamped","It's been a while; I've got a question.","口语升级要看场合，不要机械替换正式文书。","社交、工作、观点和日常共 30 个表达路线。","Native English Masterclass",["冲刺对照","口语"])
];

function vocab(id,title,meaning,collocation,example,group,extension=false){
  const priority=extension?"日常拓展":"雅思写作必备";
  return c(id,"5",extension?"日常拓展":group,title,priority,`${title}：${collocation}`,`含义模糊或直接照译`,meaning,example,meaning,
    `${collocation}\n高分例句：${example}`,"Vocabulary.pdf",[
      "词汇",
      extension?"日常拓展":"雅思核心"
    ]);
}

const vocabEntries = [
["fundamental","基础的，根本的","fundamental problem","This is a fundamental problem in the education system.","评价与特征"],["approach","方法，处理方式","practical approach","The government should adopt a practical approach to housing.","评价与特征"],["appropriate","适当的，恰当的","appropriate strategy","An appropriate strategy should reflect local conditions.","评价与特征"],["complicated","复杂的","complicated issue","This is a complicated issue that requires long-term planning.","评价与特征"],["strategy","策略，方案","effective strategy","The proposal outlines an effective strategy for reducing emissions.","解决与改善"],["agent","推动因素或主体","change agent","Education can act as a major change agent.","因果与推动"],["associate","把……与……联系起来","associate A with B","People often associate urban life with greater opportunity.","论证与逻辑"],["property","财产或属性","property prices","Exorbitant property prices are forcing young adults to rent.","日常拓展",true],["represent","代表，体现","represent a trend","The figure represents a significant shift in consumer behaviour.","增减与变化"],["boredom","无聊","boredom at work","Repetitive tasks can cause boredom at work.","日常拓展",true],["despite","尽管","despite the fact that","Despite strong investment, progress remained limited.","论证与逻辑"],["adapt","适应","adapt to change","Workers must adapt to rapid technological change.","解决与改善"],["deposit","存款，沉积，寄存","make a deposit","First-time buyers may struggle to make a deposit.","日常拓展",true],["proportion","比例","a large proportion of","A large proportion of households now rely on digital banking.","增减与变化"],["reserve","储备，保留","reserve of resources","Countries should build a reserve of renewable energy.","解决与改善"],["extend","延长，扩展","extend support","The government could extend support to low-income families.","解决与改善"],["recommend","推荐，建议","recommend that","Experts recommend that local authorities invest in public transport.","解决与改善"],["award","奖项，授予","receive an award","The project received an award for sustainable design.","日常拓展",true],["purchase","购买","make a purchase","Consumers are more likely to make a purchase online.","日常拓展",true],["rarely","很少","rarely occurs","This type of problem rarely occurs in well-regulated markets.","日常拓展",true],["upwind","上风方向的","upwind location","The factory was built in an upwind location.","日常拓展",true],["alternative","替代方案","alternative solution","Public transport is an alternative to private cars.","解决与改善"],["take a stroll","散步","take a stroll","Residents can take a stroll in the park after work.","日常拓展",true],["vibe","氛围，气氛","positive vibe","The area has a peaceful, welcoming vibe.","日常拓展",true],["peaceful","平静的，安宁的","peaceful environment","A peaceful environment can improve concentration.","日常拓展",true],["crucial","至关重要的","crucial factor","Education is a crucial factor in economic development.","评价与特征"],["detrimental","有害的","detrimental effect","Air pollution has a detrimental effect on public health.","问题与危机"],["ubiquitous","无处不在的","become ubiquitous","Smartphones have become ubiquitous in modern society.","评价与特征"],["alleviate","减轻，缓解","alleviate poverty","Better public transport can alleviate congestion.","解决与改善"],["mitigate","减轻，缓和","mitigate the effects","We need to plant more trees to mitigate the effects of climate change.","解决与改善"],["flourish","繁荣，蓬勃发展","business flourishes","Small businesses can flourish with adequate support.","增减与变化"],["inevitable","不可避免的","inevitable consequence","Further congestion may be an inevitable consequence of urban expansion.","问题与危机"],["allocate","分配，拨出","allocate funds","Governments should allocate more funds to education.","解决与改善"],["profound","深远的","profound impact","The internet has had a profound impact on communication.","评价与特征"],["abundant","丰富的","abundant supply","The region has an abundant supply of solar energy.","评价与特征"],["implement","实施，执行","implement a policy","The government must implement policies consistently.","解决与改善"],["conducive","有利于","be conducive to","A quiet environment is conducive to learning.","评价与特征"],["foster","促进，培养","foster innovation","Universities can foster innovation by supporting research.","解决与改善"],["deter","阻止，使不敢","deter people from","Strict penalties may deter people from committing crimes.","解决与改善"],["invaluable","非常宝贵的","invaluable experience","The internship provided invaluable experience.","评价与特征"],["indispensable","不可或缺的","indispensable tool","Reliable transport is indispensable for economic growth.","评价与特征"],["lucrative","有利可图的","lucrative career","Young people are drawn to lucrative career opportunities.","评价与特征"],["profitable","盈利的","profitable industry","Renewable energy is becoming a profitable industry.","增减与变化"],["substantial","大量的，显著的","substantial increase","There has been a substantial increase in online shopping.","增减与变化"],["cultivate","培养，培育","cultivate skills","Schools should cultivate critical-thinking skills.","解决与改善"],["endeavor","努力，尝试","challenging endeavor","Starting a business is a challenging endeavor.","评价与特征"],["resilient","有恢复力的","resilient economy","The economy proved resilient during the crisis.","评价与特征"],["simultaneously","同时","occur simultaneously","The population and demand for housing cannot grow simultaneously.","增减与变化"],["consequently","因此","Consequently,","Consequently, the city needs to expand public transport.","论证与逻辑"],["nevertheless","然而，尽管如此","Nevertheless,","Nevertheless, stricter regulations remain necessary.","论证与逻辑"],["exacerbate","加剧，恶化","exacerbate a problem","Excessive screen use can exacerbate anxiety among teenagers.","问题与危机"],["prevalent","普遍的，流行的","become prevalent","The use of smartphones has become highly prevalent.","评价与特征"],["tackle","着手解决","tackle a problem","Governments must work together to tackle climate change.","解决与改善"],["catalyst","催化剂，推动因素","catalyst for change","Technology can act as a catalyst for economic change.","因果与推动"],["prosperous","繁荣的","prosperous society","Education is essential for a prosperous society.","评价与特征"],["feasible","可行的","feasible solution","A complete ban on cars is not feasible in every city.","解决与改善"],["ambiguous","含糊的","ambiguous instructions","Ambiguous instructions caused several mistakes.","评价与特征"],["perceive","认为，察觉","perceive X as Y","Many people perceive change as a threat.","论证与逻辑"],["incentivize","激励，奖励","incentivize citizens","Governments should incentivize citizens to use public transport.","解决与改善"],["obsolete","过时的，淘汰的","become obsolete","Traditional reference books have become almost obsolete.","增减与变化"],["pivotal","关键性的","pivotal role","Early education plays a pivotal role in child development.","评价与特征"],["ameliorate","改善","ameliorate living conditions","The policy aims to ameliorate living conditions in rural areas.","解决与改善"],["disparity","差距，不均","economic disparity","There is growing economic disparity between urban and rural populations.","问题与危机"],["emulate","效仿，追赶","emulate a success","Young entrepreneurs try to emulate successful industry leaders.","评价与特征"],["foremost","最重要的","foremost challenge","Climate change is one of the foremost challenges of our time.","评价与特征"],["heed","注意，听从","heed a warning","If policymakers heed the warning, they can prevent serious damage.","论证与逻辑"],["imminent","即将发生的","imminent crisis","An economic crisis may be imminent due to rapid change.","问题与危机"],["pervasive","广泛渗透的","pervasive influence","The influence of social media is pervasive among teenagers.","问题与危机"],["substantiate","证实，支撑","substantiate a claim","There is little evidence to substantiate the claim.","论证与逻辑"],["versatile","多用途的，多才多艺的","versatile skill","Digital literacy is a versatile skill across industries.","评价与特征"],["pragmatic","务实的","pragmatic approach","The government should take a pragmatic approach to the housing crisis.","评价与特征"],["proliferation","急速增长，扩散","the proliferation of","The proliferation of smartphones has changed communication.","增减与变化"],["jeopardize","危及","jeopardize health","Long working hours can jeopardize employees’ physical and mental wellbeing.","问题与危机"],["cognitive","认知的","cognitive development","Reading supports children's cognitive development.","评价与特征"],["lucid","清晰易懂的","lucid explanation","The professor provided a lucid explanation of the theory.","评价与特征"],["scrutinize","仔细审查","scrutinize a proposal","The committee must scrutinize the potential economic impacts.","论证与逻辑"],["viable","可行的，能持续的","viable alternative","Solar and wind power are viable alternatives to fossil fuels.","解决与改善"],["compel","迫使","be compelled to","Rising costs have compelled many adults to move back home.","因果与推动"],["augment","增加，扩充","augment income","Students take part-time jobs to augment their income.","增减与变化"],["myriad","大量的，无数的","a myriad of reasons","There are a myriad of reasons why professionals move to cities.","评价与特征"],["impediment","阻碍，障碍","major impediment","A lack of funding is a major impediment to healthcare reform.","问题与危机"],["obscure","模糊的，使不清楚","obscure the meaning","Complex legal language may obscure the meaning of a contract.","评价与特征"],["meticulous","极细致的","meticulous planning","A safe transport network requires meticulous planning.","评价与特征"],["deteriorate","恶化","health deteriorates","If pollution is not controlled, respiratory health may deteriorate.","增减与变化"],["paradigm","范式，典范","paradigm shift","Remote work represents a paradigm shift in the labour market.","增减与变化"],["exemplify","例证，证明","exemplify a principle","The project exemplifies how technology can protect the environment.","论证与逻辑"],["intermittent","间歇性的","intermittent supply","Because wind power is intermittent, countries need backup energy.","评价与特征"],["surmount","克服","surmount difficulties","Strong support enables people to surmount financial difficulties.","解决与改善"],["conspicuous","明显的，显眼的","conspicuous consumption","Conspicuous consumption can indicate a growing middle class.","评价与特征"],["diminish","减少，削弱","diminish competitiveness","Failure to invest in education will diminish competitiveness.","增减与变化"],["eradicate","根除，消灭","eradicate poverty","Governments should work to eradicate poverty.","解决与改善"],["altruistic","利他的，无私的","altruistic cause","People donate time to altruistic causes.","评价与特征"],["precipitate","促使突然发生","precipitate a crisis","A rapid increase in interest rates could precipitate a recession.","因果与推动"],["proponent","支持者，倡导者","proponents of","Proponents of renewable energy argue that it is essential.","论证与逻辑"],["deleterious","有害的","deleterious effect","The deleterious effects of smoking are well documented.","问题与危机"],["disseminate","传播，散布","disseminate information","The internet allows scientists to disseminate findings.","因果与推动"],["equitable","公平的","equitable system","Governments should create a more equitable tax system.","解决与改善"],["cognizant","知晓的，意识到","be cognizant of","Policymakers must be cognizant of the risks of automation.","论证与逻辑"],["inherent","固有的，内在的","inherent risk","There are inherent risks in investing all savings in one company.","问题与危机"],["holistic","整体的，全面的","holistic approach","Schools should take a holistic approach to student development.","解决与改善"],["stagnant","停滞的","remain stagnant","If wages remain stagnant, living standards will deteriorate.","增减与变化"],["unprecedented","前所未有的","unprecedented challenge","The world is facing an unprecedented technological challenge.","问题与危机"],["fluctuate","波动","fluctuate widely","Renewable energy use fluctuated widely before stabilising.","增减与变化"],["surpass","超过，优于","surpass the previous figure","The number of electric vehicles is expected to surpass traditional cars.","增减与变化"],["conundrum","难题，困境","complex conundrum","Urban planners face the conundrum of growth without environmental damage.","问题与危机"],["empirical","基于经验或数据的","empirical evidence","There is substantial empirical evidence that exercise improves mental health.","论证与逻辑"],["salient","最显著的","salient feature","The most salient feature of the graph is a sudden spike.","评价与特征"],["exorbitant","过高的，不合理的","exorbitant property prices","Exorbitant property prices force young adults to rent.","问题与危机"],["plausible","貌似合理的","plausible solution","A complete ban on cars is not a plausible solution for every city.","评价与特征"],["juxtaposition","并置对比","stark juxtaposition","The table presents a stark juxtaposition between wealthy and developing economies.","论证与逻辑"],["autonomy","自主权，自治","greater autonomy","Allowing students greater autonomy can improve time management.","评价与特征"],["complacent","自满的","become complacent","Governments cannot become complacent about cybersecurity.","问题与危机"],["proclivity","倾向，爱好","proclivity for","There is a strong proclivity for consumers to choose convenience.","评价与特征"],["superficial","表面的，肤浅的","superficial solution","Fines are a superficial solution if they ignore the cause.","评价与特征"],["impetus","推动力","main impetus","Climate change provided the main impetus for a renewable-energy transition.","因果与推动"],["pernicious","隐性有害的","pernicious impact","Fake news has a pernicious impact on public trust.","问题与危机"],["capricious","反复无常的","capricious demand","Reliance on capricious tourism income makes an economy vulnerable.","评价与特征"],["disparate","完全不同的","disparate realities","The graph shows disparate realities in urban and rural regions.","评价与特征"],["synergy","协同作用","the synergy between","A successful classroom relies on synergy between technology and teachers.","评价与特征"],["prolific","多产的","prolific sector","Automation has made the manufacturing sector prolific.","增减与变化"],["reticent","沉默寡言的","remain reticent","Many citizens remain reticent about sharing personal data.","评价与特征"],["venerable","受尊敬的，资深的","venerable institution","Venerable universities remain prestigious institutions.","评价与特征"],["amorphous","无明确形状或结构的","amorphous agreement","Without clear targets, the treaty remains an amorphous agreement.","评价与特征"]
];

vocabEntries.forEach((entry,index)=>{
  const [word,meaning,collocation,example,group,extension=false]=entry;
  cards.push(vocab(`v${String(index+1).padStart(3,"0")}`,word,meaning,collocation,example,group,extension));
});

const validCardIds = new Set(cards.map(card=>card.id));
for (const set of [mastered,weakCards]) {
  for (const id of set) {
    if (!validCardIds.has(id)) set.delete(id);
  }
}
localStorage.setItem("ielts-mastered",JSON.stringify([...mastered]));
localStorage.setItem("ielts-weak-cards",JSON.stringify([...weakCards]));

const moduleDistribution = new Map(modules.map(module=>[
  module.id,
  cards.filter(card=>card.module===module.id).length
]));
const orphanCards = cards.filter(card=>!moduleDistribution.has(card.module));

let selectedCardId = localStorage.getItem("ielts-last-card");
if (!cards.some(card=>card.id===selectedCardId)) selectedCardId = cards[0].id;
let activeFilter = "全部";
let recallOn = false;
let currentModuleId = null;

function escapeHTML(value){
  return String(value??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function highlight(text,query){
  const safe=escapeHTML(text);
  const q=String(query||"").trim();
  if(!q)return safe;
  return safe.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`,"gi"),"<mark>$1</mark>");
}
function moduleFor(card){return modules.find(module=>module.id===Number(card.module));}
function filteredCards(){
  const query=document.getElementById("outlineSearch")?.value.trim().toLowerCase()||"";
  return cards.filter(card=>{
    if(activeFilter==="我的错题" && card.module!==0) return false;
    if(activeFilter==="语法" && !card.filters.includes("语法")) return false;
    if(activeFilter==="Task 1" && !card.filters.includes("Task 1")) return false;
    if(activeFilter==="Task 2" && !card.filters.includes("Task 2")) return false;
    if(activeFilter==="口语与发音" && !card.filters.includes("口语") && !card.filters.includes("口语与发音")) return false;
    if(activeFilter==="词汇" && !card.filters.includes("词汇") && !card.filters.includes("雅思核心")) return false;
    if(activeFilter==="日常拓展" && !card.filters.includes("日常拓展")) return false;
    if(activeFilter==="冲刺对照" && !card.filters.includes("冲刺对照")) return false;
    if(!query) return true;
    const haystack=`${card.title} ${card.formula} ${card.example} ${card.meaning} ${card.wrong} ${card.right} ${card.details} ${card.source}`.toLowerCase();
    return haystack.includes(query);
  });
}
function updateProgress(){
  const masteredCount=cards.filter(card=>mastered.has(card.id)).length;
  const percent=cards.length?Math.round(masteredCount/cards.length*100):0;
  document.getElementById("progressCount").textContent=`已掌握 ${masteredCount} / ${cards.length}（${percent}%）`;
  document.getElementById("progressBar").style.width=`${percent}%`;
  document.getElementById("weakCount").textContent=weakCards.size;
}
function moduleProgress(moduleId){
  const list=cards.filter(card=>card.module===moduleId);
  const done=list.filter(card=>mastered.has(card.id)).length;
  const weak=list.filter(card=>weakCards.has(card.id)&&!mastered.has(card.id)).length;
  return {list,done,weak,percent:list.length?Math.round(done/list.length*100):0};
}
function renderDirectory(){
  const list=filteredCards();
  const grid=document.getElementById("moduleGrid");
  const detail=document.getElementById("moduleDetail");
  const visibleIds=new Set(list.map(card=>card.id));
  if(currentModuleId!==null){
    grid.hidden=true;
    detail.hidden=false;
    document.getElementById("directoryView").classList.add("module-detail-active");
    renderModuleDetail(currentModuleId,visibleIds);
    return;
  }
  grid.hidden=false;
  detail.hidden=true;
  document.getElementById("directoryView").classList.remove("module-detail-active");
  if(orphanCards.length){
    grid.innerHTML=`<div class="module-debug-error" role="alert">模块映射异常：${orphanCards.length} 条知识点没有归属，请检查 app.js 的 module 字段。</div>`;
    return;
  }
  grid.innerHTML=modules.map(module=>{
    const {list:all,done,weak,percent}=moduleProgress(module.id);
    const matching=all.filter(card=>visibleIds.has(card.id)).length;
    if(!matching) return "";
    return `<article class="module-card ${module.featured?"featured":""}" tabindex="0" role="button" aria-label="进入${escapeHTML(module.title)}" data-module-card="${module.id}">
      <div class="module-card-header">
        <h2>${escapeHTML(module.title)}</h2>
        ${weak?`<span class="weak-badge">待强化 ${weak}</span>`:""}
      </div>
      <p style="margin:8px 0;color:var(--muted);font-size:13px">${escapeHTML(module.subtitle)}</p>
      <div class="module-progress"><span>${done} / ${all.length}</span><div class="progress-track"><span style="width:${percent}%"></span></div></div>
      <div class="module-subgroups">${module.subgroups.map(item=>`<span class="subgroup-chip">${escapeHTML(item)}</span>`).join("")}</div>
      <button class="module-open" type="button" data-open-module="${module.id}">${matching===all.length?"进入模块":"匹配知识点 "+matching+" 项"} →</button>
    </article>`;
  }).join("");
  grid.querySelectorAll("[data-module-card]").forEach(cardElement=>{
    const open=()=>openModule(Number(cardElement.dataset.moduleCard));
    cardElement.onclick=event=>{
      if(event.target.closest("[data-open-module]"))return;
      open();
    };
    cardElement.onkeydown=event=>{
      if(event.key==="Enter"||event.key===" "){
        event.preventDefault();
        open();
      }
    };
  });
  grid.querySelectorAll("[data-open-module]").forEach(button=>{
    button.onclick=event=>{
      event.stopPropagation();
      openModule(Number(button.dataset.openModule));
    };
  });
}
function renderModuleDetail(moduleId,visibleIds=new Set(filteredCards().map(card=>card.id))){
  const module=modules.find(item=>item.id===moduleId);
  const list=cards.filter(card=>card.module===moduleId&&visibleIds.has(card.id));
  const allCount=moduleDistribution.get(moduleId)||0;
  document.getElementById("moduleDetailLabel").textContent=`模块 ${moduleId} · ${list.length} 条匹配知识点`;
  document.getElementById("moduleDetailTitle").textContent=module?.title||`未知模块 ${moduleId}`;
  document.getElementById("moduleDetailSummary").textContent=module?.subtitle||"此模块 ID 未在 modules 中定义。";
  document.getElementById("moduleDetailCount").textContent=`${list.length} / ${allCount} 条`;
  const target=document.getElementById("moduleCardList");
  if(!list.length){
    target.innerHTML=`<div class="module-debug-empty" role="status">这个模块在当前筛选条件下没有匹配条目。清除筛选或搜索后再试。模块总条目：${allCount}。</div>`;
    return;
  }
  target.innerHTML=list.map(card=>`
    <button class="module-knowledge-card" type="button" data-card-id="${escapeHTML(card.id)}">
      <span class="knowledge-card-main">
        <strong>${escapeHTML(card.title)}</strong>
        <small>${escapeHTML(card.subgroup)} · ${escapeHTML(card.priority)}</small>
      </span>
      <span class="knowledge-card-state">
        ${mastered.has(card.id)?'<span class="mastered-badge">已掌握</span>':""}
        ${weakCards.has(card.id)&&!mastered.has(card.id)?'<span class="weak-badge">待强化</span>':""}
        <span aria-hidden="true">→</span>
      </span>
    </button>`).join("");
  target.querySelectorAll("[data-card-id]").forEach(button=>{
    button.onclick=()=>selectCard(button.dataset.cardId);
  });
}
function openModule(moduleId){
  if(!modules.some(module=>module.id===moduleId)){
    currentModuleId=moduleId;
    renderDirectory();
    return;
  }
  currentModuleId=moduleId;
  document.getElementById("directoryView").scrollTop=0;
  renderDirectory();
  showDesktopView("directory");
}
function renderLecture(){
  const card=cards.find(item=>item.id===selectedCardId)||cards[0];
  if(!card)return;
  const module=moduleFor(card);
  const query=document.getElementById("outlineSearch").value;
  const recallClass=(card.module===5||card.module===6)&&recallOn?" recall-hidden":"";
  document.getElementById("lectureContent").innerHTML=`
    <div class="card-head">
      <span class="module-tag">${escapeHTML(module.title)}</span>
      <span class="priority-tag ${card.priority==="日常拓展"?"normal":""}">${escapeHTML(card.priority)}</span>
      <span class="source-tag">${escapeHTML(card.subgroup)}</span>
    </div>
    <h1>${highlight(card.title,query)}</h1>
    ${card.module===5||card.module===6?`<div style="margin-bottom:12px"><button class="mem-toggle" id="recallToggle" type="button">${recallOn?"关闭背诵遮罩":"背诵自测：隐藏答案"}</button></div>`:""}
    <section class="core-card">
      <div class="core-rule${recallClass}" data-reveal>${highlight(card.formula,query)}</div>
      ${card.wrong||card.right?`<div class="wrong-right">
        <div class="wrong${recallClass}" data-reveal>❌ ${highlight(card.wrong||"无",query)}</div>
        <div class="right${recallClass}" data-reveal>✅ ${highlight(card.right||"无",query)}</div>
      </div>`:""}
      <p class="core-example${recallClass}" data-reveal>${highlight(card.example,query)}</p>
      <p class="core-meaning${recallClass}" data-reveal>${highlight(card.meaning,query)}</p>
    </section>
    <div class="card-actions">
      <button class="master" id="masterToggle" type="button">${mastered.has(card.id)?"取消已掌握":"标记已掌握"}</button>
      <button class="weak" id="weakToggle" type="button">${weakCards.has(card.id)?"移出待强化":"加入待强化"}</button>
      <button id="speakButton" type="button">朗读例句</button>
    </div>
    <button class="details-toggle" id="detailsToggle" type="button">展开：替换表达、进阶解析与来源</button>
    <div class="details-body" id="detailsBody">
      ${card.details?`<div>${escapeHTML(card.details).replace(/\n/g,"<br>")}</div>`:""}
      <div style="margin-top:8px;color:var(--muted)">来源：${escapeHTML(card.source)}</div>
    </div>`;
  document.getElementById("masterToggle").onclick=toggleMaster;
  document.getElementById("weakToggle").onclick=toggleWeak;
  document.getElementById("detailsToggle").onclick=()=>{
    const body=document.getElementById("detailsBody");
    body.classList.toggle("open");
    document.getElementById("detailsToggle").textContent=body.classList.contains("open")?"收起进阶解析":"展开：替换表达、进阶解析与来源";
  };
  document.getElementById("speakButton").onclick=()=>speak(card.example);
  document.querySelectorAll("[data-reveal]").forEach(el=>el.onclick=()=>el.classList.toggle("revealed"));
  const recall=document.getElementById("recallToggle");
  if(recall)recall.onclick=()=>{recallOn=!recallOn;renderLecture();};
  updatePracticeContext(card);
}
function toggleMaster(){
  const id=selectedCardId;
  mastered.has(id)?mastered.delete(id):mastered.add(id);
  localStorage.setItem("ielts-mastered",JSON.stringify([...mastered]));
  if(mastered.has(id))weakCards.delete(id);
  localStorage.setItem("ielts-weak-cards",JSON.stringify([...weakCards]));
  updateProgress();renderDirectory();renderLecture();
}
function toggleWeak(){
  const id=selectedCardId;
  weakCards.has(id)?weakCards.delete(id):weakCards.add(id);
  localStorage.setItem("ielts-weak-cards",JSON.stringify([...weakCards]));
  updateProgress();renderDirectory();renderLecture();
}
function selectCard(id){
  if(!cards.some(card=>card.id===id))return;
  selectedCardId=id;
  localStorage.setItem("ielts-last-card",id);
  renderLecture();
  showDesktopView(window.innerWidth<768?"lecture":"lecture");
}
function showDesktopView(view){
  const directory=document.getElementById("directoryView");
  const lecture=document.getElementById("lectureView");
  const workbench=document.getElementById("workbenchView");
  if(window.innerWidth>=768){
    directory.hidden=view==="lecture"||view==="workbench";
    lecture.hidden=view!=="lecture";
    workbench.classList.toggle("is-open",view==="workbench");
    document.querySelector(".app-shell").classList.toggle("ai-view",view==="workbench");
  }else{
    directory.classList.toggle("mobile-hidden",view!=="directory");
    lecture.classList.toggle("mobile-hidden",view!=="lecture");
    workbench.classList.toggle("is-open",view==="workbench");
  }
  document.querySelectorAll(".rail-link").forEach(button=>button.classList.toggle("active",button.dataset.desktopView===view));
  document.querySelectorAll(".mobile-tabs button").forEach(button=>button.classList.toggle("active",button.dataset.mobileView===view));
}
function adjacent(direction){
  const list=filteredCards();
  const index=list.findIndex(card=>card.id===selectedCardId);
  if(index<0){if(list[0])selectCard(list[0].id);return;}
  const next=list[index+direction];
  if(next)selectCard(next.id);
}
function updatePracticeContext(card){
  const context=document.getElementById("practiceContext");
  if(!context)return;
  context.textContent=`当前练习：${card.title} · 目标：${card.formula}`;
}
function speak(text){
  if(!("speechSynthesis" in window)||!text)return;
  speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang=(localStorage.getItem("ielts-voice-accent")||"en-US");
  speechSynthesis.speak(utterance);
}
function initAI(){
  const apiDialog=document.getElementById("apiDialog");
  document.getElementById("apiSettingsButton").onclick=()=>apiDialog.showModal();
  document.getElementById("compactApiButton").onclick=()=>apiDialog.showModal();
  document.getElementById("apiDialogClose").onclick=()=>apiDialog.close();
  document.getElementById("apiKeyInput").value=localStorage.getItem("deepseek-api-key")||"";
  document.getElementById("modelSelect").value=localStorage.getItem("deepseek-model")||"deepseek-chat";
  document.getElementById("thinkingToggle").checked=localStorage.getItem("deepseek-thinking")==="true";
  document.getElementById("voiceAccent").value=localStorage.getItem("ielts-voice-accent")||"en-US";
  document.getElementById("saveSettings").onclick=()=>{
    const key=document.getElementById("apiKeyInput").value.trim();
    if(key)localStorage.setItem("deepseek-api-key",key);else localStorage.removeItem("deepseek-api-key");
    localStorage.setItem("deepseek-model",document.getElementById("modelSelect").value);
    localStorage.setItem("deepseek-thinking",document.getElementById("thinkingToggle").checked?"true":"false");
    localStorage.setItem("ielts-voice-accent",document.getElementById("voiceAccent").value);
    apiDialog.close();
  };
  document.getElementById("clearSettings").onclick=()=>{
    localStorage.removeItem("deepseek-api-key");
    document.getElementById("apiKeyInput").value="";
  };
  document.getElementById("practiceInput").oninput=()=>{
    const words=document.getElementById("practiceInput").value.trim().split(/\s+/).filter(Boolean).length;
    document.getElementById("wordCount").textContent=`${words} 词`;
  };
  document.getElementById("clearPractice").onclick=()=>{document.getElementById("practiceInput").value="";document.getElementById("wordCount").textContent="0 词";};
  document.getElementById("checkSentence").onclick=checkPractice;
  document.getElementById("sentenceMode").onclick=()=>setPracticeMode("sentence");
  document.getElementById("paragraphMode").onclick=()=>setPracticeMode("paragraph");
}
let practiceMode="sentence";
function setPracticeMode(mode){
  practiceMode=mode;
  document.getElementById("sentenceMode").classList.toggle("active",mode==="sentence");
  document.getElementById("paragraphMode").classList.toggle("active",mode==="paragraph");
}
async function checkPractice(){
  const text=document.getElementById("practiceInput").value.trim();
  const card=cards.find(item=>item.id===selectedCardId)||cards[0];
  if(!text){document.getElementById("checkResult").innerHTML="<strong>诊断报告</strong><p>请先输入练习内容。</p>";return;}
  const issues=[];
  if(/\b(information|advice|research|evidence|equipment)s\b/i.test(text))issues.push("不可数名词不应直接加复数。");
  if(/\bAlthough\b[^.!?]*\bbut\b/i.test(text))issues.push("Although 与 but 不应同时使用。");
  if(/\bissue of \w+\b/i.test(text))issues.push("介词后动词应使用动名词。");
  const box=document.getElementById("checkResult");
  box.innerHTML=`<strong>本地规则诊断</strong>${issues.length?`<ul>${issues.map(issue=>`<li>${escapeHTML(issue)}</li>`).join("")}</ul>`:"<p>未发现明显规则错误；如需 AI 深度批改，请配置 DeepSeek Key。</p>"}`;
  const key=localStorage.getItem("deepseek-api-key");
  if(!key)return;
  try{
    const response=await fetch("https://api.deepseek.com/chat/completions",{
      method:"POST",
      headers:{"Content-Type":"application/json","Authorization":`Bearer ${key}`},
      body:JSON.stringify({
        model:localStorage.getItem("deepseek-model")||"deepseek-chat",
        messages:[
          {role:"system",content:"你是严格的 IELTS 英语批改老师。只指出可证实的语法、词汇、结构和拼写问题；保留原句功能，不要夸张。"},
          {role:"user",content:`知识点：${card.title}\n练习类型：${practiceMode}\n学生内容：${text}`}
        ]
      })
    });
    if(!response.ok)throw new Error(`DeepSeek 请求失败：${response.status}`);
    const data=await response.json();
    box.innerHTML=`<strong>DeepSeek 批改</strong><div style="white-space:pre-wrap">${escapeHTML(data.choices?.[0]?.message?.content||"没有返回批改结果。")}</div>`;
  }catch(error){
    box.innerHTML=`<strong>本地诊断</strong>${issues.length?`<ul>${issues.map(issue=>`<li>${escapeHTML(issue)}</li>`).join("")}</ul>`:"<p>未发现明显规则错误。</p>"}<p>${escapeHTML(error.message)}</p>`;
  }
}

function bindUI(){
  document.getElementById("homeButton").onclick=()=>showDesktopView("directory");
  document.getElementById("backDirectory").onclick=()=>showDesktopView("directory");
  document.getElementById("moduleBack").onclick=()=>{
    currentModuleId=null;
    document.getElementById("directoryView").scrollTop=0;
    renderDirectory();
  };
  document.getElementById("workbenchClose").onclick=()=>showDesktopView("directory");
  document.getElementById("continueButton").onclick=()=>{if(selectedCardId)selectCard(selectedCardId)};
  document.getElementById("reviewWeakButton").onclick=()=>{
    const first=cards.find(card=>weakCards.has(card.id)&&!mastered.has(card.id));
    if(first)selectCard(first.id);else alert("当前没有待强化条目。");
  };
  document.getElementById("prevCard").onclick=()=>adjacent(-1);
  document.getElementById("nextCard").onclick=()=>adjacent(1);
  document.querySelectorAll("[data-desktop-view]").forEach(button=>button.onclick=()=>showDesktopView(button.dataset.desktopView));
  document.querySelectorAll("[data-mobile-view]").forEach(button=>button.onclick=()=>showDesktopView(button.dataset.mobileView));
  document.querySelectorAll("[data-filter]").forEach(button=>button.onclick=()=>{
    document.querySelectorAll("[data-filter]").forEach(item=>item.classList.remove("active"));
    button.classList.add("active");
    activeFilter=button.dataset.filter;
    renderDirectory();
  });
  document.getElementById("outlineSearch").oninput=()=>renderDirectory();
}

bindUI();
initAI();
updateProgress();
renderDirectory();
renderLecture();
