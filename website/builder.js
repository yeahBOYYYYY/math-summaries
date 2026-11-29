// builder.js (Node build-time compiler)
// Run with: node builder.js
// Requires: npm install jsdom node-fetch

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');


// ======================== Constants ========================

const INPUT_HTML = "./website/main.html";
const OUTPUT_DIR = process.env.OUTPUT_DIR || "./out";
const POPUP_DATA_PATH = "./website/popup_data.json";
const POPUP_PREFIX = "popup";
const PDF_DATA_PATH = "./website/pdf_data.json";
const GENERIC_BUTTON_PREFIX = "generic/";
const SITE_URL = "https://yeahboyyyyy.github.io/math-summaries/";

const CONFIG_PATH = "./website/config.json";
const I18N_DIR = "./website/i18n";

// The site has one page for every file in I18N_DIR. Nothing in this file depends on a specific language.
const { sourceLanguage: SOURCE_LANG, defaultLanguage: DEFAULT_LANG } = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
const LANGUAGES = loadLanguages();

// How values are written, each language may override these in its "formats"
const DEFAULT_FORMATS = { year_semester: "{year}, {semester}", field: "<b>{field}</b>: ", list_separator: ", ", sentence: "{text}." };
// Attributes with text that the reader sees or hears
const TEXT_ATTRIBUTES = ["aria-label", "alt", "placeholder"];

// The section of the dictionary for the value of each info field, the default is "info"
const FIELD_SECTIONS = { "Full course name": "courses", "Lecturer": "lecturers" };

// ======================== Translation ========================

const normalize = (text) => text.replace(/\s+/g, " ").trim();

function warn(message) {
    console.warn(process.env.GITHUB_ACTIONS ? `::warning::${message}` : message);
}

// The default language is first and is served at the root of the site, every other one at its code.
function loadLanguages() {
    const codes = fs.readdirSync(I18N_DIR).filter((file) => file.endsWith(".json")).map((file) => path.basename(file, ".json"));
    for (const code of [SOURCE_LANG, DEFAULT_LANG]) {
        if (!codes.includes(code)) throw new Error(`${CONFIG_PATH} uses "${code}", but ${I18N_DIR}/${code}.json doesn't exist`);
    }
    codes.sort((a, b) => (b === DEFAULT_LANG) - (a === DEFAULT_LANG) || (a < b ? -1 : 1));

    return Object.fromEntries(codes.map((code) => {
        const file = `${I18N_DIR}/${code}.json`;
        let dictionary;
        try {
            Intl.getCanonicalLocales(code);
            dictionary = JSON.parse(fs.readFileSync(file, "utf8"));
        } catch (error) {
            throw new Error(`${file}: ${error.message}`);
        }
        const { name, dir, locale } = dictionary.language ?? {};
        if (!name || !locale || !["ltr", "rtl"].includes(dir)) {
            throw new Error(`${file}: "language" must have "name", "locale" and "dir" ("ltr" or "rtl")`);
        }
        return [code, { name, dir, locale, dictionary, file, path: code === DEFAULT_LANG ? "" : `${code}/` }];
    }));
}

// Fills the {placeholders} of a text
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);

// Returns the function that translates one source string, t(text, section), with the formats of the language as t.formats.
// The same string may be translated differently in each section. A missing string is reported and stays as it is.
function createTranslator(lang) {
    const { dictionary, file } = LANGUAGES[lang];
    const formats = { ...DEFAULT_FORMATS, ...dictionary.formats };
    const missing = new Set();

    function find(key, section, id) {
        for (const entries of [dictionary.overrides?.[id], dictionary[section]]) { // overrides are of one specific course
            if (entries && Object.hasOwn(entries, key)) return entries[key];
        }
    }

    function translate(text, section, id) {
        const key = normalize(text);
        if (!/\p{L}/u.test(key)) return text;
        const found = find(key, section, id);
        if (found !== undefined) return found;

        const date = key.match(/^(\d{4}), (.+)$/); // for example: 2024, Semester B
        if (date) return fill(formats.year_semester, { year: date[1], semester: translate(date[2], "semesters", id) });

        if (lang === SOURCE_LANG) return text;
        const entry = `${section}: ${key}`;
        if (!missing.has(entry)) warn(`Missing "${lang}" translation in ${file}, ${entry}`);
        missing.add(entry);
        return text;
    }

    translate.formats = formats;
    return translate;
}

function translateInfo(info, t) {
    const entries = Object.entries(info).map(([field, value]) => {
        if (field === "image") return [field, value];
        const section = FIELD_SECTIONS[field] ?? "info";
        return [t(field, "info"), Array.isArray(value) ? value.map((item) => t(item, section)) : t(value, section)];
    });
    return Object.fromEntries(entries);
}

function translateData(data, t, section) {
    for (const [id, dict] of Object.entries(data)) {
        const translate = (text, part) => t(text, part, id);
        dict.display_name = translate(dict.display_name, section);
        for (const name in dict.pdf_info) dict.pdf_info[name] = translateInfo(dict.pdf_info[name], translate);
    }
    return data;
}

// Keeps only the PDFs that exist in the language of the page, and returns the names of the PDFs that were removed.
// A URL is either one string with {lang}, or an object with the URL of each language that has one.
function localizePdfs(pdfData, lang) {
    const removed = new Set();
    for (const [name, dict] of Object.entries(pdfData)) {
        const isPattern = typeof dict.URL === "string";
        if (isPattern && !dict.URL.includes("{lang}")) throw new Error(`${PDF_DATA_PATH}: the URL of "${name}" has no language`);

        const url = isPattern ? fill(dict.URL, { lang }) : dict.URL[lang];
        if (url && fs.existsSync(url)) {
            dict.URL = url;
            continue;
        }
        delete pdfData[name];
        removed.add(name);
    }
    if (removed.size) console.log(`"${lang}": ${removed.size} PDFs don't exist in this language, so they are hidden`);
    return removed;
}

// A PDF that some language lacks is expected, but one that no language has is probably a mistake
function checkPdfs() {
    for (const [name, { URL }] of Object.entries(JSON.parse(fs.readFileSync(PDF_DATA_PATH, "utf8")))) {
        const urls = typeof URL === "string" ? Object.keys(LANGUAGES).map((lang) => fill(URL, { lang })) : Object.values(URL);
        if (!urls.some((url) => fs.existsSync(url))) warn(`No language has the PDF of "${name}"`);
        if (typeof URL === "object") {
            for (const url of urls) if (!fs.existsSync(url)) warn(`PDF not found: ${url}`);
        }
    }
}

// Runs before the buttons are injected. Removes what the removed PDFs leave behind: their buttons,
// popups with less than two courses left, and the headings that have nothing under them.
function removeUnavailable(doc, popupData, removed) {
    const placeholder = (title) => doc.querySelector(`[title="${title}"]`);
    const containers = new Set();
    const headings = new Set();

    function removePlaceholder(elem) {
        if (!elem) return;
        containers.add(elem.closest(".container"));
        let prev = elem.previousElementSibling;
        while (prev && prev.tagName !== "H3") prev = prev.previousElementSibling;
        if (prev) headings.add(prev);
        elem.remove();
    }

    removed.forEach((name) => removePlaceholder(placeholder(name)));

    for (const [name, popup] of Object.entries(popupData)) {
        popup.courses = popup.courses.filter((course) => !removed.has(course));
        if (popup.courses.length > 1) continue;
        const button = placeholder(`${POPUP_PREFIX}/${name}`);
        // With one course left there is nothing to choose, so its button replaces the popup
        if (popup.courses.length === 1) button?.setAttribute("title", popup.courses[0]);
        else removePlaceholder(button);
        delete popupData[name];
    }

    for (const heading of headings) {
        const section = [heading];
        let next = heading.nextElementSibling;
        while (next && next.tagName !== "H3") {
            section.push(next);
            next = next.nextElementSibling;
        }
        if (section.some((elem) => elem.matches("[title]"))) continue;

        // The last section has no following heading to separate from
        if (!next) {
            while (heading.previousElementSibling?.tagName === "BR") heading.previousElementSibling.remove();
        }
        section.forEach((elem) => elem.remove());
    }

    for (const container of containers) {
        if (container && !container.querySelector("[title]")) container.remove();
    }
}

// Runs before anything is injected into the page. An element with data-i18n-html is translated as one string with
// its tags, for sentences with a link inside, since the order of the words depends on the language.
function translatePage(doc, t) {
    doc.querySelectorAll("[data-i18n-html]").forEach((elem) => {
        elem.innerHTML = t(normalize(elem.innerHTML), "ui");
    });

    const SHOW_TEXT = 4;
    const walker = doc.createTreeWalker(doc.documentElement, SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest("script, style, [data-i18n-html]") || !node.data.trim()) continue;
        const [, before, after] = node.data.match(/^(\s*)[^]*?(\s*)$/);
        node.data = before + t(node.data, "ui") + after;
    }
    doc.querySelectorAll("[data-i18n-html]").forEach((elem) => elem.removeAttribute("data-i18n-html"));

    const translateAttribute = (elem, name) => elem.setAttribute(name, t(elem.getAttribute(name), "ui"));
    doc.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:site_name"], meta[property="og:description"]')
        .forEach((meta) => translateAttribute(meta, "content"));
    for (const name of TEXT_ATTRIBUTES) doc.querySelectorAll(`[${name}]`).forEach((elem) => translateAttribute(elem, name));
}

function setLanguage(doc, lang) {
    const { path: page, dir, locale } = LANGUAGES[lang];
    doc.documentElement.setAttribute("lang", lang);
    doc.documentElement.setAttribute("dir", dir);
    doc.querySelector('meta[property="og:locale"]').setAttribute("content", locale);
    doc.querySelector('meta[property="og:url"]').setAttribute("content", SITE_URL + page);

    const toRoot = "../".repeat(page.split("/").length - 1);

    // The page may be in a subfolder, while all of its resources are relative to the root of the site
    if (toRoot) {
        for (const attribute of ["href", "src"]) {
            doc.querySelectorAll(`[${attribute}]`).forEach((elem) => {
                const url = elem.getAttribute(attribute);
                if (!/^([a-z]+:|\/|#)/i.test(url)) elem.setAttribute(attribute, toRoot + url);
            });
        }
    }

    // Tell search engines about all the versions of the page
    let links = `<link rel="canonical" href="${SITE_URL + page}">\n`;
    for (const other in LANGUAGES) {
        links += `<link rel="alternate" hreflang="${other}" href="${SITE_URL + LANGUAGES[other].path}">\n`;
        if (other !== lang) links += `<meta property="og:locale:alternate" content="${LANGUAGES[other].locale}">\n`;
    }
    links += `<link rel="alternate" hreflang="x-default" href="${SITE_URL}">\n`;
    doc.head.append(JSDOM.fragment(links));

    createLanguageSwitch(doc, lang, toRoot);
}

// The menu of all the languages. A site with one language doesn't have it.
function createLanguageSwitch(doc, lang, toRoot) {
    const langSwitch = doc.getElementById("lang-switch");
    if (Object.keys(LANGUAGES).length < 2) return langSwitch.remove();

    const list = langSwitch.querySelector(".lang-list");
    for (const code in LANGUAGES) {
        const { name, dir, path: page } = LANGUAGES[code];
        const link = doc.createElement("a");
        const attributes = { href: (toRoot + page) || "./", lang: code, hreflang: code, dir };
        if (code === lang) attributes["aria-current"] = "page";
        for (const attribute in attributes) link.setAttribute(attribute, attributes[attribute]);
        link.textContent = name;

        const item = doc.createElement("li");
        item.append(link);
        list.append(item);
    }
}

// ======================== Commit Fetcher ========================

async function lastCommitFetch() {
    try {
        const res = await fetch(
            "https://api.github.com/repos/yeahBOYYYYY/math-summaries/commits?per_page=1"
        );
        const json = await res.json();
        const commitMsg = json[0]?.commit?.message || "no commit found";
        return commitMsg;
    } catch (error) {
        console.warn("Not found the last commit.");
        return "didn't find the last commit";
    }
}

function setLastCommit(doc, commitMsg) {
    const span = doc.getElementById("lastCommitName");
    if (span) span.textContent = commitMsg;
}

// ======================== Popup Injector ========================

function getPopupButtonCode(popup_name, display_name, button_color) {
    return `
        <div class="pdf-button-container ${button_color}">
        <button class="pdf-button" onclick="openPopup('${popup_name}')">${display_name}</button>
        </div>
    `;
}

function getPopupCode(popup_name, display_name, courses, t) {
    let pre = `
        <div class="popup-overlay" id="${popup_name}" onclick="closePopup(event, '${popup_name}')">
            <div class="popup-content" onclick="event.stopPropagation()">
                <h2>${fill(t("Choose a variation of the course {name}!", "ui"), { name: display_name })}</h2>
                <h4>${t("Note that the differences can usually be found in the course's info button!", "ui")}</h4>
    `;
    let post = `
                <button class="popup-close-button" onclick="closePopup(null, '${popup_name}')">${t("Close", "ui")}</button>
            </div>
      </div>
    `;

    let inner = "";
    for (let course of courses) {
        inner += `<div title="${course}"></div><br>`
    }

    return pre + inner + post;
}

function createPopups(doc, popupData, t) {
    let popups_code = "";
    for (let popup_name in popupData) {
        const elem = doc.querySelector(`[title="${POPUP_PREFIX}/${popup_name}"]`);
        if (elem) {
            const frag = JSDOM.fragment(getPopupButtonCode(popup_name, popupData[popup_name]["display_name"], popupData[popup_name]["button_color"]));
            elem.replaceWith(frag);

            popups_code += getPopupCode(popup_name, popupData[popup_name]["display_name"], popupData[popup_name]["courses"], t);
        } else {
            console.warn('Not found a popup button request for:', popup_name);
        }
    }
    return popups_code;
}

async function mainPopups(doc, popupData, t) {
    const popupsTmp = doc.getElementById("popups_tmp");
    let popups_code = createPopups(doc, popupData, t);
    const frag = JSDOM.fragment(popups_code);
    popupsTmp.replaceWith(frag);
}

// ======================== PDF Buttons Injector ========================

function parseAttribute(dict, formats) {
    let image = dict.image;
    let text = "";
    for (let field in dict) {
        if (field === "image") continue;
        if (field !== "") text += fill(formats.field, { field });
        text += fill(formats.sentence, { text: [].concat(dict[field]).join(formats.list_separator) });
        text += "<br>";
    }
    return [image, text];
}

function getButtonCode(dict, formats) {
    let prefix = `
        <div class="pdf-button-container ${dict.button_color}">
            <a class="pdf-button" href="${dict.URL}" target="_blank">${dict.display_name}</a>`;
    let postfix = `
        </div>
    `

    let additional = "";
    for (let att in dict.pdf_info) {
        let res = parseAttribute(dict.pdf_info[att], formats);
        additional += `
        <div class="tooltip">
            <img src="${res[0]}" alt="">
            <span class="tooltiptext">${res[1]}</span>
        </div>
        `;
    }

    return prefix + additional + postfix;
}

function createButtons(doc, pdfData, formats) {
    for (let pdf_name in pdfData) {
        const elem = doc.querySelector(`[title="${pdf_name}"]`);
        if (elem) {
            const frag = JSDOM.fragment(getButtonCode(pdfData[pdf_name], formats));
            elem.replaceWith(frag);
        }
        else {
            console.warn('Not found a button request for:', pdf_name);
        }
    }
}

// ======================== Generic Buttons Injector ========================

function createGenericButton(buttonText) {
    return `
        <div class="pdf-button-container gradient-generic">
            <a class="pdf-button" target="_blank">${buttonText}</a>
        </div>
    `;
}

function createGenericButtons(doc, t) {
    let generic_buttons = doc.querySelectorAll(`[title^="generic/"]`);
    generic_buttons.forEach((button) => {
        let button_name = button.getAttribute("title").replace(GENERIC_BUTTON_PREFIX, "");
        const frag = JSDOM.fragment(createGenericButton(t(button_name, "buttons")));
        button.replaceWith(frag);
    });
}

// ======================== Main ========================

async function buildPage(lang, html, commitMsg) {
    const dom = new JSDOM(html);
    const doc = dom.window.document;
    const t = createTranslator(lang);

    // Load JSON
    const pdfData = JSON.parse(fs.readFileSync(PDF_DATA_PATH, "utf8"));
    const popupData = translateData(JSON.parse(fs.readFileSync(POPUP_DATA_PATH, "utf8")), t, "popups");
    const removed = localizePdfs(pdfData, lang);

    // Apply injections
    translatePage(doc, t);
    removeUnavailable(doc, popupData, removed);
    await mainPopups(doc, popupData, t);
    createButtons(doc, translateData(pdfData, t, "buttons"), t.formats);
    createGenericButtons(doc, t);
    setLastCommit(doc, commitMsg);
    setLanguage(doc, lang);

    // Write final HTML
    const pageDir = path.join(OUTPUT_DIR, LANGUAGES[lang].path);
    fs.mkdirSync(pageDir, { recursive: true });
    fs.writeFileSync(path.join(pageDir, "index.html"), dom.serialize(), "utf8");
}

async function main() {
    // Load HTML
    const html = fs.readFileSync(INPUT_HTML, "utf8");
    const commitMsg = await lastCommitFetch();
    checkPdfs();

    // Prepare output dir
    if (fs.existsSync(OUTPUT_DIR)) {
        fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
    }
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });

    for (const lang in LANGUAGES) await buildPage(lang, html, commitMsg);
    console.log("✅ Built site into", OUTPUT_DIR);
}


main();