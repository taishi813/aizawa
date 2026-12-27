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
const sel=document.getElementById("charSelect"),title=document.getElementById("titleInput");
CHARS.forEach(c=>{const o=document.createElement("option");o.value=c.id;o.textContent=c.name;sel.appendChild(o);});
function make(){
 const c=CHARS.find(x=>x.id===sel.value);
 const img=document.getElementById("womanImg");img.src=c.img;img.onerror=()=>{img.onerror=null;img.src=`./${c.id}.png`;};
 document.getElementById("matchTitle").textContent=`神田大志 vs ${c.name}`;
 document.getElementById("subTitle").textContent=title.value.trim()||c.sub;
 const d=new Date(Date.now()+14*864e5);
 document.getElementById("releaseDate").textContent=`${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()} 発売予定`;
}
document.getElementById("makeBtn").onclick=make;sel.onchange=make;make();
