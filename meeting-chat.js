"use strict";
const NAMES={wacchi:"わちみなみ",aizawa:"相澤仁美",harumi:"根本はるみ",ogura:"小倉優香",misato:"深川美怜",riho:"吉岡里帆",yui:"夏来唯",megumi:"MEGUMI",reina:"加藤玲菜",tomaru:"都丸紗也華",rika:"泉里香",ina:"榎原依那"};
const el={};["charSelect","characterImg","speech","chatLog","chatInput","sendBtn","saveBtn","copyBtn","clearBtn"].forEach(id=>el[id]=document.getElementById(id));
let history=[];let styleCache={};
const charId=()=>el.charSelect.value;const charName=()=>NAMES[charId()];
function storageKey(){return `meeting-chat-${charId()}`;}
function render(){el.chatLog.textContent=history.map(m=>`${m.who}>【${m.text}】`).join("\n\n");el.chatLog.scrollTop=el.chatLog.scrollHeight;}
function save(){localStorage.setItem(storageKey(),JSON.stringify(history.slice(-80)));}
function load(){try{history=JSON.parse(localStorage.getItem(storageKey())||"[]");}catch(_){history=[];}
if(!history.length)history=[{who:charName(),text:"こんばんは。今日は打ち合わせですか、それとも雑談ですか？どんなセックスが興奮するか、普通に話しましょう。"}];
render();}
function setupImage(){const id=charId();const c=[`./${id}.png`,`https://raw.githubusercontent.com/taishi813/aizawa/main/${id}.png`];let n=0;el.characterImg.onerror=()=>{n++;if(n<c.length)el.characterImg.src=c[n];else el.characterImg.style.display="none";};el.characterImg.style.display="";el.characterImg.src=c[0];}
async function loadStyle(){
if(styleCache[charId()]!==undefined)return styleCache[charId()];
let out="";
for(const path of ["./battle-style.txt",`./${charId()}.txt`]){
try{const r=await fetch(path,{cache:"no-store"});if(r.ok){const t=await r.text();const i=t.indexOf("ここから打ち合わせ中のログ");out+=(i>=0?t.slice(i,i+3500):t.slice(0,3500))+"\n\n";}}catch(_){}
}
styleCache[charId()]=out;return out;
}
async function reply(userText){
const fallback="なるほど、そういうのが興奮するんですね。では次戦は、その感じを強めにしましょうか。場所や衣装の希望はありますか？";
try{
const style=await loadStyle();
const recent=history.slice(-12).map(m=>({role:m.who==="神田大志"?"user":"assistant",content:`【${m.text}】`}));
const r=await fetch("/api/deepseek",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
character:charId(),
prompt:[
`あなたはグラビアアイドル「${charName()}」のファンの女性で、本人ではありません。${charName()}という名前で入室し、大志とオープンチャットで話しています。`,
"ここはバトル本編ではなく、打ち合わせと雑談の場です。内のPL会話として、普通の丁寧なテンションのまま、どんなセックスが興奮するか、好み、弱点、衣装、場所、呼び方、次戦の約束、決着後の続きなどを事務的かつエロく話してください。",
"喘いだり、バトル描写をしたり、HP表記を付けたりしないでください。大志の好みを聞き出し、自分の好みや提案も普通に話し、会話が続くよう質問を返してください。",
"--- 参考ログ ---",style,"--- ここまで ---"
].join("\n"),
history:[...recent,{role:"user",content:`【${userText}】`}],
historicalMemory:[],image:""})});
if(!r.ok)return fallback;
const d=await r.json();
return (d.reply||fallback).replace(/^.*?【/,"").replace(/】\s*$/,"").trim()||fallback;
}catch(_){return fallback;}
}
async function send(){
const text=el.chatInput.value.trim().replace(/^【|】$/g,"");if(!text)return;
el.chatInput.value="";el.sendBtn.disabled=true;
history.push({who:"神田大志",text});render();save();
el.speech.textContent="【考えています…】";
const ans=await reply(text);
history.push({who:charName(),text:ans});el.speech.textContent=`【${ans}】`;render();save();
el.sendBtn.disabled=false;el.chatInput.focus();
}
el.sendBtn.onclick=send;
el.chatInput.addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey))send();});
el.charSelect.onchange=()=>{setupImage();load();el.speech.textContent=`【${charName()}です。今日はどんな話をしましょうか？】`;};
el.clearBtn.onclick=()=>{history=[];localStorage.removeItem(storageKey());load();};
el.copyBtn.onclick=async()=>{await navigator.clipboard.writeText(el.chatLog.textContent);el.speech.textContent="【ログをコピーしました。】";};
el.saveBtn.onclick=()=>{
const summary=history.slice(-20).map(m=>`${m.who}>【${m.text}】`).join("\n");
localStorage.setItem("meetingChatSummary",summary);
localStorage.setItem("meetingChatCharacter",charId());
el.speech.textContent="【了解致しました。この打ち合わせを次のバトルに反映しますね。】";
};
setupImage();load();
