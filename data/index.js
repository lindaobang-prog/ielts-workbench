(function () {
  const moduleParts = window.IELTS_DATA_MODULES;
  if (!Array.isArray(moduleParts) || moduleParts.length !== 7) {
    throw new Error("IELTS data modules 0–6 were not loaded in order.");
  }
  for (let id = 0; id <= 6; id += 1) {
    if (!Array.isArray(moduleParts[id]) || moduleParts[id].length === 0) {
      throw new Error(`IELTS data module ${id} is missing or empty.`);
    }
  }

  const moduleTitleKeys = ["module0Title", "module1Title", "module2Title", "module3Title", "module4Title", "module5Title", "module6Title"];
  const moduleSubtitleKeys = ["module0Subtitle", "module1Subtitle", "module2Subtitle", "module3Subtitle", "module4Subtitle", "module5Subtitle", "module6Subtitle"];
  const moduleGroups = [
    ["写作核心语法痛点", "Task 1 数据与格式痛点", "词汇搭配与代词痛点"],
    ["句型与时态", "从句与分词", "倒装与强调", "条件句与 Wish"],
    ["写题流程", "趋势与极值", "比例与对比", "介词与格式", "流程图", "地图题"],
    ["开头与立场", "PEEL 论证", "让步与反驳", "对策与结尾", "题型与立场", "高频话题论证"],
    ["口语模板", "口语应试", "发音流利度", "日常与职场拓展"],
    ["因果与推动", "增减与变化", "问题与危机", "解决与改善", "评价与特征", "论证与逻辑", "日常拓展"],
    ["语法 10 大错误", "致命伤 8 项", "Band 升级", "中式→母语表达", "考前自查"]
  ];
  const groupEnglish = {
    "写作核心语法痛点": "Core writing grammar errors",
    "Task 1 数据与格式痛点": "Task 1 data and format errors",
    "词汇搭配与代词痛点": "Collocation and pronoun errors",
    "句型与时态": "Sentence patterns and tense",
    "从句与分词": "Clauses and participles",
    "倒装与强调": "Inversion and emphasis",
    "条件句与 Wish": "Conditionals and wish structures",
    "写题流程": "Task approach",
    "趋势与极值": "Trends and extremes",
    "比例与对比": "Proportions and comparisons",
    "介词与格式": "Prepositions and formatting",
    "流程图": "Process diagrams",
    "地图题": "Maps",
    "开头与立场": "Introductions and position",
    "PEEL 论证": "PEEL argument development",
    "让步与反驳": "Concession and rebuttal",
    "对策与结尾": "Solutions and conclusions",
    "题型与立场": "Question types and position",
    "高频话题论证": "High-frequency topic arguments",
    "口语模板": "Speaking frameworks",
    "发音流利度": "Pronunciation and fluency",
    "日常与职场拓展": "Everyday and workplace English",
    "口语应试": "IELTS speaking",
    "因果与推动": "Cause and impetus",
    "增减与变化": "Change and trends",
    "问题与危机": "Problems and crises",
    "解决与改善": "Solutions and improvement",
    "评价与特征": "Evaluation and qualities",
    "论证与逻辑": "Argument and logic",
    "日常拓展": "Everyday English",
    "语法 10 大错误": "Ten common grammar errors",
    "致命伤 8 项": "Eight high-impact errors",
    "Band 升级": "Band upgrades",
    "中式→母语表达": "Literal-to-natural English",
    "考前自查": "Final exam audit"
  };
  const titleEnglish = {
    "e-gerund": "Gerunds after prepositions",
    "e-leadto": "Gerunds after lead to and instead of",
    "e-wordforms": "Word forms: noun, verb and adjective",
    "e-passive-v3": "Passive voice requires a past participle",
    "e-tense-mix": "Keep Task 1 historical tenses consistent",
    "e-pronouns": "Pronouns must agree with their antecedents",
    "e-dangling": "Keep the logical subject of a participle clear",
    "e-double-clause": "Do not double-mark a clause with although and but",
    "e-typhoon": "Typhoon sentence: repair the preposition and verb pattern",
    "e-t1-chart": "Check chart type, units and figures",
    "e-t1-verbstack": "Avoid stacking a linking verb and a noun-verb",
    "e-t1-prepositions": "At, from–to, by and between–and",
    "e-t1-words": "Common literal translations and word-form errors",
    "e-collocation": "Rewrite unnatural collocations",
    "e-taking": "Do not add of after taking into account",
    "g-sentence": "The five basic English sentence patterns",
    "g-agreement": "Subject–verb agreement and quantity nouns",
    "g-tense": "The core tense timeline",
    "g-article": "Articles: generic, class and specific reference",
    "g-countability": "Countable and uncountable nouns",
    "g-relative": "Defining relative clauses",
    "g-noun-clause": "Noun clauses",
    "g-participle": "Reduce clauses with participle phrases",
    "g-concession": "Concession and rebuttal",
    "g-cleft": "Cleft sentences and emphasis",
    "g-inversion": "Inversion after negative adverbials",
    "g-v2": "Used to and would for past habits",
    "g-cond-zero": "Zero and first conditionals",
    "g-cond-second": "Second conditional and present wish",
    "g-cond-third": "Third conditional and past wish",
    "g-mixed-cond": "Mixed conditionals",
    "g-passive": "Passive voice and irregular past participles",
    "t1-flow": "The 30-second Task 1 check",
    "t1-intro": "The Task 1 paraphrase formula",
    "t1-overview": "A reusable overview structure",
    "t1-trend": "Trend verbs and adverbs",
    "t1-noun": "Trend nouns and adjectives",
    "t1-fluctuation": "Fluctuation, peaks and lows",
    "t1-proportion": "Proportions and shares",
    "t1-comparison": "Multiples and symmetrical comparison",
    "t1-prepositions": "Prepositions for numerical data",
    "t1-format": "Decimals, values and unit formatting",
    "t1-skeleton": "A complete Task 1 report structure",
    "t2-intro": "The three-sentence Task 2 introduction",
    "t2-peel": "The four-step PEEL body paragraph",
    "t2-cause": "Academic causal verbs and transitions",
    "t2-concession": "A three-step concession and rebuttal",
    "t2-policy": "Solutions and conditional structures",
    "t2-conclusion": "The three-sentence conclusion",
    "t2-advanced": "Advanced Task 2 sentence frames",
    "sp-part1": "Part 1: answer and develop",
    "sp-part2": "Part 2: the STAR-L story frame",
    "sp-part3": "Part 3: analysis, prediction and concession",
    "sp-markers": "Natural discourse markers",
    "ph-stress": "Stress-timed rhythm",
    "ph-linking": "Three connected-speech patterns",
    "ph-weak": "Six reduced function words",
    "ph-chunk": "Thought groups and chunking",
    "ph-3rd-s": "Third-person singular -s",
    "ph-he-she": "Choosing he and she reliably",
    "sp-traps": "Ten common literal-translation traps",
    "sp-phrasal": "Phrasal verbs and formal alternatives",
    "cr-grammar10": "Ten common grammar errors",
    "cr-task1fatal": "Eight high-impact Task 1 errors",
    "cr-band": "Band 6 and Band 8 sentence contrast",
    "cr-vocab30": "Thirty vocabulary upgrade routes",
    "cr-native30": "Natural social, workplace and everyday English"
  };
  const formulaEnglish = {
    "e-gerund": "preposition + gerund (-ing)",
    "e-leadto": "lead to + gerund; instead of + gerund",
    "e-wordforms": "verb: lose; noun: loss; adjective: financial",
    "e-passive-v3": "modal + be + past participle",
    "e-tense-mix": "historical data: use past forms consistently",
    "e-pronouns": "plural antecedent → themselves; singular mass noun → it",
    "e-dangling": "participial phrase + main clause with matching subject",
    "e-double-clause": "although + clause OR clause + but + clause",
    "e-typhoon": "inadequate forecasting → may threaten the city",
    "e-t1-chart": "chart type + unit + category + decimal check",
    "e-t1-verbstack": "remained stable; experienced growth",
    "e-t1-prepositions": "at = value; by = change; from...to = endpoints; between...and = period",
    "e-t1-words": "in contrast; spending on; largest proportion",
    "e-collocation": "gain experience; erode confidence; be undeniable",
    "e-taking": "taking into account + noun (do not add of)",
    "g-sentence": "SV / SVO / SVC / SVOO / SVOC",
    "g-agreement": "the number of + plural noun + singular verb; a number of + plural noun + plural verb",
    "g-tense": "past simple; present simple; present perfect",
    "g-article": "zero article / a-an / the",
    "g-countability": "much + uncountable noun; many + countable noun",
    "g-relative": "antecedent + who/which/that/whose + clause",
    "g-noun-clause": "It is + adjective + that-clause; whether-clause as subject or object",
    "g-participle": "having + past participle; compared with; once implemented",
    "g-concession": "although + clause; despite + noun phrase",
    "g-cleft": "It is...that... / What...is...",
    "g-inversion": "negative adverbial + auxiliary + subject + main verb",
    "g-v2": "used to + base verb for past states/habits; would + base verb for repeated actions",
    "g-cond-zero": "if + present, present / if + present, will + base verb",
    "g-cond-second": "if + past/were, would/could/might + base verb",
    "g-cond-third": "if + had + past participle, would have + past participle",
    "g-mixed-cond": "past condition → present result; present condition → past result",
    "g-passive": "be + past participle",
    "t1-flow": "chart type → unit → categories → time span → key contrast",
    "t1-intro": "The [visual] [verb] [topic] [time/place/unit].",
    "t1-overview": "Overall, [dominant trend], whereas [main contrast].",
    "t1-trend": "subject + rise/fall/fluctuate + adverb",
    "t1-noun": "There was a + adjective + trend noun + in + subject",
    "t1-fluctuation": "fluctuate between...and... / peak at / bottom out at",
    "t1-proportion": "X accounted for / made up [proportion] of Y",
    "t1-comparison": "X was twice that of Y / those of Y",
    "t1-prepositions": "at = fixed value; by = amount of change; from...to = endpoints; between...and = period",
    "t1-format": "0.5 / 120 tonnes / £175.5 million",
    "t1-skeleton": "Introduction → overview → body paragraph 1 → body paragraph 2",
    "t2-intro": "topic context → opposing views → clear thesis",
    "t2-peel": "Point → Explanation → Example → Link",
    "t2-cause": "trigger / result in / stem from / be attributed to",
    "t2-concession": "Admittedly X; however Y; therefore Z.",
    "t2-policy": "if + condition, policy + should/would + base verb",
    "t2-conclusion": "position restatement → main reasons → implication/recommendation",
    "t2-advanced": "The reason why...is that... / Notwithstanding + noun phrase",
    "sp-part1": "direct answer → reason → example/detail",
    "sp-part2": "Situation → Task → Action → Result → Learning",
    "sp-part3": "claim → reason/example → qualification or prediction",
    "sp-markers": "to be honest / as a matter of fact / if you ask me / that said",
    "ph-stress": "stress content words; reduce unstressed function words",
    "ph-linking": "consonant → vowel; identical consonants merge; vowel → glide",
    "ph-weak": "and / to / for / can / of / have",
    "ph-chunk": "one thought group = one breath group",
    "ph-3rd-s": "he/she/it + present simple verb-s",
    "ph-he-she": "referent + consistent pronoun",
    "sp-traps": "natural collocations; correct prepositions; accurate pronouns and word forms",
    "sp-phrasal": "everyday phrasal verb ↔ precise formal verb",
    "cr-grammar10": "agreement / tense / articles / countability / verb forms / prepositions / comparison / conditionals / relative clauses / sentence boundaries",
    "cr-task1fatal": "visual / unit / category / figure / decimal / overview / preposition / tense",
    "cr-band": "Band 6: direct and simple; Band 8: precise, varied and controlled",
    "cr-vocab30": "basic expression → precise academic collocation",
    "cr-native30": "literal translation → natural phrasing for context and register"
  };
  const vocabularyMeaningEnglish = {
    fundamental: "forming an essential basis; central or primary",
    approach: "a method or way of dealing with a situation",
    appropriate: "suitable or proper for a particular purpose",
    complicated: "made up of many connected parts; difficult to understand",
    strategy: "a planned method for achieving a long-term goal",
    agent: "a person or force that produces change",
    associate: "to connect one idea or thing with another",
    property: "a building or land; also a quality of something",
    represent: "to stand for, depict, or be an example of something",
    boredom: "the state of feeling uninterested",
    despite: "without being prevented by; in spite of",
    adapt: "to adjust to new conditions",
    deposit: "a sum of money paid or saved; also material left by a process",
    proportion: "a part or share considered in relation to the whole",
    reserve: "a supply kept for future use",
    extend: "to make something longer, larger, or available to more people",
    recommend: "to advise or suggest as suitable",
    award: "a prize or formal recognition",
    purchase: "to buy something",
    rarely: "not often",
    unwind: "to relax after effort or stress",
    alternative: "another option that can be used instead",
    "take a stroll": "to take a relaxed walk",
    vibe: "the distinctive atmosphere or feeling of a place or situation",
    peaceful: "calm and free from disturbance",
    crucial: "extremely important to the outcome",
    detrimental: "causing harm or damage",
    ubiquitous: "present or found almost everywhere",
    alleviate: "to make a problem, pain, or burden less severe",
    mitigate: "to reduce the severity or harmful effects of something",
    flourish: "to grow or develop successfully",
    inevitable: "certain to happen and difficult to avoid",
    allocate: "to distribute resources for a particular purpose",
    profound: "very great or having a deep and lasting effect",
    abundant: "available in large quantities",
    implement: "to put a plan or policy into effect",
    conducive: "making a particular result or condition more likely",
    foster: "to encourage the development of something",
    deter: "to discourage someone from taking an action",
    invaluable: "extremely useful or important",
    indispensable: "so necessary that it cannot be dispensed with",
    lucrative: "producing a large financial profit",
    profitable: "yielding a financial gain",
    substantial: "large or important in amount or degree",
    cultivate: "to develop a skill, quality, or relationship",
    endeavor: "a serious or determined effort",
    resilient: "able to recover quickly from difficulty",
    simultaneously: "at the same time",
    consequently: "as a result",
    nevertheless: "despite what has just been said",
    exacerbate: "to make a problem or negative condition worse",
    prevalent: "common or widespread in a particular place or group",
    tackle: "to make a determined effort to deal with a problem",
    catalyst: "a person or event that causes change or action",
    prosperous: "successful, especially in economic terms",
    feasible: "possible and practical to do",
    ambiguous: "open to more than one interpretation; unclear",
    perceive: "to notice, understand, or interpret something",
    incentivize: "to encourage an action by offering a reward or benefit",
    obsolete: "no longer used because something newer exists",
    pivotal: "of crucial importance in a process or development",
    ameliorate: "to improve a difficult or unsatisfactory situation",
    disparity: "a marked difference or inequality",
    emulate: "to imitate someone or something, often to achieve similar success",
    foremost: "most important or prominent",
    heed: "to pay attention to advice, a warning, or information",
    imminent: "about to happen very soon",
    pervasive: "spreading widely throughout a group or area",
    substantiate: "to support a claim with evidence",
    versatile: "able to be used in many ways or perform many functions",
    pragmatic: "focused on practical solutions and real conditions",
    proliferation: "a rapid increase in number or spread",
    jeopardize: "to put someone or something at risk",
    cognitive: "relating to thought, learning, or understanding",
    lucid: "clear and easy to understand",
    scrutinize: "to examine something very carefully",
    viable: "capable of working successfully or continuing",
    compel: "to force or strongly persuade someone to act",
    augment: "to increase or improve by adding to something",
    myriad: "a very large number or wide variety",
    impediment: "something that delays or prevents progress",
    obscure: "unclear or difficult to understand; also, to hide meaning",
    meticulous: "showing great care and attention to detail",
    deteriorate: "to become progressively worse",
    paradigm: "a typical model or framework; a paradigm shift is a fundamental change",
    exemplify: "to show or illustrate a principle through an example",
    intermittent: "stopping and starting at intervals",
    surmount: "to overcome a difficulty or obstacle",
    conspicuous: "easy to notice or attract attention",
    diminish: "to make or become smaller or less important",
    eradicate: "to destroy or remove something completely",
    altruistic: "showing concern for others without seeking personal benefit",
    precipitate: "to cause an event, especially a sudden or serious one, to happen",
    proponent: "a person who supports or argues for a proposal",
    deleterious: "harmful, often in a gradual or less obvious way",
    disseminate: "to spread information or knowledge widely",
    equitable: "fair and impartial",
    cognizant: "aware of or informed about something",
    inherent: "existing as a natural or essential part of something",
    holistic: "considering the whole system rather than isolated parts",
    stagnant: "showing little or no movement, growth, or development",
    unprecedented: "never known or experienced before",
    fluctuate: "to rise and fall irregularly",
    surpass: "to exceed or do better than something",
    conundrum: "a confusing and difficult problem",
    empirical: "based on observation, experience, or measured evidence",
    salient: "the most noticeable or important",
    exorbitant: "unreasonably high, especially in price or cost",
    plausible: "seeming reasonable or likely to be true",
    juxtaposition: "the placement of contrasting things close together",
    autonomy: "the ability or right to make independent decisions",
    complacent: "too satisfied with oneself to recognise a need for change",
    proclivity: "a natural tendency to behave in a particular way",
    superficial: "concerned only with the surface; not deep or thorough",
    impetus: "a force or reason that makes a process happen more quickly",
    pernicious: "having a harmful effect, especially one that develops gradually",
    capricious: "changing suddenly and unpredictably",
    disparate: "fundamentally different in kind or character",
    synergy: "an improved result produced by two or more elements working together",
    prolific: "producing a large amount or number",
    reticent: "unwilling to speak freely or reveal one's thoughts",
    venerable: "respected because of age, experience, or wisdom",
    amorphous: "without a clear shape, form, or structure",
    funds: "money available or allocated for a particular purpose",
    "impact / impacts": "an effect or influence; use singular or plural according to the number of effects",
    data: "information collected for analysis",
    mental: "relating to the mind, thinking, or psychological wellbeing",
    society: "a community of people or the social order in which they live"
  };
  const titleNoteEnglish = {
    "e-gerund": "Use a gerund after a preposition because the verb functions as a noun.",
    "e-leadto": "In lead to, to is a preposition; instead of also takes a gerund.",
    "e-wordforms": "Choose the part of speech required by the sentence slot, not a similar-looking word.",
    "e-passive-v3": "A passive verb requires a form of be followed by a past participle.",
    "e-tense-mix": "Keep the time reference consistent when describing completed historical data.",
    "e-pronouns": "A pronoun must match its antecedent in number and have a clear reference.",
    "e-dangling": "The subject of the main clause must perform the action in an opening participle phrase.",
    "e-double-clause": "Use either although or but to mark the contrast, not both in the same clause pair.",
    "e-typhoon": "Repair word form, spelling, and collocation before treating a sentence as a model.",
    "e-t1-chart": "Verify visual type, category, units, decimal notation, and values against the source.",
    "e-t1-verbstack": "Use one main predicate and distinguish a linking verb from a noun phrase.",
    "e-t1-prepositions": "Use at for a value, by for a change, from–to for endpoints, and between–and for a period.",
    "e-t1-words": "Replace literal translations with established academic collocations.",
    "e-collocation": "Learn the word partnership as a unit rather than translating each word separately.",
    "e-taking": "Taking into account is already complete and must not be followed by of.",
    "g-sentence": "Identify the subject and main verb first, then build detail around a sound clause pattern.",
    "g-agreement": "Find the true head of the subject; intervening phrases do not control the verb.",
    "g-tense": "Choose tense from the time reference and whether the event is complete or ongoing.",
    "g-article": "Use articles according to countability and whether the reference is generic or specific.",
    "g-countability": "Learn whether a noun is countable; uncountable nouns do not take a regular plural.",
    "g-relative": "A relative clause must attach to a clear antecedent and contain no redundant subject.",
    "g-noun-clause": "A noun clause occupies a subject or object position and retains statement word order.",
    "g-participle": "A participle phrase must have a logical subject that matches the main clause.",
    "g-concession": "A concession recognises a limitation before the writer advances a clear position.",
    "g-cleft": "Cleft structures place the information that matters most in focus.",
    "g-inversion": "A negative adverbial at the beginning triggers auxiliary–subject inversion.",
    "g-v2": "Use used to for past states; would is normally reserved for repeated past actions.",
    "g-cond-zero": "Use present forms for general truths and a present condition plus a future result for likely outcomes.",
    "g-cond-second": "Use a past form in the if-clause for an unreal or remote present condition.",
    "g-cond-third": "Use past perfect in the condition and would have plus a past participle for an unreal past result.",
    "g-mixed-cond": "Match the time of the condition and result separately when they refer to different periods.",
    "g-passive": "Use be plus a past participle when the action or affected object is more important than the agent.",
    "t1-flow": "Check the chart type, time span, categories, units, and key comparisons before writing.",
    "t1-intro": "Paraphrase the visual, subject, time, place, and unit without adding an opinion.",
    "t1-overview": "Select the dominant trend and the most meaningful contrast; reserve detail figures for body paragraphs.",
    "t1-trend": "Use an intransitive trend verb and attach by to the amount of change.",
    "t1-noun": "Alternate accurate verb and noun patterns to avoid repetitive reporting.",
    "t1-fluctuation": "Describe variation and extremes precisely; peak can function as an intransitive verb.",
    "t1-proportion": "Use account for or make up to report a share of a whole.",
    "t1-comparison": "Use that of for a singular measure and those of for plural measures.",
    "t1-prepositions": "The preposition determines whether the sentence reports a value, change, range, or period.",
    "t1-format": "Use a decimal point in English and preserve the correct spacing and unit.",
    "t1-skeleton": "Organise the report as paraphrase, overview, and two purposeful detail paragraphs.",
    "t2-intro": "Introduce the issue and state a direct position that answers the exact prompt.",
    "t2-peel": "Build one paragraph around one point, its explanation, an example, and a link.",
    "t2-cause": "Choose a causal verb that accurately expresses the relationship and strength of the claim.",
    "t2-concession": "Acknowledge a valid counterpoint, then explain the more important limitation or factor.",
    "t2-policy": "Match a feasible policy to the cause and identify its likely effect.",
    "t2-conclusion": "Restate the position and synthesise the reasons without introducing new evidence.",
    "t2-advanced": "Use complex structures only when their grammar and logical relationship remain clear.",
    "sp-part1": "Answer directly, give a reason, and add one personal detail.",
    "sp-part2": "Use a clear story timeline and shift tense only when the time reference changes.",
    "sp-part3": "Develop broader claims with reasons, examples, comparison, or a qualified prediction.",
    "sp-markers": "Use discourse markers to signal a real relationship, not to fill every pause.",
    "ph-stress": "Stress content words and reduce unstressed function words to create natural rhythm.",
    "ph-linking": "Connect adjacent sounds naturally while keeping each word intelligible.",
    "ph-weak": "Recognise reduced forms of frequent function words in fluent speech.",
    "ph-chunk": "Group words by meaning and pause at natural clause boundaries.",
    "ph-3rd-s": "Keep the third-person singular ending audible in present simple forms.",
    "ph-he-she": "Select a pronoun that matches the referent and keep it consistent.",
    "sp-traps": "Replace literal translations with natural, context-appropriate English.",
    "sp-phrasal": "Choose a phrasal verb or formal alternative according to register and meaning.",
    "cr-grammar10": "Run a systematic final check for recurring grammar errors.",
    "cr-task1fatal": "Verify that all required visual information, units, comparisons, and time references are accurate.",
    "cr-band": "Higher-band writing is precise and controlled, not merely more complicated.",
    "cr-vocab30": "Choose vocabulary for meaning and collocation, not for rarity alone.",
    "cr-native30": "Use conventional phrasing and adjust directness to the social or professional setting."
  };
  const vocabularyPartOfSpeech = {
    noun: "agent approach strategy associate property boredom deposit proportion reserve award purchase alternative catalyst deposit endeavor disparity proliferation myriad impediment paradigm proponent conundrum juxtaposition autonomy proclivity impetus synergy funds data society vibe",
    verb: "represent adapt extend recommend purchase reserve cultivate implement foster deter alleviate mitigate allocate incentivize perceive ameliorate emulate heed substantiate disseminate jeopardize scrutinize compel augment deteriorate exemplify surmount diminish eradicate precipitate tackle flourish fluctuate surpass unwind exacerbate endeavor",
    adjective: "fundamental appropriate complicated peaceful crucial detrimental ubiquitous inevitable profound abundant conducive invaluable indispensable lucrative profitable substantial resilient prevalent prosperous feasible ambiguous obsolete pivotal foremost imminent pervasive versatile pragmatic cognitive lucid viable obscure meticulous intermittent conspicuous altruistic deleterious equitable cognizant inherent holistic stagnant unprecedented empirical salient exorbitant plausible complacent superficial pernicious capricious disparate prolific reticent venerable amorphous mental",
    adverb: "rarely simultaneously consequently nevertheless",
    preposition: "despite",
    phrase: "take a stroll"
  };
  const groupUpgrades = {
    "因果与推动": ["act as a catalyst for", "provide the impetus for", "pave the way for"],
    "增减与变化": ["experience a marked increase", "fluctuate within a range", "undergo a gradual decline"],
    "问题与危机": ["pose a significant threat to", "exacerbate existing pressures", "a major impediment to"],
    "解决与改善": ["implement targeted measures", "alleviate pressure on", "a viable long-term alternative"],
    "评价与特征": ["play a pivotal role in", "have a profound influence on", "a substantial contribution to"],
    "论证与逻辑": ["empirical evidence suggests", "substantiate a claim", "by contrast"],
    "日常拓展": ["unwind after a stressful day", "make a practical choice", "a welcoming atmosphere"]
  };
  const examplesByModule = {
    0: [
      "Although the proposal is costly, it may improve access to essential services.",
      "Individuals can gain experience without putting their long-term wellbeing at risk."
    ],
    1: [
      "If local authorities invested in rail, fewer commuters would rely on private cars.",
      "The expansion of online learning, which widened access, also created new demands on teachers."
    ],
    2: [
      "Overall, the proportion rose steadily, whereas the figure for the smallest category remained stable.",
      "The materials are sorted, heated and transferred to the final processing stage."
    ],
    3: [
      "Targeted investment can widen access to education, provided that funding is evaluated transparently.",
      "Although automation may displace some workers, reskilling can create pathways into new roles."
    ],
    4: [
      "To be honest, I prefer a quieter neighbourhood because it helps me concentrate.",
      "I have been practising regularly, so I feel more confident speaking in public."
    ],
    5: [
      "A substantial proportion of households could benefit from more reliable public transport.",
      "The evidence suggests that targeted investment can alleviate pressure on local services."
    ],
    6: [
      "The number of participants increased, although the rate of growth later slowed.",
      "This policy may prove beneficial if its costs and outcomes are monitored carefully."
    ]
  };
  const scoreDimensions = {
    0: ["GRA", "LR", "TA"],
    1: ["GRA", "CC"],
    2: ["TA", "CC", "GRA"],
    3: ["TR", "CC", "LR", "GRA"],
    4: ["FC", "PR", "LR"],
    5: ["LR", "GRA"],
    6: ["TR", "TA", "GRA", "LR"]
  };
  const priorityKey = {
    "高频必背": "priorityHigh",
    "个人易错": "priorityError",
    "易错警示": "priorityError",
    "进阶加分": "priorityAdvanced",
    "Band 8 进阶": "priorityAdvanced",
    "日常拓展": "priorityDaily",
    "雅思写作必备": "priorityVocabulary"
  };
  const errorEnglish = {
    "g-sentence": ["Overloading one sentence with verbs or clauses", "Establish the subject and main verb before adding modifiers or subordinate clauses."],
    "t1-skeleton": ["Using four paragraphs without clear functions", "Paraphrase the task, summarise the overview, then group details into two purposeful body paragraphs."],
    "t2-peel": ["Packing several unrelated claims into one paragraph", "Develop one controlling point through explanation, an example, and a link."],
    "t2-conclusion": ["Introducing a new argument in the conclusion", "Restate the position and synthesise the main reasons without copying the introduction."],
    "sp-part2": ["Listing unrelated past-tense events", "Use a clear timeline: setting, task, action, result, and what you learned."],
    "ph-stress": ["Reading every word with equal stress", "Stress content words and reduce unstressed function words."],
    "ph-linking": ["Pronouncing every word in isolation", "Link adjacent sounds naturally while keeping each word intelligible."],
    "ph-weak": ["Giving every function word full stress", "Reduce common function words when they are unstressed."],
    "ph-he-she": ["Switching inconsistently between he and she", "Choose a pronoun that matches the referent and keep it consistent."],
    "cr-grammar10": ["Checking sentences by intuition alone", "Check each recurring grammar point systematically, then reread the full response."]
  };
  const hasHan = value => /\p{Script=Han}/u.test(String(value || ""));
  const modules = moduleParts.map((cards, id) => ({
    id,
    titleKey: moduleTitleKeys[id],
    subtitleKey: moduleSubtitleKeys[id],
    groups: moduleGroups[id],
    featured: id === 0,
    count: cards.length
  }));
  const allCards = moduleParts.flat();
  const ids = new Set();
  for (const card of allCards) {
    if (ids.has(card.id)) throw new Error(`Duplicate IELTS card ID: ${card.id}`);
    ids.add(card.id);
    if (!Number.isInteger(card.module) || !modules[card.module]) {
      throw new Error(`IELTS card has invalid module assignment: ${card.id}`);
    }
  }

  function localize(text, language) {
    if (language === "zh-TW") return window.IELTS_I18N.traditional(text);
    return text;
  }
  function localeBundle(zhCN, en) {
    return { zhCN, zhTW: localize(zhCN, "zh-TW"), en };
  }
  function englishGroup(card) {
    return groupEnglish[card.subgroup] || groupEnglish["论证与逻辑"];
  }
  function makeExamples(card) {
    const bank = examplesByModule[card.module] || examplesByModule[6];
    const authored = Array.isArray(card.extraExamples) ? card.extraExamples : [];
    const rows = [{
      text: card.example,
      note: localeBundle(
        card.meaning,
        card.englishMeaning || titleNoteEnglish[card.id] || `This sentence demonstrates ${card.englishTitle || card.title}; adapt the pattern to the task and topic.`
      )
    }];
    for (let i = 0; i < 2; i += 1) {
      const sample = authored[i] || bank[i];
      rows.push({
        text: typeof sample === "string" ? sample : sample.text,
        note: localeBundle(
          typeof sample === "string" ? "跨话题迁移：观察句子如何把规则或搭配放入真实雅思话题。" : sample.noteCN,
          typeof sample === "string" ? `Topic transfer: notice how the pattern works in a high-frequency IELTS context.` : sample.noteEN
        )
      });
    }
    return rows;
  }
  function getVocabularyPos(word) {
    const specialCases = { "impact / impacts": "noun", "take a stroll": "phrase" };
    let matchedPart = specialCases[word];
    if (!matchedPart) {
      for (const [part, words] of Object.entries(vocabularyPartOfSpeech)) {
        if (words.split(" ").includes(word)) {
          matchedPart = part;
          break;
        }
      }
    }
    if (matchedPart) {
      const part = matchedPart;
      const labels = {
        noun: ["名词", "名詞", "noun"],
        verb: ["动词", "動詞", "verb"],
        adjective: ["形容词", "形容詞", "adjective"],
        adverb: ["副词", "副詞", "adverb"],
        preposition: ["介词", "介詞", "preposition"],
        phrase: ["短语", "片語", "phrase"]
      }[part] || ["词组", "詞組", "lexical item"];
      return localeBundle(labels[0], labels[2]);
    }
    return localeBundle("词组", "lexical item");
  }
  function makeUpgrades(card, formulaEnglishText) {
    const group = card.subgroup === "日常拓展" ? "日常拓展" : card.subgroup;
    const bank = groupUpgrades[group] || groupUpgrades["论证与逻辑"];
    const detailPhrases = String(card.details || "")
      .split(/[;；\n。]/)
      .map(value => value.trim())
      .filter(value => value && /[A-Za-z]/.test(value) && !hasHan(value));
    const preferred = [formulaEnglishText, ...(card.collocations || []), ...detailPhrases, ...bank]
      .map(value => String(value).trim())
      .filter(value => value && !hasHan(value));
    return [...new Set(preferred)].slice(0, 5).concat(
      [...bank, "use a precise, topic-appropriate collocation"].filter(value => !preferred.includes(value))
    ).slice(0, 5);
  }
  function makeDrill(card, meaningEnglish, wrongEnglish, rightEnglish) {
    const isVocab = card.module === 5;
    let prompt = card.drillPrompt && !hasHan(card.drillPrompt) ? card.drillPrompt : "";
    let answer = card.drillAnswer && !hasHan(card.drillAnswer) ? card.drillAnswer : "";
    if (!prompt) {
      if (isVocab) {
        const escaped = card.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const blanked = card.example.replace(new RegExp(escaped, "i"), "_____");
        prompt = blanked === card.example ? `Use “${card.title}” in a sentence about education or society.` : `Complete the sentence: ${blanked}`;
      } else {
        prompt = `Correct or improve this expression: ${wrongEnglish}`;
      }
    }
    if (!answer) answer = isVocab ? card.example : rightEnglish;
    const promptEnglish = card.drillPrompt && !hasHan(card.drillPrompt)
      ? card.drillPrompt
      : (isVocab ? `Complete the sentence or use “${card.title}” accurately: ${prompt}` : `Correct or improve: ${wrongEnglish}`);
    return {
      prompt: localeBundle(`请完成或改写：${prompt}`, promptEnglish),
      answer: localeBundle(answer, answer),
      explanation: localeBundle(card.meaning, card.drillExplanation || meaningEnglish)
    };
  }
  function enrich(card) {
    const titleEn = card.englishTitle || titleEnglish[card.id] || card.title;
    const meaningEn = card.englishMeaning || vocabularyMeaningEnglish[card.title] || titleNoteEnglish[card.id] ||
      `Use ${titleEn} to express the intended meaning accurately. Follow the pattern “${card.formula}” and check that the form fits the sentence.`;
    const formulaEn = card.englishFormula || formulaEnglish[card.id] ||
      (card.module === 5 ? card.formula.replace("：", ": ") : card.formula);
    const mappedError = errorEnglish[card.id];
    const wrongEn = card.englishWrong || mappedError?.[0] ||
      (hasHan(card.wrong) ? (card.module === 5 ? "A vague definition or a literal translation" : `A common error related to ${titleEn.toLowerCase()}`) : card.wrong);
    const rightEn = card.englishRight || mappedError?.[1] ||
      (hasHan(card.right) ? (card.module === 5 ? meaningEn : `Use the pattern “${formulaEn}”.`) : card.right);
    const diagnosisEn = card.englishDiagnosis ||
      (mappedError ? mappedError[1] : card.module === 5
        ? "Learn the precise meaning and use an established collocation rather than relying on a vague gloss or literal translation."
        : `Use “${rightEn}” instead of “${wrongEn}”. ${titleNoteEnglish[card.id] || meaningEn}`);
    const diagnosisCN = card.englishDiagnosis
      ? `${card.meaning} 错例：${card.wrong}；建议：${card.right}。`
      : `错例：${card.wrong}；正确表达：${card.right}。${card.meaning}`;
    const ratingDimension = scoreDimensions[card.module].find(code =>
      (code === "LR" && /词汇|搭配|表达/.test(card.subgroup)) ||
      (code === "PR" && /发音/.test(card.subgroup)) ||
      (code === "FC" && /口语/.test(card.subgroup)) ||
      (code === "TA" && /Task 1/.test(card.subgroup)) ||
      (code === "TR" && /立场|论证/.test(card.subgroup)) ||
      (code === "CC" && /衔接|论证/.test(card.subgroup)) ||
      (code === "GRA" && /语法|句型|时态|分词|条件/.test(card.subgroup))
    ) || scoreDimensions[card.module][0];
    const translations = {
      title: localeBundle(card.title, titleEn),
      subgroup: localeBundle(card.subgroup, englishGroup(card)),
      explanation: localeBundle(card.meaning, meaningEn),
      formula: localeBundle(card.formula, formulaEn),
      details: localeBundle(card.details || card.meaning, card.englishDetails || meaningEn),
      diagnosis: localeBundle(diagnosisCN, diagnosisEn),
      wrong: localeBundle(card.wrong, wrongEn),
      right: localeBundle(card.right, rightEn),
      exampleNote: localeBundle("观察例句中的规则、搭配和语境，再尝试迁移到新的话题。", `Notice the form and collocation in context, then transfer the pattern to another IELTS topic.`)
    };
    const vocabulary = card.module === 5 ? {
      partOfSpeech: getVocabularyPos(card.title),
      definition: translations.explanation,
      collocation: card.formula.replace(`${card.title}：`, ""),
      extensions: makeUpgrades(card, formulaEn)
    } : null;
    const drill = makeDrill(card, meaningEn, wrongEn, rightEn);
    const examples = makeExamples(card);
    return {
      ...card,
      module: Number(card.module),
      translations,
      ratingDimension,
      priorityKey: priorityKey[card.priority] || "priorityHigh",
      examples,
      upgrades: makeUpgrades(card, formulaEn),
      drill,
      vocabulary
    };
  }

  window.IELTS_MODULES = modules;
  window.IELTS_GROUP_LABELS = groupEnglish;
  window.IELTS_DATA = allCards.map(enrich);
  window.IELTS_MODULE_DISTRIBUTION = modules.map(module => ({
    id: module.id,
    count: window.IELTS_DATA.filter(card => card.module === module.id).length
  }));
  window.IELTS_DATA_ORPHANS = window.IELTS_DATA.filter(card => !modules.some(module => module.id === card.module));
})();
