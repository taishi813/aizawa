"use strict";
const CHARS={
 wacchi:{id:"wacchi",name:"わちみなみ",short:"わち",maxHp:40,trait:"Hカップ爆乳パイズリ",attacks:["爆乳パイズリ","バキュームフェラ","高速手コキ","喉奥フェラ","素股"]},
 aizawa:{id:"aizawa",name:"相澤仁美",short:"仁美",maxHp:45,trait:"Iカップ軟乳と経験",attacks:["顔面パイズリ","軟乳パイズリ","バキュームフェラ","高速手コキ","素股"]},
 harumi:{id:"harumi",name:"根本はるみ",short:"はるみ",maxHp:50,trait:"伝説級の圧と密着",attacks:["爆乳ホールド","圧殺パイズリ","喉奥フェラ","高速手コキ","圧倒的密着"]}
};
const PAIRS={
 "wacchi-aizawa":{ids:["wacchi","aizawa"],combo:"ダブルパイズリ",after:["ダブルお掃除フェラ","爆乳＋軟乳ダブルパイズリ","騎乗位＋顔面パイズリ","杭打ち＋バキュームフェラ","密着キス＆締め付け","パイズリ＋喉奥フェラ","ダブル高速手コキ","最終ダブル搾り取り"]},
 "wacchi-harumi":{ids:["wacchi","harumi"],combo:"爆乳包囲網パイズリ",after:["ダブルお掃除フェラ","爆乳包囲網パイズリ","騎乗位＋爆乳ホールド","杭打ち＋圧殺パイズリ","全身密着キス","パイズリ＋喉奥フェラ","圧倒的ダブル密着","最終爆乳搾り取り"]},
 "aizawa-harumi":{ids:["aizawa","harumi"],combo:"軟乳＋爆乳プレス",after:["ダブルバキュームフェラ","軟乳＋爆乳ダブルプレス","騎乗位＋顔面パイズリ","杭打ち＋爆乳ホールド","密着キス＆圧殺締め付け","顔面パイズリ＋喉奥フェラ","伝説級ダブル密着","最終伝説搾り取り"]}
};
const PRE=[
 {id:"kiss",name:"ディープキス攻め",desc:"安定。反撃も少し弱まる。",base:1,counter:.8},
 {id:"nipple",name:"爆乳・乳首責め",desc:"バランス型。",base:2,counter:1},
 {id:"finger",name:"クリ・Gスポット指攻め",desc:"弱点を直接狙う。",base:2,counter:1.1},
 {id:"cunni",name:"クンニで追い込む",desc:"強力だが反撃も激しい。",base:3,counter:1.25},
 {id:"taunt",name:"2人を煽る",desc:"嫉妬と熱気を上げる。次の攻撃+3。",base:0,counter:.8},
 {id:"defend",name:"息を整えて耐える",desc:"HP4回復、反撃を減らす。3回まで。",base:0,counter:.45}
];
const INS=[
 {id:"slow",name:"ゆっくり深く腰を振る",desc:"挿入相手を安定して削る。",base:3,counter:.85},
 {id:"gspot",name:"Gスポットを突き上げる",desc:"バランス型。",base:4,counter:1},
 {id:"piston",name:"激しくピストンする",desc:"大ダメージ、反撃も強い。",base:5,counter:1.2},
 {id:"switch",name:"挿入相手を交代する",desc:"もう1人へ挿入し直す。",base:2,counter:1},
 {id:"close",name:"密着キスで堪える",desc:"反撃を弱める。",base:2,counter:.55},
 {id:"finish",name:"フィニッシュスパート",desc:"最大火力。",base:7,counter:1.45}
];
const AFTER_LOSE=[
 {id:"endure",name:"堪えて耐える",desc:"追い打ちを少し抑える。"},
 {id:"counter",name:"突き上げて反撃する",desc:"2人を絶頂させるチャンス。"},
 {id:"escape",name:"逃げようとする",desc:"捕まればさらに激しくなる。"},
 {id:"taunt",name:"2人を煽り返す",desc:"熱気と嫉妬が上がる。"}
];
const AFTER_WIN=[
 {id:"piston",name:"交互に激しくピストン",desc:"2人を連続絶頂させる。"},
 {id:"nipple",name:"ダブル乳首責め",desc:"2人の爆乳を同時に責める。"},
 {id:"finger",name:"クンニ＆指で追い込む",desc:"弱点を直接攻める。"},
 {id:"close",name:"密着キスで締め付ける",desc:"熱気を保って追い込む。"}
];
const STAGES={
 ring:{id:"ring",name:"格闘リング",desc:"テレビ企画のリング型ベッド。観客とカメラの前で、ゴング、実況、煽り合い、再戦の因縁がある。観客やカメラを意識した派手なロルにしてください。",insertBonus:0,counterMult:1},
 bath:{id:"bath",name:"無観客・混浴",desc:"無観客の混浴。観客もカメラもいません。湯気、水音、濡れた肌、湯船の縁や洗い場での密着を描写し、二人だけの背徳感と本音の煽り合いを濃くしてください。",insertBonus:.10,counterMult:1.08},
 sauna:{id:"sauna",name:"無観客・サウナ",desc:"無観客のサウナ。観客もカメラもいません。熱気、汗、息苦しさ、木のベンチ、ロウリュの蒸気を描写し、熱で余裕を失っていく様子を濃くしてください。",insertBonus:.05,counterMult:1.05},
 shower:{id:"shower",name:"狭いシャワー室",desc:"狭いシャワー室。観客もカメラもいません。逃げ場のない密着、壁やガラスへの押し付け、シャワーの水音、泡と濡れた肌を描写し、距離の近さと圧迫感を濃くしてください。",insertBonus:.05,counterMult:1.15}
};
const stage=()=>STAGES[state.stageId];
const state={stageId:"ring",meetingStep:0,meetingDone:false,meetingDecided:{},outfit:"ビキニ",callName:"大志さん",insertRule:"normal",afterLength:8,promise:"",meetingFree:[],started:false,finished:false,turn:0,taishiHp:70,pairId:"wacchi-aizawa",opps:[],target:0,lastTarget:-1,inserted:-1,buff:0,heals:3,synergy:0,aiEnabled:true,afterActive:false,afterTurn:0,afterMax:8,matchWinner:"",heat:100,taishiClimax:0,overkill:0};
const el={};["taishiHpText","taishiHpBar","opp0Name","opp0HpText","opp0HpBar","opp1Name","opp1HpText","opp1HpBar","img0","img1","phaseBadge","speech","diceDisplay","meterLabel","meterValue","meterBar","meterHint","turnLabel","targetLabel","afterStats","narration","startArea","aiToggle","startBtn","actions","restartBtn","log","meetingLog","meetingInput","meetingSend"].forEach(id=>el[id]=document.getElementById(id));
const pair=()=>PAIRS[state.pairId]; const roll=()=>1+Math.floor(Math.random()*6);
function setupOpps(){state.opps=pair().ids.map(id=>({...CHARS[id],hp:CHARS[id].maxHp,climax:0,jealousy:0}));}
function setupImages(){state.opps.forEach((o,i)=>{const img=el["img"+i];const c=[`./${o.id}.png`,`https://raw.githubusercontent.com/taishi813/aizawa/main/${o.id}.png`];let n=0;img.onerror=()=>{n++;if(n<c.length)img.src=c[n];else img.style.display="none";};img.style.display="";img.src=c[0];});}
function render(){
 el.taishiHpText.textContent=`HP ${state.taishiHp}/70`;el.taishiHpBar.style.width=`${Math.max(0,state.taishiHp)/70*100}%`;
 state.opps.forEach((o,i)=>{el[`opp${i}Name`].textContent=o.name;el[`opp${i}HpText`].textContent=`HP ${o.hp}/${o.maxHp}`;el[`opp${i}HpBar`].style.width=`${Math.max(0,o.hp)/o.maxHp*100}%`;});
 el.meterLabel.textContent=state.afterActive?"熱気":"連携ゲージ";const v=state.afterActive?state.heat:state.synergy;el.meterValue.textContent=`${v}%`;el.meterBar.style.width=`${v}%`;
 el.meterHint.textContent=state.afterActive?"勝敗は確定済み。HPはマイナスまで削れ、絶頂回数で最終評価が決まります。":state.inserted>=0?`${state.opps[state.inserted].name}に挿入中。もう1人がパイズリやフェラで追い打ちしてきます。`:"均等に攻めると連携が上がり合体技が来ます。片方ばかり攻めるともう1人が嫉妬します。";
 el.phaseBadge.textContent=!state.started?"試合前":state.afterActive?"3Pアフターバトル":state.finished?"試合終了":state.inserted>=0?"挿入フェーズ":"前戯フェーズ";
 el.turnLabel.textContent=state.afterActive?`延長 ${state.afterTurn+1}/${state.afterMax}ターン目`:state.started?`${state.turn}ターン目`:"開始前";
 el.targetLabel.textContent=state.started&&!state.afterActive?`対象：${state.opps[state.target].name}`:"";
 el.afterStats.hidden=!state.matchWinner;
 if(state.matchWinner)el.afterStats.textContent=`決着済み：${state.matchWinner==="taishi"?"大志の勝ち":pair().ids.map(id=>CHARS[id].name).join("＋")+"の勝ち"} ／ 延長 ${state.afterTurn}/${state.afterMax} ／ 大志射精 ${state.taishiClimax}回 ／ ${state.opps.map(o=>o.short+"絶頂"+o.climax+"回").join(" ／ ")} ／ 追い打ち ${state.overkill}pt`;
}
function addLog(t){const li=document.createElement("li");li.textContent=t;el.log.appendChild(li);}
function insertionChance(i){const o=state.opps[i];const th=state.insertRule==="early"?{t:52,r:.75}:state.insertRule==="late"?{t:34,r:.45}:{t:42,r:.6};if(state.taishiHp>th.t||o.hp>o.maxHp*th.r)return 0;return 1;}
function renderActions(){
 el.actions.innerHTML="";el.actions.hidden=!state.started||(state.finished&&!state.afterActive);if(el.actions.hidden)return;
 if(state.afterActive){(state.matchWinner==="taishi"?AFTER_WIN:AFTER_LOSE).forEach(c=>{const b=document.createElement("button");b.className="action after";b.innerHTML=`<strong>${c.name}</strong><span>${c.desc}</span>`;b.onclick=()=>takeAfterTurn(c);el.actions.appendChild(b);});return;}
 const row=document.createElement("div");row.className="target-row";
 state.opps.forEach((o,i)=>{const b=document.createElement("button");b.className="action target-btn"+(state.target===i?" selected":"");b.disabled=o.hp<=0;b.innerHTML=`<strong>${o.name}を攻める</strong><span>HP${o.hp}／嫉妬${o.jealousy}%</span>`;b.onclick=()=>{state.target=i;render();renderActions();};row.appendChild(b);});
 el.actions.appendChild(row);
 (state.inserted>=0?INS:PRE).forEach(c=>{const b=document.createElement("button");b.className="action";b.disabled=c.id==="defend"&&state.heals<=0;b.innerHTML=`<strong>${c.name}</strong><span>${c.desc}</span>`;b.onclick=()=>takeTurn(c);el.actions.appendChild(b);});
 if(state.inserted<0){const ch=insertionChance(state.target);const b=document.createElement("button");b.className="action insertion";b.disabled=ch<=0;b.innerHTML=`<strong>${state.opps[state.target].short}に挿入する</strong><span>${ch>0?`条件を満たしたので成功率100%。もう1人の追い打ちが始まる。`:"大志HP42以下・対象HP60%以下で解放。"}</span>`;b.onclick=attemptInsertion;el.actions.appendChild(b);}
}
function counterFrom(o,mult){
 const dice=roll();let name=o.attacks[Math.floor(Math.random()*o.attacks.length)];
 if(state.inserted>=0&&state.opps[state.inserted]!==o)name=Math.random()<.5?"爆乳パイズリ":"バキュームフェラ";
 let dmg=Math.max(1,Math.round((1+dice+(dice===6?2:0))*.55*mult*stage().counterMult));
 if(o.jealousy>=60){dmg+=3;o.jealousy=40;} 
 state.taishiHp-=dmg;return{name,dice,dmg,opp:o};
}
let battleStyleCache=null;
async function loadBattleStyle(){if(battleStyleCache!==null)return battleStyleCache;try{const r=await fetch("./battle-style.txt",{cache:"no-store"});battleStyleCache=r.ok?await r.text():"";}catch(_){battleStyleCache="";}return battleStyleCache;}
async function aiNarration(event){
 if(!state.aiEnabled)return null;
 const battleStyle=await loadBattleStyle();
 const prompt=[
  `あなたはグラビアアイドル${state.opps.map(o=>o.name).join("と")}のファンの女性たちで、本人ではありません。`,
  `神田大志と${stage().name}で3Pセックスバトルをしています。${stage().desc}嫉妬と連携があります。`,
  `打ち合わせで決めたこと：衣装は${state.outfit}、呼び方は「${state.callName}」、挿入ルールは${state.insertRule}、アフターバトルは${state.afterLength}ターン、約束は${state.promise||"特になし"}。${state.meetingFree.length?"自由打ち合わせ："+state.meetingFree.join("／"):""}描写に反映してください。${localStorage.getItem("meetingChatSummary")?"雑談ルームでの打ち合わせ："+localStorage.getItem("meetingChatSummary"):""}`,
  "大志とわちみなみのバトル、大志と相澤仁美のバトル、3P・タッグバトルの過去ログを参考にしてください。1投稿は長めにし、台詞・喘ぎ・擬音の合間に（）内で心理、駆け引き、体勢、観客や番組の空気まで描写してください。2人は同時に別々の場所を攻め、嫉妬・取り合い・連携を入れ、個性を分けてください。",
  "--- 文体参考ここから ---",battleStyle,"--- 文体参考ここまで ---",
  "出力は神田大志、"+state.opps.map(o=>o.name).join("、")+"の3投稿だけ。喘ぎ、擬音、（）内の地の文、技名の強調、HP表記を入れてください。",
  "技名は『ダブルパイズリ！』『高速手コキ！』『喉奥フェラ！』『バキュームフェラ！』のように叫ぶ形で強調してください。",
  `状況：${event.text}`,
  `HP：大志${state.taishiHp}/70、${state.opps.map(o=>o.name+o.hp+"/"+o.maxHp).join("、")}。`,
  event.after?`アフターバトル中。勝敗は確定済みで覆りません。大志射精${state.taishiClimax}回、${state.opps.map(o=>o.short+"絶頂"+o.climax+"回").join("、")}、熱気${state.heat}%。技名『${event.technique}！』を強調。${event.taishiClimax?"大志は射精し、射精音を『どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！』と激しく書く。":""}${event.oppClimax?"相手も絶頂し、ビクビク震える描写を派手に書く。":""}`:"まだ決着はついていません。",
  "HP、勝敗、サイコロ結果は変更しないでください。"
 ].join("\n");
 try{const c=new AbortController();setTimeout(()=>c.abort(),22000);
  const r=await fetch("/api/deepseek",{method:"POST",headers:{"Content-Type":"application/json"},signal:c.signal,body:JSON.stringify({character:state.opps[0].id,prompt,history:[{role:"user",content:"このターンを3投稿で書いてください。"}],historicalMemory:[],image:""})});
  if(!r.ok)return null;const d=await r.json();return d.reply&&d.reply.trim()?d.reply.trim():null;
 }catch(_){return null;}
}
async function finishTurn(event,fallback){
 el.narration.textContent="3人で攻め合っています…";
 let text=await aiNarration(event)||fallback;
 if(!event.after&&state.taishiHp<=0)text+=`\n\n神田大志 > イく、イくイく……っ！！出るぅううっっ！！どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！♡どぷどぷどぷっ！♡【HP:0/70】`;
 if(!event.after&&state.opps.every(o=>o.hp<=0))text+=state.opps.map(o=>`\n\n${o.name} > んぁぁぁっっ！！イっちゃうぅううっっ！！♡ビクビクビクビクッッ！！♡【HP:0/${o.maxHp}】`).join("");
 el.narration.textContent=text;
 addLog(event.after?`延長${state.afterTurn}：大志HP${state.taishiHp} / ${state.opps.map(o=>o.short+"HP"+o.hp).join(" / ")}`:`${state.turn}ターン：大志HP${state.taishiHp} / ${state.opps.map(o=>o.short+"HP"+o.hp).join(" / ")}`);
 if(event.after){if(state.afterTurn>=state.afterMax||state.heat<=0)finishAfter();else renderActions();}
 else if(state.opps.every(o=>o.hp<=0))finish(true);
 else if(state.taishiHp<=0)finish(false);
 else renderActions();
 render();
}
async function takeTurn(command){
 el.actions.querySelectorAll("button").forEach(b=>b.disabled=true);state.turn++;if(stage().id==="sauna"){state.taishiHp=Math.max(0,state.taishiHp-1);state.opps.forEach(o=>o.hp=Math.max(0,o.hp-1));}
 if(state.inserted>=0)state.target=state.inserted;
 const target=state.opps[state.target];const dice=roll();el.diceDisplay.textContent=`🎲 大志 ${dice}`;
 let dmg=Math.max(0,command.base+dice+state.buff+(dice===6?3:0)-(dice===1?2:0));
 if(command.id==="taunt"){dmg=Math.floor(Math.random()*3);state.buff=3;state.opps.forEach(o=>o.jealousy=Math.min(100,o.jealousy+15));}
 else if(command.id==="defend"){dmg=0;state.heals--;state.taishiHp=Math.min(70,state.taishiHp+(stage().id==="shower"?2:4));state.buff=0;}
 else state.buff=0;
 if(command.id==="switch"){state.inserted=1-state.inserted;state.target=state.inserted;}
 if(stage().id==="bath"&&(command.id==="finger"||command.id==="cunni"))dmg+=1;if(stage().id==="shower"&&(command.id==="kiss"||command.id==="close"))dmg+=1;const hit=state.opps[state.target];hit.hp=Math.max(0,hit.hp-dmg);
 state.opps.forEach((o,i)=>{if(i===state.target)o.jealousy=Math.max(0,o.jealousy-10);else if(o.hp>0)o.jealousy=Math.min(100,o.jealousy+20);});
 if(state.lastTarget>=0&&state.lastTarget!==state.target)state.synergy=Math.min(100,state.synergy+25);else state.synergy=Math.min(100,state.synergy+10);
 state.lastTarget=state.target;
 const counters=[];
 if(state.opps.some(o=>o.hp>0)){
   state.opps.filter(o=>o.hp>0).forEach(o=>counters.push(counterFrom(o,command.counter)));
   if(state.synergy>=100&&state.opps.every(o=>o.hp>0)){const cd=4+roll();state.taishiHp-=cd;counters.push({name:pair().combo,dice:cd,dmg:cd,opp:null});state.synergy=0;}
 }
 el.speech.textContent=counters.length?`【${counters[0].name}！】まだまだですよ♡`:"んぁぁぁっっ！！";
 const fallback=`神田大志 > いくぞ……っ！！（${hit.name}へ${command.name}。サイコロ${dice}、${dmg}ダメージ）【HP:${state.taishiHp}/70】\n\n`+
  state.opps.map(o=>{const c=counters.find(x=>x.opp===o);return c?`${o.name} > 【${c.name}！】んはぁっ♡まだまだですよっ！（${c.name}で反撃し、${c.dmg}ダメージ）【HP:${o.hp}/${o.maxHp}】`:`${o.name} > んぁぁぁっっ！！（絶頂して崩れ落ちる）【HP:${o.hp}/${o.maxHp}】`;}).join("\n\n")+
  (counters.some(c=>!c.opp)?`\n\n【合体技：${pair().combo}！】2人の連携でさらに搾り取られた。`:"");
 await finishTurn({text:`大志が${hit.name}へ${command.name}、${dmg}ダメージ。反撃は${counters.map(c=>c.name+c.dmg+"ダメージ").join("、")}。`},fallback);
}
async function attemptInsertion(){
 const ch=insertionChance(state.target);if(ch<=0)return;
 el.actions.querySelectorAll("button").forEach(b=>b.disabled=true);state.turn++;
 const target=state.opps[state.target];const success=Math.random()<ch;const dice=roll();el.diceDisplay.textContent=`🎲 挿入判定 ${dice}`;
 let dmg=0;const counters=[];
 if(success){state.inserted=state.target;dmg=2+Math.floor(Math.random()*4);target.hp=Math.max(0,target.hp-dmg);}
 state.opps.filter(o=>o.hp>0).forEach(o=>counters.push(counterFrom(o,success?1:1.25)));
 const fallback=`神田大志 > ${success?`入れてやるよ、${target.short}……っ！！`:"くっ、入れて……っ！"}（${target.name}への挿入${success?"成功":"失敗"}）【HP:${state.taishiHp}/70】\n\n`+
  state.opps.map(o=>{const c=counters.find(x=>x.opp===o);return c?`${o.name} > 【${c.name}！】んはぁっ♡（${c.name}で反撃し、${c.dmg}ダメージ）【HP:${o.hp}/${o.maxHp}】`:`${o.name} > んぁぁぁっっ！！【HP:${o.hp}/${o.maxHp}】`;}).join("\n\n");
 await finishTurn({text:`大志が${target.name}への挿入に${success?"成功":"失敗"}。反撃は${counters.map(c=>c.name).join("、")}。`},fallback);
}
function finish(won){
 state.afterActive=true;state.afterTurn=0;state.afterMax=state.afterLength;state.heat=100;state.overkill=0;state.matchWinner=won?"taishi":"opponents";
 state.taishiClimax=won?0:1;state.opps.forEach(o=>o.climax=won?1:0);
 el.speech.textContent=won?"あぁっ……2人ともイっちゃうなんて……♡":"私たちの勝ちです♡まだまだ本番はこれからですよ！";
 el.narration.textContent+=`\n\n【決着！しかし、3Pバトルはまだ終わらない】勝者は${won?"神田大志":state.opps.map(o=>o.name).join("＋")}に確定。ここから${state.afterLength}ターンのアフターバトルが始まります。`;
 el.restartBtn.hidden=true;addLog("決着。3Pアフターバトル開始。");renderActions();render();
}
async function takeAfterTurn(command){
 el.actions.querySelectorAll("button").forEach(b=>b.disabled=true);state.afterTurn++;
 const stage=Math.min(state.afterTurn-1,pair().after.length-1);const technique=state.matchWinner==="taishi"?command.name:pair().after[stage];
 const dice=roll();el.diceDisplay.textContent=`🎲 延長 ${dice}`;
 let tDmg=0;const oDmgs=[0,0];let tChance=.45;const oChances=[.35,.35];
 if(state.matchWinner==="opponents"){
   tDmg=4+dice+stage;
   if(command.id==="endure"){tDmg=Math.max(2,tDmg-3);tChance=.35;oChances[0]=oChances[1]=.2;}
   if(command.id==="counter"){tDmg+=2;tChance=.65;oChances[0]=oChances[1]=.65;}
   if(command.id==="escape"){tDmg+=dice>=4?6:1;tChance=.6;}
   if(command.id==="taunt"){tDmg+=3;tChance=.6;oChances[0]=oChances[1]=.55;state.heat=Math.min(100,state.heat+10);}
 }else{
   state.opps.forEach((o,i)=>{oDmgs[i]=4+dice+stage;});
   if(command.id==="piston"){oDmgs[0]+=3;oDmgs[1]+=3;oChances[0]=oChances[1]=.8;tChance=.55;}
   if(command.id==="nipple"){oDmgs[0]+=1;oDmgs[1]+=1;oChances[0]=oChances[1]=.7;tChance=.4;}
   if(command.id==="finger"){oDmgs[0]+=2;oDmgs[1]+=2;oChances[0]=oChances[1]=.75;tChance=.3;}
   if(command.id==="close"){oChances[0]=oChances[1]=.55;tChance=.35;state.heat=Math.min(100,state.heat+10);}
   tDmg=3+Math.floor(dice/2)+Math.floor(stage/2);
 }
 const tClimax=Math.random()<tChance+stage*.03;let oppClimax=false;
 if(tClimax){state.taishiClimax++;tDmg+=5;}
 state.opps.forEach((o,i)=>{if(Math.random()<oChances[i]+stage*.02){o.climax++;oDmgs[i]+=5;oppClimax=true;}});
 state.taishiHp-=tDmg;state.opps.forEach((o,i)=>o.hp-=oDmgs[i]);
 state.overkill+=tDmg+oDmgs[0]+oDmgs[1];
 state.heat=Math.max(0,Math.min(100,state.heat-14+(tClimax?8:0)+(oppClimax?8:0)));
 el.speech.textContent=state.matchWinner==="taishi"?"んぁぁぁっっ！！まだイっちゃうぅううっっ！！♡":"まだまだ出せますよね♡私の番も残ってますよ！";
 const fallback=`神田大志 > ${command.name}……っ！！${tClimax?"イく、またイくぅううっっ！！どびゅるるるるっ！♡どっびゅ！♡ぶびゅるるる！♡どぷどぷどぷっ！♡":"くっ、まだ終わらねぇ……っ！"}【HP:${state.taishiHp}/70】\n\n`+
  state.opps.map(o=>`${o.name} > 【${technique}！】ほらほらぁ♡まだまだ本番ですよっ！（決着後も2人がかりで過激に続行する）【HP:${o.hp}/${o.maxHp}】`).join("\n\n");
 await finishTurn({after:true,technique,taishiClimax:tClimax,oppClimax,text:`アフターバトルで大志が${command.name}。技は${technique}。`},fallback);
}
function finishAfter(){
 state.afterActive=false;state.finished=true;
 const total=state.taishiClimax+state.opps.reduce((a,o)=>a+o.climax,0);
 let rating=state.matchWinner==="taishi"?"ダブル完全制圧":"ダブル完全搾り取り";
 if(total>=10)rating="伝説の3P延長戦";
 else if(state.taishiClimax>=3&&state.opps.every(o=>o.climax>=2))rating="三者崩壊";
 else if(state.matchWinner==="opponents"&&state.opps.every(o=>o.climax>=2))rating="名誉挽回・2人とも絶頂";
 el.narration.textContent+=`\n\n【3Pアフターバトル終了：${rating}】勝者は${state.matchWinner==="taishi"?"神田大志":state.opps.map(o=>o.name).join("＋")}。大志射精${state.taishiClimax}回、${state.opps.map(o=>o.short+"絶頂"+o.climax+"回").join("、")}、追い打ち${state.overkill}pt。三者は熱気の余韻の中で倒れ込み、次回への挑発を残して幕を閉じた。`;
 el.actions.hidden=true;el.restartBtn.hidden=false;addLog(`3Pアフターバトル終了：${rating}`);render();
}
function startGame(){
 Object.assign(state,{started:true,finished:false,turn:0,taishiHp:70,target:0,lastTarget:-1,inserted:-1,buff:0,heals:3,synergy:0,aiEnabled:el.aiToggle.checked,afterActive:false,afterTurn:0,matchWinner:"",heat:100,taishiClimax:0,overkill:0});
 setupOpps();setupImages();el.log.innerHTML="";el.startArea.hidden=true;el.restartBtn.hidden=true;
 el.speech.textContent="2人がかりで搾り取ってあげます♡";
 el.narration.textContent=`神田大志 > 2人相手でも負けねぇぞ……！（${stage().name}で対峙し、試合が始まる）【HP:70/70】\n\n`+state.opps.map(o=>`${o.name} > 望むところですよっ♡（${o.trait}）【HP:${o.maxHp}/${o.maxHp}】`).join("\n\n");
 addLog("3Pセックスバトル開始。");renderActions();render();
}
el.startBtn.onclick=startGame;
el.restartBtn.onclick=()=>{state.started=false;state.finished=false;state.afterActive=false;state.matchWinner="";state.taishiHp=70;setupOpps();setupImages();el.startArea.hidden=false;el.restartBtn.hidden=true;el.narration.textContent="再戦できます。ペアを選んでゴングを鳴らしてください。";renderActions();render();};
document.querySelectorAll(".pair-card").forEach(b=>b.onclick=()=>{if(state.started&&!state.finished)return;state.pairId=b.dataset.pair;document.querySelectorAll(".pair-card").forEach(x=>x.classList.toggle("selected",x===b));setupOpps();setupImages();el.narration.textContent=`${state.opps.map(o=>o.name).join("＋")}との3Pバトルです。合体技は【${pair().combo}！】。`;render();});

const MEETING_QUESTIONS=[
 {key:"outfit",ask:()=>`【衣装はどうしましょうか。${stage().name}でしたら、${stage().id==="ring"?"ビキニ、サンタ衣装、ラウンドガール風":stage().id==="bath"?"タオル一枚、湯上がりバスタオル、濡れたビキニ":stage().id==="sauna"?"タオル一枚、サウナハット＋タオル、汗だくのビキニ":"泡まみれ、濡れたシャツ、タオル一枚"}あたりが良いかなと思います。】`,
  choices:()=>stage().id==="ring"?["ビキニ","サンタ衣装","ラウンドガール風"]:stage().id==="bath"?["タオル一枚","湯上がりバスタオル","濡れたビキニ"]:stage().id==="sauna"?["タオル一枚","サウナハット＋タオル","汗だくのビキニ"]:["泡まみれ","濡れたシャツ","タオル一枚"]},
 {key:"callName",ask:()=>"【呼び方はどうしましょうか。2人とも同じ呼び方で揃えた方が、取り合いが分かりやすいかなと思います。】",choices:()=>["先輩","大志さん","大志くん","大志"]},
 {key:"insertRule",ask:()=>"【挿入の解禁はどうしましょうか。早めだと、1人に挿入しながらもう1人が攻める形が長くなります。】",choices:()=>[["早めに解禁","early"],["通常通り","normal"],["じっくり削ってから","late"]]},
 {key:"afterLength",ask:()=>"【決着後のアフターバトルは、どのくらい続けましょうか。2人がかりですので、長めでも大丈夫ですか？】",choices:()=>[["短めに6ターン",6],["通常の8ターン",8],["長めに12ターン",12]]},
 {key:"promise",ask:()=>"【最後に約束を決めたいです。ダブルパイズリ中心か、挿入後の同時攻めを濃くするか、制限なしで全力か。】",choices:()=>[["ダブルパイズリ中心で","paizuri"],["挿入後の同時攻めを濃く","insertion"],["制限なしで全力で","full"]]}
];
function meetingAppend(who,text){el.meetingLog.textContent+=`${who}>【${text}】\n\n`;el.meetingLog.scrollTop=el.meetingLog.scrollHeight;}
async function meetingReply(userText){
 const fallback=`了解致しました。${userText}ですね。では、その感じで2人で備えさせて頂きますね。`;
 if(!el.aiToggle.checked)return fallback;
 try{const r=await fetch("/api/deepseek",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({character:state.opps[0].id,prompt:`あなたは${state.opps.map(o=>o.name).join("と")}のファンの女性たちで、本人ではありません。大志と3Pバトル前の打ち合わせをしています。【】内のPL会話で、普通の丁寧なテンションのまま、衣装・呼び方・挿入ルール・決着後の続きなど、どエロいことを事務的に話してください。喘いだりバトル描写をしたりしないでください。ステージは${stage().name}。2人のうち1人が代表して短く返事してください。`,history:[{role:"user",content:`【${userText}】`}],historicalMemory:[],image:""})});
 if(!r.ok)return fallback;const d=await r.json();return (d.reply||fallback).replace(/^.*?【/,"").replace(/】\s*$/,"").trim()||fallback;}catch(_){return fallback;}
}
function renderMeeting(){}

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
function resetMeeting(){state.meetingStep=0;state.meetingDone=false;state.meetingDecided={};state.meetingFree=[];el.meetingLog.textContent="";
 meetingAppend(state.opps[0].name,`よろしくお願いしますね。次戦は${stage().name}で、2人がかりということで備えさせて頂きます。`);
 meetingAppend(state.opps[1].name,MEETING_QUESTIONS[0].ask().replace(/^【|】$/g,""));renderMeeting();}
el.meetingSend.onclick=async()=>{const text=el.meetingInput.value.trim().replace(/^【|】$/g,"");if(!text)return;el.meetingInput.value="";state.meetingFree.push(text);meetingAppend("神田大志",text);parseMeetingDecision(text);meetingAppend(state.opps[0].name,await meetingReply(text));if(state.meetingDone)meetingAppend(state.opps[1].name,`では、${stage().name}で、衣装は${state.outfit}、呼び方は${state.callName}で。決着後も${state.afterLength}ターン続きをやる感じで、2人で待機しておきますね。`);else meetingAppend(state.opps[state.meetingStep%2].name,MEETING_QUESTIONS[state.meetingStep].ask().replace(/^【|】$/g,""));};
document.querySelectorAll(".stage-card").forEach(b=>b.onclick=()=>{if(state.started&&!state.finished)return;state.stageId=b.dataset.stage;
document.querySelectorAll(".stage-card").forEach(x=>x.classList.toggle("selected",x===b));el.narration.textContent=`${stage().name}での3Pバトルです。${stage().desc}`;resetMeeting();render();});
setupOpps();setupImages();resetMeeting();render();
