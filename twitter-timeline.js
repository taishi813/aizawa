"use strict";
const NAMES={wacchi:"わちみなみ",aizawa:"相澤仁美",harumi:"根本はるみ",ogura:"小倉優香",misato:"深川美怜",riho:"吉岡里帆",yui:"夏来唯",reina:"加藤玲菜",rika:"泉里香",ina:"榎原依那"};
const el={};["charSelect","themeInput","imageUrlInput","generateBtn","timeline"].forEach(id=>el[id]=document.getElementById(id));
const IMAGE_POOL={"wacchi": ["https://contents.magazinesummit.jp/_wp/wp-content/uploads/2018/06/0612watiminami.jpg", "https://images.entamenext.com/articles/13000/13222/OG/4f3ca3638c6ebebefa1d315a929b6d7a.jpg", "https://tarzanweb.jp/uploads/2019/10/01/20191001rm_wachiminami03.jpg"], "aizawa": ["https://idle-girl.com/wp-content/uploads/2018/11/aizawa_hitomi_g005.jpg", "https://oppai.blog/wp-content/uploads/2026/01/20230220162329b47.jpg", "https://blog-imgs-159.fc2.com/u/u/m/uumoecsvldk3/2023022016195912a.jpg"], "harumi": ["https://oppai.blog/wp-content/uploads/2025/12/20210814182222a23.jpg", "https://oppai.blog/wp-content/uploads/2025/12/20210814180939143.jpg", "https://blog-imgs-145.fc2.com/u/u/m/uumoecsvldk3/202108141809197ce.jpg"]};
IMAGE_POOL.riho=["https://intervaluesb.com/y/yosiokariho225.jpg", "https://intervaluesb.com/y/yosiokariho226.jpg"];
IMAGE_POOL.yui=["https://intervaluese.com/n/natukiyui163.jpg", "https://intervaluese.com/n/natukiyui164.jpg"];
IMAGE_POOL.reina=["https://intervaluesj.com/k/kato_rena1.jpg", "https://intervaluesj.com/k/kato_rena2.jpg"];
IMAGE_POOL.rika=["https://intervaluesb.com/i/izumirika34.jpg", "https://intervaluesb.com/i/izumirika35.jpg"];
IMAGE_POOL.ina=["https://intervalues6.com/e/enoharaina162.jpg", "https://intervalues6.com/e/enoharaina163.jpg"];
IMAGE_POOL.megumi=["https://intervaluesh.com/m/megumi24.jpg", "https://intervaluesh.com/m/megumi25.jpg"];
IMAGE_POOL.tomaru=["https://intervaluesb.com/t/tomarusayaka647.jpg", "https://intervaluesb.com/t/tomarusayaka648.jpg"];
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
function pastDate(){const d=new Date(Date.now()-rnd(1,1800)*864e5);d.setHours(rnd(18,23),rnd(0,59));return d;}
function fmt(d){return `${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,"0")}/${String(d.getDate()).padStart(2,"0")} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;}
function imgs(id,index){const custom=el.imageUrlInput.value.trim();if(custom)return[custom,custom];const pool=IMAGE_POOL[id];if(pool&&pool.length)return[pool[index%pool.length],pool[(index+1)%pool.length]];return[`./${id}.png`,`./${id}.png`];}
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
 try{const r=await fetch("./x.txt",{cache:"no-store"});if(r.ok)style=(await r.text()).slice(0,3500);}catch(_){}
 const r=await fetch("/api/deepseek",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
  character:"x",
  prompt:`あなたは公式Xアカウント「グラドルセックスバトル♡」です。神田大志と${name}の架空の対戦成績・配信開始・DVD化・再戦決定などを、Twitterの投稿として1件だけ生成してください。対戦相手は必ず${name}で、他のグラドルの名前は出さないでください。テーマ：${theme||"自由"}。過去ログのように【神田大志vs名前　第○回戦】で始まる煽り文を中心に、各投稿は3〜6文で、試合の展開と決着、射精回数や通算成績などの具体的な数字を入れてください。配信開始やDVD化の告知も混ぜてください。投稿本文だけを返してください。参考：${style}`,
  history:[{role:"user",content:"タイムラインを生成してください"}],historicalMemory:[],image:""})});
 if(!r.ok)throw new Error("ai");
 const d=await r.json();const text=(d.reply||"").trim();if(!text)throw new Error("empty");return text.includes(name)?text:`【神田大志vs${name}】${text}`;
}
let timelinePosts=[];
function render(){const posts=timelinePosts;
 el.timeline.innerHTML="";
 posts.forEach((p,index)=>{const id=p.charId;const pair=imgs(id,index);
  const article=document.createElement("article");article.className="post";
  article.innerHTML=`<img class="avatar" src="./wacchi.png" alt="">
   <div><div class="post-head"><span class="name">グラドルセックスバトル♡</span><span class="date">${fmt(p.date)}</span></div>
   <div class="text"></div>
   <div class="images"><img src="${pair[0]}" alt="${NAMES[id]}" onerror="this.onerror=null;this.src='./${id}.png'"><img class="second" src="${pair[1]}" alt="${NAMES[id]}" onerror="this.onerror=null;this.src='./${id}.png'"></div>
   <div class="actions"><span>💬 ${rnd(12,480)}</span><span>🔁 ${rnd(30,2400)}</span><span>♡ ${rnd(120,9800)}</span><span>···</span></div></div>`;
  article.querySelector(".text").textContent=p.text;
  el.timeline.appendChild(article);
 });
}
async function generate(){
 el.generateBtn.disabled=true;el.generateBtn.textContent="生成中…";
 const id=el.charSelect.value,name=NAMES[id],theme=el.themeInput.value.trim();
 let text;
 try{text=await aiPosts(name,theme);}
 catch(_){text=fallbackPosts(name,theme)[rnd(0,3)];}
 timelinePosts.unshift({text,charId:id,date:new Date()});
 render();
 el.generateBtn.disabled=false;el.generateBtn.textContent="記事を1件生成";
}
el.generateBtn.onclick=generate;
timelinePosts=[{text:fallbackPosts(NAMES.wacchi,"")[0],charId:"wacchi",date:pastDate()}];render();
