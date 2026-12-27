document.getElementById("taishiImg").src=window.TAISHI_IMG;
"use strict";
const CHARS=[
{id:"wacchi",scale:0.8,name:"わちみなみ",sub:"爆乳新星バトル",line:"先輩、今日こそ搾り取ります♡",record:"大志 5勝4敗1分",climax:"絶頂 23回",ejac:"射精 19回",points:"名勝負 98点",move:"爆乳パイズリ",weak:"耳元で名前を呼ばれること"},
{id:"aizawa",scale:0.82,name:"相澤仁美",sub:"軟乳女王決戦",line:"同じ攻め、もう読めてますよ♡",record:"大志 3勝5敗",climax:"絶頂 18回",ejac:"射精 21回",points:"名勝負 96点",move:"顔面パイズリ",weak:"じっくり焦らされること"},
{id:"harumi",scale:0.8,name:"根本はるみ",sub:"爆乳爆根完全ドキュメント",line:"逃げ場、ありませんよ♡",record:"大志 1勝4敗",climax:"絶頂 9回",ejac:"射精 17回",points:"名勝負 99点",move:"爆乳ホールド",weak:"密着キスで堪えられること"},
{id:"riho",scale:0.8,name:"吉岡里帆",sub:"清楚系最終決戦",line:"清楚な顔で、搾り取ります♡",record:"大志 2勝1敗",climax:"絶頂 11回",ejac:"射精 8回",points:"名勝負 91点",move:"清楚系密着攻め",weak:"真面目に煽られること"},
{id:"yui",scale:0.8,name:"夏来唯",sub:"過激派参戦",line:"最初から全力でいきます♡",record:"大志 2勝2敗",climax:"絶頂 14回",ejac:"射精 13回",points:"名勝負 93点",move:"高速手コキ",weak:"主導権を奪われること"},
{id:"reina",scale:0.82,name:"加藤玲菜",sub:"憧れのパイズリ決戦",line:"大志さんのこと、ずっと研究してました♡",record:"大志 1勝0敗",climax:"絶頂 6回",ejac:"射精 5回",points:"名勝負 94点",move:"憧れのパイズリ",weak:"褒められながら攻められること"},
{id:"rika",scale:0.8,name:"泉里香",sub:"女王の密着攻め",line:"女王の密着、耐えられますか♡",record:"大志 2勝3敗",climax:"絶頂 15回",ejac:"射精 16回",points:"名勝負 95点",move:"女王の密着グラインド",weak:"耳元で囁かれること"},
{id:"ina",scale:0.8,name:"榎原依那",sub:"新世代・無観客決戦",line:"新世代の搾り取り、見せます♡",record:"大志 3勝1敗",climax:"絶頂 16回",ejac:"射精 11回",points:"名勝負 92点",move:"新世代パイズリ",weak:"じっと見つめられること"},
{id:"megumi",scale:0.8,name:"MEGUMI",sub:"パワーパイズリ編",line:"パワーで押し切ります♡",record:"大志 1勝3敗",climax:"絶頂 10回",ejac:"射精 15回",points:"名勝負 97点",move:"パワーパイズリ",weak:"丁寧に焦らされること"},
{id:"tomaru",scale:0.8,name:"都丸紗也華",sub:"深夜の本気バトル",line:"深夜の本気、受け止めて♡",record:"大志 2勝2敗1分",climax:"絶頂 13回",ejac:"射精 12回",points:"名勝負 93点",move:"深夜の密着攻め",weak:"名前を呼び捨てにされること"}];
const BGS={
black:{label:"黒一色・無観客",band:"完全搾り取り♡　HP0でも終わらないアフターバトル収録♡　黒背景・無観客完全版",catch:"黒一色の空間で、逃げ場なしの完全搾り取り♡"},
ring:{label:"格闘リング・観客カメラあり",band:"完全搾り取り♡　HP0でも終わらないアフターバトル収録♡　観客・カメラあり完全版",catch:"観客とカメラの前で、決着後も終わらない♡"},
bath:{label:"無観客・混浴",band:"湯気の中で完全搾り取り♡　HP0でも終わらないアフターバトル収録♡　無観客・混浴版",catch:"湯気と水音だけの無観客混浴、素直に搾り取る♡"},
sauna:{label:"無観客・サウナ",band:"汗だく完全搾り取り♡　HP0でも終わらないアフターバトル収録♡　無観客・サウナ版",catch:"熱気と汗で余裕が溶ける、無観客サウナ決戦♡"}};
let aiTitle="",aiCatch="",aiBand="",lineIdx=0;
const sel=document.getElementById("charSelect"),title=document.getElementById("titleInput"),bgSel=document.getElementById("bgSelect");
CHARS.forEach(c=>{const o=document.createElement("option");o.value=c.id;o.textContent=c.name;sel.appendChild(o);});
const cur=()=>CHARS.find(x=>x.id===sel.value);
const subOf=c=>title.value.trim()||aiTitle||c.sub;
function make(){
 const c=cur(),bg=BGS[bgSel.value];
 const img=document.getElementById("womanImg");img.src=(window.WOMAN_CUTOUTS&&window.WOMAN_CUTOUTS[c.id])||`./${c.id}.png`;img.onerror=()=>{img.onerror=null;img.src=`./${c.id}.png`;};
 const jacket=document.getElementById("jacket");jacket.className="jacket bg-"+bgSel.value;
 jacket.style.backgroundImage=(window.JACKET_BGS&&window.JACKET_BGS[bgSel.value])?`url(${window.JACKET_BGS[bgSel.value]})`:"";
 document.getElementById("giantText").textContent=c.name;
 document.getElementById("jacket").style.setProperty("--wscale",c.scale||.78);
 lineIdx=0;document.getElementById("bubbleText").textContent=c.line;buildFx();
 document.getElementById("matchTitle").textContent=`神田大志 vs ${c.name}`;
 document.getElementById("subTitle").textContent=subOf(c);
 document.getElementById("catchText").textContent=aiCatch||bg.catch;
 document.getElementById("bandText").textContent=aiBand||bg.band;
 const d=new Date(Date.now()+14*864e5),ds=`${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()} 発売予定`;
 document.getElementById("releaseDate").textContent=ds;
 document.getElementById("backRelease").textContent=ds;
 document.getElementById("backTitle").textContent=`神田大志 vs ${c.name}「${subOf(c)}」`;
 document.getElementById("backCatch").textContent=`${bg.label}。${aiCatch||bg.catch} 打ち合わせのPL会話から、挿入解禁、決着後のアフターバトルまで完全収録。得意技は${c.move}、弱点は${c.weak}。`;
 const caps=[`Chapter2 ${c.move}攻め♡`,"Chapter3 種付けプレス決着♡","特典 お掃除フェラ♡"];
 const stills=(window.JACKET_STILLS&&window.JACKET_STILLS[c.id])||[];
 document.getElementById("stillsGrid").innerHTML=stills.map((src,i)=>`<figure class="still"><img src="${src}" alt=""><figcaption>${caps[i]||""}</figcaption></figure>`).join("");
 document.getElementById("statsGrid").innerHTML=[[c.record,"通算成績（架空）"],[c.climax,"グラドル絶頂回数"],[c.ejac,"大志・射精回数"],[c.points,"名勝負ポイント"],[c.move,"得意技"],[c.weak,"弱点"]].map(([v,k])=>`<div class="stat"><b>${v}</b><span>${k}</span></div>`).join("");
}
document.getElementById("makeBtn").onclick=make;
sel.onchange=()=>{aiTitle=aiCatch=aiBand="";make();};
bgSel.onchange=()=>{aiCatch=aiBand="";make();};
title.oninput=make;
document.getElementById("flipBtn").onclick=e=>{
 const back=document.getElementById("backJacket"),front=document.getElementById("jacket");
 const showBack=back.classList.contains("hidden");
 back.classList.toggle("hidden",!showBack);front.classList.toggle("hidden",showBack);
 e.target.textContent=showBack?"表ジャケットを見る":"裏ジャケットを見る";document.getElementById("downloadBtn").textContent=showBack?"裏ジャケットを合成して保存":"同じ空間で合成して保存";
};
const FALLBACK=[
{t:"完全搾り取り決戦",c:"決着後も終わらない、アフターバトル完全収録♡",b:"完全搾り取り♡　HP0でも終わらないアフターバトル収録♡"},
{t:"HPマイナスまで搾り取る",c:"勝敗が決まっても、身体の勝負は続く♡",b:"アフターバトル完全収録♡　打ち合わせログ特典付き♡"},
{t:"逃げ場なしの密着決戦",c:"打ち合わせの約束通り、最後まで搾り取る♡",b:"完全搾り取り♡　試合後インタビュー収録♡"}];
document.getElementById("aiBtn").onclick=async()=>{
 const c=cur(),bg=BGS[bgSel.value],note=document.getElementById("aiNote"),btn=document.getElementById("aiBtn");
 btn.disabled=true;note.textContent="タイトルと煽り文句を生成中…";
 try{
  const r=await fetch("/api/deepseek",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
   character:c.id,
   prompt:`あなたは公式DVDジャケットのコピーライターです。神田大志と${c.name}の架空セックスバトルDVD（ステージ：${bg.label}、得意技：${c.move}）のジャケット文句を生成してください。どすけべでスタイリッシュに、次の3行だけを返してください。\nTITLE:（10文字前後のタイトル）\nCATCH:（25文字前後のキャッチコピー、♡を1つ）\nBAND:（帯文句、♡を2つ、完全搾り取りやアフターバトル収録を含める）`,
   history:[{role:"user",content:"ジャケット文句を生成してください"}],historicalMemory:[],image:""})});
  if(!r.ok)throw new Error("ai");
  const d=await r.json(),text=(d.reply||"").trim();
  const get=k=>{const m=text.match(new RegExp(k+"[:：]\\s*(.+)"));return m?m[1].trim():"";};
  aiTitle=get("TITLE");aiCatch=get("CATCH");aiBand=get("BAND");
  if(!aiTitle&&!aiCatch&&!aiBand)throw new Error("empty");
  note.textContent="自動生成しました♡ もう一度押すと別の文句になります。";
 }catch(_){
  const f=FALLBACK[Math.floor(Math.random()*FALLBACK.length)];
  aiTitle=f.t;aiCatch=f.c;aiBand=f.b;
  note.textContent="自動生成に失敗したので、予備の文句を入れました。";
 }
 btn.disabled=false;make();
};
make();

document.getElementById("downloadBtn").onclick=async()=>{
 const c=cur(),bg=BGS[bgSel.value];
 if(!document.getElementById("backJacket").classList.contains("hidden")){await downloadBack(c,bg);return;}
 const canvas=document.createElement("canvas");canvas.width=900;canvas.height=1260;
 const ctx=canvas.getContext("2d");
 const load=src=>new Promise((res,rej)=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>res(i);i.onerror=rej;i.src=src;});
 const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();};
 try{
  if(window.JACKET_BGS&&window.JACKET_BGS[bgSel.value]){
   const bgi=await load(window.JACKET_BGS[bgSel.value]);
   const sc=Math.max(900/bgi.width,1260/bgi.height),bw=bgi.width*sc,bh=bgi.height*sc;
   ctx.drawImage(bgi,(900-bw)/2,(1260-bh)/2,bw,bh);
  }else{ctx.fillStyle="#000";ctx.fillRect(0,0,900,1260);}
  const shade=ctx.createLinearGradient(0,0,0,1260);
  shade.addColorStop(0,"rgba(0,0,0,.14)");shade.addColorStop(.55,"rgba(0,0,0,.08)");shade.addColorStop(1,"rgba(0,0,0,.6)");
  ctx.fillStyle=shade;ctx.fillRect(0,0,900,1260);
  // 巨大文字
  ctx.save();ctx.translate(450,330);ctx.rotate(-.1);ctx.textAlign="center";
  ctx.font="1000 150px sans-serif";ctx.lineWidth=3;ctx.strokeStyle="rgba(255,105,180,.55)";
  ctx.shadowColor="rgba(255,47,146,.5)";ctx.shadowBlur=34;ctx.strokeText(c.name,0,0);ctx.restore();
  // スポットライト
  for(const cx of[230,670]){const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,"rgba(255,240,200,.30)");g.addColorStop(1,"rgba(255,240,200,0)");ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(cx-26,0);ctx.lineTo(cx+26,0);ctx.lineTo(cx+210,900);ctx.lineTo(cx-210,900);ctx.closePath();ctx.fill();}
  // 観客シルエット（リング時）
  if(bgSel.value==="ring"){ctx.fillStyle="rgba(5,2,8,.6)";for(let i=0;i<10;i++){const x=52+i*88;ctx.beginPath();ctx.arc(x,1010,30,0,7);ctx.fill();ctx.fillRect(x-34,1032,68,60);}}
  // 足元の影
  ctx.save();ctx.translate(450,1046);ctx.scale(1,.16);const sg=ctx.createRadialGradient(0,0,10,0,0,390);sg.addColorStop(0,"rgba(0,0,0,.72)");sg.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=sg;ctx.beginPath();ctx.arc(0,0,390,0,7);ctx.fill();ctx.restore();
  const woman=await load(window.WOMAN_CUTOUTS[c.id]);
  const taishi=await load(window.TAISHI_IMG);
  const th=800,tw=th*taishi.width/taishi.height;
  const wh=800*(c.scale||.78),ww=wh*woman.width/woman.height;
  ctx.shadowColor="rgba(0,0,0,.6)";ctx.shadowBlur=28;
  ctx.filter="brightness(1.02) saturate(.9) contrast(1.05) sepia(.12) hue-rotate(-4deg)";
  ctx.shadowOffsetX=14;ctx.drawImage(taishi,468-tw,1058-th,tw,th);
  ctx.filter="brightness(.94) saturate(.84) contrast(1.07) sepia(.14) hue-rotate(-5deg)";
  ctx.shadowOffsetX=-12;ctx.drawImage(woman,432,1058-wh,ww,wh);
  ctx.filter="none";ctx.shadowBlur=0;ctx.shadowOffsetX=0;
  // 共通グレーディング＋ビネット（同じ空間に見せる）
  ctx.save();ctx.globalCompositeOperation="soft-light";
  const grade=ctx.createLinearGradient(0,0,0,1260);
  grade.addColorStop(0,"rgba(255,170,90,.55)");grade.addColorStop(.62,"rgba(255,47,146,.5)");grade.addColorStop(1,"rgba(0,0,0,.65)");
  ctx.fillStyle=grade;ctx.fillRect(0,0,900,1260);ctx.restore();
  const vig=ctx.createRadialGradient(450,480,260,450,620,820);
  vig.addColorStop(0,"rgba(0,0,0,0)");vig.addColorStop(1,"rgba(20,0,14,.42)");
  ctx.fillStyle=vig;ctx.fillRect(0,0,900,1260);
  // 上部バー
  const top=ctx.createLinearGradient(0,0,900,0);top.addColorStop(0,"#ff2f92");top.addColorStop(1,"#7b104f");
  ctx.fillStyle=top;ctx.fillRect(0,0,900,60);
  ctx.fillStyle="#fff";ctx.font="900 29px sans-serif";ctx.textAlign="center";
  ctx.fillText("GRADOL SEX BATTLE ♡ OFFICIAL DVD",450,40);
  // バッジ
  const badge=(x,rot,lines,c1,c2)=>{ctx.save();ctx.translate(x,138);ctx.rotate(rot);const g=ctx.createRadialGradient(-24,-24,8,0,0,78);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,58,0,7);ctx.fill();ctx.fillStyle="#fff";ctx.font="1000 17px sans-serif";ctx.textAlign="center";lines.forEach((l,i)=>ctx.fillText(l,0,-12+i*21));ctx.restore();};
  badge(76,-.17,["初回限定","打ち合わせログ","完全収録♡"],"#ffd166","#a30054");
  badge(824,.17,["特典映像","試合後","インタビュー"],"#ff9ec7","#7b104f");
  // 吹き出し
  ctx.save();ctx.translate(450,196);ctx.rotate(.05);
  ctx.fillStyle="rgba(255,255,255,.95)";rr(-190,-40,380,80,24);ctx.fill();
  ctx.beginPath();ctx.moveTo(120,38);ctx.lineTo(142,66);ctx.lineTo(164,38);ctx.closePath();ctx.fill();
  ctx.fillStyle="#a30054";ctx.font="900 26px sans-serif";ctx.textAlign="center";
  const line=c.line;let rows=[],cur2="";
  for(const ch of line){if(ctx.measureText(cur2+ch).width>348){rows.push(cur2);cur2=ch;}else cur2+=ch;}
  if(cur2)rows.push(cur2);
  rows.slice(0,3).forEach((r,i)=>ctx.fillText(r,0,-6+i*32-(rows.length-1)*8));
  ctx.restore();
  // VS炎ロゴ
  ctx.save();ctx.translate(450,610);ctx.rotate(-.14);ctx.textAlign="center";
  ctx.font="italic 1000 132px sans-serif";
  const vg=ctx.createLinearGradient(0,-100,0,30);vg.addColorStop(0,"#fff7ae");vg.addColorStop(.4,"#ffd166");vg.addColorStop(.7,"#ff7a00");vg.addColorStop(1,"#e60023");
  ctx.shadowColor="rgba(255,90,0,.85)";ctx.shadowBlur=30;ctx.shadowOffsetY=8;
  ctx.lineWidth=8;ctx.strokeStyle="#7a0030";ctx.strokeText("VS",0,0);
  ctx.fillStyle=vg;ctx.fillText("VS",0,0);ctx.restore();
  // チャプター
  ctx.fillStyle="rgba(0,0,0,.55)";rr(120,1148,660,38,19);ctx.fill();
  ctx.textAlign="center";ctx.font="800 21px sans-serif";ctx.fillStyle="#ffe3f1";
  ctx.fillText("Chapter1 打ち合わせ（PL会話）／ Chapter2 挿入解禁 ／ Chapter3 アフターバトル",450,1174);
  // タイトルロゴ（斜め・グラデーション・縁取り）
  ctx.save();ctx.translate(40,985);ctx.rotate(-.05);ctx.textAlign="left";
  ctx.font="1000 46px sans-serif";ctx.lineWidth=6;ctx.strokeStyle="rgba(163,0,84,.9)";
  ctx.strokeText(`神田大志 vs ${c.name}`,0,0);ctx.fillStyle="#fff";ctx.fillText(`神田大志 vs ${c.name}`,0,0);
  ctx.font="1000 84px sans-serif";
  const tg=ctx.createLinearGradient(0,-70,0,26);tg.addColorStop(0,"#fff7ae");tg.addColorStop(.45,"#ffd166");tg.addColorStop(.85,"#ff2f92");
  ctx.shadowColor="rgba(0,0,0,.75)";ctx.shadowBlur=16;ctx.shadowOffsetY=6;
  ctx.lineWidth=9;ctx.strokeStyle="#5c0030";ctx.strokeText(subOf(c),0,84);
  ctx.fillStyle=tg;ctx.fillText(subOf(c),0,84);ctx.restore();
  // キャッチ
  ctx.textAlign="left";ctx.font="900 31px sans-serif";ctx.fillStyle="#ffb7d9";
  ctx.shadowColor="#000";ctx.shadowBlur=8;ctx.fillText(aiCatch||bg.catch,36,1132);ctx.shadowBlur=0;
  // 煽り帯
  ctx.save();ctx.translate(450,1216);ctx.rotate(-.028);
  const bgd=ctx.createLinearGradient(-470,0,470,0);bgd.addColorStop(0,"#c4003a");bgd.addColorStop(.5,"#ff2f92");bgd.addColorStop(1,"#c4003a");
  ctx.fillStyle=bgd;ctx.fillRect(-470,-27,940,54);
  ctx.fillStyle="#fff";ctx.font="1000 27px sans-serif";ctx.textAlign="center";
  let band=aiBand||bg.band;
  while(ctx.measureText(band).width>872&&band.length>4)band=band.slice(0,-1);
  ctx.fillText(band,0,10);ctx.restore();
  const url=canvas.toDataURL("image/png");const w=window.open(url,"_blank");if(!w){const a=document.createElement("a");a.download=`dvd-jacket-${c.id}.png`;a.href=url;a.click();}
 }catch(_){alert("画像の合成に失敗しました。表示中のジャケットをスクリーンショットしてください。");}
};

async function downloadBack(c,bg){
 const canvas=document.createElement("canvas");canvas.width=900;canvas.height=1260;
 const ctx=canvas.getContext("2d");
 const load=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src;});
 try{
  const g=ctx.createLinearGradient(0,0,0,1260);g.addColorStop(0,"#2a0a1e");g.addColorStop(1,"#120711");
  ctx.fillStyle=g;ctx.fillRect(0,0,900,1260);
  const top=ctx.createLinearGradient(0,0,900,0);top.addColorStop(0,"#ff2f92");top.addColorStop(1,"#7b104f");
  ctx.fillStyle=top;ctx.fillRect(0,0,900,60);
  ctx.fillStyle="#fff";ctx.font="900 27px sans-serif";ctx.textAlign="center";
  ctx.fillText("GRADOL SEX BATTLE ♡ OFFICIAL DVD ― 裏ジャケット",450,40);
  ctx.textAlign="left";ctx.font="1000 52px sans-serif";ctx.fillStyle="#ffd166";
  ctx.fillText(`神田大志 vs ${c.name}`,40,140);
  ctx.font="1000 44px sans-serif";ctx.fillStyle="#ff69b4";ctx.fillText(`「${subOf(c)}」`,40,198);
  ctx.font="800 27px sans-serif";ctx.fillStyle="#ffb7d9";
  ctx.fillText(`${bg.label}。打ち合わせからアフターバトルまで完全収録♡`,40,248);
  ctx.font="1000 30px sans-serif";ctx.fillStyle="#ffd166";ctx.fillText("場面スチル",40,312);
  const caps=[`Chapter2 ${c.move}攻め♡`,"Chapter3 種付けプレス決着♡","特典 お掃除フェラ♡"];
  const stills=(window.JACKET_STILLS&&window.JACKET_STILLS[c.id])||[];
  for(let i=0;i<3&&i<stills.length;i++){
   const im=await load(stills[i]),x=40+i*280;
   ctx.save();ctx.beginPath();ctx.rect(x,332,260,347);ctx.clip();
   ctx.drawImage(im,x,332,260,347);
   const cg=ctx.createLinearGradient(0,590,0,679);cg.addColorStop(0,"rgba(90,0,45,0)");cg.addColorStop(1,"rgba(90,0,45,.94)");
   ctx.fillStyle=cg;ctx.fillRect(x,590,260,89);ctx.restore();
   ctx.strokeStyle="rgba(255,105,180,.7)";ctx.lineWidth=2;ctx.strokeRect(x,332,260,347);
   ctx.fillStyle="#fff";ctx.font="1000 25px sans-serif";ctx.textAlign="center";
   let cap=caps[i];while(ctx.measureText(cap).width>244&&cap.length>4)cap=cap.slice(0,-1);
   ctx.fillText(cap,x+130,660);ctx.textAlign="left";
  }
  ctx.font="1000 30px sans-serif";ctx.fillStyle="#ffd166";ctx.fillText("収録内容",40,752);
  ctx.font="800 27px sans-serif";ctx.fillStyle="#fff";
  ["Chapter1　打ち合わせ（PL会話）","Chapter2　前半戦〜挿入解禁","Chapter3　決着〜アフターバトル","特典映像　試合後インタビュー"].forEach((t,i)=>ctx.fillText(t,56,798+i*42));
  ctx.font="1000 30px sans-serif";ctx.fillStyle="#ffd166";ctx.fillText("対戦データ（架空）",40,1000);
  ctx.font="800 28px sans-serif";ctx.fillStyle="#fff";
  ctx.fillText(`通算成績 ${c.record}　${c.climax}　${c.ejac}`,40,1052);
  ctx.fillText(`${c.points}　得意技 ${c.move}`,40,1100);
  ctx.font="700 22px sans-serif";ctx.fillStyle="#c9a9bd";
  ctx.fillText("※本作品は架空の対戦記録です。",40,1152);
  const band=ctx.createLinearGradient(0,0,900,0);band.addColorStop(0,"#c4003a");band.addColorStop(.5,"#ff2f92");band.addColorStop(1,"#c4003a");
  ctx.fillStyle=band;ctx.fillRect(0,1186,900,54);
  ctx.fillStyle="#fff";ctx.font="1000 27px sans-serif";ctx.textAlign="center";
  ctx.fillText("完全搾り取り♡　HP0でも終わらないアフターバトル収録♡",450,1222);
  const url=canvas.toDataURL("image/png");const w=window.open(url,"_blank");
  if(!w){const a=document.createElement("a");a.download=`dvd-jacket-back-${c.id}.png`;a.href=url;a.click();}
 }catch(_){alert("裏ジャケットの合成に失敗しました。表示中の裏ジャケットをスクリーンショットしてください。");}
}

// --- どすけべ演出：背景連動エフェクト・喘ぎ文字・タップ挑発台詞 ---
function linesOf(c){return[c.line,
 `得意技は${c.move}、覚悟してください♡`,
 "打ち合わせの約束、忘れてませんよね♡",
 "HP0でも終わりませんよ♡",
 "もっと近くで見てください♡",
 "決着後も搾り取ります♡",
 `${c.weak}のが弱点って、バレてます♡`,
 "カメラ、回ってますよ♡"];}
function buildFx(){
 const layer=document.getElementById("fxLayer");if(!layer)return;layer.innerHTML="";
 const bg=bgSel.value;
 const conf={bath:{cls:"steam",n:16},sauna:{cls:"steam",n:12},ring:{cls:"spark",n:18},black:{cls:"spark",n:10}}[bg]||{cls:"spark",n:10};
 for(let i=0;i<conf.n;i++){const el=document.createElement("i");el.className=conf.cls;
  const size=conf.cls==="steam"?46+Math.random()*80:conf.cls==="drop"?5+Math.random()*7:9+Math.random()*16;
  el.style.width=el.style.height=size+"px";
  el.style.left=(Math.random()*94)+"%";
  el.style.top=conf.cls==="steam"?(58+Math.random()*34)+"%":(8+Math.random()*70)+"%";
  el.style.animationDuration=(conf.cls==="steam"?5+Math.random()*5:1.6+Math.random()*2.6)+"s";
  el.style.animationDelay=(-Math.random()*6)+"s";
  layer.appendChild(el);}
 if(bg==="bath"||bg==="sauna"){ // 水滴・汗の光
  for(let i=0;i<14;i++){const el=document.createElement("i");el.className="drop";
   const size=4+Math.random()*7;el.style.width=el.style.height=size+"px";
   el.style.left=(38+Math.random()*58)+"%";el.style.top=(16+Math.random()*30)+"%";
   el.style.animationDuration=(2.4+Math.random()*3)+"s";el.style.animationDelay=(-Math.random()*5)+"s";
   layer.appendChild(el);}}
}
const MOANS=["んっ♡","あっ…♡","はぁ…♡","どびゅるるるっ♡","んんっ♡","あん♡","搾り取ってます♡","HPマイナス♡"];
function spawnMoan(){
 const front=document.getElementById("jacket");
 if(!front||front.classList.contains("hidden")||document.hidden)return;
 const layer=document.getElementById("moanLayer");if(!layer||layer.children.length>4)return;
 const el=document.createElement("span");
 el.textContent=MOANS[Math.floor(Math.random()*MOANS.length)];
 el.style.left=(6+Math.random()*68)+"%";
 el.style.bottom=(30+Math.random()*34)+"%";
 el.style.fontSize=(15+Math.random()*17)+"px";
 layer.appendChild(el);
 setTimeout(()=>el.remove(),3500);
}
setInterval(spawnMoan,2600);
function cycleLine(){
 const c=cur(),lines=linesOf(c);
 lineIdx=(lineIdx+1)%lines.length;
 const b=document.getElementById("bubbleText");
 b.textContent=lines[lineIdx];
 b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop");
 spawnMoan();
}
document.getElementById("bubbleText").addEventListener("click",cycleLine);
document.getElementById("womanImg").addEventListener("click",cycleLine);
buildFx();
