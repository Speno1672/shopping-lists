{
const NS='http://www.w3.org/2000/svg';
const IC={
star:['M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245'],
trash:['M4 7l16 0','M10 11l0 6','M14 11l0 6','M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12','M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3'],
plus:['M12 5l0 14','M5 12l14 0'],
back:['M5 12l14 0','M5 12l6 6','M5 12l6 -6'],
check:['M5 12l5 5l10 -10'],
done:['M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0','M9 12l2 2l4 -4'],
store:['M3 21l18 0','M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4','M5 21l0 -10.15','M19 21l0 -10.15','M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4'],
cart:['M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0','M15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0','M17 17h-11v-14h-2','M6 5l14 1l-1 7h-13'],
basket:['M10 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0','M5.001 8h13.999a2 2 0 0 1 1.977 2.304l-1.255 7.152a3 3 0 0 1 -2.966 2.544h-9.512a3 3 0 0 1 -2.965 -2.544l-1.255 -7.152a2 2 0 0 1 1.977 -2.304','M17 10l-2 -6','M7 10l2 -6'],
party:['M4 5h2','M5 4v2','M11.5 4l-.5 2','M18 5h2','M19 4v2','M15 9l-1 1','M18 13l2 -.5','M18 19h2','M19 18v2','M14 16.518l-6.518 -6.518l-4.39 9.58a1 1 0 0 0 1.329 1.329l9.579 -4.39'],
info:['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0','M12 9h.01','M11 12h1v4h1'],
cloud:['M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878'],
phone:['M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14','M11 4h2','M12 17v.01']
};
const COL={coral:['#993C1D','#D85A30'],blue:['#185FA5','#378ADD'],green:['#3B6D11','#639922'],pink:['#993556','#D4537E'],teal:['#0F6E56','#1D9E75'],purple:['#534AB7','#7F77DD'],red:['#A32D2D','#E24B4A'],amber:['#854F0B','#BA7517']};
const NEWCOL=['pink','teal','purple','red','amber','coral','blue','green'];
const KEY='mums-shopping-lists-v1';
const APP=document.getElementById('app');

function defaults(){return{v:1,shops:[{id:'farmfoods',name:'Farmfoods',h:'coral',items:[]},{id:'aldi',name:'Aldi',h:'blue',items:[]},{id:'asda',name:'Asda',h:'green',items:[]}],rem:[]}}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function clean(d){
  if(!d||!Array.isArray(d.shops)||!Array.isArray(d.rem))return null;
  const shops=d.shops.filter(s=>s&&typeof s.name==='string').map(s=>({id:String(s.id||uid()),name:s.name,h:COL[s.h]?s.h:'purple',items:(Array.isArray(s.items)?s.items:[]).filter(x=>x&&typeof x.t==='string').map(x=>({id:String(x.id||uid()),t:x.t,c:!!x.c}))}));
  return{v:1,shops,rem:d.rem.filter(x=>typeof x==='string')};
}
let localOK=true,D=null,hasData=false;
try{const raw=localStorage.getItem(KEY);D=raw?clean(JSON.parse(raw)):null;if(D)hasData=true}catch(e){localOK=false}
if(!D)D=defaults();

const V={view:'menu',sheet:null,cur:null,del:null,remFrom:'menu',toast:'',menuToast:'',enter:true,pop:null,store:localOK?'local':'none',saveErr:false};

function el(t,cls,txt){const e=document.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function css(e,s){e.style.cssText=s;return e}
function ic(n){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','i');s.setAttribute('aria-hidden','true');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','2');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');(IC[n]||[]).forEach(d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);s.appendChild(p)});return s}
function ib(n,label,fn,cls){const b=el('button','ib'+(cls?' '+cls:''));b.type='button';b.setAttribute('aria-label',label);b.appendChild(ic(n));b.addEventListener('click',e=>{e.stopPropagation();fn()});return b}
function dot(size,bg,pos){return css(el('div','dot'),'width:'+size+'px;height:'+size+'px;background:'+bg+';'+pos)}
function band(bg,fg,mid){const b=css(el('header','band'),'background:'+bg+';color:'+fg);b.append(dot(180,mid,'top:-70px;right:-60px'),dot(80,'rgba(255,255,255,.14)','bottom:-30px;right:100px'),dot(28,'rgba(255,255,255,.18)','top:90px;right:150px'));const inner=el('div','in');b.appendChild(inner);APP.appendChild(b);return inner}
function shop(id){return D.shops.find(s=>s.id===id)}
function plural(n,a,b){return n+' '+(n===1?a:b)}

function saveLocal(){if(!localOK)return;try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
let cloudRef=null,writing=false,again=false,pt=null;
function save(){hasData=true;saveLocal();if(cloudRef){clearTimeout(pt);pt=setTimeout(push,400)}}
async function push(){
  if(!cloudRef)return;
  if(writing){again=true;return}
  writing=true;
  try{await cloudRef.set(JSON.parse(JSON.stringify(D)));if(V.saveErr){V.saveErr=false;V.store='cloud';if(V.view==='menu'&&!V.sheet)render()}}
  catch(e){if(!V.saveErr){V.saveErr=true;V.store=localOK?'local':'none';if(V.view==='menu'&&!V.sheet)render()}}
  writing=false;
  if(again){again=false;push()}
}
async function connect(){
  const c=window.claude;if(!c||typeof c.use!=='function')return;
  let db,user,id;
  try{[db,user]=await Promise.all([c.use('db'),c.use('user')])}catch(e){return}
  if(!db||!user)return;
  try{id=await user.id()}catch(e){return}
  if(!id)return;
  const ref=db.doc('data/users/'+id+'/app');
  const timer=setTimeout(()=>{},10000);
  try{
    ref.onSnapshot(snap=>{
      clearTimeout(timer);
      const cached=!!(snap.metadata&&snap.metadata.fromCache);
      if(snap.exists){
        const nd=clean(JSON.parse(JSON.stringify(snap.data())));
        if(nd&&JSON.stringify(nd)!==JSON.stringify(D)){D=nd;if(V.cur&&!shop(V.cur)){V.view='menu';V.sheet=null}saveLocal();render()}
      }
      if(!cached&&!cloudRef){cloudRef=ref;V.store='cloud';if(!snap.exists&&hasData)push();render()}
    },()=>clearTimeout(timer));
  }catch(e){clearTimeout(timer)}
}

function nav(v){V.view=v;V.sheet=null;V.enter=true;render();window.scrollTo(0,0)}
function openRem(){V.remFrom=V.view==='list'?'list':'menu';V.toast='';V.menuToast='';nav('rem')}
function openSheet(s){V.sheet=s;render();if(s==='addshop')setTimeout(()=>{const f=document.getElementById('shopname');if(f)f.focus()},60)}
function closeSheet(){V.sheet=null;render()}

function render(){
  const a=document.activeElement;
  const keep=a&&a.tagName==='INPUT'&&a.id?{id:a.id,v:a.value,s:a.selectionStart,e:a.selectionEnd}:null;
  const enter=V.enter;V.enter=false;
  APP.textContent='';
  if(V.view==='list'&&shop(V.cur))list(enter);else if(V.view==='rem')rem();else{V.view='menu';menu(enter)}
  document.querySelectorAll('.ov').forEach(o=>o.remove());
  if(V.sheet==='addshop')document.body.appendChild(addSheet());
  else if(V.sheet==='delshop'&&shop(V.del))document.body.appendChild(delSheet());
  else if(V.sheet==='finish'&&shop(V.cur))document.body.appendChild(finSheet());
  else V.sheet=null;
  document.body.style.overflow=V.sheet?'hidden':'';
  V.pop=null;
  if(keep){const n=document.getElementById(keep.id);if(n){n.value=keep.v;n.focus();try{n.setSelectionRange(keep.s,keep.e)}catch(e){}}}
}

function starPill(bg,fg){const p=css(el('button','pill'),'background:'+bg+';color:'+fg);p.type='button';p.append(ic('star'),document.createTextNode('Important food'));p.addEventListener('click',openRem);return p}

function menu(enter){
  const h=band('var(--pur)','#fff','var(--pur2)');
  const top=css(el('div'),'display:flex;align-items:flex-start;justify-content:space-between;gap:10px');
  const tl=el('div');tl.appendChild(css(el('div',null,'Hello'),'font-size:16px'));tl.appendChild(css(el('h1','fr','Your shopping'),'margin:0;font-size:34px;line-height:1.08'));
  top.append(tl,starPill('rgba(255,255,255,.2)','#fff'));h.appendChild(top);
  const todo=D.shops.reduce((n,s)=>n+s.items.filter(i=>!i.c).length,0);
  const st=css(el('div'),'display:flex;gap:8px;margin-top:16px;flex-wrap:wrap');
  [['cart',todo?plural(todo,'thing','things')+' to get':'Nothing to get'],['store',plural(D.shops.length,'shop','shops')]].forEach(([n,t])=>{const c=css(el('span'),'display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.18);border-radius:999px;padding:6px 13px;font-size:15px');c.append(ic(n),el('span',null,t));st.appendChild(c)});
  h.appendChild(st);

  const body=el('section','body');
  const card=css(el('div',enter?'rise':''),'position:relative;overflow:hidden;background:var(--yel);color:var(--yelink);border-radius:24px;padding:16px 18px');
  card.appendChild(dot(110,'var(--yel2)','top:-44px;right:-34px'));
  const ci=css(el('div'),'position:relative');
  const hd=css(el('div'),'display:flex;align-items:center;gap:8px;font-size:22px');
  hd.append(ic('star'),css(el('span','fr','Don\u2019t forget'),'flex:1;font-size:20px'));
  const eb=css(el('button',null,'Edit'),'background:rgba(255,255,255,.6);color:var(--yelink);font-size:15px;font-weight:600;padding:0 16px;height:36px;border-radius:999px');eb.type='button';eb.addEventListener('click',openRem);hd.appendChild(eb);ci.appendChild(hd);
  const chips=css(el('div'),'display:flex;flex-wrap:wrap;gap:7px;margin-top:10px');
  if(D.rem.length)D.rem.forEach(x=>chips.appendChild(css(el('span',null,x),'background:rgba(255,255,255,.65);border-radius:999px;padding:5px 13px;font-size:15px;font-weight:600')));
  else chips.appendChild(css(el('span',null,'Add food you don\u2019t want to forget, like milk or bread.'),'font-size:15px'));
  ci.appendChild(chips);card.appendChild(ci);body.appendChild(card);

  body.appendChild(el('div','lbl','Your shops'));
  const grid=el('div','grid');
  D.shops.forEach((s,i)=>grid.appendChild(tile(s,i,enter)));
  const add=el('button','addt'+(enter?' rise':''));add.type='button';if(enter)add.style.animationDelay=(D.shops.length*70)+'ms';
  add.append(css(el('span'),'width:50px;height:50px;border-radius:16px;background:var(--pur);color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px'),el('span',null,'Add shop'));
  add.firstChild.appendChild(ic('plus'));
  add.addEventListener('click',()=>{V.menuToast='';openSheet('addshop')});
  grid.appendChild(add);body.appendChild(grid);

  if(V.menuToast){const t=css(el('div','note rise'),'background:var(--soft);color:var(--muted)');t.append(css(ic('trash'),'font-size:20px'),el('span',null,V.menuToast));body.appendChild(t)}

  const sl=el('div','status');
  const msg={cloud:['cloud','Saved to your Claude account, so it\u2019s on all your devices'],local:['phone','Saved on this device'],none:['info','This browser can\u2019t save your lists, so they\u2019ll go when you close it']}[V.store];
  const si=css(el('span'),'display:flex;align-items:center;gap:6px;font-size:14px');si.append(css(ic(msg[0]),'font-size:18px'),el('span',null,msg[1]));sl.appendChild(si);
  sl.appendChild(document.createElement('claude-share'));
  body.appendChild(sl);
  APP.appendChild(body);
}

function tile(s,i,enter){
  const c=COL[s.h];
  const t=css(el('div','tile'+(enter?' rise':'')),'background:'+c[0]);if(enter)t.style.animationDelay=(i*70)+'ms';
  t.tabIndex=0;t.setAttribute('role','button');t.setAttribute('aria-label','Open '+s.name);
  t.append(dot(120,c[1],'top:-44px;right:-44px'),dot(44,'rgba(255,255,255,.14)','bottom:-14px;left:-12px'));
  const ci=css(el('div'),'position:relative;display:flex;flex-direction:column;flex:1');
  ci.appendChild(css(el('div','fr',s.name.trim().charAt(0).toUpperCase()||'?'),'width:48px;height:48px;border-radius:16px;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;font-size:24px'));
  ci.appendChild(css(el('div','fr',s.name),'font-size:21px;line-height:1.2;margin-top:auto;padding-top:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'));
  const n=s.items.length,left=s.items.filter(x=>!x.c).length;
  ci.appendChild(css(el('div',null,n?(left?left+' to get':'All got'):'Empty list'),'font-size:14px;margin:2px 0 9px'));
  const tr=css(el('div'),'height:7px;border-radius:4px;background:rgba(255,255,255,.25);overflow:hidden');
  tr.appendChild(css(el('div'),'height:100%;border-radius:4px;background:#fff;width:'+(n?Math.round((n-left)/n*100):0)+'%'));
  ci.appendChild(tr);t.appendChild(ci);
  const del=ib('trash','Delete '+s.name,()=>{V.del=s.id;V.menuToast='';openSheet('delshop')});
  css(del,'position:absolute;top:4px;right:2px;color:#fff;font-size:20px;z-index:2');t.appendChild(del);
  const open=()=>{V.cur=s.id;V.toast='';V.menuToast='';nav('list')};
  t.addEventListener('click',open);t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
  return t;
}

function ring(pct,anim){
  const w=css(el('div'),'position:relative;width:72px;height:72px;flex-shrink:0');
  const off=(150.8*(1-pct/100)).toFixed(1);
  w.innerHTML='<svg width="72" height="72" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="7"/><circle class="'+(anim?'ringin':'')+'" cx="32" cy="32" r="24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="150.8" stroke-dashoffset="'+off+'" transform="rotate(-90 32 32)"/></svg>';
  w.appendChild(css(el('span',null,pct+'%'),'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600'));
  return w;
}

function list(enter){
  const s=shop(V.cur),c=COL[s.h],n=s.items.length,todo=s.items.filter(i=>!i.c),got=s.items.filter(i=>i.c);
  const h=band(c[0],'#fff',c[1]);
  const top=css(el('div'),'display:flex;align-items:center;justify-content:space-between;margin:-6px -10px 0');
  top.append(ib('back','Back to shops',()=>{V.toast='';nav('menu')}),starPill('rgba(255,255,255,.2)','#fff'));h.appendChild(top);
  const r1=css(el('div'),'display:flex;align-items:center;gap:12px;margin-top:8px');
  const tl=el('div');tl.style.flex='1';
  tl.appendChild(css(el('h1','fr',s.name),'margin:0;font-size:36px;line-height:1.08;overflow-wrap:anywhere'));
  tl.appendChild(css(el('p',null,n?(got.length+' of '+n+' in the trolley'):'Nothing on the list yet'),'margin:5px 0 0;font-size:16px'));
  r1.appendChild(tl);if(n)r1.appendChild(ring(Math.round(got.length/n*100),enter));h.appendChild(r1);

  const body=el('section','body');
  const f=el('form');css(f,'display:flex;gap:10px');
  const inp=el('input','fld');inp.id='additem';inp.placeholder='Add an item';inp.setAttribute('aria-label','Add an item to '+s.name);inp.autocomplete='off';inp.enterKeyHint='done';
  const pb=css(el('button','rnd'),'background:'+c[0]+';color:#fff');pb.type='submit';pb.setAttribute('aria-label','Add item');pb.appendChild(ic('plus'));
  const er=el('p','err');er.hidden=true;
  inp.addEventListener('input',()=>{er.hidden=true});
  f.addEventListener('submit',e=>{e.preventDefault();const v=inp.value.trim();if(!v){er.textContent='Type an item first';er.hidden=false;inp.focus();return}s.items.push({id:uid(),t:v,c:false});inp.value='';V.toast='';save();render();const x=document.getElementById('additem');if(x)x.focus()});
  f.append(inp,pb);body.append(f,er);

  if(!n){const e=css(el('div'),'text-align:center;padding:2.5rem 1rem 1rem');const b=css(el('div'),'width:84px;height:84px;border-radius:28px;background:'+c[0]+';color:#fff;display:flex;align-items:center;justify-content:center;font-size:40px;margin:0 auto');b.appendChild(ic('basket'));e.append(b,css(el('p','fr','Your list is empty'),'margin:16px 0 4px;font-size:21px'),css(el('p',null,'Add the first item above.'),'margin:0;color:var(--muted)'));body.appendChild(e)}
  if(todo.length){body.appendChild(el('div','lbl','To get \u00b7 '+todo.length));const k=el('div','crd');todo.forEach(it=>k.appendChild(row(it,s)));body.appendChild(k)}
  if(n&&!todo.length){const d=css(el('div','note rise'),'background:'+c[0]+';color:#fff');d.append(css(ic('party'),'font-size:24px'),el('span',null,'Everything\u2019s in the trolley'));body.appendChild(d)}
  if(got.length){body.appendChild(el('div','lbl','In the trolley \u00b7 '+got.length));const k=el('div','crd');got.forEach(it=>k.appendChild(row(it,s)));body.appendChild(k)}
  if(V.toast){const d=css(el('div','note rise'),'background:var(--yel);color:var(--yelink)');d.append(css(ic('party'),'font-size:24px'),el('span',null,V.toast));body.appendChild(d)}
  APP.appendChild(body);

  const ft=el('div','foot');
  const fb=css(el('button','big fr'),'width:100%;height:60px;border-radius:18px;background:'+c[0]+';color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;gap:9px');fb.type='button';
  fb.append(css(ic('done'),'font-size:24px'),el('span',null,'Shop finished'));fb.addEventListener('click',()=>openSheet('finish'));
  ft.appendChild(fb);APP.appendChild(ft);
}

function row(it,s){
  const c=COL[s.h];const r=el('div','row');
  const t=el('button','tick');t.type='button';t.setAttribute('role','checkbox');t.setAttribute('aria-checked',it.c?'true':'false');t.setAttribute('aria-label',it.t);
  const sp=el('span',it.c&&V.pop===it.id?'pop':'');if(it.c){sp.style.background=c[0];sp.style.borderColor=c[0];sp.appendChild(ic('check'))}t.appendChild(sp);
  const tog=()=>{it.c=!it.c;V.pop=it.id;V.toast='';save();render()};t.addEventListener('click',tog);
  const lb=el('span','it'+(it.c?' got':''),it.t);lb.addEventListener('click',tog);
  r.append(t,lb,ib('trash','Remove '+it.t,()=>{s.items=s.items.filter(x=>x.id!==it.id);save();render()},'del'));
  return r;
}

function rem(){
  const h=band('var(--yel2)','var(--yelink)','var(--yel)');
  const top=css(el('div'),'margin:-6px -10px 0');top.appendChild(ib('back','Back',()=>nav(V.remFrom==='list'&&shop(V.cur)?'list':'menu')));h.appendChild(top);
  h.appendChild(css(el('h1','fr','Important food'),'margin:8px 0 4px;font-size:36px;line-height:1.08'));
  h.appendChild(css(el('p',null,'Food you don\u2019t want to forget. It pops up when you press Shop finished.'),'margin:0;font-size:16px'));

  const body=el('section','body');
  const f=el('form');css(f,'display:flex;gap:10px');
  const inp=el('input','fld');inp.id='addfood';inp.placeholder='Butter';inp.setAttribute('aria-label','Add important food');inp.autocomplete='off';inp.enterKeyHint='done';
  const pb=css(el('button','rnd'),'background:var(--yel2);color:var(--yelink)');pb.type='submit';pb.setAttribute('aria-label','Add food');pb.appendChild(ic('plus'));
  const er=el('p','err');er.hidden=true;inp.addEventListener('input',()=>{er.hidden=true});
  f.addEventListener('submit',e=>{e.preventDefault();const v=inp.value.trim();if(!v){er.textContent='Type a food first';er.hidden=false;inp.focus();return}D.rem.push(v);inp.value='';save();render();const x=document.getElementById('addfood');if(x)x.focus()});
  f.append(inp,pb);body.append(f,er);
  if(D.rem.length){
    body.appendChild(el('div','lbl','Tap a food to change it'));
    const k=el('div','crd');
    D.rem.forEach((x,i)=>{
      const r=el('div','row');
      const st=css(el('span'),'width:34px;height:34px;border-radius:11px;background:var(--yel);color:var(--yelink);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0');st.appendChild(ic('star'));
      const fi=css(el('input'),'flex:1;min-width:0;border:none;background:transparent;color:var(--ink);height:44px;font-size:18px;padding:0 4px;outline:none');fi.id='rem-'+i;fi.value=x;fi.setAttribute('aria-label','Important food '+(i+1));fi.enterKeyHint='done';
      fi.addEventListener('input',()=>{D.rem[i]=fi.value;save()});
      fi.addEventListener('keydown',e=>{if(e.key==='Enter')fi.blur()});
      fi.addEventListener('blur',()=>{if(!fi.value.trim()){D.rem.splice(i,1);save();render()}else if(fi.value!==fi.value.trim()){D.rem[i]=fi.value.trim();save()}});
      r.append(st,fi,ib('trash','Remove '+x,()=>{D.rem.splice(i,1);save();render()},'del'));
      k.appendChild(r);
    });
    body.appendChild(k);
  }else body.appendChild(css(el('p',null,'Nothing added yet.'),'text-align:center;color:var(--muted);margin:2.5rem 0'));
  APP.appendChild(body);
}

function sheet(build){
  const ov=el('div','ov');ov.addEventListener('click',e=>{if(e.target===ov)closeSheet()});
  const sh=el('div','sheet');sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');
  sh.appendChild(el('div','grab'));build(sh);ov.appendChild(sh);
  ov.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
  return ov;
}
function head(sh,icon,bg,fg,title,sub){
  const c=css(el('div','sicon'),'background:'+bg+';color:'+fg);c.appendChild(ic(icon));sh.appendChild(c);
  const t=css(el('h2','fr',title),'margin:14px 0 4px;font-size:25px;line-height:1.15');const hid='sh-'+uid();t.id=hid;sh.setAttribute('aria-labelledby',hid);sh.appendChild(t);
  if(sub)sh.appendChild(css(el('p',null,sub),'margin:0;font-size:16px;color:var(--muted)'));
}
function btns(sh,a,b){const r=el('div','btns');r.append(a,b);sh.appendChild(r)}
function bt(txt,cls,style,fn,type){const b=el('button','big'+(cls?' '+cls:''),txt);b.type=type||'button';if(style)b.style.cssText=style;if(fn)b.addEventListener('click',fn);return b}

function addSheet(){return sheet(sh=>{
  head(sh,'store','var(--pur)','#fff','Add a shop','What\u2019s the shop called?');
  const f=el('form');
  const inp=css(el('input','fld'),'display:block;width:100%;margin-top:16px');inp.id='shopname';inp.placeholder='Lidl';inp.setAttribute('aria-label','Shop name');inp.autocomplete='off';inp.enterKeyHint='done';
  const er=el('p','err');er.hidden=true;inp.addEventListener('input',()=>{er.hidden=true});
  f.addEventListener('submit',e=>{e.preventDefault();const v=inp.value.trim();
    if(!v){er.textContent='Type a shop name first';er.hidden=false;inp.focus();return}
    if(D.shops.some(x=>x.name.toLowerCase()===v.toLowerCase())){er.textContent='That shop is already on your list';er.hidden=false;inp.focus();return}
    const used=D.shops.map(x=>x.h);const h=NEWCOL.find(x=>!used.includes(x))||NEWCOL[D.shops.length%NEWCOL.length];
    D.shops.push({id:uid(),name:v,h,items:[]});save();V.enter=true;closeSheet()});
  f.append(inp,er);
  btns(f,bt('Cancel','ghost','',closeSheet),bt('Add shop','','background:var(--pur);color:#fff',null,'submit'));
  sh.appendChild(f);
})}

function delSheet(){const s=shop(V.del);return sheet(sh=>{
  const n=s.items.length;
  head(sh,'trash','var(--danger)','#fff','Delete '+s.name+'?',(n?'Its list of '+plural(n,'item','items')+' will be deleted too. ':'')+'This can\u2019t be undone.');
  btns(sh,bt('Keep it','ghost','',closeSheet),bt('Delete','','background:var(--danger);color:#fff',()=>{const nm=s.name;D.shops=D.shops.filter(x=>x.id!==s.id);V.del=null;V.menuToast=nm+' deleted';save();closeSheet()}));
})}

function finSheet(){const s=shop(V.cur);return sheet(sh=>{
  head(sh,'star','var(--yel2)','var(--yelink)','Don\u2019t forget','Have you got your important food?');
  const w=css(el('div'),'display:flex;flex-wrap:wrap;gap:8px;margin-top:16px');
  if(D.rem.length)D.rem.forEach((x,i)=>{const c=css(el('span','chip rise'),'background:var(--yel);color:var(--yelink);animation-delay:'+(150+i*60)+'ms');c.append(ic('star'),el('span',null,x));w.appendChild(c)});
  else w.appendChild(css(el('span',null,'You haven\u2019t added any important food yet.'),'color:var(--muted)'));
  sh.appendChild(w);
  const left=s.items.filter(i=>!i.c).length;
  if(left){const nt=css(el('div'),'display:flex;gap:8px;align-items:center;margin-top:16px;font-size:15px;color:var(--muted)');nt.append(css(ic('info'),'font-size:20px'),el('span',null,plural(left,'item on your list isn\u2019t','items on your list aren\u2019t')+' ticked yet.'));sh.appendChild(nt)}
  btns(sh,bt('Go back','ghost','',closeSheet),bt('Finish shop','','background:'+COL[s.h][0]+';color:#fff',()=>{s.items.forEach(i=>{i.c=false});V.toast='Nice one. Ticks cleared and your items are kept for next time.';save();V.sheet=null;render();window.scrollTo(0,0);confetti()}));
})}

function confetti(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const box=el('div','cfw');
  const cols=['#D85A30','#378ADD','#639922','#D4537E','#1D9E75','#7F77DD','#EF9F27','#FAC775'];
  for(let i=0;i<60;i++){const p=el('div','cf');p.style.left=Math.round(Math.random()*100)+'%';p.style.background=cols[i%cols.length];p.style.animationDelay=Math.round(Math.random()*400)+'ms';p.style.setProperty('--x',Math.round(Math.random()*200-100)+'px');p.style.setProperty('--r',Math.round(Math.random()*720-360)+'deg');if(i%3===0)p.style.borderRadius='50%';box.appendChild(p)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),2400);
}

addEventListener('claude:export',e=>{
  const rows=[];
  D.shops.forEach(s=>s.items.forEach(it=>rows.push({Shop:s.name,Item:it.t,'Got it':it.c?'Yes':'No'})));
  D.rem.forEach(x=>rows.push({Shop:'Important food',Item:x,'Got it':''}));
  if(e.detail&&e.detail.setRows)e.detail.setRows('#app',rows);
});

function start(d){
  d=d||{};
  if(d.view==='list'&&shop(d.cur)){V.view='list';V.cur=d.cur}
  else if(d.view==='rem'){V.view='rem';V.remFrom=d.remFrom==='list'?'list':'menu';V.cur=d.cur||null}
  V.enter=true;render();connect();
}
const hot=window.claude&&window.claude.hot;
if(hot&&typeof hot.snapshot==='function')hot.snapshot(()=>({view:V.view,cur:V.cur,remFrom:V.remFrom}));
if(hot&&typeof hot.ready==='function')hot.ready(start);else start(hot&&hot.data||{});

// Offline support when the app is on your own website (not used inside Claude).
if(!window.claude&&'serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
  addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
}
}
