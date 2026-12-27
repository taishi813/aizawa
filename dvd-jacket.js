document.getElementById("taishiImg").src=window.TAISHI_IMG;
"use strict";
const CHARS=[
{id:"wacchi",name:"わちみなみ",img:"https://contents.magazinesummit.jp/_wp/wp-content/uploads/2018/06/0612watiminami.jpg",sub:"爆乳新星バトル"},
{id:"aizawa",name:"相澤仁美",img:"https://idle-girl.com/wp-content/uploads/2018/11/aizawa_hitomi_g005.jpg",sub:"軟乳女王決戦"},
{id:"harumi",name:"根本はるみ",img:"https://oppai.blog/wp-content/uploads/2025/12/20210814182222a23.jpg",sub:"爆乳爆根完全ドキュメント"},
{id:"riho",name:"吉岡里帆",img:"https://intervaluesb.com/y/yosiokariho225.jpg",sub:"清楚系最終決戦"},
{id:"yui",name:"夏来唯",img:"https://intervaluese.com/n/natukiyui163.jpg",sub:"過激派参戦"},
{id:"reina",name:"加藤玲菜",img:"https://intervaluesj.com/k/kato_rena1.jpg",sub:"憧れのパイズリ決戦"},
{id:"rika",name:"泉里香",img:"https://intervaluesb.com/i/izumirika34.jpg",sub:"女王の密着攻め"},
{id:"ina",name:"榎原依那",img:"https://intervalues6.com/e/enoharaina162.jpg",sub:"新世代・無観客決戦"},
{id:"megumi",name:"MEGUMI",img:"https://intervaluesh.com/m/megumi24.jpg",sub:"パワーパイズリ編"},
{id:"tomaru",name:"都丸紗也華",img:"https://intervaluesb.com/t/tomarusayaka647.jpg",sub:"深夜の本気バトル"}];
const sel=document.getElementById("charSelect"),title=document.getElementById("titleInput"),bgSel=document.getElementById("bgSelect");
CHARS.forEach(c=>{const o=document.createElement("option");o.value=c.id;o.textContent=c.name;sel.appendChild(o);});
function make(){
 const c=CHARS.find(x=>x.id===sel.value);
 const img=document.getElementById("womanImg");img.src=(window.WOMAN_CUTOUTS&&window.WOMAN_CUTOUTS[c.id])||c.img;img.onerror=()=>{img.onerror=null;img.src=`./${c.id}.png`;};
 const jacket=document.getElementById("jacket");jacket.className="jacket bg-"+bgSel.value;
 jacket.style.backgroundImage=(window.JACKET_BGS&&window.JACKET_BGS[bgSel.value])?`url(${window.JACKET_BGS[bgSel.value]})`:"";
 document.getElementById("matchTitle").textContent=`神田大志 vs ${c.name}`;
 document.getElementById("subTitle").textContent=title.value.trim()||c.sub;
 const d=new Date(Date.now()+14*864e5);
 document.getElementById("releaseDate").textContent=`${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()} 発売予定`;
}
document.getElementById("makeBtn").onclick=make;sel.onchange=make;bgSel.onchange=make;make();

document.getElementById("downloadBtn").onclick=async()=>{
 const c=CHARS.find(x=>x.id===sel.value);
 const canvas=document.createElement("canvas");canvas.width=900;canvas.height=1260;
 const ctx=canvas.getContext("2d");
 const bgs={black:["#000","#000"],ring:["#a51c6b","#0d0410"],bath:["#14606e","#0a2e3d"],sauna:["#8a5524","#3a2110"]};
 const load=src=>new Promise((res,rej)=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>res(i);i.onerror=rej;i.src=src;});
 try{
  if(window.JACKET_BGS&&window.JACKET_BGS[bgSel.value]){
   const bg=await load(window.JACKET_BGS[bgSel.value]);
   const sc=Math.max(900/bg.width,1260/bg.height),bw=bg.width*sc,bh=bg.height*sc;
   ctx.drawImage(bg,(900-bw)/2,(1260-bh)/2,bw,bh);
   ctx.fillStyle="rgba(0,0,0,.38)";ctx.fillRect(0,0,900,1260);
  }else{ctx.fillStyle="#000";ctx.fillRect(0,0,900,1260);}
  const woman=await load(window.WOMAN_CUTOUTS[c.id]);
  const wh=860,ww=wh*woman.width/woman.height;ctx.drawImage(woman,880-ww,1020-wh,ww,wh);
  const taishi=await load(window.TAISHI_IMG);
  ctx.shadowColor="rgba(0,0,0,.65)";ctx.shadowBlur=36;ctx.shadowOffsetX=22;
  const th=860,tw=th*taishi.width/taishi.height;ctx.drawImage(taishi,20,1020-th,tw,th);
  ctx.shadowBlur=0;ctx.shadowOffsetX=0;
  ctx.fillStyle="#ff2f92";ctx.fillRect(0,0,900,64);
  ctx.fillStyle="#fff";ctx.font="900 30px sans-serif";ctx.textAlign="center";
  ctx.fillText("GRADOL SEX BATTLE ♡ OFFICIAL DVD",450,42);
  ctx.textAlign="left";ctx.font="900 44px sans-serif";
  ctx.fillText(`神田大志 vs ${c.name}`,36,1080);
  ctx.fillStyle="#ffd166";ctx.font="1000 72px sans-serif";
  ctx.fillText(title.value.trim()||c.sub,36,1160);
  const url=canvas.toDataURL("image/png");const w=window.open(url,"_blank");if(!w){const a=document.createElement("a");a.download=`dvd-jacket-${c.id}.png`;a.href=url;a.click();}
 }catch(_){alert("画像の合成に失敗しました。表示中のジャケットをスクリーンショットしてください。");}
};
