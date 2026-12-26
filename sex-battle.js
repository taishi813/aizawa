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
  { id:"kiss", name:"ディープキス攻め", desc:"安定したダメージ。相手の反撃も少し弱まる。", base:1, counter:0.8, text:"唇を貪り、舌先を絡めてキス攻めを仕掛けた" },
  { id:"nipple", name:"爆乳・乳首責め", desc:"バランス型。勃った乳首を集中的に弄ぶ。", base:2, counter:1, text:"爆乳を持ち上げ、勃った乳首を指先でこねくり回した" },
  { id:"finger", name:"クリ・Gスポット指攻め", desc:"出目6で大ダメージ。弱点を直接狙う。", base:2, counter:1.1, text:"割れ目に指を滑らせ、クリとGスポットを同時に刺激した" },
  { id:"cunni", name:"クンニで追い込む", desc:"強力だが、相手の反撃も激しくなる。", base:3, counter:1.25, text:"股間に顔を埋め、クリにむしゃぶりついて舐め回した" },
  { id:"taunt", name:"煽って主導権を奪う", desc:"ダメージは小さいが、次の攻撃が+3される。", base:0, counter:0.7, text:"強気に煽り、相手のプライドを刺激して主導権を奪った" },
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

const CHARACTERS = {
  wacchi:{
    id:"wacchi", name:"わちみなみ", short:"わち", maxHp:50, insertionBase:0.55, counterBonus:0,
    trait:"Hカップの爆乳パイズリが得意な標準キャラ",
    intro:"ゴングが鳴りましたよ。大志さん、今日こそ搾り取ってあげます♡",
    hurt:"んぁぁっ！？そ、そこは……っ♡", resist:"くぅっ……まだ負けませんよ、大志さんっ♡",
    win:"やったぁ♡大志さん、私の爆乳と下半身に負けましたね。", lose:"あ…‥私が先にイっちゃうなんて……♡",
    preAttacks:WACHI_PRE, insertedAttacks:WACHI_INSERTED, specialTurn:4, specialIndex:3
  },
  aizawa:{
    id:"aizawa", name:"相澤仁美", short:"仁美", maxHp:60, insertionBase:0.5, counterBonus:0,
    trait:"Iカップの軟乳と経験が武器。同じ攻めを繰り返すと読まれて反撃が強くなる",
    intro:"あら、また搾り取られに来たの？今日こそ私の軟乳で終わらせてあげる。",
    hurt:"んぁっ！？くっ……やるじゃない……！", resist:"ふん、その程度で私をイかせられると思わないで。",
    win:"ほら、私の軟乳に勝てるわけないでしょう？", lose:"うそ……私が先にイくなんて……！",
    preAttacks:[
      {name:"軟乳密着",text:"Iカップの軟乳を胸板に押し付け、身体を擦りつけてきた"},
      {name:"顔面パイズリ",text:"軟乳で顔を挟み込み、乳圧で主導権を奪ってきた",bonus:2},
      {name:"素股",text:"太腿と割れ目で巨根を挟み、腰を揺らして擦り上げた",bonus:1},
      {name:"手コキ",text:"裏筋を親指で擦りながら、根元から搾り上げるように扱いた"},
      {name:"フェラ",text:"亀頭にむしゃぶりつき、音を立てて吸い上げてきた",bonus:1},
      {name:"ディープキス",text:"肉厚な唇で舌を絡め、キスで攻め返した"}
    ],
    insertedAttacks:WACHI_INSERTED, specialTurn:3, specialIndex:1
  },
  harumi:{
    id:"harumi", name:"根本はるみ", short:"はるみ", maxHp:70, insertionBase:0.45, counterBonus:1,
    trait:"伝説級の圧と密着。4ターンごとのホールドで次の攻めが弱まる",
    intro:"大志くん、私の身体に勝てると思ってるの？たっぷり可愛がってあげる。",
    hurt:"んっ……！ふふ、なかなかやるじゃない……", resist:"まだまだ。私をイかせるには全然足りないわよ。",
    win:"ふふ、私の身体はそんなに甘くないのよ。", lose:"あぁっ……私が先に絶頂するなんて……！",
    preAttacks:[
      {name:"圧倒的密着",text:"豊満な身体を押し付け、逃げ場のない圧で攻めてきた",bonus:1},
      {name:"爆乳ホールド",text:"爆乳と腕で身体を抱え込み、密着したまま腰を擦りつけた",bonus:2},
      {name:"パイズリ",text:"重い爆乳で巨根を挟み、ゆっくり深く搾り上げた",bonus:2},
      {name:"手コキ",text:"巨根をしっかり握り、圧をかけて扱き上げた"},
      {name:"フェラ",text:"亀頭を咥え込み、強い吸引で攻めてきた",bonus:1},
      {name:"キスと密着",text:"キスしながら身体を絡ませ、主導権を奪ってきた"}
    ],
    insertedAttacks:[
      {name:"腰の圧",text:"体重をかけて腰を落とし、深く締め付けてきた",bonus:1},
      {name:"締め付け",text:"中を強く締め付け、射精を強要してきた",bonus:1},
      {name:"密着グラインド",text:"身体を密着させたまま腰を左右に振ってきた"},
      {name:"耳元で煽る",text:"耳元で煽りながら腰を止めず、限界を攻めてきた"}
    ],
    specialTurn:4, specialIndex:1
  }
};

const AFTER_LADDERS = {
  wacchi:["お掃除バキュームフェラ","精液まみれ爆乳パイズリ","騎乗位挿入","杭打ちピストン","密着キス＆締め付け","最終搾り取りグラインド"],
  aizawa:["軟乳パイズリ","ローション素股","顔面パイズリ","密着騎乗位","軟乳ホールド杭打ち","耳元煽り締め付け"],
  harumi:["爆乳ホールド","圧殺パイズリ","体重騎乗位","密着グラインド","圧倒的杭打ち","全身密着搾り取り"]
};
const AFTER_LOSE_COMMANDS = [
  {id:"endure",name:"堪えて耐える",desc:"追い打ちを少し抑えるが、相手はさらにムキになる。"},
  {id:"counter",name:"突き上げて反撃する",desc:"勝者を絶頂させるチャンス。ただし自分もイきやすい。"},
  {id:"escape",name:"逃げようとする",desc:"捕まれば攻めがさらに激しくなる。"},
  {id:"tauntAfter",name:"煽り返す",desc:"熱気が上がり、勝者の支配欲と絶頂確率が増す。"}
];
const AFTER_WIN_COMMANDS = [
  {id:"pistonAfter",name:"激しくピストンで追い打ち",desc:"相手を連続絶頂させる最大火力。自分も限界に近づく。"},
  {id:"nippleAfter",name:"乳首責めしながら突く",desc:"爆乳と下半身を同時に責める。"},
  {id:"fingerAfter",name:"クンニ＆指で追い込む",desc:"弱点を直接攻めて潮と絶頂を狙う。"},
  {id:"closeAfter",name:"密着キスで締め付ける",desc:"熱気を保ちながらじっくり追い込む。"}
];

const STAGES={
 ring:{id:"ring",name:"格闘リング",desc:"テレビ企画のリング型ベッド。観客とカメラの前で、ゴング、実況、煽り合い、再戦の因縁がある。観客やカメラを意識した派手なロルにしてください。",insertBonus:0,counterMult:1},
 bath:{id:"bath",name:"無観客・混浴",desc:"無観客の混浴。観客もカメラもいません。湯気、水音、濡れた肌、湯船の縁や洗い場での密着を描写し、二人だけの背徳感と本音の煽り合いを濃くしてください。",insertBonus:.10,counterMult:1.08},
 sauna:{id:"sauna",name:"無観客・サウナ",desc:"無観客のサウナ。観客もカメラもいません。熱気、汗、息苦しさ、木のベンチ、ロウリュの蒸気を描写し、熱で余裕を失っていく様子を濃くしてください。",insertBonus:.05,counterMult:1.05},
 shower:{id:"shower",name:"狭いシャワー室",desc:"狭いシャワー室。観客もカメラもいません。逃げ場のない密着、壁やガラスへの押し付け、シャワーの水音、泡と濡れた肌を描写し、距離の近さと圧迫感を濃くしてください。",insertBonus:.05,counterMult:1.15}
};
const stage = () => STAGES[state.stageId];
const state = {
  started:false, finished:false, turn:0,
  taishiHp:MAX_HP, wachiHp:MAX_HP,
  inserted:false, buff:0, heals:3, aiEnabled:true, opponentId:"wacchi", lastCommandId:"", grapple:false,
  stageId:"ring", meetingStep:0, meetingDone:false, meetingDecided:{}, outfit:"ビキニ", callName:"大志さん", insertRule:"normal", afterLength:6, promise:"", meetingFree:[], afterActive:false, afterTurn:0, afterMax:6, matchWinner:"", heat:100, taishiClimax:0, opponentClimax:0, overkill:0
};

const el = {};
[
  "taishiHpText","taishiHpBar","wachiHpText","wachiHpBar","characterWrap","characterImg",
  "phaseBadge","speech","diceDisplay","insertionRate","insertionBar","insertionHint",
  "opponentName","turnLabel","buffLabel","afterStats","narration","startArea","aiToggle","startBtn","actions","restartBtn","log","meetingLog","meetingInput","meetingSend"
].forEach(id => { el[id] = document.getElementById(id); });

const clampHp = v => Math.max(0, Math.min(MAX_HP, Math.round(v)));
const char = () => CHARACTERS[state.opponentId];
const clampOpponentHp = v => Math.max(0, Math.min(char().maxHp, Math.round(v)));
const opponentInsertionHp = () => Math.floor(char().maxHp * 0.6);
const roll = () => 1 + Math.floor(Math.random() * 6);

function insertionThresholds() {
   if (state.insertRule === "early") return { taishi:40, ratio:0.75 };
   if (state.insertRule === "late") return { taishi:25, ratio:0.45 };
   return { taishi:INSERTION_HP, ratio:0.6 };
 }
 function insertionChance() {
  if (state.inserted) return 1;
  const th = insertionThresholds();
  if (state.taishiHp > th.taishi || state.wachiHp > Math.floor(char().maxHp * th.ratio)) return 0;
  return 1;
}

function setupImage() {
  const id = char().id; const candidates = [`./${id}.png`,`../${id}.png`,`../../${id}.png`,`https://raw.githubusercontent.com/taishi813/aizawa/main/${id}.png`];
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
  el.opponentName.textContent = char().name; el.wachiHpText.textContent = `HP ${state.wachiHp}/${char().maxHp}`;
  el.taishiHpBar.style.width = `${Math.max(0,state.taishiHp) / MAX_HP * 100}%`;
  el.wachiHpBar.style.width = `${Math.max(0,state.wachiHp) / char().maxHp * 100}%`;
  const chance = insertionChance();
  el.insertionRate.textContent = state.afterActive ? `熱気 ${state.heat}%` : state.inserted ? "挿入中" : `${Math.round(chance * 100)}%`;
  el.insertionBar.style.width = `${state.afterActive ? state.heat : chance * 100}%`;
  el.afterStats.hidden = !(state.afterActive || state.matchWinner);
  el.afterStats.textContent = state.matchWinner ? `決着済み：${state.matchWinner === "taishi" ? "大志の勝ち" : char().name + "の勝ち"} ／ アフターバトル ${state.afterTurn}/${state.afterMax} ／ 大志射精 ${state.taishiClimax}回 ／ ${char().short}絶頂 ${state.opponentClimax}回 ／ 追い打ち ${state.overkill}pt` : "";
  el.insertionHint.textContent = state.afterActive
    ? "勝敗は確定済み。HPはマイナスまで削れ、絶頂回数と追い打ちポイントで最終評価が決まります。"
    : state.inserted
    ? "挿入中。互いの快感が一気に高まり、HPの削り合いが激しくなります。"
    : chance > 0
      ? "挿入コマンド解放中。条件を満たしているので成功率100%です。"
      : `挿入には大志HP${INSERTION_HP}以下、${char().short}HP${opponentInsertionHp()}以下が必要です。現在、大志${state.taishiHp} / ${char().short}${state.wachiHp}。`;
  el.phaseBadge.textContent = !state.started ? "試合前" : state.afterActive ? "アフターバトル" : state.finished ? "試合終了" : state.inserted ? "挿入フェーズ" : "前戯フェーズ";
  el.turnLabel.textContent = state.afterActive ? `延長 ${state.afterTurn + 1}/${state.afterMax}ターン目` : state.started ? `${state.turn}ターン目` : "開始前";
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
  el.actions.hidden = !state.started || (state.finished && !state.afterActive);
  if (!state.started || (state.finished && !state.afterActive)) return;

  if (state.afterActive) {
    const commands = state.matchWinner === "taishi" ? AFTER_WIN_COMMANDS : AFTER_LOSE_COMMANDS;
    for (const command of commands) {
      const button = document.createElement("button");
      button.type = "button"; button.className = "action after";
      button.innerHTML = `<strong>${command.name}</strong><span>${command.desc}</span>`;
      button.addEventListener("click", () => takeAfterTurn(command));
      el.actions.appendChild(button);
    }
    return;
  }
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
    button.innerHTML = `<strong>挿入する</strong><span>${chance > 0 ? `条件を満たしたので成功率100%。最終局面へ進む。` : `大志HP${INSERTION_HP}以下・${char().short}HP${opponentInsertionHp()}以下で解放される。`}</span>`;
    button.addEventListener("click", attemptInsertion);
    el.actions.appendChild(button);
  }
}

function wachiCounter(counterMultiplier, commandId = "") {
  const opponent = char();
  const pool = state.inserted ? opponent.insertedAttacks : opponent.preAttacks;
  let attack = pool[Math.floor(Math.random() * pool.length)];
  let note = "";
  if (!state.inserted && state.turn % opponent.specialTurn === 0) attack = pool[opponent.specialIndex];
  const dice = roll();
  const ratio = state.wachiHp / opponent.maxHp;
  let base = ratio > 0.7 ? 2 : ratio > 0.36 ? 3 : 4;
  if (state.inserted) base += 1;
  base += (attack.bonus || 0) + opponent.counterBonus + (state.promise === "paizuri" && attack.name.includes("パイズリ") ? 1 : 0);
  let multiplier = counterMultiplier * stage().counterMult;
  if (opponent.id === "aizawa" && commandId && commandId === state.lastCommandId) {
    multiplier *= 1.35;
    note = "同じ攻めを読まれ、反撃が強くなった。";
  }
  if (opponent.id === "harumi" && !state.inserted && state.turn % 4 === 0) {
    state.grapple = true;
    note = "根本はるみの密着ホールドで、次の攻めが弱まる。";
  }
  if (attack.name.includes("手コキ") && dice >= 4) attack = { ...attack, name:"高速手コキ" };
  if (attack.name.includes("フェラ")) attack = { ...attack, name: dice >= 5 ? "喉奥フェラ" : "バキュームフェラ" };
  if (attack.name === "パイズリ") attack = { ...attack, name:"爆乳パイズリ" };
  const damage = Math.max(1, Math.round((base + dice + (dice === 6 ? 3 : 0)) * multiplier));
  state.taishiHp = clampHp(state.taishiHp - damage);
  return { attack, dice, damage, note };
}

let styleCache = {};
async function loadBattleStyle() {
  if (styleCache.battle !== undefined) return styleCache.battle;
  try { const r = await fetch("./battle-style.txt",{cache:"no-store"}); styleCache.battle = r.ok ? await r.text() : ""; }
  catch(_){ styleCache.battle=""; }
  return styleCache.battle;
}
async function loadStyle() {
  const id = char().id;
  const battle = await loadBattleStyle();
  if (styleCache[id] !== undefined) return battle + "\n\n" + styleCache[id];
  for (const path of [`./${id}.txt`,`../${id}.txt`,`../../${id}.txt`]) {
    try {
      const res = await fetch(path, { cache:"no-store" });
      if (!res.ok) continue;
      const text = await res.text();
      const start = text.indexOf("↓ここからバトル中のログ");
      styleCache[id] = start >= 0 ? text.slice(start) : text.slice(-5000);
      return battle + "\n\n" + styleCache[id];
    } catch (_) {}
  }
  styleCache[id] = "";
  return battle;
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
        character:char().id,
        prompt:[
          `あなたは、グラビアアイドル「${char().name}」のファンの女性で、本人ではありません。特徴: ${char().trait}。`,
          `神田大志と、${stage().name}でセックスバトルをしています。${stage().desc}` ,
          `打ち合わせで決めたこと：衣装は${state.outfit}、相手からの呼び方は「${state.callName}」、挿入ルールは${state.insertRule}、アフターバトルは${state.afterLength}ターン、約束は${state.promise || "特になし"}。${state.meetingFree.length ? "自由打ち合わせ：" + state.meetingFree.join("／") : ""}これらを描写に反映してください。${localStorage.getItem("meetingChatSummary") ? "雑談ルームでの打ち合わせ：" + localStorage.getItem("meetingChatSummary") : ""}`,
          "大志とわちみなみのバトル、大志と相澤仁美のバトル、3P・タッグバトルの過去ログを参考にしてください。1投稿は長めにし、台詞・喘ぎ・擬音の合間に（）内で心理、駆け引き、体勢、観客や番組の空気まで描写してください。相手は大志の反応を読み、煽り、プライドを刺激し、勝ち誇ります。大志も喘ぎながら反撃し、強気に煽り返します。",
          `--- ${char().id}.txt バトルログ ---`,
          style,
          "--- ここまで ---",
          "出力は次の2投稿だけにしてください。",
          "神田大志 > 台詞と喘ぎ（大志の行動描写）【HP:○○/50】",
          `${char().name} > 台詞と喘ぎ♡（反撃描写）【HP:○○/${char().maxHp}】`,
          "HPや勝敗、サイコロの結果は変更しないでください。ルール説明は書かないでください。",
          "相手の投稿では、必ず技名を強調して書いてください。例: 『パイズリ！』『手コキ！』『高速手コキ！』『喉奥フェラ！』『バキュームフェラ！』のように、技名を台詞や地の文の中で大きく叫ぶ形にしてください。",
          "技名は反撃内容と一致させ、擬音と喘ぎを濃く入れて、エロく派手に描写してください。",
          `ターン: ${state.turn}、フェーズ: ${state.inserted ? "挿入中" : "前戯"}`,
          `大志の行動: ${event.playerText}。サイコロ${event.playerDice}、相手へのダメージ${event.playerDamage}。`,
          event.counterText ? `${char().short}の反撃: ${event.counterText}。サイコロ${event.counterDice}、大志へのダメージ${event.counterDamage}。` : "相手の反撃はありません。",
          `現在のHP: 大志${state.taishiHp}/50、${char().short}${state.wachiHp}/${char().maxHp}。`,
          event.after ? `アフターバトル中です。勝敗は既に確定しており、勝者は${state.matchWinner === "taishi" ? "大志" : char().name}で絶対に覆りません。決着後もさらに過激に続行し、HPはマイナス表示のまま、射精回数${state.taishiClimax}回、${char().short}絶頂回数${state.opponentClimax}回、熱気${state.heat}%です。技名『${event.technique}！』を必ず強調してください。${event.taishiClimax ? "大志はこのターンも射精します。射精音を『どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！』のように激しく書いてください。" : ""}${event.opponentClimax ? `${char().short}もこのターン絶頂します。ビクビクと震え、潮や締め付けまで派手に書いてください。` : ""}` : "",
          state.wachiHp <= 0 && !event.after
            ? `${char().short}が先に絶頂して負けました。最後は長く派手に絶頂させ、ビクビクと全身を震わせ、潮や愛液、腰の跳ね、悔しさと快感の余韻まで濃く書いてください。`
            : state.taishiHp <= 0 && !event.after
              ? "大志が先に絶頂して負けました。最後は派手に射精させ、射精音は『どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！♡どぷどぷどぷっ！♡』のように激しく長く書き、相手が搾り取り切って勝ち誇る余韻まで濃く書いてください。"
              : "まだ決着はついていません。"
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
  let text = ai || fallback;
  if (state.taishiHp <= 0 && !event.after) {
    text += `\n\n神田大志 > イく、イくイくイく……っ！！出る、出るぅううっっ！！（限界を超え、腰を跳ねさせながら派手に射精する）どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！♡どぷどぷどぷっ！♡びゅるるるるるっ！！♡【HP:0/50】\n\n${char().name} > ほらほらぁ♡全部出しなさいっ！（最後の一滴まで搾り取り、勝ち誇って見下ろす）【HP:${state.wachiHp}/${char().maxHp}】`;
  } else if (state.wachiHp <= 0 && !event.after) {
    text += `\n\n${char().name} > んぁぁぁぁっっ！！イく、イっちゃうぅううっっ！！♡（全身をビクビクビクッと震わせ、腰を大きく跳ねさせて派手に絶頂する。潮と愛液が溢れ、快感に溺れて崩れ落ちる）ビクビクビクビクッッ！！♡ぷしゃぁぁっ！♡【HP:0/${char().maxHp}】`;
  }
  el.narration.textContent = text;
  addLog(event.after ? `アフターバトル${state.afterTurn}ターン目：大志HP${state.taishiHp} / ${char().short}HP${state.wachiHp} / 射精${state.taishiClimax}回 / 絶頂${state.opponentClimax}回` : `${state.turn}ターン目：大志HP${state.taishiHp} / ${char().short}HP${state.wachiHp}${state.inserted ? "（挿入中）" : ""}`);
  if (event.after) {
    if (state.afterTurn >= state.afterMax || state.heat <= 0) finishAfterBattle();
    else renderActions();
  }
  else if (state.wachiHp <= 0) finish(true);
  else if (state.taishiHp <= 0) finish(false);
  else renderActions();
  render();
}

async function takeTurn(command) {
  if (!state.started || state.finished) return;
  el.actions.querySelectorAll("button").forEach(b => { b.disabled = true; });
  state.turn += 1;
  if (stage().id === "sauna") { state.taishiHp = clampHp(state.taishiHp - 1); state.wachiHp = clampOpponentHp(state.wachiHp - 1); }
  const dice = roll();
  showDice("大志", dice);

  let damage = Math.max(0, command.base + dice + state.buff + (dice === 6 ? 3 : 0) - (dice === 1 ? 2 : 0));
  if (state.grapple && command.id !== "taunt" && command.id !== "defend") damage = Math.floor(damage / 2);
  state.grapple = false;
  if (command.id === "taunt") { damage = Math.floor(Math.random() * 3); state.buff = stage().id === "ring" ? 4 : 3; }
  else if (command.id === "defend") {
    damage = 0;
    state.heals -= 1;
    state.taishiHp = clampHp(state.taishiHp + (stage().id === "shower" ? 1 : 3));
    state.buff = 0;
  } else state.buff = 0;

  if (stage().id === "bath" && (command.id === "finger" || command.id === "cunni")) damage += 1;
  if (stage().id === "shower" && (command.id === "kiss" || command.id === "close")) damage += 1;
  state.wachiHp = clampOpponentHp(state.wachiHp - damage);
  el.speech.textContent = dice === 6 ? char().hurt : char().resist;

  let counter = null;
  if (state.wachiHp > 0) {
    counter = wachiCounter(command.counter, command.id);
    showDice(`大志${dice} / ${char().short}`, counter.dice);
  }

  const fallback =
    `神田大志 > ${dice === 6 ? "ほら、イっちまえよ……っ！！" : `いくぞ、${char().short}……っ！`}（${command.text}。サイコロ${dice}、${damage}ダメージ）【HP:${state.taishiHp}/50】\n\n` +
    (counter
      ? `${char().name} > んはぁっ♡まだまだですよっ！【${counter.attack.name}！】（${counter.attack.name}で反撃し、${counter.attack.text}。${counter.note || ""}サイコロ${counter.dice}、${counter.damage}ダメージ）【HP:${state.wachiHp}/${char().maxHp}】`
      : `${char().name} > んぁぁぁっっ！！だ、だめぇぇっ！！（快感に屈し、先に絶頂してしまう）【HP:0/${char().maxHp}】`);

  state.lastCommandId = command.id;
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
  if (stage().id === "sauna") { state.taishiHp = clampHp(state.taishiHp - 1); state.wachiHp = clampOpponentHp(state.wachiHp - 1); }
  const dice = roll();
  const success = Math.random() < chance;
  showDice("挿入判定", dice);

  if (success) {
    state.inserted = true;
    const damage = 2 + Math.floor(Math.random() * 4);
    if (stage().id === "bath" && (command.id === "finger" || command.id === "cunni")) damage += 1;
  if (stage().id === "shower" && (command.id === "kiss" || command.id === "close")) damage += 1;
  state.wachiHp = clampOpponentHp(state.wachiHp - damage);
    el.speech.textContent = char().hurt;
    let counter = null;
    if (state.wachiHp > 0) counter = wachiCounter(1);
    const fallback =
      `神田大志 > 入れてやるよ、${char().short}……っ！！（互いに削れた身体を密着させ、巨根を一気に挿入する。${damage}ダメージ）【HP:${state.taishiHp}/50】\n\n` +
      (counter
        ? `${char().name} > んんんぁぁっ♡な、なら私の下半身で搾り取ってあげますっ！（${counter.attack.text}。${counter.damage}ダメージ）【HP:${state.wachiHp}/${char().maxHp}】`
        : `${char().name} > んぁぁぁっっ！！（挿入の衝撃で先に絶頂してしまう）【HP:0/${char().maxHp}】`);
    await finishTurn({
      playerText:"挿入に成功した", playerDice:dice, playerDamage:damage,
      counterText:counter ? counter.attack.text : "", counterDice:counter ? counter.dice : 0, counterDamage:counter ? counter.damage : 0
    }, fallback);
  } else {
    const counter = wachiCounter(1.25);
    el.speech.textContent = char().resist;
    const fallback =
      `神田大志 > くっ、入れて……っ！（挿入を狙うが、相手に腰を引かれて主導権を奪われる）【HP:${state.taishiHp}/50】\n\n` +
      `${char().name} > ふふ、焦りすぎですよっ♡【${counter.attack.name}！】（${counter.attack.name}で反撃し、${counter.attack.text}。${counter.damage}ダメージ）【HP:${state.wachiHp}/${char().maxHp}】`;
    await finishTurn({
      playerText:"挿入に失敗した", playerDice:dice, playerDamage:0,
      counterText:counter.attack.text, counterDice:counter.dice, counterDamage:counter.damage
    }, fallback);
  }
}

async function takeAfterTurn(command) {
  if (!state.afterActive) return;
  el.actions.querySelectorAll("button").forEach(b => { b.disabled = true; });
  state.afterTurn += 1;
  const stage = Math.min(state.afterTurn - 1, AFTER_LADDERS[char().id].length - 1);
  const technique = state.matchWinner === "taishi" ? command.name.replace(/で追い打ち|しながら突く|で追い込む|で締め付ける/g,"") : AFTER_LADDERS[char().id][stage];
  const dice = roll(); showDice("アフターバトル", dice);
  let taishiDamage = 0, opponentDamage = 0, taishiClimaxChance = 0.45, opponentClimaxChance = 0.35;
  if (state.matchWinner === "opponent") {
    taishiDamage = 3 + dice + stage;
    if (command.id === "endure") { taishiDamage = Math.max(2, taishiDamage - 3); taishiClimaxChance = 0.35; opponentClimaxChance = 0.2; }
    if (command.id === "counter") { taishiDamage += 2; taishiClimaxChance = 0.65; opponentClimaxChance = 0.65; }
    if (command.id === "escape") { taishiDamage += dice >= 4 ? 5 : 1; taishiClimaxChance = 0.6; opponentClimaxChance = 0.3; }
    if (command.id === "tauntAfter") { taishiDamage += 3; taishiClimaxChance = 0.6; opponentClimaxChance = 0.55; state.heat = Math.min(100, state.heat + 10); }
  } else {
    opponentDamage = 4 + dice + stage;
    if (command.id === "pistonAfter") { opponentDamage += 3; opponentClimaxChance = 0.8; taishiClimaxChance = 0.55; }
    if (command.id === "nippleAfter") { opponentDamage += 1; opponentClimaxChance = 0.7; taishiClimaxChance = 0.4; }
    if (command.id === "fingerAfter") { opponentDamage += 2; opponentClimaxChance = 0.75; taishiClimaxChance = 0.3; }
    if (command.id === "closeAfter") { opponentClimaxChance = 0.55; taishiClimaxChance = 0.35; state.heat = Math.min(100, state.heat + 10); }
    taishiDamage = 2 + Math.floor(dice / 2) + Math.floor(stage / 2);
  }
  const taishiClimax = Math.random() < taishiClimaxChance + stage * 0.04;
  const opponentClimax = Math.random() < opponentClimaxChance + stage * 0.03;
  if (taishiClimax) { state.taishiClimax += 1; taishiDamage += 5; }
  if (opponentClimax) { state.opponentClimax += 1; opponentDamage += 5; }
  state.taishiHp -= taishiDamage;
  state.wachiHp -= opponentDamage;
  state.overkill += taishiDamage + opponentDamage;
  state.heat = Math.max(0, Math.min(100, state.heat - 18 + (taishiClimax ? 10 : 0) + (opponentClimax ? 10 : 0)));
  el.speech.textContent = state.matchWinner === "taishi" ? char().hurt : "まだまだ本番はこれからですよ♡";
  const fallback =
    `神田大志 > ${command.name}……っ！！${taishiClimax ? "イく、またイくぅううっっ！！どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！♡どぷどぷどぷっ！♡" : "くっ、まだ終わらねぇ……っ！"}【HP:${state.taishiHp}/50】\n\n` +
    `${char().name} > 【${technique}！】${opponentClimax ? "んぁぁぁっっ！！イっちゃうぅううっっ！！♡ビクビクビクビクッッ！！♡" : "ほらほらぁ♡まだ出せますよねっ！"}（決着後も攻めを止めず、さらに過激に続行する）【HP:${state.wachiHp}/${char().maxHp}】`;
  await finishTurn({
    after:true, technique, taishiClimax, opponentClimax,
    playerText:`アフターバトルで${command.name}を選んだ。技は${technique}`,
    playerDice:dice, playerDamage:opponentDamage,
    counterText:`${technique}で決着後の追い打ちを続行した`,
    counterDice:dice, counterDamage:taishiDamage
  }, fallback);
}

function finishAfterBattle() {
  state.afterActive = false; state.finished = true;
  const total = state.taishiClimax + state.opponentClimax;
  let rating = state.matchWinner === "taishi" ? "完全制圧" : "完全搾り取り";
  if (total >= 8) rating = "伝説の延長戦";
  else if (state.taishiClimax >= 3 && state.opponentClimax >= 3) rating = "両者崩壊";
  else if (state.matchWinner === "opponent" && state.opponentClimax >= state.taishiClimax) rating = "名誉挽回・実質互角";
  else if (state.matchWinner === "taishi" && state.taishiClimax >= state.opponentClimax) rating = "勝者も搾り取られた延長戦";
  el.narration.textContent += `\n\n【アフターバトル終了：${rating}】勝者は${state.matchWinner === "taishi" ? "神田大志" : char().name}。大志射精${state.taishiClimax}回、${char().short}絶頂${state.opponentClimax}回、追い打ち${state.overkill}pt。両者は熱気の余韻の中で倒れ込み、次回への挑発を残して幕を閉じた。`;
  el.speech.textContent = state.matchWinner === "taishi" ? char().lose : "今回は私の勝ちですからね♡次も勝ちますっ！";
  el.actions.hidden = true; el.restartBtn.hidden = false;
  addLog(`アフターバトル終了：${rating}`);
}

function finish(won) {
  state.finished = false;
  state.afterActive = true; state.afterTurn = 0; state.afterMax = state.afterLength; state.heat = 100; state.overkill = 0;
  state.matchWinner = won ? "taishi" : "opponent";
  state.taishiClimax = won ? 0 : 1;
  state.opponentClimax = won ? 1 : 0;
  el.speech.textContent = won ? char().lose : char().win;
  el.narration.textContent += `\n\n【決着！しかし、試合はまだ終わらない】勝者は${won ? "神田大志" : char().name}に確定。ここから${state.afterLength}ターンのアフターバトルが始まります。`;
  el.restartBtn.hidden = true;
  addLog(won ? `${char().name}が先に絶頂。大志の勝ち！アフターバトル開始。` : `大志が先に絶頂。${char().name}の勝ち！アフターバトル開始。`);
  renderActions();
}

function startGame() {
  Object.assign(state, { started:true, finished:false, turn:0, taishiHp:MAX_HP, wachiHp:char().maxHp, inserted:false, buff:0, heals:3, aiEnabled:el.aiToggle.checked, lastCommandId:"", grapple:false, afterActive:false, afterTurn:0, matchWinner:"", heat:100, taishiClimax:0, opponentClimax:0, overkill:0 });
  el.log.innerHTML = "";
  el.startArea.hidden = true;
  el.restartBtn.hidden = true;
  el.diceDisplay.classList.remove("show");
  el.speech.textContent = char().intro;
  el.narration.textContent = `神田大志 > いくぞ、${char().short}……！（${stage().name}で対峙し、試合が始まる）【HP:50/50】\n\n${char().name} > 望むところですよっ♡（${char().trait}。詰め寄ってくる）【HP:${char().maxHp}/${char().maxHp}】`;
  addLog("セックスバトル開始。");
  renderActions();
  render();
}

el.startBtn.addEventListener("click", startGame);
el.restartBtn.addEventListener("click", () => {
  state.started = false; state.finished = false; state.turn = 0;
  state.taishiHp = MAX_HP; state.wachiHp = char().maxHp; state.inserted = false; state.buff = 0; state.heals = 3; state.lastCommandId = ""; state.grapple = false; state.afterActive = false; state.afterTurn = 0; state.matchWinner = ""; state.heat = 100; state.taishiClimax = 0; state.opponentClimax = 0; state.overkill = 0;
  el.startArea.hidden = false; el.restartBtn.hidden = true;
  el.speech.textContent = char().intro;
  el.narration.textContent = "再戦できます。DeepSeek生成を使うかどうか選んで、ゴングを鳴らしてください。";
  renderActions(); render();
});

document.querySelectorAll(".character-card").forEach(button => {
  button.addEventListener("click", () => {
    if (state.started && !state.finished) return;
    state.opponentId = button.dataset.character;
    document.querySelectorAll(".character-card").forEach(b => b.classList.toggle("selected", b === button));
    state.wachiHp = char().maxHp;
    el.speech.textContent = char().intro;
    el.narration.textContent = `${char().name}（HP${char().maxHp}）との対戦です。${char().trait}。`;
    setupImage();
    render();
  });
});


const MEETING_QUESTIONS = [
  { key:"outfit", ask:() => `【衣装はどうしましょうか。${stage().name}でしたら、${stage().id === "ring" ? "ビキニ、サンタ衣装、ラウンドガール風" : stage().id === "bath" ? "タオル一枚、湯上がりバスタオル、濡れたビキニ" : stage().id === "sauna" ? "タオル一枚、サウナハット＋タオル、汗だくのビキニ" : "泡まみれ、濡れたシャツ、タオル一枚"}あたりが良いかなと思います。】`,
    choices:() => stage().id === "ring" ? ["ビキニ","サンタ衣装","ラウンドガール風"] : stage().id === "bath" ? ["タオル一枚","湯上がりバスタオル","濡れたビキニ"] : stage().id === "sauna" ? ["タオル一枚","サウナハット＋タオル","汗だくのビキニ"] : ["泡まみれ","濡れたシャツ","タオル一枚"] },
  { key:"callName", ask:() => "【呼び方はどうしましょうか。前回より距離が近づいた感じで、変えても良いかなと思います。】",
    choices:() => ["先輩","大志さん","大志くん","大志"] },
  { key:"insertRule", ask:() => "【挿入の解禁はどうしましょうか。早めに解禁すると激しくなりますし、遅めだと前戯の攻め合いが長くなります。】",
    choices:() => [["早めに解禁","early"],["通常通り","normal"],["じっくり削ってから","late"]] },
  { key:"afterLength", ask:() => "【決着後のアフターバトルは、どのくらい続けましょうか。勝敗が決まってからも、回復して続きをやる感じでお願いしたいです。】",
    choices:() => [["短めに4ターン",4],["通常の6ターン",6],["長めに10ターン",10]] },
  { key:"promise", ask:() => "【最後に、今回の約束を決めたいです。得意技を中心にするか、挿入後の攻め合いを濃くするか、制限なしで全力か。】",
    choices:() => [["パイズリ中心でお願いします","paizuri"],["挿入後の攻め合いを濃く","insertion"],["制限なしで全力で","full"]] }
];
function meetingAppend(who, text) { el.meetingLog.textContent += `${who}>【${text}】\n\n`; el.meetingLog.scrollTop = el.meetingLog.scrollHeight; }
async function meetingReply(userText) {
  const fallback = `了解致しました。${userText}ですね。では、その感じで備えさせて頂きますね。`;
  if (!el.aiToggle.checked) return fallback;
  try {
    const r = await fetch("/api/deepseek",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
      character:char().id,
      prompt:`あなたはグラビアアイドル「${char().name}」のファンの女性で、本人ではありません。大志と試合前の打ち合わせをしています。【】内のPL会話で、普通の丁寧なテンションのまま、衣装・呼び方・挿入ルール・決着後の続きなど、どエロいことを事務的に話してください。喘いだりバトル描写をしたりしないでください。ステージは${stage().name}。大志の発言に短く返事してください。`,
      history:[{role:"user",content:`【${userText}】`}],historicalMemory:[],image:""})});
    if (!r.ok) return fallback;
    const d = await r.json();
    return (d.reply || fallback).replace(/^.*?【/,"").replace(/】\s*$/,"").trim() || fallback;
  } catch(_) { return fallback; }
}
function renderMeeting() {}

function parseMeetingDecision(text) {
  const outfits=["サンタ衣装","ラウンドガール風","湯上がりバスタオル","濡れたビキニ","サウナハット＋タオル","汗だくのビキニ","泡まみれ","濡れたシャツ","タオル一枚","ビキニ"];
  for (const o of outfits) if (text.includes(o)) { state.outfit=o; state.meetingDecided.outfit=true; }
  for (const c of ["先輩","大志さん","大志くん"]) if (text.includes(c)) { state.callName=c; state.meetingDecided.callName=true; }
  if (/呼び捨て|大志で/.test(text)) { state.callName="大志"; state.meetingDecided.callName=true; }
  if (/早め|早く解禁/.test(text)) { state.insertRule="early"; state.meetingDecided.insertRule=true; }
  else if (/じっくり|遅め|削ってから/.test(text)) { state.insertRule="late"; state.meetingDecided.insertRule=true; }
  else if (/通常通り|普通で/.test(text) && state.meetingStep===2) { state.insertRule="normal"; state.meetingDecided.insertRule=true; }
  const m=text.match(/(4|6|8|10|12)\s*ターン/); if (m) { state.afterLength=Number(m[1]); state.meetingDecided.afterLength=true; }
  if (/短め/.test(text)) { state.afterLength=state.afterLength===8?6:4; state.meetingDecided.afterLength=true; }
  if (/長め/.test(text)) { state.afterLength=state.afterLength===8?12:10; state.meetingDecided.afterLength=true; }
  if (/パイズリ中心|ダブルパイズリ/.test(text)) { state.promise="paizuri"; state.meetingDecided.promise=true; }
  else if (/挿入後/.test(text)) { state.promise="insertion"; state.meetingDecided.promise=true; }
  else if (/制限なし|全力/.test(text)) { state.promise="full"; state.meetingDecided.promise=true; }
  while (state.meetingStep < MEETING_QUESTIONS.length && state.meetingDecided[MEETING_QUESTIONS[state.meetingStep].key]) state.meetingStep++;
  state.meetingDone = state.meetingStep >= MEETING_QUESTIONS.length;
}
function resetMeeting() {
  state.meetingStep=0;state.meetingDone=false;state.meetingDecided={};state.meetingFree=[];
  el.meetingLog.textContent="";
  meetingAppend(char().name, `よろしくお願いしますね。次戦は${stage().name}ということで、備えさせて頂きます。`);
  meetingAppend(char().name, MEETING_QUESTIONS[0].ask().replace(/^【|】$/g,""));
  renderMeeting();
}
el.meetingSend.addEventListener("click", async () => {
  const text = el.meetingInput.value.trim().replace(/^【|】$/g,""); if (!text) return;
  el.meetingInput.value=""; state.meetingFree.push(text);
  meetingAppend("神田大志", text);
  parseMeetingDecision(text);
  meetingAppend(char().name, await meetingReply(text));
  if (state.meetingDone) meetingAppend(char().name, `では、${stage().name}で、衣装は${state.outfit}、呼び方は${state.callName}で。決着後も${state.afterLength}ターン続きをやる感じで、待機しておきますね。`);
  else meetingAppend(char().name, MEETING_QUESTIONS[state.meetingStep].ask().replace(/^【|】$/g,""));
});
document.querySelectorAll(".stage-card").forEach(button => {
  button.addEventListener("click", () => {
    if (state.started && !state.finished) return;
    state.stageId = button.dataset.stage;
    
document.querySelectorAll(".stage-card").forEach(b => b.classList.toggle("selected", b === button));
    el.narration.textContent = `${stage().name}での対戦です。${stage().desc}`;
    resetMeeting();
    render();
  });
});
setupImage();
resetMeeting();
render();
