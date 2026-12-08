const $ = (id) => document.getElementById(id);
const colors = {
  red: "#ad1116",
  green: "#236746",
  blue: "#4c82af",
  gold: "#ecb74d",
  pink: "#cc4277",
  purple: "#735d89",
};
const toys = {
  bear: [
    "teddy bear",
    '<circle cx="35" cy="21" r="13"/><circle cx="85" cy="21" r="13"/><ellipse cx="60" cy="70" rx="25" ry="24"/><ellipse cx="32" cy="64" rx="12" ry="17"/><ellipse cx="88" cy="64" rx="12" ry="17"/><circle cx="60" cy="35" r="29"/><ellipse cx="60" cy="44" rx="14" ry="10" fill="#f5d6a9"/><circle cx="49" cy="32" r="3" fill="#493329"/><circle cx="71" cy="32" r="3" fill="#493329"/><ellipse cx="60" cy="40" rx="5" ry="3" fill="#493329"/>',
    "#b98252",
  ],
  car: [
    "car",
    '<path d="M18 49 L35 27 H79 L97 49 H108 V76 H12 V49Z"/><path d="M39 32 H57 V49 H27Z M63 32 H77 L90 49 H63Z" fill="#d9f1f5"/><circle cx="34" cy="76" r="12" fill="#39434a"/><circle cx="86" cy="76" r="12" fill="#39434a"/>',
    "#d55b58",
  ],
  robot: [
    "robot",
    '<rect x="35" y="12" width="50" height="35" rx="7"/><rect x="30" y="50" width="60" height="34" rx="8"/><rect x="10" y="52" width="16" height="30" rx="7"/><rect x="94" y="52" width="16" height="30" rx="7"/><path d="M43 84V96 M77 84V96 M60 12V4" stroke-width="7"/><circle cx="48" cy="28" r="5" fill="#fff"/><circle cx="72" cy="28" r="5" fill="#fff"/><rect x="49" y="62" width="22" height="10" rx="3" fill="#e4b950"/>',
    "#77a3ae",
  ],
  ball: [
    "ball",
    '<circle cx="60" cy="50" r="42"/><path d="M23 30 Q60 62 97 30 M25 75 Q60 42 95 75" stroke="#f5d475" stroke-width="13" fill="none"/>',
    "#598cbd",
  ],
  doll: [
    "doll",
    '<path d="M39 43 Q60 29 81 43 L95 88 H25Z"/><circle cx="60" cy="26" r="24" fill="#ae794d"/><circle cx="60" cy="31" r="18" fill="#f3c9a5"/><path d="M42 25 Q60 4 78 25" fill="#ae794d"/><circle cx="53" cy="32" r="2.5" fill="#493329"/><circle cx="67" cy="32" r="2.5" fill="#493329"/><path d="M39 48 L17 66 M81 48 L103 66 M45 88 V97 M75 88 V97" stroke="#b98265" stroke-width="8" stroke-linecap="round"/>',
    "#d989a8",
  ],
  train: [
    "train",
    '<rect x="15" y="48" width="90" height="28" rx="6"/><rect x="22" y="23" width="41" height="36" rx="5"/><rect x="29" y="30" width="25" height="19" fill="#d9f1f5"/><rect x="78" y="29" width="12" height="25"/><circle cx="34" cy="79" r="12" fill="#39434a"/><circle cx="85" cy="79" r="12" fill="#39434a"/>',
    "#5a9976",
  ],
  kite: [
    "kite",
    '<path d="M60 4 L100 43 L60 83 L20 43Z"/><path d="M60 4V83 M20 43H100" stroke="#fff0bf" stroke-width="4"/><path d="M60 83 Q88 88 65 98" fill="none" stroke="#775444" stroke-width="3"/>',
    "#bd75aa",
  ],
  drum: [
    "drum",
    '<rect x="22" y="27" width="76" height="52" rx="10"/><path d="M24 37L42 72L60 37L78 72L96 37" fill="none" stroke="#f8d77c" stroke-width="6"/><ellipse cx="60" cy="27" rx="38" ry="12" fill="#f8e6bb"/><path d="M25 7L65 21 M94 7L60 21" stroke="#805333" stroke-width="5" stroke-linecap="round"/>',
    "#b74e50",
  ],
  blocks: [
    "building blocks",
    '<rect x="13" y="53" width="43" height="37" rx="4" fill="#d65e57"/><rect x="61" y="53" width="43" height="37" rx="4" fill="#5b9d77"/><rect x="38" y="12" width="43" height="37" rx="4" fill="#e3b955"/><path d="M24 65H44 M72 65H92 M49 24H70" stroke="#fff8" stroke-width="4"/>',
    "#e3b955",
  ],
};
function svg(k) {
  let t = toys[k];
  return `<svg viewBox="0 0 120 100" aria-hidden="true"><g fill="${t[2]}" stroke="#694c3e" stroke-width="2.5" stroke-linejoin="round">${t[1]}</g></svg>`;
}
const banks = {
  A1: [
    ["bear", "red", "I want a brown teddy bear. Please use red paper."],
    ["car", "blue", "I want a red car in blue paper."],
    ["robot", "green", "I want a robot. Please use green paper."],
    ["ball", "gold", "I want a blue ball in gold paper."],
    ["doll", "pink", "I want a doll. Please use pink paper."],
    ["train", "purple", "I want a green train in purple paper."],
    ["kite", "red", "I want a kite in red paper."],
    ["drum", "green", "I want a drum. Please use green paper."],
    ["blocks", "blue", "I want building blocks in blue paper."],
    ["bear", "gold", "I want a soft toy with two round ears. Use gold paper."],
    [
      "car",
      "pink",
      "I want a toy with four wheels. Choose the car and pink paper.",
    ],
    ["robot", "purple", "I want a toy robot in purple paper."],
    ["ball", "red", "I want a round toy. Use red paper."],
    ["doll", "blue", "I want a doll in blue paper."],
    ["train", "gold", "I want a toy train. Use gold paper."],
  ],
  A2: [
    [
      "bear",
      "green",
      "I have got a toy car, but I haven’t got a soft toy. I’d like a brown animal with round ears. Wrap it in green paper.",
    ],
    [
      "car",
      "gold",
      "My brother loves small vehicles. He wants the one that travels on roads, not on tracks. His favourite wrapping is gold.",
    ],
    [
      "robot",
      "blue",
      "I’d like a toy that looks like a machine and has a square head. Please wrap it in the colour of a clear sky.",
    ],
    [
      "ball",
      "purple",
      "I need something round that I can throw and catch. Please use purple paper.",
    ],
    [
      "doll",
      "red",
      "My sister has got a teddy bear. She wants a toy person wearing a dress. Use paper the colour of strawberries.",
    ],
    [
      "train",
      "pink",
      "I love vehicles that travel along railway tracks. I want pink wrapping, please.",
    ],
    [
      "kite",
      "gold",
      "I want a toy that can fly in the wind on a string. Please use gold paper.",
    ],
    [
      "drum",
      "blue",
      "I like making music. I need a toy I can play by hitting it with sticks. Wrap it in blue paper.",
    ],
    [
      "blocks",
      "green",
      "I want to build towers with small colourful pieces. Use paper the colour of grass.",
    ],
    [
      "bear",
      "purple",
      "I’d like something soft to hug at night. It should look like a brown bear. Please choose purple wrapping.",
    ],
    [
      "car",
      "green",
      "I have got a train already. I want a little red vehicle with wheels for the road. Use green wrapping.",
    ],
    [
      "robot",
      "pink",
      "I want a toy with a metal-looking body and an antenna. Please choose pink paper.",
    ],
    [
      "ball",
      "gold",
      "My friend likes playing catch. Choose the round toy and wrap it in gold paper.",
    ],
    [
      "doll",
      "purple",
      "My cousin enjoys dressing up toy people. Choose the doll and purple paper.",
    ],
    [
      "train",
      "red",
      "I’d like a vehicle with a little chimney that runs on rails. Use red wrapping.",
    ],
  ],
};
let list = [],
  i = 0,
  toy = null,
  wrap = null,
  phase = "choose",
  errors = 0,
  first = 0,
  wrong = false,
  level = "A1",
  audio = false,
  ctx = null,
  timer = null;
function shuffle(a) {
  a = [...a];
  for (let j = a.length - 1; j > 0; j--) {
    let k = Math.floor(Math.random() * (j + 1));
    [a[j], a[k]] = [a[k], a[j]];
  }
  return a;
}
function beep(good) {
  if (!audio) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
    let o = ctx.createOscillator(),
      g = ctx.createGain();
    o.frequency.value = good ? 660 : 220;
    g.gain.setValueAtTime(0.07, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.2);
  } catch {}
}
function screen(id) {
  ["start", "game", "finish"].forEach((x) =>
    $(x).classList.toggle("hidden", x !== id),
  );
  $("home").classList.toggle("hidden", id === "start");
}
function box() {
  const c = wrap ? colors[wrap] : "#c49b68";
  $("boxarea").classList.toggle(
    "packed",
    phase === "packed" || phase === "shipping",
  );
  $("boxarea").innerHTML =
    `<svg viewBox="0 0 190 145" aria-hidden="true"><ellipse cx="95" cy="130" rx="74" ry="8" fill="#0001"/><path d="M24 65L95 40L166 65L95 91Z" fill="#986c42"/><path d="M24 65L95 91V129L24 104Z" fill="${c}" stroke="#785b48" stroke-width="2"/><path d="M166 65L95 91V129L166 104Z" fill="${c}" stroke="#785b48" stroke-width="2"/><path d="M80 86L80 124M110 86L110 124" stroke="#fff2bf" stroke-width="10"/>${phase === "packed" || phase === "shipping" ? `<path d="M24 65L95 40L166 65L95 91Z" fill="${c}" stroke="#785b48" stroke-width="2"/><path d="M53 55L124 80M137 55L66 80" stroke="#fff2bf" stroke-width="8"/>` : ""}</svg>${toy ? `<div class="toy-preview">${svg(toy)}</div>` : ""}`;
}
function feedback(t, kind = "") {
  $("feedback").textContent = t;
  $("feedback").className = "feedback " + kind;
}
function controls() {
  document.querySelectorAll(".choice").forEach((b) => {
    const active = b.dataset.toy === toy || b.dataset.wrap === wrap;
    b.classList.toggle("selected", active);
    b.setAttribute("aria-pressed", String(active));
    b.disabled = phase !== "choose";
  });
  $("pack").disabled = !(phase === "choose" && toy && wrap);
  $("send").disabled = phase !== "packed";
  box();
}
function stats() {
  $("progress").textContent = `Order ${Math.min(i + 1, 10)} of 10`;
  $("score").textContent = `Delivered: ${i}/10`;
  $("bar").style.width = i * 10 + "%";
  $("bar").parentElement.setAttribute("aria-valuenow", i);
}
function next() {
  if (i === 10) {
    screen("finish");
    $("result").textContent =
      `You delivered all 10 gifts! First try: ${first}/10. Extra packing attempts: ${errors}.`;
    return;
  }
  toy = wrap = null;
  phase = "choose";
  wrong = false;
  let [target, colour, text] = list[i];
  $("order").textContent = text;
  let choices = shuffle([
    target,
    ...shuffle(Object.keys(toys).filter((k) => k !== target)).slice(0, 5),
  ]);
  $("toys").innerHTML = choices
    .map(
      (k) =>
        `<button class="choice" data-toy="${k}" aria-pressed="false">${svg(k)}<span>${toys[k][0]}</span></button>`,
    )
    .join("");
  $("wraps").innerHTML = shuffle(Object.keys(colors))
    .map(
      (k) =>
        `<button class="choice" data-wrap="${k}" aria-pressed="false"><span class="swatch" style="background:${colors[k]}"></span><span>${k}</span></button>`,
    )
    .join("");
  $("belt").innerHTML = "";
  $("belt").classList.remove("running");
  feedback("");
  stats();
  controls();
}
function start() {
  clearTimeout(timer);
  level = $("level").value;
  list = shuffle(banks[level]).slice(0, 10);
  i = errors = first = 0;
  screen("game");
  next();
}
$("toys").onclick = (e) => {
  let b = e.target.closest("[data-toy]");
  if (b && phase === "choose") {
    toy = b.dataset.toy;
    feedback("");
    controls();
  }
};
$("wraps").onclick = (e) => {
  let b = e.target.closest("[data-wrap]");
  if (b && phase === "choose") {
    wrap = b.dataset.wrap;
    feedback("");
    controls();
  }
};
$("pack").onclick = () => {
  if (phase !== "choose" || !toy || !wrap) return;
  let [t, c] = list[i];
  if (toy !== t || wrap !== c) {
    errors++;
    wrong = true;
    beep(false);
    feedback(
      toy !== t && wrap !== c
        ? "Check the toy and wrapping colour."
        : toy !== t
          ? "Check the toy. Read the order again."
          : "The toy is right! Check the wrapping colour.",
      "bad",
    );
    return;
  }
  if (!wrong) first++;
  phase = "packed";
  controls();
  feedback("Perfect! Your gift is ready to send.", "good");
  beep(true);
};
$("send").onclick = () => {
  if (phase !== "packed") return;
  phase = "shipping";
  controls();
  $("belt").classList.add("running");
  $("belt").innerHTML =
    `<div class="parcel ship" style="background:${colors[wrap]}"></div>`;
  feedback("On its way to Santa’s sleigh!", "good");
  timer = setTimeout(() => {
    i++;
    next();
  }, 1300);
};
$("begin").onclick = start;
$("again").onclick = start;
function home() {
  clearTimeout(timer);
  phase = "choose";
  screen("start");
}
$("home").onclick = home;
$("menu").onclick = home;
$("sound").onclick = () => {
  audio = !audio;
  $("sound").textContent = "Sound: " + (audio ? "on" : "off");
  $("sound").setAttribute("aria-pressed", String(audio));
  if (audio) beep(true);
};

// Decorative snowfall. It is isolated from the game logic and ignores pointer input.
(function createWinterSnow() {
  const layer = document.getElementById("snow");
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  const count = window.innerWidth < 700 ? 28 : 52;
  const flakes = ["❄", "❅", "✧", "•"];
  for (let n = 0; n < count; n++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    flake.style.setProperty("--snow-left", Math.random() * 100 + "vw");
    flake.style.setProperty("--snow-size", 5 + Math.random() * 13 + "px");
    flake.style.setProperty(
      "--snow-opacity",
      (0.28 + Math.random() * 0.62).toFixed(2),
    );
    flake.style.setProperty("--snow-duration", 9 + Math.random() * 15 + "s");
    flake.style.setProperty("--snow-delay", -Math.random() * 24 + "s");
    flake.style.setProperty("--snow-drift", -35 + Math.random() * 70 + "px");
    layer.appendChild(flake);
  }
})();
