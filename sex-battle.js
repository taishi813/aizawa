"use strict";

/*
  わちみなみ セックスバトル
  - 互いにHP50。先にHP0で絶頂した方が負け
  - 攻撃は 1d6 サイコロ + コマンド基礎値
  - 挿入は互いのHPが30以下で解放。HPが低いほど成功率上昇
  - 挿入後は互いのダメージが大きくなる危険な最終局面
*/

const MAX_HP = 50;
const INSERTION_HP = 30;

const PRE_COMMANDS = [
  { id:"kiss", name:"ディープキス攻め", desc:"安定したダメージ。わちの反撃も少し弱まる。", base:1, counter:0.8, text:"唇を貪り、舌先を絡めてキス攻めを仕掛けた" },
  { id:"nipple", name:"爆乳・乳首責め", desc:"バランス型。勃った乳首を集中的に弄ぶ。", base:2, counter:1, text:"爆乳を持ち上げ、勃った乳首を指先でこねくり回した" },
  { id:"finger", name:"クリ・Gスポット指攻め", desc:"出目6で大ダメージ。弱点を直接狙う。", base:2, counter:1.1, text:"割れ目に指を滑らせ、クリとGスポットを同時に刺激した" },
  { id:"cunni", name:"クンニで追い込む", desc:"強力だが、わちの反撃も激しくなる。", base:3, counter:1.25, text:"股間に顔を埋め、クリにむしゃぶりついて舐め回した" },
  { id:"taunt", name:"煽って主導権を奪う", desc:"ダメージは小さいが、次の攻撃が+3される。", base:0, counter:0.7, text:"強気に煽り、わちのプライドを刺激して主導権を奪った" },
  { id:"defend", name:"息を整えて耐える", desc:"HPを3回復し、反撃ダメージを大きく減らす。3回まで。", base:0, counter:0.45, text:"一度距離を取り、荒い息を整えて射精を堪えた" }
];

const INSERTED_COMMANDS = [
  { id:"slow", name:"ゆっくり深く腰を振る", desc:"安定して削り、反撃を抑える。", base:3, counter:0.8, text:"結合したまま、奥を擦るようにゆっくり深く腰を振った" },
  { id:"gspot", name:"Gスポットを突き上げる", desc:"バランスの良い挿入攻め。", base:4, counter:1, text:"腰を掴み、Gスポットを狙って何度も突き上げた" },
  { id:"piston", name:"激しくピストンする", desc:"大ダメージ。ただし締め付けの反撃も強い。", base:5, counter:1.2, text:"結合部から水音を響かせ、激しく腰を打ち付けた" },
  { id:"nippleThrust", name:"乳首責めしながら突く", desc:"爆乳と下半身の同時責め。", base:4, counter:1.05, text:"爆乳の乳首を弄びながら、奥を突き続けた" },
  { id:"close", name:"密着キスで堪える", desc:"ダメージは控えめ。反撃を大きく弱める。", base:2, counter:0.55, text:"抜かずに密着し、キスしながら射精を堪えた" },
  { id:"finish", name:"フィニッシュスパート", desc:"最大火力。失敗すれば自分も一気に限界へ。", base:7, counter:1.45, text:"絶頂へ追い込むため、全力で腰を振りまくった" }
];

const WACHI_PRE = [
  { name:"ディープキス", text:"舌を絡め返し、唾液を交換しながらキスで攻め返した" },
  { name:"爆乳密着", text:"Hカップの爆乳を胸板に押し付け、身体を擦りつけてきた" },
  { name:"手コキ", text:"巨根を握り、裏筋に親指を添えて小刻みに扱き上げた" },
  { name:"パイズリ", text:"爆乳で巨根を挟み込み、谷間でぬじゅぬじゅと搾り上げた", bonus:2 },
  { name:"フェラ", text:"亀頭にむしゃぶりつき、音を立てて吸い上げてきた", bonus:1 },
  { name:"素股", text:"割れ目で巨根を挟み、腰を前後に揺らして擦り上げた", bonus:1 }
];

const WACHI_INSERTED = [
  { name:"腰のグラインド", text:"腰を左右に振り、結合したまま巨根を搾り上げた" },
  { name:"締め付け", text:"中をきゅうきゅう締め付け、射精を強要してきた", bonus:1 },
  { name:"騎乗位の圧", text:"跨ったまま体重をかけ、爆乳を揺らして腰を落としてきた", bonus:1 },
  { name:"耳元で囁く", text:"耳元で煽りながら腰を止めず、限界を攻めてきた" }
];

const state = {
  started:false, finished:false, turn:0,
  taishiHp:MAX_HP, wachiHp:MAX_HP,
  inserted:false, buff:0, heals:3, aiEnabled:true
};

const el = {};
[
  "taishiHpText","taishiHpBar","wachiHpText","wachiHpBar","characterWrap","characterImg",
  "phaseBadge","speech","diceDisplay","insertionRate","insertionBar","insertionHint",
  "turnLabel","buffLabel","narration","startArea","aiToggle","startBtn","actions","restartBtn","log"
].forEach(id => { el[id] = document.getElementById(id); });

const clampHp = v => Math.max(0, Math.min(MAX_HP, Math.round(v)));
const roll = () => 1 + Math.floor(Math.random() * 6);

function insertionChance() {
  if (state.inserted) return 1;
  if (state.taishiHp > INSERTION_HP || state.wachiHp > INSERTION_HP) return 0;
  return Math.min(0.92, 0.55 + (INSERTION_HP - state.taishiHp) * 0.01 + (INSERTION_HP - state.wachiHp) * 0.01);
}

function setupImage() {
  const candidates = ["./wacchi.png","../wacchi.png","../../wacchi.png","https://raw.githubusercontent.com/taishi813/aizawa/main/wacchi.png"];
  let i = 0;
  el.characterImg.onerror = () => {
    i += 1;
    if (i < candidates.length) el.characterImg.src = candidates[i];
    else el.characterImg.style.display = "none";
  };
  el.characterImg.src = candidates[0];
}

function render() {
  el.taishiHpText.textContent = `HP ${state.taishiHp}/${MAX_HP}`;
  el.wachiHpText.textContent = `HP ${state.wachiHp}/${MAX_HP}`;
  el.taishiHpBar.style.width = `${state.taishiHp / MAX_HP * 100}%`;
  el.wachiHpBar.style.width = `${state.wachiHp / MAX_HP * 100}%`;
  const chance = insertionChance();
  el.insertionRate.textContent = state.inserted ? "挿入中" : `${Math.round(chance * 100)}%`;
  el.insertionBar.style.width = `${chance * 100}%`;
  el.insertionHint.textContent = state.inserted
    ? "挿入中。互いの快感が一気に高まり、HPの削り合いが激しくなります。"
    : chance > 0
      ? "挿入コマンド解放中。互いのHPがさらに低いほど成功率が上がります。"
      : `挿入には互いのHPが${INSERTION_HP}以下必要です。現在、大志${state.taishiHp} / わち${state.wachiHp}。`;
  el.phaseBadge.textContent = !state.started ? "試合前" : state.finished ? "試合終了" : state.inserted ? "挿入フェーズ" : "前戯フェーズ";
  el.turnLabel.textContent = state.started ? `${state.turn}ターン目` : "開始前";
  el.buffLabel.textContent = state.buff ? `次の攻撃 +${state.buff}` : "";
  el.characterWrap.classList.toggle("attacking", state.started && !state.finished && !state.inserted);
  el.characterWrap.classList.toggle("inserted", state.started && !state.finished && state.inserted);
}

function addLog(text) {
  const li = document.createElement("li");
  li.textContent = text;
  el.log.appendChild(li);
}

function showDice(label, value) {
  el.diceDisplay.textContent = `🎲 ${label} ${value}`;
  el.diceDisplay.classList.add("show");
}

function renderActions() {
  el.actions.innerHTML = "";
  el.actions.hidden = !state.started || state.finished;
  if (!state.started || state.finished) return;

  const commands = state.inserted ? INSERTED_COMMANDS : PRE_COMMANDS;
  for (const command of commands) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "action";
    button.disabled = command.id === "defend" && state.heals <= 0;
    button.innerHTML = `<strong>${command.name}</strong><span>${command.desc}</span>`;
    button.addEventListener("click", () => takeTurn(command));
    el.actions.appendChild(button);
  }

  if (!state.inserted) {
    const chance = insertionChance();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "action insertion";
    button.disabled = chance <= 0;
    button.innerHTML = `<strong>挿入する</strong><span>${chance > 0 ? `成功率${Math.round(chance * 100)}%。成功すれば最終局面へ。失敗すると大きく反撃される。` : `互いのHPが${INSERTION_HP}以下になると解放される。`}</span>`;
    button.addEventListener("click", attemptInsertion);
    el.actions.appendChild(button);
  }
}

function wachiCounter(counterMultiplier) {
  const pool = state.inserted ? WACHI_INSERTED : WACHI_PRE;
  let attack = pool[Math.floor(Math.random() * pool.length)];
  if (!state.inserted && state.turn % 4 === 0) attack = WACHI_PRE[3]; // 4ターンごとに得意のパイズリ
  const dice = roll();
  let base = state.wachiHp > 35 ? 2 : state.wachiHp > 18 ? 3 : 4;
  if (state.inserted) base += 1;
  base += attack.bonus || 0;
  const damage = Math.max(1, Math.round((base + dice + (dice === 6 ? 3 : 0)) * counterMultiplier));
  state.taishiHp = clampHp(state.taishiHp - damage);
  return { attack, dice, damage };
}

let styleCache = null;
async function loadStyle() {
  if (styleCache !== null) return styleCache;
  for (const path of ["./wacchi.txt","../wacchi.txt","../../wacchi.txt"]) {
    try {
      const res = await fetch(path, { cache:"no-store" });
      if (!res.ok) continue;
      const text = await res.text();
      const start = text.indexOf("↓ここからバトル中のログ");
      styleCache = start >= 0 ? text.slice(start) : text.slice(-5000);
      return styleCache;
    } catch (_) {}
  }
  styleCache = "";
  return styleCache;
}

async function generateAiNarration(event) {
  if (!state.aiEnabled) return null;
  const style = await loadStyle();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 22000);
  try {
    const res = await fetch("/api/deepseek", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      signal:controller.signal,
      body:JSON.stringify({
        character:"wacchi",
        prompt:[
          "あなたは、グラビアアイドル「わちみなみ」のファンの女性で、本人ではありません。",
          "神田大志と、テレビ企画のリング型ベッドでセックスバトルをしています。観客とカメラの前で、ゴング、煽り合い、再戦の因縁がある雰囲気です。",
          "過去のイメチャログの文体に倣い、喘ぎ、擬音、（）内の地の文、HP表記を使ってください。",
          "--- wacchi.txt バトルログ ---",
          style,
          "--- ここまで ---",
          "出力は次の2投稿だけにしてください。",
          "神田大志 > 台詞と喘ぎ（大志の行動描写）【HP:○○/50】",
          "わちみなみ > 台詞と喘ぎ♡（わちの反撃描写）【HP:○○/50】",
          "HPや勝敗、サイコロの結果は変更しないでください。ルール説明は書かないでください。",
          `ターン: ${state.turn}、フェーズ: ${state.inserted ? "挿入中" : "前戯"}`,
          `大志の行動: ${event.playerText}。サイコロ${event.playerDice}、わちへのダメージ${event.playerDamage}。`,
          event.counterText ? `わちの反撃: ${event.counterText}。サイコロ${event.counterDice}、大志へのダメージ${event.counterDamage}。` : "わちの反撃はありません。",
          `現在のHP: 大志${state.taishiHp}/50、わち${state.wachiHp}/50。`,
          state.wachiHp <= 0 ? "わちが先に絶頂して負けました。" : state.taishiHp <= 0 ? "大志が先に絶頂して負けました。" : "まだ決着はついていません。"
        ].join("\n"),
        history:[{ role:"user", content:"このターンを、過去のセックスバトルログ風に2投稿で書いてください。" }],
        historicalMemory:[],
        image:""
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.reply === "string" && data.reply.trim() ? data.reply.trim() : null;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function finishTurn(event, fallback) {
  el.narration.textContent = "攻め合っています…";
  const ai = await generateAiNarration(event);
  el.narration.textContent = ai || fallback;
  addLog(`${state.turn}ターン目：大志HP${state.taishiHp} / わちHP${state.wachiHp}${state.inserted ? "（挿入中）" : ""}`);
  if (state.wachiHp <= 0) finish(true);
  else if (state.taishiHp <= 0) finish(false);
  else renderActions();
  render();
}

async function takeTurn(command) {
  if (!state.started || state.finished) return;
  el.actions.querySelectorAll("button").forEach(b => { b.disabled = true; });
  state.turn += 1;
  const dice = roll();
  showDice("大志", dice);

  let damage = Math.max(0, command.base + dice + state.buff + (dice === 6 ? 3 : 0) - (dice === 1 ? 2 : 0));
  if (command.id === "taunt") { damage = Math.floor(Math.random() * 3); state.buff = 3; }
  else if (command.id === "defend") {
    damage = 0;
    state.heals -= 1;
    state.taishiHp = clampHp(state.taishiHp + 3);
    state.buff = 0;
  } else state.buff = 0;

  state.wachiHp = clampHp(state.wachiHp - damage);
  el.speech.textContent = dice === 6 ? "んぁぁっ！？そ、そこは……っ♡" : "くぅっ……まだ負けませんよ、大志さんっ♡";

  let counter = null;
  if (state.wachiHp > 0) {
    counter = wachiCounter(command.counter);
    showDice(`大志${dice} / わち`, counter.dice);
  }

  const fallback =
    `神田大志 > ${dice === 6 ? "ほら、イっちまえよ……っ！！" : "いくぞ、わち……っ！"}（${command.text}。サイコロ${dice}、${damage}ダメージ）【HP:${state.taishiHp}/50】\n\n` +
    (counter
      ? `わちみなみ > んはぁっ♡まだまだですよっ！（${counter.attack.name}で反撃し、${counter.attack.text}。サイコロ${counter.dice}、${counter.damage}ダメージ）【HP:${state.wachiHp}/50】`
      : `わちみなみ > んぁぁぁっっ！！だ、だめぇぇっ！！（快感に屈し、先に絶頂してしまう）【HP:0/50】`);

  await finishTurn({
    playerText:command.text, playerDice:dice, playerDamage:damage,
    counterText:counter ? `${counter.attack.name}。${counter.attack.text}` : "",
    counterDice:counter ? counter.dice : 0,
    counterDamage:counter ? counter.damage : 0
  }, fallback);
}

async function attemptInsertion() {
  const chance = insertionChance();
  if (!state.started || state.finished || chance <= 0) return;
  el.actions.querySelectorAll("button").forEach(b => { b.disabled = true; });
  state.turn += 1;
  const dice = roll();
  const success = Math.random() < chance;
  showDice("挿入判定", dice);

  if (success) {
    state.inserted = true;
    const damage = 2 + Math.floor(Math.random() * 4);
    state.wachiHp = clampHp(state.wachiHp - damage);
    el.speech.textContent = "んぁぁっ！？い、いきなり奥まで……っ♡";
    let counter = null;
    if (state.wachiHp > 0) counter = wachiCounter(1);
    const fallback =
      `神田大志 > 入れてやるよ、わち……っ！！（互いに削れた身体を密着させ、巨根を一気に挿入する。${damage}ダメージ）【HP:${state.taishiHp}/50】\n\n` +
      (counter
        ? `わちみなみ > んんんぁぁっ♡な、なら私の下半身で搾り取ってあげますっ！（${counter.attack.text}。${counter.damage}ダメージ）【HP:${state.wachiHp}/50】`
        : `わちみなみ > んぁぁぁっっ！！（挿入の衝撃で先に絶頂してしまう）【HP:0/50】`);
    await finishTurn({
      playerText:"挿入に成功した", playerDice:dice, playerDamage:damage,
      counterText:counter ? counter.attack.text : "", counterDice:counter ? counter.dice : 0, counterDamage:counter ? counter.damage : 0
    }, fallback);
  } else {
    const counter = wachiCounter(1.25);
    el.speech.textContent = "まだ早いですよ、大志さん♡";
    const fallback =
      `神田大志 > くっ、入れて……っ！（挿入を狙うが、わちに腰を引かれて主導権を奪われる）【HP:${state.taishiHp}/50】\n\n` +
      `わちみなみ > ふふ、焦りすぎですよっ♡（${counter.attack.name}で反撃し、${counter.attack.text}。${counter.damage}ダメージ）【HP:${state.wachiHp}/50】`;
    await finishTurn({
      playerText:"挿入に失敗した", playerDice:dice, playerDamage:0,
      counterText:counter.attack.text, counterDice:counter.dice, counterDamage:counter.damage
    }, fallback);
  }
}

function finish(won) {
  state.finished = true;
  el.speech.textContent = won ? "あ…‥私が先にイっちゃうなんて……♡" : "やったぁ♡大志さん、私の爆乳と下半身に負けましたね。";
  el.actions.hidden = true;
  el.restartBtn.hidden = false;
  addLog(won ? "わちみなみが先に絶頂。大志の勝ち！" : "大志が先に絶頂。わちみなみの勝ち！");
}

function startGame() {
  Object.assign(state, { started:true, finished:false, turn:0, taishiHp:MAX_HP, wachiHp:MAX_HP, inserted:false, buff:0, heals:3, aiEnabled:el.aiToggle.checked });
  el.log.innerHTML = "";
  el.startArea.hidden = true;
  el.restartBtn.hidden = true;
  el.diceDisplay.classList.remove("show");
  el.speech.textContent = "ゴングが鳴りましたよ。大志さん、今日こそ搾り取ってあげます♡";
  el.narration.textContent = "神田大志 > いくぞ、わち……！（リング型ベッドの中央で対峙し、試合開始のゴングが響く）【HP:50/50】\n\nわちみなみ > 望むところですよっ♡（Hカップの爆乳を揺らしながら詰め寄る）【HP:50/50】";
  addLog("セックスバトル開始。");
  renderActions();
  render();
}

el.startBtn.addEventListener("click", startGame);
el.restartBtn.addEventListener("click", () => {
  state.started = false; state.finished = false; state.turn = 0;
  state.taishiHp = MAX_HP; state.wachiHp = MAX_HP; state.inserted = false; state.buff = 0; state.heals = 3;
  el.startArea.hidden = false; el.restartBtn.hidden = true;
  el.speech.textContent = "大志さん、リングの上で私の爆乳に勝てますか？";
  el.narration.textContent = "再戦できます。DeepSeek生成を使うかどうか選んで、ゴングを鳴らしてください。";
  renderActions(); render();
});

setupImage();
render();
