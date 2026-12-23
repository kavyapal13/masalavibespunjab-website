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
$("time").textContent = new Date().toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});
const ids = stories.map((_, i) => i);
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
];
const latest = [2, 3, 4, 5, 6, 7];
const dates = {
  2: 21,
  3: 21,
  4: 20,
  5: 20,
  6: 20,
  7: 19,
  12: 5,
  13: 5,
  14: 4,
  15: 6,
};
const page = new URLSearchParams(location.search);
const topic = page.get("section") || "Home";
const route = (c) => (c === "Home" ? "./" : "?section=" + c);
const navLink = (c) =>
  `<a href="${route(c)}" ${!page.has("story") && topic === c ? 'aria-current="page"' : ""}>${c}</a>`;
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
const label = (i) => `<b>${stories[i][0]}</b>`;
const meta = (i) =>
  `<div class="meta">${dates[i] ? "Dec " + dates[i] + ", 2026" : i === 0 ? "Amritsar · Feature" : i === 17 ? "Canada · Student guide" : "Masala Vibes Punjab"}<button data-save="${i}" aria-label="Save story" aria-pressed="${saved.includes(i)}" onclick="save(${i})">${icon("save")}</button></div>`;
function card(i, type = "plain") {
  const [, title, desc] = stories[i],
    lead = type === "lead",
    tag = lead ? "h1" : "h3";
  return `<article class="${type}"><a href="?story=${i}">${photo(i)}${label(i)}<${tag}>${title}</${tag}>${lead ? "<p>" + desc + "</p>" : ""}</a>${meta(i)}${lead ? '<a class="action" href="?story=' + i + '">Learn more →</a>' : ""}</article>`;
}
const row = (i) =>
  `<a class="row" href="?story=${i}">${photo(i)}<div>${label(i)}${stories[i][1]}</div></a>`;
const list = (arr) => arr.map(row).join("") || "<p>No stories found.</p>";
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
  box.showModal();
  if ($("input")) {
    $("input").focus();
    $("input").oninput = (e) =>
      ($("#results").innerHTML = list(
        ids.filter((i) =>
          stories[i]
            .slice(0, 3)
            .join(" ")
            .toLowerCase()
            .includes(e.target.value.trim().toLowerCase()),
        ),
      ));
  }
}
const heading = (text, c) =>
  `<div class="heading"><h2>${text}</h2>${c ? '<a href="' + route(c) + '" aria-label="See more ' + c + '">See more →</a>' : ""}</div>`;
const linkStory = (i) => `<a href="?story=${i}">${stories[i][1]}</a>`;
function tile(i, mode = "") {
  const tag = mode === "hero" ? "h1" : "h3";
  return `<article class="tile ${mode}"><a href="?story=${i}">${photo(i)}<${tag}>${stories[i][1]}</${tag}></a>${mode === "hero" ? meta(i) : ""}</article>`;
}
const brief = (items) =>
  `<div class="brief">${items.map(linkStory).join("")}</div>`;
const minis = (items) => items.map((i) => tile(i, "mini")).join("");
const desk = (name, slug) =>
  `<h2 class="desk"><a href="${route(slug)}">${name} <span>›</span></a></h2>`;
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
  return `<section id="videos"><h2 class="desk">Videos <span>›</span></h2><div class="cinema">
<div><video controls playsinline preload="none" aria-label="Silent photo briefing" id="player" poster="images/16.webp" src="clips/Punjab.mp4"></video><h3 id="caption">${reels[0][2]}</h3>
<details><summary>Read headlines</summary><div class="brief" id="transcript">${[12, 15, 27].map(linkStory).join("")}</div></details></div>
<div class="playlist"><strong>Photo briefings</strong>${reels.map(([name, id, title], n) => `<button aria-pressed="${n === 0}" onclick="playClip(${n})">${photo(id)}<span>${title}<small>${name} · 0:18</small></span></button>`).join("")}</div>
</div></section>`;
}
function home() {
  return `<div class="edition">
<div class="paper">
<div class="opening">${tile(0, "hero")}<div>${tile(10)}${brief([8, 21])}</div><div>${tile(13)}${brief([29, 11])}</div></div>
<div class="band four">${[7, 17, 1, 16].map((i) => tile(i)).join("")}</div>
<div class="band three">${tile(12)}${tile(28)}${brief([5, 22, 23])}</div>
<div class="band three compact">${minis([26, 9, 6, 15, 27, 3])}</div>
<div class="band three">${brief([2, 14, 25])}${tile(24)}${tile(4)}</div>
<section class="band">${desk("Across Punjab", "Punjab")}<div class="four">${[8, 29, 21, 6].map((i) => tile(i)).join("")}</div></section>
${videos()}
</div>
<aside class="rail">
<section>${desk("Latest News", "Latest")}${brief([2, 3, 4])}<a class="see" href="?section=Latest">See more →</a></section>
<section><h2 class="desk"><a href="#videos"><i></i> Watch Videos</a></h2><a class="teaser" href="#videos" onclick="playClip(1)">${photo(18)}<span>▶</span></a><a href="#videos" onclick="playClip(1)">Punjab sports in 18 seconds</a></section>
<section>${desk("Other Stories", "Punjab")}${brief([27, 19, 11, 28, 16])}</section>
<section>${desk("Politics", "Politics")}${minis([8, 21])}</section>
<section>${desk("Health", "Health")}${minis([4, 6])}</section>
<section><h2 class="desk">Ludhiana services</h2><div class="brief"><a href="https://www.timeanddate.com/weather/india/ludhiana">Local weather forecast ↗</a><a href="https://airquality.cpcb.gov.in/AQI_India/">Check air quality with CPCB ↗</a><a href="https://ludhiana.nic.in/">District announcements ↗</a></div></section>
<section>${desk("Business", "Business")}${minis([25, 1])}</section>
</aside>
</div>
<div class="pair band">
<section>${desk("Entertainment", "Entertainment")}<div class="duo">${tile(13)}${tile(29, "mini")}</div></section>
<section>${desk("Life & Culture", "Religion")}<div class="duo">${tile(0)}<div>${minis([12, 14, 24])}</div></div></section>
</div>
<section class="band">${desk("Sports", "Sports")}<div class="sportline">${tile(20)}<div>${minis([18, 3])}</div><div>${minis([19, 7])}</div><div class="sportlinks"><strong>Explore sports</strong><a href="https://kheloindia.gov.in/">Khelo India ↗</a><a href="https://www.bcci.tv/">India cricket fixtures ↗</a><a href="https://olympics.com/en/">Olympic sports ↗</a></div></div></section>`;
}
function directory() {
  const group = (title, content) =>
    `<section><h3>${title}</h3>${content}</section>`;
  const sections = (arr) => arr.map(navLink).join("");
  const topics = (arr) => arr.map(linkStory).join("");
  return (
    group(
      "Masala Vibes Punjab",
      sections(["Home"]) +
        '<a href="https://masalavibespunjab.com/aboutus.php">About us</a><a href="https://masalavibespunjab.com/contactus.php">Contact us</a><a href="https://masalavibespunjab.com/">Original edition ↗</a><a href="./#videos">Videos</a><button onclick="panel(\'Saved stories\')">Saved stories</button>',
    ) +
    group(
      "News sections",
      sections([
        "Punjab",
        "India",
        "World",
        "Politics",
        "Business",
        "Health",
        "Crime",
        "Religion",
        "Entertainment",
        "Sports",
      ]),
    ) +
    group("Punjab cities", topics([0, 1, 6, 28])) +
    group("In focus", topics([17, 16, 25, 7])) +
    group("Latest news", topics([2, 3, 4, 5])) +
    group("From the archive", topics([10, 26, 12, 15]))
  );
}
function detail(i) {
  const [cat, title, desc] = stories[i];
  const extra =
    i === 0
      ? `<p>At the heart of Amritsar, a causeway leads pilgrims across the sarovar to the shrine. Visitors cover their heads, leave their shoes outside and wash their feet before entering the complex.</p><p>In the langar hall, volunteers serve vegetarian meals to anyone who comes through the doors. Sitting side by side on the floor, visitors share a meal in a daily expression of equality and service.</p>`
      : i === 17
        ? `<p>Start by checking Canada’s list of designated learning institutions. Check the specific programme too, as a school’s listing alone does not guarantee eligibility for a post-graduation work permit.</p><p>Before applying, review the current requirements for proof of funds and whether you need a provincial or territorial attestation letter. Requirements depend on your circumstances and can change.</p><a class="action" href="${canada}">Government of Canada permit guide ↗</a>`
        : `<a class="action" href="https://masalavibespunjab.com/${links[i - 1]}">Read the original report in Hindi ↗</a>`;
  document.title = title + " | Masala Vibes Punjab";
  $("meta[name=description]").content = desc;
  return `<article class="detail"><a href="./">← Home</a> / <a href="${route(cat)}">${cat}</a><h1>${title}</h1>${meta(i)}${photo(i)}<p>${desc}</p>${extra}</article><section class="block">${heading("More stories")}<div class="desks">${[
    0, 12, 7, 17,
  ]
    .filter((j) => j !== i)
    .slice(0, 3)
    .map((j) => card(j))
    .join("")}</div></section>`;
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
              (topic === "Punjab" && ![16, 17].includes(i)),
          );
    document.title = topic + " News | Masala Vibes Punjab";
    return (
      "<h1>" +
      topic +
      ' News</h1><div class="archive">' +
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
main.innerHTML = render();
$("#footlinks").innerHTML = directory();
function startWire() {
  const viewport = $(".stream"),
    track = $(".track"),
    control = $("#motion");
  const items = [4, 7, 8, 1, 12, 14];
  for (const id of items) {
    const link = document.createElement("a");
    link.href = "?story=" + id;
    link.textContent = stories[id][1];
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
            (el.href && links[items[i - 2] - 1]
              ? " https://masalavibespunjab.com/" + links[items[i - 2] - 1]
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
document.querySelector("#year").textContent = new Date().toLocaleDateString("en-IN", {year:"numeric", timeZone:"Asia/Kolkata"});
