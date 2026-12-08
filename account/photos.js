/* Profile photos for teachers, students and parents. Stored in this browser (localStorage 'bay.photos');
   resized to 320px so they stay small. Real storage comes with the shared database. */
(function(){
const K='bay.photos',key=n=>String(n||'').trim().toLowerCase();
const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}};
const BAYPH=window.BAYPH={get:n=>load()[key(n)]||'',set(n,u){const d=load();if(u)d[key(n)]=u;else delete d[key(n)];try{localStorage.setItem(K,JSON.stringify(d))}catch(e){toast('That photo is too big to keep in this browser. Try a smaller one.')}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const row=(name,role)=>`<div class="phbox"><span class="av ${BAYPH.get(name)?'':'y'}" style="font-size:18px">${ini(name)}</span><div class="grow"><b>${esc(name)}</b><span class="sub">${esc(role)}</span></div>
 <label class="btn sm ghost" for="ph-${key(name).replace(/\W/g,'_')}">${BAYPH.get(name)?'Change photo':'Upload photo'}</label><input type="file" accept="image/*" hidden id="ph-${key(name).replace(/\W/g,'_')}" data-ph="${esc(name)}">${BAYPH.get(name)?`<button class="btn sm ghost" data-a="phDel" data-n="${esc(name)}">Remove</button>`:''}</div>`;
const card=(title,sub,rows)=>`<div class="card"><div class="ch"><div><h3>${title}</h3><span class="sub">${sub}</span></div></div>${rows.join('')}</div>`;
ACT.phDel=d=>{BAYPH.set(d.n,'');render();toast('Photo removed.')};
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset||el.dataset.ph==null||!el.files||!el.files[0])return;const f=el.files[0],name=el.dataset.ph;
 if(!/^image\//.test(f.type)){toast('Please choose an image file.');return}
 const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=320,c=document.createElement('canvas'),m=Math.min(im.width,im.height),sx=(im.width-m)/2,sy=(im.height-m)/2;c.width=c.height=s;c.getContext('2d').drawImage(im,sx,sy,m,m,0,0,s,s);BAYPH.set(name,c.toDataURL('image/jpeg',.82));render();toast('Photo saved for '+name+'.')};im.onerror=()=>toast('Could not read that image.');im.src=r.result};r.readAsDataURL(f)});
const wrap=(obj,k,fn)=>{const o=obj[k];if(!o)return;obj[k]=function(){const v=o.apply(this,arguments);try{const x=fn(v);if(x)v.body=(v.body||'')+x}catch(e){console.warn('photos',e)}return v}};
/* parent: own photo and each child */
wrap(P,'acct',()=>{const par=document.querySelector('.card h3')&&null;const kids=(S.kids||[]).map(k=>row(k.full||k.name,'Student'));return card('Profile photos','Add a photo of you and of each swimmer. Only the BAY team can see these.',[row('Claire Mitchell','Parent or carer'),...kids])});
/* teacher: own profile */
wrap(T,'profile',()=>card('Profile photo','Shown on your registers and profile.',[row(ME(),'Teacher')]));
/* admin: customer (parent and children) */
wrap(A,'cust',()=>{if(!S.cust)return '';const c=S.customers.find(x=>x.id===S.cust);if(!c)return '';const sn=c.name.split(' ').slice(-1)[0];return card('Photos','Parent and swimmers on this account.',[row(c.name,'Parent or carer'),...String(c.sw||'').split(',').map(s=>s.trim()).filter(Boolean).map(s=>row(s+' '+sn,'Student'))])});
/* admin: teacher profile */
wrap(A,'people',()=>{const FF=window.__F,p=FF&&FF.pp&&FF.ppl.find(x=>x.n===FF.pp);return p?card('Profile photo','Shown on registers, the timetable and the rota.',[row(p.n,p.role||'Teacher')]):''});
/* students listed on a class or register use initials() so photos appear there automatically */
render();
})();
