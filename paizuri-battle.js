"use strict";

/*
  わちみなみ 10分パイズリ耐久バトル
  - 1ターン = 1分
  - 大志の限界度が100%になる前に10分耐えれば勝ち
  - 反撃でわちみなみの興奮度を100%にしても勝ち
  - aizawa リポジトリ直下に置く場合は wacchi.png をそのまま使えます
  - games/paizuri/ などに置く場合も、候補パスを順に試します
*/

const ATTACKS = [
  {
    phase: "0〜1分：様子見パイズリ",
    power: 8,
    sound: "ぱふ…ぱふ…",
    speech: "まずは優しく挟んであげますね。大志さんの反応、見せてください♡",
    text: "わちみなみは爆乳でそっと巨根を包み、谷間に埋めながらゆっくり上下させる。柔らかさと圧がじわじわ効いてくる。"
  },
  {
    phase: "1〜2分：谷間圧迫",
    power: 9,
    sound: "ぎゅう…ぱふっ",
    speech: "すっぽり埋まってますよ？逃げられると思わないでくださいね。",
    text: "両手でおっぱいを寄せ、谷間の圧を強める。先っぽが顔を出すたびに、柔らかい肉が擦れて刺激が跳ね上がる。"
  },
  {
    phase: "2〜3分：ぬるぬる攻め",
    power: 11,
    sound: "ぬじゅ、ぬじゅ…",
    speech: "我慢汁でぬるぬるです。音、すごいでしょう？",
    text: "我慢汁が潤滑になって、爆乳の間を巨根が滑るたびに水音が響く。摩擦は減ったはずなのに、快感は増していく。"
  },
  {
    phase: "3〜4分：先っぽ擦り",
    power: 12,
    sound: "ずりゅん、ずりゅん…",
    speech: "ここが弱いの、知ってます。亀頭ばっかり狙っちゃいますね♡",
    text: "わちみなみは角度を変え、乳首とおっぱいの柔らかい部分で亀頭を集中的に擦る。研究済みの攻めが刺さる。"
  },
  {
    phase: "4〜5分：緩急フェイント",
    power: 12,
    sound: "ぱふぱふ…ぎゅうっ！",
    speech: "止めたと思ったら、急に動きますよ。油断しないでくださいね。",
    text: "急停止して圧迫したかと思えば、突然速く揺らし始める。イくタイミングを狂わされて、限界が近づく。"
  },
  {
    phase: "5〜6分：折り返し高速パイズリ",
    power: 13,
    sound: "ぱふぱふぱふっ！",
    speech: "半分過ぎましたね。でも、ここからが本番ですよ？",
    text: "肉同士がぶつかる音を響かせながら、爆乳が上下に弾む。視覚も音も触感も、全部が大志を追い詰める。"
  },
  {
    phase: "6〜7分：乳首コリコリ攻め",
    power: 14,
    sound: "ぬじゅん、コリッ…",
    speech: "私の乳首、硬くなってるの分かりますか？大志さんのせいですよ。",
    text: "勃った乳首が裏筋をなぞるように擦れる。わちみなみ自身も感じ始め、息遣いが熱くなる。"
  },
  {
    phase: "7〜8分：深谷間サンド",
    power: 15,
    sound: "ずりゅ、ずりゅ、ぬじゅん！",
    speech: "もっと深く挟みますね。根元まで、全部私のものです。",
    text: "巨根を根元まで谷間に沈め、圧と滑りを同時に強める。逃げ場のない快感が腰を震わせる。"
  },
  {
    phase: "8〜9分：ラストスパート",
    power: 17,
    sound: "ぱふっ！ぱふっ！ぬじゅぬじゅ！",
    speech: "あと少しなのに、もう出ちゃいそうですよね？",
    text: "両手で爆乳を寄せ、高速で揺らしながら耳元で囁く。カウントダウンのプレッシャーまで武器になる。"
  },
  {
    phase: "9〜10分：最終奥義・爆乳プレス",
    power: 19,
    sound: "ぎゅううっ！ぱふぱふぱふぱふっ！！",
    speech: "最後の1分です。大志さん、私の爆乳に勝てますか？",
    text: "最大の圧で挟み込み、大きく上下に揺らす。柔らかさ、重さ、滑り、音、その全部が最後の搾り取りにかかる。"
  }
];

const ACTIONS = [
  {
    id: "breath",
    name: "深呼吸して耐える",
    description: "射精ゲージの上昇を抑え、集中力を回復する。安定した防御。",
    cooldown: 1
  },
  {
    id: "lookAway",
    name: "目を逸らす",
    description: "視覚刺激を減らす。ただし、わちみなみに顔を向け直されることがある。",
    cooldown: 1
  },
  {
    id: "hipsBack",
    name: "腰を引いて距離を取る",
    description: "この分の攻めを大きく弱める。集中力を大きく使う。",
    cooldown: 2
  },
  {
    id: "counter",
    name: "乳首を攻めて反撃する",
    description: "わちみなみの興奮度を上げる。100%にすれば逆転勝ち。",
    cooldown: 1
  },
  {
    id: "taunt",
    name: "煽り返す",
    description: "自信を取り戻して集中力を回復するが、わちみなみがムキになって攻めが強くなる。",
    cooldown: 2
  }
];

const state = {
  started: false,
  finished: false,
  minute: 0,
  limit: 0,
  excitement: 0,
  focus: 100,
  cooldowns: {},
  weakened: false,
  aiEnabled: false
};

const el = {
  timer: document.getElementById("timer"),
  timerBar: document.getElementById("timerBar"),
  characterWrap: document.getElementById("characterWrap"),
  characterImg: document.getElementById("characterImg"),
  speech: document.getElementById("speech"),
  onomatopoeia: document.getElementById("onomatopoeia"),
  limitValue: document.getElementById("limitValue"),
  limitBar: document.getElementById("limitBar"),
  exciteValue: document.getElementById("exciteValue"),
  exciteBar: document.getElementById("exciteBar"),
  focusValue: document.getElementById("focusValue"),
  focusBar: document.getElementById("focusBar"),
  phaseLabel: document.getElementById("phaseLabel"),
  turnLabel: document.getElementById("turnLabel"),
  narration: document.getElementById("narration"),
  startArea: document.getElementById("startArea"),
  aiToggle: document.getElementById("aiToggle"),
  startBtn: document.getElementById("startBtn"),
  actions: document.getElementById("actions"),
  restartBtn: document.getElementById("restartBtn"),
  log: document.getElementById("log")
};

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function setupCharacterImage() {
  const candidates = [
    "./wacchi.png",
    "../wacchi.png",
    "../../wacchi.png",
    "https://raw.githubusercontent.com/taishi813/aizawa/main/wacchi.png"
  ];
  let index = 0;
  el.characterImg.onerror = () => {
    index += 1;
    if (index < candidates.length) {
      el.characterImg.src = candidates[index];
    } else {
      el.characterImg.style.display = "none";
    }
  };
  el.characterImg.src = candidates[0];
}

function render() {
  const remaining = Math.max(0, (10 - state.minute) * 60);
  el.timer.textContent = formatTime(remaining);
  el.timerBar.style.width = `${remaining / 6}%`;

  el.limitValue.textContent = `${Math.round(state.limit)}%`;
  el.limitBar.style.width = `${state.limit}%`;
  el.exciteValue.textContent = `${Math.round(state.excitement)}%`;
  el.exciteBar.style.width = `${state.excitement}%`;
  el.focusValue.textContent = `${Math.round(state.focus)}%`;
  el.focusBar.style.width = `${state.focus}%`;

  el.turnLabel.textContent = `${state.minute} / 10分`;
  if (!state.started) {
    el.phaseLabel.textContent = "開始前";
  } else if (state.finished) {
    el.phaseLabel.textContent = "バトル終了";
  } else {
    el.phaseLabel.textContent = ATTACKS[state.minute].phase;
  }

  el.characterWrap.classList.toggle("attacking", state.started && !state.finished && state.minute < 8);
  el.characterWrap.classList.toggle("finishing", state.started && !state.finished && state.minute >= 8);
  el.characterWrap.classList.toggle("weakened", state.weakened && !state.finished);
}

function addLog(text) {
  const li = document.createElement("li");
  li.textContent = text;
  el.log.appendChild(li);
  li.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function showSound(text) {
  el.onomatopoeia.textContent = text;
  el.onomatopoeia.classList.remove("pop");
  void el.onomatopoeia.offsetWidth;
  el.onomatopoeia.classList.add("pop");
}

function renderActions() {
  el.actions.innerHTML = "";
  el.actions.hidden = !state.started || state.finished;

  for (const action of ACTIONS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "action";
    const cooldown = state.cooldowns[action.id] || 0;
    button.disabled = cooldown > 0 || (action.id === "hipsBack" && state.focus < 22);
    button.innerHTML = `<strong>${action.name}${cooldown ? `（あと${cooldown}分）` : ""}</strong><span>${action.description}</span>`;
    button.addEventListener("click", () => takeTurn(action));
    el.actions.appendChild(button);
  }
}

function applyAction(action, attack) {
  let multiplier = 1;
  let actionText = "";

  if (action.id === "breath") {
    multiplier = 0.62;
    state.focus = clamp(state.focus + 12);
    actionText = "大志は深呼吸して腰の震えを抑え込んだ。";
  }

  if (action.id === "lookAway") {
    if (Math.random() < 0.35) {
      multiplier = 1.12;
      state.excitement = clamp(state.excitement + 5);
      actionText = "目を逸らそうとしたが、わちみなみに顎を掴まれて強制的に見つめ合わされた。";
    } else {
      multiplier = 0.76;
      actionText = "大志は視線を外し、爆乳の揺れから意識を切り離した。";
    }
  }

  if (action.id === "hipsBack") {
    multiplier = 0.5;
    state.focus = clamp(state.focus - 22);
    actionText = "大志は腰を引いて一瞬だけ距離を作った。谷間の圧が弱まる。";
  }

  if (action.id === "counter") {
    multiplier = 0.96;
    const gain = 9 + Math.random() * 5;
    state.excitement = clamp(state.excitement + gain);
    actionText = "大志は勃った乳首を指先で転がし、反撃した。わちみなみの腰が小さく跳ねる。";
  }

  if (action.id === "taunt") {
    multiplier = 1.25;
    state.focus = clamp(state.focus + 20);
    state.limit = clamp(state.limit - 4);
    state.excitement = clamp(state.excitement + 6);
    actionText = "「その程度か？」と煽り返すと、わちみなみはムキになって圧を強めた。";
  }

  if (state.focus < 25 && action.id !== "breath" && action.id !== "taunt") {
    multiplier += 0.15;
    actionText += " 集中力が切れかけていて、防御が甘い。";
  }

  if (state.excitement >= 80 && !state.weakened) {
    state.weakened = true;
    actionText += " わちみなみも感じすぎて、攻めのリズムが乱れ始めた。";
  }

  if (state.weakened) multiplier *= 0.82;

  const critical = Math.random() < 0.18;
  if (critical) multiplier *= 1.4;

  const damage = attack.power * multiplier * (0.92 + Math.random() * 0.26);
  state.limit = clamp(state.limit + damage);
  state.excitement = clamp(state.excitement + 1 + Math.random() * 2);

  return { actionText, damage, critical };
}

let wacchiStyleCache = null;

async function loadWacchiStyle() {
  if (wacchiStyleCache !== null) return wacchiStyleCache;

  const candidates = ["./battle-style.txt", "./wacchi.txt", "../wacchi.txt", "../../wacchi.txt"];
  for (const path of candidates) {
    try {
      const response = await fetch(path, { cache: "no-store" });
      if (!response.ok) continue;
      const text = await response.text();
      const battleStart = text.indexOf("↓ここからバトル中のログ");
      wacchiStyleCache = battleStart >= 0 ? text.slice(battleStart) : text.slice(-6000);
      return wacchiStyleCache;
    } catch (_) {
      // 次の候補を試す
    }
  }

  wacchiStyleCache = "";
  return wacchiStyleCache;
}

async function generateAiNarration(attack, action, result) {
  if (!state.aiEnabled) return null;

  const styleLog = await loadWacchiStyle();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch("/api/deepseek", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        character: "wacchi",
        prompt: [
          "あなたは、グラビアアイドル「わちみなみ」のファンの女性で、本人ではありません。",
          "大志と、10分耐えたら大志の勝ちというパイズリ耐久バトルをしています。",
          "以下は大志とわちみなみのバトル、大志と相澤仁美のバトル、3P・タッグバトルを参考にした文体資料です。1投稿は長めにし、台詞・喘ぎ・擬音の合間に（）内で心理、駆け引き、体勢、観客や番組の空気まで描写してください。わちは大志の反応を読み、煽り、プライドを刺激し、勝ち誇ります。",
          "--- wacchi.txt バトルログここから ---",
          styleLog,
          "--- wacchi.txt バトルログここまで ---",
          "出力は、わちみなみの投稿を1つだけにしてください。大志の投稿は書かないでください。",
          "形式は必ず次にしてください。",
          "わちみなみ > 喘ぎと台詞♡（パイズリの行動と、大志の反応への地の文描写。擬音を入れる）【射精ゲージ○○%】",
          "攻めはパイズリ中心です。手は爆乳を寄せたり圧をかけたりするだけにし、手コキやフェラはしないでください。",
          "必ず技名を強調して書いてください。例: 『爆乳パイズリ！』『高速パイズリ！』『深谷間パイズリ！』『乳首コリコリパイズリ！』『最終奥義・爆乳プレス！』のように、技名を叫ぶ形で入れてください。",
          "打ち合わせの【】PL会話は入れないでください。ルール説明や選択肢も書かないでください。",
          `現在: ${state.minute}分目終了、攻め: ${attack.phase}、擬音: ${attack.sound}`,
          `大志の行動: ${action.name}。${result.actionText}`,
          result.critical ? "今回は急所を擦るクリティカルな攻めでした。" : "今回は通常の攻めでした。",
          `大志の射精ゲージ: ${Math.round(state.limit)}%、わちみなみの興奮度: ${Math.round(state.excitement)}%、大志の集中力: ${Math.round(state.focus)}%`,
          state.limit >= 100
            ? "射精ゲージが100%に達しました。大志を派手に射精させ、射精音は『どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！♡どぷどぷどぷっ！♡』のように激しく長く書き、搾り取り切って勝ち誇る余韻まで濃く書いてください。"
            : state.minute >= 10
              ? "10分耐え切られたので、悔しさと感じすぎた余韻を書いてください。"
              : "まだバトルは続きます。次も搾り取る気満々で煽ってください。"
        ].join("\n"),
        history: [
          {
            role: "user",
            content: `${attack.text}
${result.actionText}
この1分間を、wacchi.txtのバトルログ風にわちみなみの投稿として書いてください。`
          }
        ],
        historicalMemory: [],
        image: ""
      })
    });

    if (!response.ok) return null;
    const data = await response.json();
    return typeof data.reply === "string" && data.reply.trim() ? data.reply.trim() : null;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function takeTurn(action) {
  if (!state.started || state.finished) return;

  const attack = ATTACKS[state.minute];
  el.actions.querySelectorAll("button").forEach(button => { button.disabled = true; });
  el.speech.textContent = attack.speech;
  showSound(attack.sound);

  const result = applyAction(action, attack);
  state.minute += 1;

  for (const key of Object.keys(state.cooldowns)) {
    state.cooldowns[key] = Math.max(0, state.cooldowns[key] - 1);
  }
  state.cooldowns[action.id] = action.cooldown;

  let narration = `わちみなみ > ${attack.speech}（${attack.text} ${result.actionText}）【射精ゲージ${Math.round(state.limit)}%】`;
  if (result.critical) narration += " 急所を擦られて、射精ゲージが大きく跳ね上がった！";

  el.narration.textContent = "わちみなみが攻めています…";
  const aiNarration = await generateAiNarration(attack, action, result);
  if (aiNarration) narration = aiNarration;

  if (state.limit >= 100) {
    narration += "\n\n神田大志 > イく、イくイく……っ！！出るぅううっっ！！どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！♡どぷどぷどぷっ！♡びゅるるるるるっ！！♡";
  } else if (state.excitement >= 100) {
    narration += "\n\nわちみなみ > んぁぁぁっっ！！イっちゃうぅううっっ！！♡ビクビクビクビクッッ！！♡（全身を震わせ、腰を跳ねさせて派手に絶頂する）";
  }
  el.narration.textContent = narration;
  addLog(`${state.minute}分目：${action.name}。射精ゲージ ${Math.round(state.limit)}% / 興奮度 ${Math.round(state.excitement)}%。`);

  if (state.excitement >= 100) {
    finish(true, "わちみなみが先に感じすぎて腰砕けになった。大志の逆転勝ち！");
  } else if (state.limit >= 100) {
    finish(false, "射精ゲージ100%。わちみなみの爆乳パイズリに搾り取られ、大志の負け。");
  } else if (state.minute >= 10) {
    finish(true, "10分耐久成功！わちみなみの最終奥義を耐え切った大志の勝ち。攻守交代の時間だ。");
  } else {
    const next = ATTACKS[state.minute];
    el.speech.textContent = next.speech;
    renderActions();
  }

  render();
}

function finish(won, message) {
  state.finished = true;
  el.speech.textContent = won
    ? "うそ…大志さん、私の爆乳に勝っちゃうなんて…♡"
    : "やったぁ♡ 大志さん、私の爆乳に負けましたね。";
  el.narration.textContent = message;
  el.actions.hidden = true;
  el.restartBtn.hidden = false;
  addLog(message);
}

function startGame() {
  state.started = true;
  state.finished = false;
  state.minute = 0;
  state.limit = 0;
  state.excitement = 0;
  state.focus = 100;
  state.cooldowns = {};
  state.weakened = false;
  state.aiEnabled = el.aiToggle.checked;

  el.log.innerHTML = "";
  el.startArea.hidden = true;
  el.restartBtn.hidden = true;
  el.speech.textContent = ATTACKS[0].speech;
  el.narration.textContent = "バトル開始。わちみなみが爆乳で巨根を挟み込んだ。最初の1分、どう耐える？";
  addLog("10分パイズリ耐久バトル開始。");
  showSound(ATTACKS[0].sound);
  renderActions();
  render();
}

el.startBtn.addEventListener("click", startGame);
el.restartBtn.addEventListener("click", () => {
  el.startArea.hidden = false;
  el.restartBtn.hidden = true;
  state.started = false;
  state.finished = false;
  state.minute = 0;
  state.limit = 0;
  state.excitement = 0;
  state.focus = 100;
  el.speech.textContent = "大志さん、私の爆乳から10分逃げ切れますか？";
  el.narration.textContent = "もう一度挑戦できます。AI実況を使うかどうか選んで、バトル開始を押してください。";
  renderActions();
  render();
});

setupCharacterImage();
render();
