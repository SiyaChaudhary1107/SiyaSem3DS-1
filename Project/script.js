const CATS=['Electronics','ID / Cards','Books & Notes','Bags & Wallets','Bottles & Lunch','Keys','Clothing','Other'];
const $=s=>document.querySelector(s);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const today=new Date().toISOString().slice(0,10);
let items=load('lf_items',null)||[
 {id:1,type:'found',title:'Blue steel water bottle',cat:'Bottles & Lunch',place:'Library, ground floor',date:today,desc:'Found near the reading hall, has a dent on the base.',img:'',question:'What sticker is on the lid?',owner:{name:'Rohan',email:'rohan@abes.ac.in'},status:'open',claims:[]},
 {id:2,type:'lost',title:'Black HP laptop charger',cat:'Electronics',place:'Block B, Room 204',date:today,desc:'65W charger with a white tape mark on the cable.',img:'',question:'',owner:{name:'Anika',email:'anika@abes.ac.in'},status:'open',claims:[]},
 {id:3,type:'found',title:'College ID card',cat:'ID / Cards',place:'Canteen',date:today,desc:'ID card found on a table. Please describe the photo to claim.',img:'',question:'Which branch is printed on it?',owner:{name:'Dev',email:'dev@abes.ac.in'},status:'returned',claims:[]}];
let user=load('lf_user',null),type='all';
const persist=()=>save('lf_items',items);

function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500)}
function show(v){
 document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!==v);
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===v));
 if(v==='mine'&&!user){authThen=()=>show('mine');$('#authDlg').showModal();return show('browse')}
 if(v==='post'&&!user){authThen=()=>show('post');$('#authDlg').showModal();return show('browse')}
 render();window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const v=e.target.closest('[data-view]');if(v){e.preventDefault();show(v.dataset.view)}
 if(e.target.matches('[data-close]'))e.target.closest('dialog').close();
});

function card(i){
 return `<button class="tag ${i.type}" data-id="${i.id}"><span class="hole"></span>
 <div class="thumb">${i.img?`<img src="${i.img}" alt="">`:esc(i.cat)}</div>
 <div class="in"><div class="kind">${i.type==='lost'?'Lost':'Found'}</div><h3>${esc(i.title)}</h3>
 <div class="meta">${esc(i.place)} · ${esc(i.date)}</div>
 ${i.status==='returned'?'<span class="badge">Returned to owner</span>':i.claims.length&&user&&i.owner.email===user.email?`<span class="badge">${i.claims.length} claim(s) to review</span>`:''}</div></button>`;
}
function render(){
 const q=$('#q').value.toLowerCase(),c=$('#catF').value,s=$('#statF').value;
 const list=items.filter(i=>(type==='all'||i.type===type)&&(c==='all'||i.cat===c)&&(s==='all'||i.status===s)&&
  (`${i.title} ${i.place} ${i.desc} ${i.cat}`).toLowerCase().includes(q)).sort((a,b)=>b.id-a.id);
 $('#grid').innerHTML=list.map(card).join('')||'<div class="empty">No items match your search. Try fewer words, or post the item yourself.</div>';
 $('#stats').innerHTML=`<span><b>${items.filter(i=>i.type==='lost'&&i.status==='open').length}</b>lost, still open</span><span><b>${items.filter(i=>i.type==='found'&&i.status==='open').length}</b>found, waiting</span><span><b>${items.filter(i=>i.status==='returned').length}</b>returned</span>`;
 const mine=user?items.filter(i=>i.owner.email===user.email):[];
 $('#mineGrid').innerHTML=mine.map(card).join('')||'<div class="empty">You have not posted anything yet.</div>';
 $('#userBtn').textContent=user?`${user.name} (sign out)`:'Sign in';
}
function open(id){
 const i=items.find(x=>x.id==id),mine=user&&i.owner.email===user.email;
 let h=`<h3>${esc(i.title)}</h3><div class="kind" style="color:var(--${i.type})">${i.type==='lost'?'Lost':'Found'} · ${esc(i.cat)}</div>
 ${i.img?`<img class="big" src="${i.img}" alt="">`:''}<p>${esc(i.desc)}</p><p class="meta">Where: ${esc(i.place)}<br>Date: ${esc(i.date)}<br>Posted by: ${esc(i.owner.name)}</p>`;
 if(i.status==='returned')h+='<p><span class="badge">Returned to owner</span></p>';
 else if(mine){
  h+=i.claims.length?'<h3 style="margin-top:14px">Claims</h3>'+i.claims.map((c,k)=>`<div class="claim"><b>${esc(c.name)}</b> (${esc(c.contact)})<br>${esc(c.answer)}</div>`).join('')+'<button class="primary" id="ret">Mark as returned</button>':'<p class="muted">No claims yet.</p>';
 }else h+=`<form id="claimForm" class="form" style="margin-top:14px"><h3>${i.type==='found'?'This is mine':'I found this'}</h3>
  ${i.type==='found'&&i.question?`<label>${esc(i.question)}<input name="answer" required></label>`:`<label>${i.type==='found'?'Describe the item':'Where is it now?'}<input name="answer" required></label>`}
  <label>Your phone or email<input name="contact" required></label><button class="primary">${i.type==='found'?'Send claim':'Tell the owner'}</button></form>`;
 h+='<div class="row" style="margin-top:12px"><button class="ghost" data-close>Close</button></div>';
 $('#itemBody').innerHTML=h;$('#itemDlg').showModal();
 const f=$('#claimForm');
 if(f)f.onsubmit=e=>{e.preventDefault();if(!user){$('#itemDlg').close();authThen=()=>open(id);return $('#authDlg').showModal()}
  i.claims.push({name:user.name,contact:f.contact.value,answer:f.answer.value});persist();$('#itemDlg').close();render();toast('Sent. The poster will review your claim.')};
 if($('#ret'))$('#ret').onclick=()=>{i.status='returned';persist();$('#itemDlg').close();render();toast('Marked as returned')};
}
let authThen=null;
$('#grid').onclick=$('#mineGrid').onclick=e=>{const t=e.target.closest('.tag');if(t)open(t.dataset.id)};
$('#authForm').onsubmit=e=>{user={name:e.target.name.value,email:e.target.email.value.toLowerCase()};save('lf_user',user);$('#authDlg').close();render();toast('Signed in');if(authThen){const f=authThen;authThen=null;f()}};
$('#userBtn').onclick=()=>{if(user){user=null;localStorage.removeItem('lf_user');show('browse');toast('Signed out')}else $('#authDlg').showModal()};
$('#q').oninput=$('#catF').onchange=$('#statF').onchange=render;
$('#typeChips').onclick=e=>{const b=e.target.closest('button');if(!b)return;type=b.dataset.t;document.querySelectorAll('#typeChips button').forEach(x=>x.classList.toggle('on',x===b));render()};
$('#catF').innerHTML='<option value="all">All categories</option>'+CATS.map(c=>`<option>${c}</option>`).join('');
$('#catP').innerHTML=CATS.map(c=>`<option>${c}</option>`).join('');
document.querySelectorAll('input[name=type]').forEach(r=>r.onchange=()=>$('#qWrap').hidden=r.value!=='found'||!r.checked);
$('#postForm').date.value=today;$('#postForm').date.max=today;
function shrink(file){return new Promise(res=>{if(!file)return res('');const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,500/im.width),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.7))};im.src=r.result};r.readAsDataURL(file)})}
$('#postForm').onsubmit=async e=>{e.preventDefault();const f=e.target;
 items.push({id:Date.now(),type:f.type.value,title:f.title.value.trim(),cat:f.cat.value,place:f.place.value.trim(),date:f.date.value,desc:f.desc.value.trim(),img:await shrink(f.img.files[0]),question:f.type.value==='found'?f.question.value.trim():'',owner:user,status:'open',claims:[]});
 try{persist()}catch{items.pop();return toast('Photo too large. Try a smaller one.')}
 f.reset();f.date.value=today;$('#qWrap').hidden=true;show('browse');toast('Item posted')};
show('browse');
