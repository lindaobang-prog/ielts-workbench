(function () {
  const i18n = window.IELTS_I18N;
  const cards = window.IELTS_DATA;
  const modules = window.IELTS_MODULES;
  if (!i18n || !Array.isArray(cards) || !Array.isArray(modules) || cards.length === 0) {
    throw new Error("IELTS workspace failed to load its language dictionary or learning data.");
  }

  const progressKeys = {
    mastered: "ielts-mastered",
    weak: "ielts-weak-cards",
    lastCard: "ielts-last-card",
    language: "ielts-language"
  };
  const aliasMap = {
    sv5:"g-sentence", sva:"g-agreement", tense:"g-tense", article:"g-article",
    nouncount:"g-countability", relative:"g-relative", cleft:"g-cleft",
    concession:"g-concession", nounclause:"g-noun-clause", participle:"g-participle",
    inversion:"g-inversion", dangling:"e-dangling", preposition:"e-gerund",
    pronouns:"e-pronouns", verbstack:"e-t1-verbstack", t1numbers:"t1-prepositions",
    t1trends:"t1-trend", t1overview:"t1-overview", t1structure:"t1-flow",
    t2body:"t2-peel", t2intro:"t2-intro", t2conclusion:"t2-conclusion",
    t2concession:"t2-concession", speaking1:"sp-part1", speaking2:"sp-part2",
    speaking3:"sp-conditional", "native-turnon":"sp-traps"
  };
  const mastered = new Set(readProgress(progressKeys.mastered));
  const weakCards = new Set(readProgress(progressKeys.weak));
  const translationHistoryKey = "ielts-translation-history";
  let language = localStorage.getItem(progressKeys.language) || "zh-CN";
  if (!i18n.languages.includes(language)) language = "zh-CN";
  let selectedCardId = localStorage.getItem(progressKeys.lastCard);
  if (!cards.some(card => card.id === selectedCardId)) selectedCardId = cards[0].id;
  let activeFilter = "全部";
  let currentModuleId = null;
  let recallOn = false;
  let practiceMode = "sentence";
  let translationHistory = readTranslationHistory();
  let translationSource = "zh-CN";
  let translationTarget = "en";
  let translationDirectionManual = false;
  let translationInFlight = false;
  let currentTranslation = "";

  for (const [oldId, newId] of Object.entries(aliasMap)) {
    if (mastered.has(oldId)) mastered.add(newId);
    if (weakCards.has(oldId)) weakCards.add(newId);
  }
  saveProgress(progressKeys.mastered, mastered);
  saveProgress(progressKeys.weak, weakCards);

  function readProgress(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value.filter(item => typeof item === "string") : [];
    } catch (error) {
      console.error(`Unable to read learning progress from ${key}.`, error);
      return [];
    }
  }

  function readTranslationHistory() {
    try {
      const value = JSON.parse(localStorage.getItem(translationHistoryKey) || "[]");
      if (!Array.isArray(value)) return [];
      return value
        .filter(item => item && typeof item.input === "string" && typeof item.translation === "string")
        .slice(0, 10)
        .map(item => ({
          input: item.input,
          translation: item.translation,
          source: typeof item.source === "string" ? item.source : "zh-CN",
          target: typeof item.target === "string" ? item.target : "en",
          upgrades: Array.isArray(item.upgrades) ? item.upgrades.filter(value => typeof value === "string") : [],
          tip: typeof item.tip === "string" ? item.tip : ""
        }));
    } catch (error) {
      console.error("Unable to read translation history.", error);
      return [];
    }
  }

  function saveProgress(key, values) {
    localStorage.setItem(key, JSON.stringify([...values]));
  }

  function t(key, values = {}) {
    return i18n.t(key, language, values);
  }

  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlight(text, query = "") {
    let output = escapeHTML(text);
    const terms = [query].filter(Boolean).map(value => value.trim()).filter(Boolean);
    for (const term of terms) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      output = output.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
    }
    return output;
  }

  function currentLanguageText(bundle) {
    if (typeof bundle === "string") return bundle;
    const key = language === "zh-TW" ? "zhTW" : language === "zh-CN" ? "zhCN" : "en";
    return bundle?.[key] || bundle?.zhCN || "";
  }

  function getCard(id) {
    return cards.find(card => card.id === id);
  }

  function getModule(id) {
    return modules.find(module => module.id === Number(id));
  }

  function getLocalizedModule(module, field) {
    return t(field === "title" ? module.titleKey : module.subtitleKey);
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.title = t("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(element => {
      element.title = t(element.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
      element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
    document.querySelectorAll("[data-filter-key]").forEach(element => {
      element.textContent = t(element.dataset.filterKey);
    });
    document.querySelectorAll("[data-language]").forEach(element => {
      const selected = element.dataset.language === language;
      element.setAttribute("aria-pressed", String(selected));
      element.classList.toggle("active", selected);
    });
    localStorage.setItem(progressKeys.language, language);
    updateProgress();
    renderDirectory();
    renderLecture();
    updatePracticeContext();
    if (!translationDirectionManual && !translationInFlight) detectTranslationDirection();
    updateTranslationDirection();
    renderTranslationHistory();
  }

  function searchableText(card) {
    return [
      card.translations.title.zhCN, card.translations.title.zhTW, card.translations.title.en,
      card.formula, card.example, card.meaning, card.wrong, card.right, card.details,
      card.translations.formula.zhCN, card.translations.formula.zhTW, card.translations.formula.en,
      card.translations.wrong.zhCN, card.translations.wrong.zhTW, card.translations.wrong.en,
      card.translations.right.zhCN, card.translations.right.zhTW, card.translations.right.en,
      card.source, card.vocabulary?.collocation, card.vocabulary?.definition.zhCN,
      card.vocabulary?.definition.zhTW, card.vocabulary?.definition.en,
      ...card.examples.map(example => example.text), ...card.upgrades
    ].filter(Boolean).join(" ").toLocaleLowerCase();
  }

  function filteredCards() {
    const query = document.getElementById("outlineSearch").value.trim().toLocaleLowerCase();
    return cards.filter(card => {
      if (activeFilter === "我的错题" && card.module !== 0) return false;
      if (activeFilter === "语法" && !card.filters.includes("语法")) return false;
      if (activeFilter === "Task 1" && !card.filters.includes("Task 1")) return false;
      if (activeFilter === "Task 2" && !card.filters.includes("Task 2")) return false;
      if (activeFilter === "口语与发音" && !card.filters.includes("口语") && !card.filters.includes("口语与发音")) return false;
      if (activeFilter === "词汇" && !card.filters.includes("词汇") && !card.filters.includes("雅思核心")) return false;
      if (activeFilter === "日常拓展" && !card.filters.includes("日常拓展")) return false;
      if (activeFilter === "冲刺对照" && !card.filters.includes("冲刺对照")) return false;
      return !query || searchableText(card).includes(query);
    });
  }

  function updateProgress() {
    const masteredCount = cards.filter(card => mastered.has(card.id)).length;
    const percent = cards.length ? Math.round(masteredCount / cards.length * 100) : 0;
    const progressCount = document.getElementById("progressCount");
    progressCount.textContent = language === "en"
      ? `Mastered ${masteredCount} / ${cards.length} (${percent}%)`
      : `${t("mastered")} ${masteredCount} / ${cards.length}（${percent}%）`;
    document.getElementById("progressBar").style.width = `${percent}%`;
    const weakCount = cards.filter(card => weakCards.has(card.id) && !mastered.has(card.id)).length;
    document.getElementById("weakCount").textContent = weakCount;
    document.getElementById("reviewWeakButton").setAttribute("aria-label", `${t("reviewWeak")} ${weakCount}`);
  }

  function moduleProgress(moduleId) {
    const list = cards.filter(card => card.module === moduleId);
    const done = list.filter(card => mastered.has(card.id)).length;
    const weak = list.filter(card => weakCards.has(card.id) && !mastered.has(card.id)).length;
    return { list, done, weak, percent: list.length ? Math.round(done / list.length * 100) : 0 };
  }

  function ratingLabel(card) {
    const key = {
      TR: "dimensionTR", CC: "dimensionCC", LR: "dimensionLR",
      GRA: "dimensionGRA", TA: "dimensionTA", FC: "dimensionFC", PR: "dimensionPR"
    }[card.ratingDimension] || "dimensionGeneral";
    return t(key);
  }

  function renderDirectory() {
    const grid = document.getElementById("moduleGrid");
    const detail = document.getElementById("moduleDetail");
    const visible = filteredCards();
    const visibleIds = new Set(visible.map(card => card.id));
    if (currentModuleId !== null) {
      grid.hidden = true;
      detail.hidden = false;
      document.getElementById("directoryView").classList.add("module-detail-active");
      renderModuleDetail(currentModuleId, visibleIds);
      return;
    }
    grid.hidden = false;
    detail.hidden = true;
    document.getElementById("directoryView").classList.remove("module-detail-active");
    const orphanCount = window.IELTS_DATA_ORPHANS.length;
    if (orphanCount) {
      grid.innerHTML = `<div class="module-debug-error" role="alert">${escapeHTML(t("moduleError"))}${orphanCount} ${escapeHTML(t("moduleErrorTail"))}</div>`;
      return;
    }
    grid.innerHTML = modules.map(module => {
      const { list, done, weak, percent } = moduleProgress(module.id);
      const matching = list.filter(card => visibleIds.has(card.id)).length;
      if (!matching) return "";
      const title = getLocalizedModule(module, "title");
      const subtitle = getLocalizedModule(module, "subtitle");
      const groups = module.groups.map(group => `<span class="subgroup-chip">${escapeHTML(localizeGroup(group))}</span>`).join("");
      return `<article class="module-card ${module.featured ? "featured" : ""}" tabindex="0" role="button" aria-label="${escapeHTML(t("openModule"))} ${escapeHTML(title)}" data-module-card="${module.id}">
        <div class="module-card-header"><h2>${escapeHTML(title)}</h2>${weak ? `<span class="weak-badge">${escapeHTML(t("pending"))} ${weak}</span>` : ""}</div>
        <p class="module-summary">${escapeHTML(subtitle)}</p>
        <div class="module-progress"><span>${done} / ${list.length}</span><div class="progress-track"><span style="width:${percent}%"></span></div></div>
        <div class="module-subgroups">${groups}</div>
        <button class="module-open" type="button" data-open-module="${module.id}">${escapeHTML(t("openModule"))} → <span>${matching === list.length ? "" : `(${matching} ${escapeHTML(t("matchedItems"))})`}</span></button>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-module-card]").forEach(element => {
      const open = () => openModule(Number(element.dataset.moduleCard));
      element.onclick = event => {
        if (event.target.closest("[data-open-module]")) return;
        open();
      };
      element.onkeydown = event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      };
    });
    grid.querySelectorAll("[data-open-module]").forEach(button => {
      button.onclick = event => {
        event.stopPropagation();
        openModule(Number(button.dataset.openModule));
      };
    });
  }

  function localizeGroup(group) {
    const key = {
      "因果与推动": "groupCause", "增减与变化": "groupChange", "问题与危机": "groupProblems",
      "解决与改善": "groupSolutions", "评价与特征": "groupEvaluation", "论证与逻辑": "groupLogic",
      "日常拓展": "groupEveryday"
    }[group];
    if (key) return t(key);
    if (language === "en") return window.IELTS_GROUP_LABELS[group] || group;
    return language === "zh-TW" ? i18n.traditional(group) : group;
  }

  function openModule(moduleId) {
    currentModuleId = moduleId;
    document.getElementById("directoryView").scrollTop = 0;
    renderDirectory();
    showView("directory");
  }

  function renderModuleDetail(moduleId, visibleIds = new Set(filteredCards().map(card => card.id))) {
    const module = getModule(moduleId);
    const list = cards.filter(card => card.module === Number(moduleId) && visibleIds.has(card.id));
    const title = module ? getLocalizedModule(module, "title") : `Module ${moduleId}`;
    const subtitle = module ? getLocalizedModule(module, "subtitle") : "";
    document.getElementById("moduleDetailLabel").textContent = language === "en"
      ? `Module ${moduleId} · ${list.length} ${t("matchingItems")}`
      : `${language === "zh-TW" ? "模組" : "模块"} ${moduleId} · ${list.length} ${t("matchingItems")}`;
    document.getElementById("moduleDetailTitle").textContent = title;
    document.getElementById("moduleDetailSummary").textContent = subtitle;
    document.getElementById("moduleDetailCount").textContent = `${list.length} / ${module?.count || 0} ${t("itemCount")}`;
    const recallButton = document.getElementById("moduleRecallToggle");
    recallButton.hidden = ![5, 6].includes(Number(moduleId));
    recallButton.textContent = t(recallOn ? "selfTestOff" : "selfTest");
    recallButton.onclick = () => {
      recallOn = !recallOn;
      renderModuleDetail(moduleId, visibleIds);
    };
    const target = document.getElementById("moduleCardList");
    if (!list.length) {
      target.innerHTML = `<div class="module-debug-empty" role="status">${escapeHTML(t("noResults"))}</div>`;
      return;
    }
    target.innerHTML = list.map(card => {
      const badge = mastered.has(card.id)
        ? `<span class="mastered-badge">${escapeHTML(t("mastered"))}</span>`
        : weakCards.has(card.id) ? `<span class="weak-badge">${escapeHTML(t("pending"))}</span>` : "";
      const recallTitle = recallOn && [5, 6].includes(card.module) ? " recall-hidden" : "";
      return `<button class="module-knowledge-card" type="button" data-card-id="${escapeHTML(card.id)}">
        <span class="knowledge-card-main">
          <strong class="recall-title${recallTitle}" data-reveal>${escapeHTML(currentLanguageText(card.translations.title))}</strong>
          <small>${escapeHTML(localizeGroup(card.subgroup))} · ${escapeHTML(ratingLabel(card))} · ${escapeHTML(t(card.priorityKey))}</small>
        </span>
        <span class="knowledge-card-state">${badge}<span aria-hidden="true">→</span></span>
      </button>`;
    }).join("");
    target.querySelectorAll("[data-card-id]").forEach(button => {
      button.onclick = () => selectCard(button.dataset.cardId);
    });
    target.querySelectorAll(".recall-title").forEach(titleElement => {
      titleElement.onclick = event => {
        event.stopPropagation();
        titleElement.classList.toggle("revealed");
      };
    });
  }

  function makeHighlightedExample(example, card, query) {
    const terms = [card.title, card.vocabulary?.collocation, currentLanguageText(card.translations.right)].filter(value => value && value.length > 3);
    let output = escapeHTML(example.text);
    const allTerms = [...terms, query].filter(Boolean).sort((a, b) => b.length - a.length);
    for (const term of allTerms) {
      const escaped = String(term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      output = output.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
    }
    return output;
  }

  function recallClass() {
    return recallOn ? " recall-hidden" : "";
  }

  function renderLecture() {
    const card = getCard(selectedCardId);
    if (!card) return;
    const query = document.getElementById("outlineSearch").value.trim();
    const title = currentLanguageText(card.translations.title);
    const explanation = currentLanguageText(card.translations.explanation);
    const diagnosis = currentLanguageText(card.translations.diagnosis);
    const isRecallModule = card.module === 5 || card.module === 6;
    const recallButton = isRecallModule
      ? `<button class="mem-toggle" id="recallToggle" type="button">${escapeHTML(t(recallOn ? "selfTestOff" : "selfTest"))}</button>`
      : "";
    const examples = card.examples.map((example, index) => `
      <li class="example-item">
        <span class="example-index">${index + 1}</span>
        <div><p>${makeHighlightedExample(example, card, query)}</p><small>${escapeHTML(currentLanguageText(example.note))}</small></div>
      </li>`).join("");
    const upgrades = card.upgrades.map(value => `<li>${highlight(value, query)}</li>`).join("");
    const drillPrompt = currentLanguageText(card.drill.prompt);
    const drillAnswer = currentLanguageText(card.drill.answer);
    const drillExplanation = currentLanguageText(card.drill.explanation);
    const hideForRecall = recallOn && isRecallModule;
    const vocabularyDetails = card.vocabulary
      ? `<div class="vocab-meta"><span>${escapeHTML(currentLanguageText(card.vocabulary.partOfSpeech))}</span><span class="${hideForRecall ? "recall-hidden" : ""}" data-reveal>${escapeHTML(currentLanguageText(card.vocabulary.definition))}</span></div>`
      : "";
    document.getElementById("lectureContent").innerHTML = `
      <div class="card-head">
        <span class="module-tag">${escapeHTML(getLocalizedModule(modules[card.module], "title"))}</span>
        <span class="dimension-tag">${escapeHTML(ratingLabel(card))}</span>
        <span class="priority-tag">${escapeHTML(t(card.priorityKey))}</span>
        <span class="source-tag">${escapeHTML(localizeGroup(card.subgroup))}</span>
      </div>
      <h1>${highlight(title, query)}</h1>
      ${recallButton}
      <section class="deep-section core-card">
        <h2>${escapeHTML(t("formula"))}</h2>
        ${vocabularyDetails}
        <div class="core-rule${hideForRecall ? " recall-hidden" : ""}" data-reveal>${highlight(currentLanguageText(card.translations.formula), query)}</div>
        <p class="core-meaning${hideForRecall ? " recall-hidden" : ""}" data-reveal>${escapeHTML(explanation)}</p>
      </section>
      <section class="deep-section">
        <h2>${escapeHTML(t("trapUpgrade"))}</h2>
        <div class="wrong-right">
          <div class="wrong"><strong>❌ ${language === "en" ? "Common error / Band 5.5–6.0" : language === "zh-TW" ? "常見錯誤／Band 5.5–6.0" : "常见错误 / Band 5.5–6.0"}</strong><p>${highlight(currentLanguageText(card.translations.wrong) || "—", query)}</p></div>
          <div class="right"><strong>✅ ${language === "en" ? "Accurate upgrade / Band 7.5–8.0" : language === "zh-TW" ? "正確升級／Band 7.5–8.0" : "正确升格 / Band 7.5–8.0"}</strong><p>${highlight(currentLanguageText(card.translations.right) || "—", query)}</p></div>
        </div>
        <p class="diagnosis-note">${escapeHTML(diagnosis)}</p>
      </section>
      <section class="deep-section">
        <h2>${escapeHTML(t("examples"))}</h2>
        <ol class="example-list">${examples}</ol>
      </section>
      <section class="deep-section folded-content">
        <details>
          <summary>${escapeHTML(t("collocations"))}</summary>
          <ul class="upgrade-list">${upgrades}</ul>
        </details>
      </section>
      <section class="deep-section folded-content">
        <details class="drill-details">
          <summary>${escapeHTML(t("drill"))}: ${escapeHTML(drillPrompt)}</summary>
          <div class="drill-answer" id="drillAnswer" hidden>
            <p><strong>${escapeHTML(language === "en" ? "Model answer" : language === "zh-TW" ? "參考答案" : "参考答案")}</strong> ${highlight(drillAnswer, query)}</p>
            <p><strong>${escapeHTML(language === "en" ? "Why" : language === "zh-TW" ? "解析" : "解析")}</strong> ${escapeHTML(drillExplanation)}</p>
          </div>
          <button class="answer-reveal" id="answerReveal" type="button">${escapeHTML(t("showAnswer"))}</button>
        </details>
      </section>
      <div class="card-actions">
        <button class="master" id="masterToggle" type="button">${escapeHTML(t(mastered.has(card.id) ? "unmarkMastered" : "markMastered"))}</button>
        <button class="weak" id="weakToggle" type="button">${escapeHTML(t(weakCards.has(card.id) ? "removeWeak" : "addWeak"))}</button>
        <button id="speakButton" type="button">${escapeHTML(t("speech"))}</button>
      </div>
      <details class="source-details"><summary>${escapeHTML(t("details"))}</summary><div class="details-body"><p>${escapeHTML(currentLanguageText(card.translations.details))}</p><p><strong>${escapeHTML(t("source"))}:</strong> ${escapeHTML(card.source || "IELTS study materials")}</p></div></details>`;
    document.getElementById("masterToggle").onclick = toggleMaster;
    document.getElementById("weakToggle").onclick = toggleWeak;
    document.getElementById("speakButton").onclick = () => speak(card.example);
    const recallToggle = document.getElementById("recallToggle");
    if (recallToggle) recallToggle.onclick = () => {
      recallOn = !recallOn;
      renderLecture();
    };
    document.getElementById("answerReveal").onclick = event => {
      const answer = document.getElementById("drillAnswer");
      answer.hidden = !answer.hidden;
      event.currentTarget.textContent = answer.hidden ? t("showAnswer") : t("hideAnswer");
    };
    document.querySelectorAll("[data-reveal]").forEach(element => {
      element.onclick = event => {
        event.stopPropagation();
        element.classList.toggle("revealed");
      };
    });
    updatePracticeContext();
  }

  function toggleMaster() {
    const id = selectedCardId;
    if (mastered.has(id)) mastered.delete(id);
    else {
      mastered.add(id);
      weakCards.delete(id);
    }
    saveProgress(progressKeys.mastered, mastered);
    saveProgress(progressKeys.weak, weakCards);
    updateProgress();
    renderDirectory();
    renderLecture();
  }

  function toggleWeak() {
    const id = selectedCardId;
    if (weakCards.has(id)) weakCards.delete(id);
    else weakCards.add(id);
    saveProgress(progressKeys.weak, weakCards);
    updateProgress();
    renderDirectory();
    renderLecture();
  }

  function selectCard(id) {
    if (!getCard(id)) return;
    selectedCardId = id;
    localStorage.setItem(progressKeys.lastCard, id);
    renderLecture();
    showView("lecture");
  }

  function showView(view) {
    const directory = document.getElementById("directoryView");
    const lecture = document.getElementById("lectureView");
    const translation = document.getElementById("translationView");
    const workbench = document.getElementById("workbenchView");
    directory.hidden = view !== "directory";
    lecture.hidden = view !== "lecture";
    translation.hidden = view !== "translation";
    workbench.classList.toggle("is-open", view === "workbench");
    document.querySelector(".app-shell").classList.toggle("ai-view", view === "workbench");
    if (window.innerWidth < 768) {
      directory.classList.toggle("mobile-hidden", view !== "directory");
      lecture.classList.toggle("mobile-hidden", view !== "lecture");
      translation.classList.toggle("mobile-hidden", view !== "translation");
    }
    document.querySelectorAll(".rail-link").forEach(button => button.classList.toggle("active", button.dataset.desktopView === view));
    document.querySelectorAll(".mobile-tabs button").forEach(button => button.classList.toggle("active", button.dataset.mobileView === view));
  }

  function moveCard(offset) {
    const list = filteredCards();
    const index = list.findIndex(card => card.id === selectedCardId);
    const next = list[index + offset];
    if (next) selectCard(next.id);
  }

  function updatePracticeContext() {
    const card = getCard(selectedCardId);
    if (!card) return;
    document.getElementById("practiceContext").textContent = language === "en"
      ? `Practice focus: ${card.translations.title.en} · Pattern: ${card.translations.formula.en}`
      : `${language === "zh-TW" ? "目前練習" : "当前练习"}：${currentLanguageText(card.translations.title)} · ${currentLanguageText(card.translations.formula)}`;
  }

  function speak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = localStorage.getItem("ielts-voice-accent") || "en-US";
    speechSynthesis.speak(utterance);
  }

  function detectTranslationDirection(text) {
    const hasChinese = /[\u4e00-\u9fff]/.test(text || "");
    translationSource = hasChinese ? "zh-CN" : "en";
    translationTarget = hasChinese ? "en" : language === "zh-TW" ? "zh-TW" : "zh-CN";
  }

  function translationLanguageName(code) {
    if (code === "en") return t("translationEnglish");
    if (code === "zh-TW") return t("translationTraditional");
    if (code === "zh-CN") return t("translationSimplified");
    return t("translationChinese");
  }

  function updateTranslationDirection() {
    const label = document.getElementById("translationDirectionLabel");
    const mode = document.getElementById("translationModeLabel");
    if (!label || !mode) return;
    label.textContent = `${translationLanguageName(translationSource)} → ${translationLanguageName(translationTarget)}`;
    mode.textContent = t(translationDirectionManual ? "translationManualMode" : "translationAutoMode");
  }

  function splitLongTranslationPart(text, limit) {
    const characters = Array.from(text);
    const chunks = [];
    let offset = 0;
    while (offset < characters.length) {
      let end = Math.min(offset + limit, characters.length);
      if (end < characters.length) {
        const candidate = characters.slice(offset, end).join("");
        const boundary = Math.max(
          candidate.lastIndexOf(" "),
          candidate.lastIndexOf("\n"),
          candidate.lastIndexOf(","),
          candidate.lastIndexOf("，"),
          candidate.lastIndexOf("、"),
          candidate.lastIndexOf(";"),
          candidate.lastIndexOf("；")
        );
        if (boundary > limit * 0.55) end = offset + Array.from(candidate.slice(0, boundary + 1)).length;
      }
      chunks.push(characters.slice(offset, end).join(""));
      offset = end;
    }
    return chunks;
  }

  function splitTranslationText(text, limit = 450) {
    const sentences = text.match(/[^.!?。！？]+[.!?。！？]*\s*|[.!?。！？]+/g) || [text];
    const chunks = [];
    let current = "";
    for (const sentence of sentences) {
      const parts = Array.from(sentence).length > limit ? splitLongTranslationPart(sentence, limit) : [sentence];
      for (const part of parts) {
        if (current && Array.from(current + part).length > limit) {
          chunks.push(current);
          current = "";
        }
        current += part;
      }
    }
    if (current) chunks.push(current);
    return chunks;
  }

  async function translateWithMyMemory(text, source, target) {
    const chunks = splitTranslationText(text);
    const translated = [];
    for (const chunk of chunks) {
      const url = new URL("https://api.mymemory.translated.net/get");
      url.searchParams.set("q", chunk);
      url.searchParams.set("langpair", `${source}|${target}`);
      let response;
      try {
        response = await fetch(url.toString());
      } catch {
        throw new Error(t("translationNetworkError"));
      }
      if (!response.ok) throw new Error(t("translationNetworkError"));
      let payload;
      try {
        payload = await response.json();
      } catch {
        throw new Error(t("translationServiceError"));
      }
      if (Number(payload.responseStatus) !== 200 || !payload.responseData?.translatedText) {
        throw new Error(t("translationServiceError"));
      }
      translated.push(payload.responseData.translatedText);
    }
    return translated.join(target === "en" ? " " : "");
  }

  function parsePolishedTranslation(raw) {
    const cleaned = raw.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    try {
      const parsed = JSON.parse(cleaned);
      if (parsed && typeof parsed === "object" && typeof parsed.translation === "string") {
        return {
          translation: parsed.translation,
          upgrades: Array.isArray(parsed.upgrades) ? parsed.upgrades.filter(value => typeof value === "string") : [],
          tip: typeof parsed.tip === "string" ? parsed.tip : ""
        };
      }
    } catch {
      return { translation: raw, upgrades: [], tip: "" };
    }
    return { translation: raw, upgrades: [], tip: "" };
  }

  async function translateWithDeepSeek(text, source, target) {
    const key = localStorage.getItem("deepseek-api-key");
    if (!key) throw new Error(t("translationKeyRequired"));
    const targetName = translationLanguageName(target);
    let response;
    try {
      response = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${key}`
        },
        body: JSON.stringify({
          model: localStorage.getItem("deepseek-model") || "deepseek-chat",
          messages: [
            {
              role: "system",
              content: "Translate the user's text accurately into the requested language. Return only valid JSON with exactly these fields: translation (string), upgrades (an array of 3 to 5 concise Band 7.5+ IELTS alternatives in the target language where appropriate), and tip (one brief word-choice note in the target language). Preserve the original meaning and do not invent facts."
            },
            {
              role: "user",
              content: `Direction: ${source} to ${targetName}\nText:\n${text}`
            }
          ]
        })
      });
    } catch {
      throw new Error(t("translationNetworkError"));
    }
    if (!response.ok) throw new Error(`${t("translationServiceError")} (${response.status})`);
    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new Error(t("translationServiceError"));
    }
    const content = payload.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) throw new Error(t("translationServiceError"));
    return parsePolishedTranslation(content);
  }

  function setTranslationStatus(message, isError = false) {
    const status = document.getElementById("translationStatus");
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  }

  function renderTranslationResult(result, upgrades = [], tip = "") {
    currentTranslation = result;
    document.getElementById("translationOutput").textContent = result || t("translationEmpty");
    document.getElementById("translationCopy").disabled = !result;
    document.getElementById("translationSpeak").disabled = !result;
    const extras = document.getElementById("translationExtras");
    const upgradeList = document.getElementById("translationUpgradeList");
    upgradeList.replaceChildren();
    for (const item of upgrades) {
      const row = document.createElement("li");
      row.textContent = item;
      upgradeList.append(row);
    }
    document.getElementById("translationTip").textContent = tip;
    extras.hidden = upgrades.length === 0 && !tip;
  }

  function persistTranslationHistory() {
    try {
      localStorage.setItem(translationHistoryKey, JSON.stringify(translationHistory.slice(0, 10)));
      return true;
    } catch (error) {
      console.error("Unable to save translation history.", error);
      setTranslationStatus(t("translationServiceError"), true);
      return false;
    }
  }

  function renderTranslationHistory() {
    const list = document.getElementById("translationHistoryList");
    if (!list) return;
    list.replaceChildren();
    if (!translationHistory.length) {
      const empty = document.createElement("p");
      empty.className = "translation-history-empty";
      empty.textContent = t("translationEmptyHistory");
      list.append(empty);
      return;
    }
    translationHistory.slice(0, 10).forEach((item, index) => {
      const button = document.createElement("button");
      button.className = "translation-history-item";
      button.type = "button";
      button.dataset.translationHistoryIndex = String(index);
      const input = document.createElement("span");
      input.className = "translation-history-source";
      input.textContent = item.input;
      const output = document.createElement("span");
      output.className = "translation-history-result";
      output.textContent = item.translation;
      button.append(input, output);
      list.append(button);
    });
  }

  async function performTranslation() {
    const input = document.getElementById("translationInput");
    const text = input.value.trim();
    if (!text) {
      setTranslationStatus(t("translationEmptyInput"), true);
      input.focus();
      return;
    }
    const usePolish = document.getElementById("translationPolish").checked;
    if (usePolish && !localStorage.getItem("deepseek-api-key")) {
      document.getElementById("translationPolish").checked = false;
      setTranslationStatus(t("translationKeyRequired"), true);
      return;
    }

    const source = translationSource;
    const target = translationTarget;
    translationInFlight = true;
    setTranslationStatus(t("translationLoading"));
    const submit = document.getElementById("translationSubmit");
    const clear = document.getElementById("translationClear");
    const swap = document.getElementById("translationSwap");
    const auto = document.getElementById("translationAuto");
    submit.disabled = true;
    clear.disabled = true;
    swap.disabled = true;
    auto.disabled = true;
    input.disabled = true;
    try {
      const result = usePolish
        ? await translateWithDeepSeek(text, source, target)
        : { translation: await translateWithMyMemory(text, source, target), upgrades: [], tip: "" };
      renderTranslationResult(result.translation, result.upgrades, result.tip);
      translationHistory.unshift({
        input: text,
        translation: result.translation,
        source,
        target,
        upgrades: result.upgrades,
        tip: result.tip
      });
      translationHistory = translationHistory.slice(0, 10);
      persistTranslationHistory();
      renderTranslationHistory();
      if (!document.getElementById("translationStatus").classList.contains("is-error")) setTranslationStatus("");
    } catch (error) {
      console.error("Translation request failed.", error);
      setTranslationStatus(error.message || t("translationServiceError"), true);
    } finally {
      translationInFlight = false;
      submit.disabled = false;
      clear.disabled = false;
      swap.disabled = false;
      auto.disabled = false;
      input.disabled = false;
    }
  }

  function initTranslation() {
    const input = document.getElementById("translationInput");
    input.addEventListener("input", () => {
      if (!translationDirectionManual && !translationInFlight) detectTranslationDirection(input.value);
      updateTranslationDirection();
    });
    input.addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        performTranslation();
      }
    });
    document.getElementById("translationSwap").onclick = () => {
      [translationSource, translationTarget] = [translationTarget, translationSource];
      translationDirectionManual = true;
      updateTranslationDirection();
    };
    document.getElementById("translationAuto").onclick = () => {
      translationDirectionManual = false;
      detectTranslationDirection(input.value);
      updateTranslationDirection();
    };
    document.getElementById("translationClear").onclick = () => {
      input.value = "";
      translationDirectionManual = false;
      detectTranslationDirection("");
      renderTranslationResult("");
      setTranslationStatus("");
      updateTranslationDirection();
      input.focus();
    };
    document.getElementById("translationSubmit").onclick = performTranslation;
    document.getElementById("translationPolish").onchange = event => {
      if (event.target.checked && !localStorage.getItem("deepseek-api-key")) {
        event.target.checked = false;
        setTranslationStatus(t("translationKeyRequired"), true);
        return;
      }
      setTranslationStatus("");
    };
    document.getElementById("translationCopy").onclick = async () => {
      if (!currentTranslation) return;
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
        await navigator.clipboard.writeText(currentTranslation);
        setTranslationStatus(t("translationCopySuccess"));
      } catch (error) {
        console.error("Unable to copy the translation.", error);
        setTranslationStatus(t("translationCopyError"), true);
      }
    };
    document.getElementById("translationSpeak").onclick = () => {
      if (!currentTranslation) return;
      if (!("speechSynthesis" in window)) {
        setTranslationStatus(t("translationSpeechError"), true);
        return;
      }
      try {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(currentTranslation);
        const preferredAccent = localStorage.getItem("ielts-voice-accent");
        utterance.lang = translationTarget === "en"
          ? (["en-GB", "en-US"].includes(preferredAccent) ? preferredAccent : "en-GB")
          : "zh-CN";
        speechSynthesis.speak(utterance);
        setTranslationStatus("");
      } catch (error) {
        console.error("Unable to read the translation aloud.", error);
        setTranslationStatus(t("translationSpeechError"), true);
      }
    };
    document.getElementById("translationHistoryClear").onclick = () => {
      translationHistory = [];
      try {
        localStorage.removeItem(translationHistoryKey);
        renderTranslationHistory();
        setTranslationStatus(t("translationHistoryCleared"));
      } catch (error) {
        console.error("Unable to clear translation history.", error);
        setTranslationStatus(t("translationServiceError"), true);
      }
    };
    document.getElementById("translationHistoryList").onclick = event => {
      const button = event.target.closest("[data-translation-history-index]");
      if (!button) return;
      const item = translationHistory[Number(button.dataset.translationHistoryIndex)];
      if (!item) return;
      input.value = item.input;
      translationSource = item.source;
      translationTarget = item.target;
      translationDirectionManual = true;
      renderTranslationResult(item.translation, item.upgrades, item.tip);
      updateTranslationDirection();
      setTranslationStatus("");
      input.focus();
    };
    detectTranslationDirection("");
    updateTranslationDirection();
    renderTranslationHistory();
  }

  function initAI() {
    const apiDialog = document.getElementById("apiDialog");
    document.getElementById("apiSettingsButton").onclick = () => apiDialog.showModal();
    document.getElementById("compactApiButton").onclick = () => apiDialog.showModal();
    document.getElementById("apiDialogClose").onclick = () => apiDialog.close();
    document.getElementById("apiKeyInput").value = localStorage.getItem("deepseek-api-key") || "";
    document.getElementById("modelSelect").value = localStorage.getItem("deepseek-model") || "deepseek-chat";
    document.getElementById("thinkingToggle").checked = localStorage.getItem("deepseek-thinking") === "true";
    document.getElementById("voiceAccent").value = localStorage.getItem("ielts-voice-accent") || "en-US";
    document.getElementById("saveSettings").onclick = () => {
      const key = document.getElementById("apiKeyInput").value.trim();
      if (key) localStorage.setItem("deepseek-api-key", key);
      else localStorage.removeItem("deepseek-api-key");
      localStorage.setItem("deepseek-model", document.getElementById("modelSelect").value);
      localStorage.setItem("deepseek-thinking", document.getElementById("thinkingToggle").checked ? "true" : "false");
      localStorage.setItem("ielts-voice-accent", document.getElementById("voiceAccent").value);
      apiDialog.close();
    };
    document.getElementById("clearSettings").onclick = () => {
      localStorage.removeItem("deepseek-api-key");
      document.getElementById("apiKeyInput").value = "";
    };
    document.getElementById("practiceInput").oninput = () => {
      const words = document.getElementById("practiceInput").value.trim().split(/\s+/).filter(Boolean).length;
      document.getElementById("wordCount").textContent = `${words} ${t("wordCount")}`;
    };
    document.getElementById("clearPractice").onclick = () => {
      document.getElementById("practiceInput").value = "";
      document.getElementById("wordCount").textContent = `0 ${t("wordCount")}`;
    };
    document.getElementById("checkSentence").onclick = checkPractice;
    document.getElementById("sentenceMode").onclick = () => setPracticeMode("sentence");
    document.getElementById("paragraphMode").onclick = () => setPracticeMode("paragraph");
  }

  function setPracticeMode(mode) {
    practiceMode = mode;
    document.getElementById("sentenceMode").classList.toggle("active", mode === "sentence");
    document.getElementById("paragraphMode").classList.toggle("active", mode === "paragraph");
  }

  async function checkPractice() {
    const text = document.getElementById("practiceInput").value.trim();
    const card = getCard(selectedCardId);
    const box = document.getElementById("checkResult");
    if (!text) {
      box.innerHTML = `<strong>${escapeHTML(t("report"))}</strong><p>${escapeHTML(t("enterText"))}</p>`;
      return;
    }
    const issues = [];
    if (/\b(information|advice|research|evidence|equipment)s\b/i.test(text)) issues.push(t("uncountableError"));
    if (/\bAlthough\b[^.!?]*\bbut\b/i.test(text)) issues.push(t("althoughError"));
    if (/\bissue of \w+\b/i.test(text)) issues.push(t("gerundError"));
    box.innerHTML = `<strong>${escapeHTML(t("nativeDiagnosis"))}</strong>${issues.length ? `<ul>${issues.map(issue => `<li>${escapeHTML(issue)}</li>`).join("")}</ul>` : `<p>${escapeHTML(t("noObviousError"))}</p>`}`;
    const key = localStorage.getItem("deepseek-api-key");
    if (!key) return;
    try {
      const response = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
        body: JSON.stringify({
          model: localStorage.getItem("deepseek-model") || "deepseek-chat",
          messages: [
            { role: "system", content: "You are a precise IELTS writing examiner. Identify verifiable grammar, vocabulary, cohesion and spelling issues without exaggeration." },
            { role: "user", content: `Study point: ${card.translations.title.en}\nPractice mode: ${practiceMode}\nStudent writing: ${text}` }
          ]
        })
      });
      if (!response.ok) throw new Error(`${t("aiCheck")} failed: ${response.status}`);
      const data = await response.json();
      box.innerHTML = `<strong>${escapeHTML(t("deepseek"))}</strong><div style="white-space:pre-wrap">${escapeHTML(data.choices?.[0]?.message?.content || t("emptyReport"))}</div>`;
    } catch (error) {
      console.error("AI feedback request failed.", error);
      box.innerHTML += `<p class="error-message">${escapeHTML(error.message)}</p>`;
    }
  }

  function bindUI() {
    document.getElementById("homeButton").onclick = () => {
      currentModuleId = null;
      renderDirectory();
      showView("directory");
    };
    document.getElementById("backDirectory").onclick = () => showView("directory");
    document.getElementById("moduleBack").onclick = () => {
      currentModuleId = null;
      document.getElementById("directoryView").scrollTop = 0;
      renderDirectory();
    };
    document.getElementById("workbenchClose").onclick = () => showView("directory");
    document.getElementById("continueButton").onclick = () => selectCard(selectedCardId);
    document.getElementById("reviewWeakButton").onclick = () => {
      const first = cards.find(card => weakCards.has(card.id) && !mastered.has(card.id));
      if (first) selectCard(first.id);
      else window.alert(t("noWeakItems"));
    };
    document.getElementById("prevCard").onclick = () => moveCard(-1);
    document.getElementById("nextCard").onclick = () => moveCard(1);
    document.querySelectorAll("[data-desktop-view]").forEach(button => button.onclick = () => {
      if (button.dataset.desktopView === "directory") currentModuleId = null;
      showView(button.dataset.desktopView);
      if (button.dataset.desktopView === "directory") renderDirectory();
    });
    document.querySelectorAll("[data-mobile-view]").forEach(button => button.onclick = () => {
      if (button.dataset.mobileView === "directory") currentModuleId = null;
      showView(button.dataset.mobileView);
      if (button.dataset.mobileView === "directory") renderDirectory();
    });
    document.querySelectorAll("[data-filter]").forEach(button => button.onclick = () => {
      document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      renderDirectory();
    });
    document.querySelectorAll("[data-language]").forEach(button => button.onclick = () => {
      language = button.dataset.language;
      applyLanguage();
    });
    document.getElementById("outlineSearch").oninput = renderDirectory;
  }

  bindUI();
  initAI();
  initTranslation();
  applyLanguage();
  renderDirectory();
  renderLecture();
})();
