"use strict";
const NAMES={wacchi:"わちみなみ",aizawa:"相澤仁美",harumi:"根本はるみ",ogura:"小倉優香",misato:"深川美怜",riho:"吉岡里帆",yui:"夏来唯",reina:"加藤玲菜",rika:"泉里香",ina:"榎原依那"};
const el={};["charSelect","themeInput","imageUrlInput","generateBtn","timeline"].forEach(id=>el[id]=document.getElementById(id));
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
function pastDate(){const d=new Date(Date.now()-rnd(1,1800)*864e5);d.setHours(rnd(18,23),rnd(0,59));return d;}
function fmt(d){return `${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,"0")}/${String(d.getDate()).padStart(2,"0")} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;}
function img(id){return el.imageUrlInput.value.trim()||`./${id}.png`;}
function fallbackPosts(name,theme){
 const t=theme||"超絶パイズリバトル";
 return [
  `神田大志 vs ${name}、${t}！ついに配信開始です。ストリーミング限定の高画質で、パイズリ射精${rnd(3,7)}連発に及んだ濃厚な絡みを是非お楽しみください。`,
  `なお、その後の本気セックスも含めた今回のバトルの様子は、一回戦、二回戦も含めた「大志 vs ${name}　爆乳新星バトル」としてDVD化の予定💿近日中に詳細を公式HPにて発表します。`,
  `【速報】${name}、大志との再戦を熱望。「次は私が先にイかせますからね♡」と意気込みを語る。通算成績は大志${rnd(3,8)}勝${rnd(3,8)}敗${rnd(0,2)}分。次回は無観客・混浴での決着か。`,
  `昨夜の${name}戦、視聴者投票で「今年一番の名勝負」に選出されました。決着後のアフターバトルまで含めた完全版は近日配信予定です♡`
 ];
}
async function aiPosts(name,theme){
 let style="";
 try{const r=await fetch("./logmake.txt",{cache:"no-store"});if(r.ok)style=(await r.text()).slice(0,3500);}catch(_){}
 const r=await fetch("/api/deepseek",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
  character:"logmake",
  prompt:`あなたは公式Xアカウント「グラドルセックスバトル♡」です。神田大志と${name}の架空の対戦成績・配信開始・DVD化・再戦決定などを、Twitterの投稿として6件生成してください。テーマ：${theme||"自由"}。各投稿は2〜4文、宣伝文句らしく、射精回数や通算成績などの具体的な数字を入れてください。JSON配列の文字列だけを返してください。参考：${style}`,
  history:[{role:"user",content:"タイムラインを生成してください"}],historicalMemory:[],image:""})});
 if(!r.ok)throw new Error("ai");
 const d=await r.json();const text=d.reply||"";
 const m=text.match(/\[[\s\S]*\]/);if(!m)throw new Error("parse");
 const arr=JSON.parse(m[0]);if(!Array.isArray(arr)||!arr.length)throw new Error("empty");
 return arr.map(String).slice(0,8);
}
function render(posts){
 const id=el.charSelect.value;
 el.timeline.innerHTML="";
 posts.map(text=>({text,date:pastDate()})).sort((a,b)=>b.date-a.date).forEach(p=>{
  const article=document.createElement("article");article.className="post";
  article.innerHTML=`<img class="avatar" src="./wacchi.png" alt="">
   <div><div class="post-head"><span class="name">グラドルセックスバトル♡</span><span class="date">${fmt(p.date)}</span></div>
   <div class="text"></div>
   <div class="images"><img src="${img(id)}" alt="${NAMES[id]}"><img class="second" src="${img(id)}" alt="${NAMES[id]}"></div>
   <div class="actions"><span>💬 ${rnd(12,480)}</span><span>🔁 ${rnd(30,2400)}</span><span>♡ ${rnd(120,9800)}</span><span>···</span></div></div>`;
  article.querySelector(".text").textContent=p.text;
  el.timeline.appendChild(article);
 });
}
async function generate(){
 el.generateBtn.disabled=true;el.generateBtn.textContent="生成中…";
 const name=NAMES[el.charSelect.value],theme=el.themeInput.value.trim();
 try{render(await aiPosts(name,theme));}
 catch(_){render(fallbackPosts(name,theme));}
 el.generateBtn.disabled=false;el.generateBtn.textContent="架空の戦績タイムラインを生成";
}
el.generateBtn.onclick=generate;
render(fallbackPosts(NAMES[el.charSelect.value],""));
