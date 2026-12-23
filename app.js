const $ = (s) => document.querySelector(s),
  box = $("dialog"),
  body = $("dialog section"),
  main = $("main");
const paths = {
  menu: "M2 5h20M2 12h20M2 19h20",
  search: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6",
  save: "M5 3h14v18l-7-5-7 5z",
  tv: "M3 5h18v15H3zM9 2l3 3 3-3M10 10l5 3-5 3z",
  prev: "M15 6l-6 6 6 6",
  next: "M9 6l6 6-6 6",
  close: "M4 4l16 16M4 20L20 4",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
};
const icon = (k) =>
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="' +
  paths[k] +
  '"/></svg>';
document
  .querySelectorAll("[data-icon]")
  .forEach((e) => e.insertAdjacentHTML("afterbegin", icon(e.dataset.icon)));
const page = new URLSearchParams(location.search);
let language = page.get("lang");
try {
  language ||= localStorage.mvpLanguage;
} catch {}
if (!["en", "hi", "pa"].includes(language)) language = "en";
document.documentElement.lang = language;
const picker = $("#language");
picker.value = language;
picker.onchange = () => {
  const u = new URL(location.href);
  u.searchParams.set("lang", picker.value);
  location.assign(u);
};
const t = (key) =>
  language === "en" ? key : (messages[key]?.[language === "hi" ? 0 : 1] ?? key);
const escapeText = (str) =>
  str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function localize(root) {
  if (language === "en") return;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const node = walk.currentNode,
      key = node.data.trim();
    if (messages[key]) node.data = node.data.replace(key, t(key));
  }
  for (const el of root.querySelectorAll("[aria-label]"))
    el.ariaLabel = t(el.ariaLabel);
}
const large = $("#large");
function resizeText(on) {
  document.body.classList.toggle("large", on);
  large.setAttribute("aria-pressed", on);
  large.textContent = on ? "A−" : "A+";
  try {
    localStorage.mvpLarge = String(on);
  } catch {}
}
large.onclick = () => resizeText(!document.body.classList.contains("large"));
try {
  localStorage.mvpLanguage = language;
  resizeText(localStorage.mvpLarge === "true");
} catch {}
const topic = page.get("section") || "Home";
const ids = stories.map((_, i) => i);
const latest = ids
  .filter((i) => archive[i])
  .sort((a, b) => archive[b][0].localeCompare(archive[a][0]));
const categories = [
  "Home",
  "Punjab",
  "India",
  "World",
  "Politics",
  "Business",
  "Sports",
  "Entertainment",
  "Health",
  "Crime",
  "Religion",
  "Lifestyle",
];
stories[2][0] = "Health";
stories[11][1] = "Jagtar Singh Sanghera announces departure from AAP";
stories[3][1] =
  "CT University wins silver and bronze at national wushu championships";
stories[0][1] =
  "At Amritsar’s Golden Temple, service begins in the langar hall";
stories[2][1] =
  "Punjab takes drug prevention training to students and teachers";
stories[2][2] =
  "Health Minister Balbir Singh outlined a prevention programme for schools and support for people in recovery.";
const content = ids.map((i) => {
  const [headline, p1, p2, e1, e2] = editions[i];
  const [cat, title, start, img] = stories[i];
  const hi = archive[i] ? [hindiHeadlines[i], ...archive[i][2]] : features[i];
  const [name, ...paragraphs] =
    language === "hi"
      ? hi
      : language === "pa"
        ? [headline, p1, p2]
        : [title, start, e1, e2];
  stories[i] = [cat, escapeText(name), paragraphs.join(" "), img];
  return paragraphs.map(escapeText);
});
const locale = language === "pa" ? "en-IN" : language + "-IN";
const localDate = (date) =>
  language === "pa"
    ? date.replace(
        /Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept?|Oct|Nov|Dec/,
        (m) =>
          ({
            Jan: "ਜਨ",
            Feb: "ਫ਼ਰ",
            Mar: "ਮਾਰਚ",
            Apr: "ਅਪ੍ਰੈ",
            May: "ਮਈ",
            Jun: "ਜੂਨ",
            Jul: "ਜੁਲਾ",
            Aug: "ਅਗ",
            Sep: "ਸਤੰ",
            Sept: "ਸਤੰ",
            Oct: "ਅਕਤੂ",
            Nov: "ਨਵੰ",
            Dec: "ਦਸੰ",
          })[m],
      )
    : date;
const intro = {
  en: "From the marble walkway around the sarovar to the shared meal in the langar hall, volunteers make a daily ritual of welcoming strangers.",
  hi: "सरोवर की परिक्रमा से लेकर लंगर में साथ बैठकर भोजन करने तक, हर कदम पर दिखाई देती है सेवा की परंपरा।",
  pa: "ਸਰੋਵਰ ਦੀ ਪਰਿਕਰਮਾ ਤੋਂ ਲੈ ਕੇ ਲੰਗਰ ਦੀ ਪੰਗਤ ਤੱਕ ਸੇਵਾਦਾਰ ਹਰ ਰੋਜ਼ ਸੰਗਤ ਦਾ ਸਵਾਗਤ ਕਰਦੇ ਹਨ।",
};

$("time").textContent = new Date().toLocaleDateString(locale, {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});
$("time").textContent = localDate($("time").textContent);
function stamp(i) {
  if (!archive[i])
    return (
      "<span>" +
      t(i === 0 ? "Feature" : "Guide") +
      " · " +
      t("Undated") +
      "</span>"
    );
  const iso = archive[i][0];
  const date = new Date(iso + "+05:30");
  const format = (opts) =>
    localDate(
      date.toLocaleString(locale, { ...opts, timeZone: "Asia/Kolkata" }),
    );
  return `<time datetime="${iso}+05:30">${format({ day: "numeric", month: "short", year: "numeric" })}<span class="stampDivider"> · </span><span class="stampClock">${format({ hour: "numeric", minute: "2-digit", hour12: true })} IST</span></time>`;
}
const route = (c) => (c === "Home" ? "./" : "?section=" + c);
const navLink = (c) =>
  `<a href="${route(c)}" ${!page.has("story") && topic === c ? 'aria-current="page"' : ""}>${t(c)}</a>`;
$("#nav").innerHTML = categories.slice(1, 10).map(navLink).join("");

$("#nav [aria-current]")?.scrollIntoView({
  block: "nearest",
  inline: "center",
});
let saved = [];
try {
  saved = JSON.parse(localStorage.mvpSaved || "[]").filter((n) =>
    ids.includes(n),
  );
} catch {}
function save(i) {
  saved = saved.includes(i) ? saved.filter((x) => x !== i) : [...saved, i];
  document
    .querySelectorAll('[data-save="' + i + '"]')
    .forEach((el) => el.setAttribute("aria-pressed", saved.includes(i)));
  try {
    localStorage.mvpSaved = JSON.stringify(saved);
  } catch {
    $("#status").textContent = "Bookmarks will reset when you leave this page.";
  }
}

const photo = (i) =>
  `<img src="images/${stories[i][3]}.webp" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const label = (i) => "<b>" + t(stories[i][0]) + "</b>";
const row = (i) =>
  `<a class="row" href="?story=${i}">${photo(i)}<div>${label(i)}${stories[i][1]}<div class="when">${stamp(i)}</div></div></a>`;
const list = (arr) =>
  arr.map(row).join("") || "<p>" + t("No stories found.") + "</p>";
function panel(name) {
  body.innerHTML =
    '<h2 id="panelTitle">' +
    name +
    "</h2>" +
    (name === "Sections"
      ? categories.map(navLink).join("")
      : name === "Saved stories"
        ? saved.length
          ? list(saved)
          : "<p>Use the bookmark beside a story to save it here.</p>"
        : '<input type="search" placeholder="Search headlines and topics" aria-label="Search stories"><div id="results" aria-live="polite">' +
          list(ids) +
          "</div>");
  localize(body);
  box.showModal();
  if ($("input")) {
    $("input").placeholder = t("Search headlines and topics");
    $("input").focus();
    $("input").oninput = (e) =>
      ($("#results").innerHTML = list(
        ids.filter((i) =>
          [
            t(stories[i][0]),
            ...stories[i].slice(0, 3),
            editions[i][0],
            archive[i]?.[1] || "",
          ]
            .join(" ")
            .toLowerCase()
            .includes(e.target.value.trim().toLowerCase()),
        ),
      ));
  }
}
const bookmark = (i) =>
  `<button data-save="${i}" aria-label="${t("Save story")}" aria-pressed="${saved.includes(i)}" onclick="save(${i})">${icon("save")}</button>`;
const linkStory = (i) => `<a href="?story=${i}">${stories[i][1]}</a>`;
function card(i, mode = "") {
  const tag = mode === "hero" ? "h1" : "h3";
  return `<article class="tile ${mode}"><a href="?story=${i}">${photo(i)}<div class="tiletext"><b>${t(stories[i][0])}</b><${tag}>${stories[i][1]}</${tag}>${mode === "hero" ? "<p>" + intro[language] + "</p>" : ""}</div></a><div class="meta">${stamp(i)}${bookmark(i)}</div></article>`;
}
const cities = {
  "All cities": [29, 6, 26, 19],
  Mohali: [26, 16],
  Ludhiana: [1, 29, 20, 19, 9, 21, 18, 7],
  Amritsar: [0],
  "Fatehgarh Sahib": [6],
  Hoshiarpur: [13, 12, 14, 15, 24, 27],
};
function selectCity(key) {
  $("#places").innerHTML = cities[key].map((i) => card(i, "small")).join("");
  document
    .querySelectorAll("[data-city]")
    .forEach((el) => el.setAttribute("aria-pressed", el.dataset.city === key));
}
const heading = (title, more = "") =>
  `<div class="sectionTitle"><h2>${t(title)}</h2>${more ? '<a href="' + route(more) + '">' + t("See more") + " →</a>" : ""}</div>`;
const grid = (arr) =>
  `<div class="tiles">${arr.map((i) => card(i)).join("")}</div>`;
function storyRail() {
  return `<section class="storyRail" aria-label="${t("More stories")}">
    <div class="railHead"><h2>${t("More stories")}</h2>
      <button aria-controls="storyTrack" aria-label="${t("Previous stories")}" disabled>${icon("prev")}</button>
      <button aria-controls="storyTrack" aria-label="${t("Next stories")}">${icon("next")}</button>
    </div>
    <div class="storyTrack" id="storyTrack">${[10, 7, 29, 8, 18, 12].map(i => card(i)).join("")}</div>
  </section>`;
}
function setupRail(track) {
  const [prev, next] = track.parentNode.querySelectorAll("[aria-controls]");
  const update = () => {
    prev.disabled = track.scrollLeft < 1;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
  };
  [prev, next].forEach((button, i) => {
    button.onclick = () => {
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      track.scrollBy({left: i ? step : -step});
    };
  });
  track.addEventListener("scroll", update, {passive: true});
  new ResizeObserver(update).observe(track);
}
function home() {
  return `<div class="newsfront">
 <section>${heading("Top Stories")}${card(0, "hero")}${storyRail()}</section>
 <aside class="updates">${heading("Latest News", "Latest")}<ol>${latest
   .slice(0, 8)
   .map(
     (i) =>
       `<li><a href="?story=${i}"><div class="when">${stamp(i)}</div>${stories[i][1]}</a></li>`,
   )
   .join("")}</ol></aside></div>
 <section class="newsband"><div class="sectionTitle"><h2>${t("Trending News")}</h2><small>${t("Editor’s picks")}</small></div>
 <div class="ranked">${[25, 3, 13, 28].map((i, n) => `<a href="?story=${i}"><div class="rankPhoto">${photo(i)}<span>0${n + 1}</span></div><div><b>${t(stories[i][0])}</b>${stories[i][1]}<div class="when">${stamp(i)}</div></div></a>`).join("")}</div></section>
 <section class="newsband">${heading("Punjab News", "Punjab")}${grid([12, 9, 5, 15])}</section>
 <section class="newsband" id="cities">${heading("City News")}<div class="filters">${Object.keys(
   cities,
 )
   .map(
     (key) =>
       `<button data-city="${key}" onclick="selectCity(this.dataset.city)">${t(key)}</button>`,
   )
   .join(
     "",
   )}</div><div id="places" class="tiles" aria-live="polite"></div></section>
 <section class="newsband">${heading("India & World")}<div class="world">${card(16, "wide")}${card(17, "wide")}</div></section>
 ${videos()}
 ${[
   ["Politics", [8, 21, 11], "Business", [1, 25]],
   ["Sports", [20, 18, 19], "Entertainment", [29, 13]],
   ["Health", [4, 6, 2], "Lifestyle", [24, 14, 27]],
 ]
   .map(
     ([a, left, b, right]) =>
       `<div class="newsband twins">${[
         [a, left],
         [b, right],
       ]
         .map(
           ([name, items]) =>
             `<section>${heading(name, name)}${items.map((i) => card(i, "wide")).join("")}</section>`,
         )
         .join("")}</div>`,
   )
   .join("")}`;
}
const reels = [
  ["Punjab", 12, "Faith and community at Khuralgarh Sahib"],
  ["Sports", 18, "Punjab on the national stage"],
  ["Business", 1, "Business news from Ludhiana and beyond"],
  ["Health", 4, "Clinics and public health across Punjab"],
];
function playClip(n) {
  const player = $("#player");
  const [name, id, title] = reels[n];
  player.poster = "images/" + stories[id][3] + ".webp";
  player.src = "clips/" + name + ".mp4";
  $("#caption").textContent = title;
  $("#transcript").innerHTML = [
    [12, 15, 27],
    [18, 20, 3],
    [1, 25, 9],
    [4, 6, 2],
  ][n]
    .map(linkStory)
    .join("");
  document
    .querySelectorAll(".playlist button")
    .forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  player
    .play()
    .catch(
      () =>
        ($("#caption").textContent =
          "Select play to start, or read the headlines below."),
    );
}
function videos() {
  return `<section id="videos">${heading("Video News")}<div class="cinema">
<div><video controls playsinline preload="none" aria-label="Silent photo briefing" id="player" poster="images/16.webp" src="clips/Punjab.mp4"></video><h3 id="caption">${reels[0][2]}</h3>
<details><summary>Read headlines</summary><div class="brief" id="transcript">${[12, 15, 27].map(linkStory).join("")}</div></details></div>
<div class="playlist"><strong>Photo briefings</strong>${reels.map(([name, id, title], n) => `<button aria-pressed="${n === 0}" onclick="playClip(${n})">${photo(id)}<span>${title}<small>${t(name)} · 0:18</small></span></button>`).join("")}</div>
</div></section>`;
}
function directory() {
  const sections = arr => arr.map(navLink).join("");
  const topics = arr => arr.map(linkStory).join("");
  const places = Object.keys(cities).map(city =>
    `<a href="./?city=${encodeURIComponent(city)}#cities">${t(city)}</a>`).join("");
  return `<section>
    <h3>Masala Vibes Punjab</h3>${navLink("Home")}
    <a href="https://masalavibespunjab.com/aboutus.php">About us</a>
    <a href="https://masalavibespunjab.com/contactus.php">Contact us</a>
    <a href="https://masalavibespunjab.com/">Original edition</a>
    <h3>Search</h3>
    <button onclick="panel('Search')">Search headlines and topics</button>
    <button onclick="panel('Saved stories')">Saved stories</button>
    <h3>Videos</h3><a href="./#videos">Video News</a>
  </section>
  <section><h3>News sections</h3>
    <a href="?section=Latest">Latest News</a>${sections(categories.slice(1))}
  </section>
  <section><h3>Punjab cities</h3>${places}
    <h3>Punjab News</h3>${topics([9, 12, 5])}
  </section>
  <section><h3>From the archive</h3>${topics([10, 26, 15, 11, 18])}</section>
  <div class="footerNews">
    <section class="footerPicks"><h3>Trending News</h3>${topics([25, 3, 13, 28])}</section>
    <section class="footerPicks"><h3>In focus</h3>${topics([17, 0, 7, 21])}</section>
    <section class="footerLatest"><h3>Latest News</h3><div>${topics(latest.slice(0, 8))}</div></section>
  </div>`;
}
function detail(i) {
  const [cat, title] = stories[i];
  document.title = title.replaceAll("&amp;", "&") + " | Masala Vibes Punjab";
  $("meta[name=description]").content = content[i][0].slice(0, 160);
  const paragraphs = (arr) => arr.map((p) => "<p>" + p + "</p>").join("");
  const source = archive[i]
    ? `<a class="action" href="https://masalavibespunjab.com/${links[i - 1]}">${t("Original report")} ↗</a>`
    : i === 17
      ? `<a class="action" href="${canada}">${t("Government of Canada permit guide")} ↗</a>`
      : "";
  const full =
    language !== "hi" && archive[i]
      ? `<details class="original"><summary>${t("Full report in Hindi")}</summary><div lang="hi">${paragraphs(archive[i][2].map(escapeText))}</div></details>`
      : "";
  return `<article class="detail"><a href="./">← ${t("Home")}</a> / <a href="${route(cat)}">${t(cat)}</a><h1>${title}</h1><div class="meta"><span>${archive[i] ? t("Published") + " · " : ""}${stamp(i)}</span>${bookmark(i)}</div>${photo(i)}${paragraphs(content[i])}${full}${source}</article><section class="newsband">${heading("More stories")}${grid(latest.filter((j) => j !== i).slice(0, 4))}</section>`;
}
function render() {
  let story = page.get("story");
  if (story !== null && ids.some((i) => String(i) === story))
    return detail(Number(story));
  if (story === null && topic === "Home") return home();
  if (story === null && [...categories, "Latest"].includes(topic)) {
    const results =
      topic === "Latest"
        ? latest
        : ids.filter(
            (i) =>
              stories[i][0] === topic ||
              (topic === "Lifestyle" &&
                [0, 1, 12, 14, 15, 24, 27].includes(i)) ||
              (topic === "Punjab" && ![16, 17].includes(i)),
          );
    document.title =
      (topic === "Latest" ? t("Latest News") : t(topic)) +
      " | Masala Vibes Punjab";
    return (
      "<h1>" +
      (topic === "Latest" ? t("Latest News") : t(topic)) +
      '</h1><div class="archive">' +
      results.map((i) => card(i)).join("") +
      "</div>"
    );
  }
  return '<h1>Page unavailable</h1><a class="action" href="./">Return to homepage →</a>';
}
document.addEventListener(
  "error",
  (e) => {
    if (e.target.matches?.("article img,.row img")) e.target.hidden = true;
  },
  true,
);
if (language !== "en")
  reels.forEach((r) => (r[2] = t(r[0]) + " · " + t("Photo briefings")));
main.innerHTML = render();
if ($("#storyTrack")) setupRail($("#storyTrack"));
if (!page.has("story") && topic === "Home" && location.hash === "#videos")
  requestAnimationFrame(() => $("#videos").scrollIntoView());
if ($("#places")) {
  const city = page.get("city");
  selectCity(Object.hasOwn(cities, city) ? city : "All cities");
}
localize($("header"));
if (language !== "en") {
  $("#large").title = t("Reading size");
  document.querySelector(".skip").textContent =
    language === "pa" ? "ਖ਼ਬਰਾਂ ਪੜ੍ਹੋ" : "खबरों पर जाएँ";
}
if ($("#videos")) localize($("#videos"));

$("#footlinks").innerHTML = directory();
localize($("footer"));
if (language !== "en") {
  $(".legal p").innerHTML =
    "<strong>" +
    t("Disclaimer") +
    "</strong> · " +
    (language === "pa"
      ? "ਇਸ ਐਡੀਸ਼ਨ ਵਿੱਚ ਪੁਰਾਣੀਆਂ ਰਿਪੋਰਟਾਂ ਅਤੇ ਨਮੂਨਾ ਲੇਖ ਸ਼ਾਮਲ ਹਨ। ਮੌਜੂਦਾ ਜਾਣਕਾਰੀ ਲਈ ਸਰਕਾਰੀ ਸਰੋਤ ਵੇਖੋ।"
      : "इस संस्करण में पुरानी रिपोर्ट और नमूना लेख हैं। वर्तमान जानकारी के लिए आधिकारिक स्रोत देखें।");
}
function startWire() {
  const viewport = $(".stream"),
    track = $(".track"),
    control = $("#motion");
  const items = latest.slice(0, 7);
  for (const id of items) {
    const link = document.createElement("a");
    link.href = "?story=" + id;
    link.innerHTML = stories[id][1];
    track.append(link);
  }
  const copy = track.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  copy.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
  viewport.append(copy);
  $(".whatsapp").href =
    "https://wa.me/?text=" +
    encodeURIComponent(
      [...track.children]
        .map(
          (el, i) =>
            el.textContent +
            (el.href && links[items[i] - 1]
              ? " https://masalavibespunjab.com/" + links[items[i] - 1]
              : ""),
        )
        .join("\n\n"),
    );
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reduced.matches,
    last = 0,
    fraction = 0;
  function update() {
    control.setAttribute(
      "aria-label",
      paused ? "Play headlines" : "Pause headlines",
    );
    control.innerHTML = paused
      ? '<svg width="18" height="18" viewBox="0 0 18 18"><path fill="currentColor" d="M4 2L16 9 4 16Z"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 18 18"><path stroke="currentColor" stroke-width="3" d="M6 2v14M12 2v14"/></svg>';
  }
  control.onclick = () => {
    paused = !paused;
    update();
  };
  reduced.onchange = () => {
    paused = reduced.matches;
    update();
  };
  viewport.addEventListener(
    "touchstart",
    () => {
      paused = true;
      update();
    },
    { passive: true },
  );
  function frame(now) {
    if (
      !paused &&
      !viewport.matches(":focus-within") &&
      !(matchMedia("(hover:hover)").matches && viewport.matches(":hover")) &&
      !document.hidden
    ) {
      fraction += Math.min(now - last, 60) * 0.055;
      const step = Math.floor(fraction);
      fraction -= step;
      if (step)
        viewport.scrollLeft = (viewport.scrollLeft + step) % track.offsetWidth;
    }
    last = now;
    requestAnimationFrame(frame);
  }
  update();
  requestAnimationFrame(frame);
}
startWire();
document.querySelector("#year").textContent = new Date().toLocaleDateString(
  "en-IN",
  { year: "numeric", timeZone: "Asia/Kolkata" },
);
