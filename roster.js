"use strict";
const ROSTER=[
{id:"wacchi",name:"わちみなみ",catch:"Hカップの爆乳パイズリが武器の新星。大志との因縁は深く、決着後も搾り取りをやめない。",move:"爆乳パイズリ",weak:"耳元での煽り",record:"5勝4敗1分",compat:"★★★★★",img:"https://contents.magazinesummit.jp/_wp/wp-content/uploads/2018/06/0612watiminami.jpg"},
{id:"aizawa",name:"相澤仁美",catch:"Iカップの軟乳と経験が武器のボス。同じ攻めを繰り返すと読まれて反撃が強くなる。",move:"顔面パイズリ",weak:"意表を突く攻め",record:"7勝5敗2分",compat:"★★★★☆",img:"https://idle-girl.com/wp-content/uploads/2018/11/aizawa_hitomi_g005.jpg"},
{id:"harumi",name:"根本はるみ",catch:"伝説級の圧と密着。ホールドで動きを封じ、全身で搾り取る。",move:"爆乳ホールド",weak:"じっくりした前戯",record:"8勝3敗1分",compat:"★★★★★",img:"https://oppai.blog/wp-content/uploads/2025/12/20210814182222a23.jpg"},
{id:"ogura",name:"小倉優香",catch:"しなやかな身体と勝負強さで大志を翻弄する実力派。",move:"密着グラインド",weak:"乳首責め",record:"4勝4敗0分",compat:"★★★★☆"},
{id:"misato",name:"深川美怜",catch:"柔らかな雰囲気から一転、攻めに回ると止まらない。",move:"高速手コキ",weak:"ディープキス",record:"3勝5敗1分",compat:"★★★☆☆"},
{id:"riho",name:"吉岡里帆",catch:"清楚な笑顔の裏に勝負への執着を隠す人気選手。",move:"バキュームフェラ",weak:"耳元で囁く煽り",record:"4勝3敗2分",compat:"★★★★☆",img:"https://intervaluesb.com/y/yosiokariho225.jpg"},
{id:"yui",name:"夏来唯",catch:"過激な撮影でも名を馳せる大胆さで、序盤から主導権を奪いに来る。",move:"騎乗位ピストン",weak:"種付けプレス",record:"5勝5敗0分",compat:"★★★★☆",img:"https://intervaluese.com/n/natukiyui163.jpg"},
{id:"reina",name:"加藤玲菜",catch:"大志への憧れを隠さず、パイズリで搾り取ることに執着する。",move:"精液まみれパイズリ",weak:"褒め言葉",record:"2勝4敗1分",compat:"★★★★★",img:"https://intervaluesj.com/k/kato_rena1.jpg"},
{id:"rika",name:"泉里香",catch:"完成された美しさと余裕の煽りで、大志のプライドを刺激する。",move:"密着キス攻め",weak:"不意の抱擁",record:"6勝4敗0分",compat:"★★★★☆",img:"https://intervaluesb.com/i/izumirika34.jpg"},
{id:"ina",name:"榎原依那",catch:"若さと勢いで押し切る新世代。無観客の場所で本領を発揮する。",move:"杭打ちピストン",weak:"スローな攻め",record:"3勝3敗1分",compat:"★★★☆☆",img:"https://intervalues6.com/e/enoharaina162.jpg"},
{id:"megumi",name:"MEGUMI",catch:"大人気グラドルとしての貫禄で、パワーパイズリを叩き込む。",move:"パワーパイズリ",weak:"69バトル",record:"6勝3敗1分",compat:"★★★★☆",img:"https://intervaluesh.com/m/megumi24.jpg"},
{id:"tomaru",name:"都丸紗也華",catch:"撮影衣装のまま駆けつけるような勢いで、深夜の本気勝負に挑む。",move:"爆乳揉み見せつけ",weak:"対面座位",record:"4勝6敗0分",compat:"★★★☆☆",img:"https://intervaluesb.com/t/tomarusayaka647.jpg"}
];
const grid=document.getElementById("grid"),search=document.getElementById("search");
function render(){
 const q=search.value.trim();
 grid.innerHTML="";
 ROSTER.filter(c=>!q||(c.name+c.move+c.catch).includes(q)).forEach((c,i)=>{
  const el=document.createElement("article");el.className="card";
  el.innerHTML=`<img src="${c.img||`./${c.id}.png`}" alt="${c.name}" onerror="this.onerror=null;this.src='./${c.id}.png'">
  <div class="body"><div class="rank">RANK ${i+1}</div><div class="name">${c.name}</div><p class="catch">${c.catch}</p>
  <div class="stats"><div>大志との通算<b>${c.record}</b></div><div>相性<b>${c.compat}</b></div>
  <div>得意技<b>${c.move}</b></div><div>弱点<b>${c.weak}</b></div></div>
  <div class="links"><a href="./meeting-chat.html">打ち合わせ</a><a class="sub" href="./sex-battle.html">バトル</a><a class="sub" href="./twitter-timeline.html">公式X記事</a></div></div>`;
  grid.appendChild(el);
 });
}
search.oninput=render;render();
