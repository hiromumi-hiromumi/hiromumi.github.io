{
const $=i=>document.getElementById(i),cat=document.body.dataset.cat,btn=$('lang');
const UI={home:{ja:'堀寛史研究室',en:'Hori Laboratory'},back:{ja:'趣味に戻る',en:'All interests'},fail:{ja:'読み込めませんでした。時間をおいて開き直してください。',en:'Could not load. Please try again later.'}};
let lang='ja',D=null;try{if(localStorage.getItem('lang')==='en')lang='en'}catch(e){}
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const show=()=>{
  document.documentElement.lang=lang;$('home').textContent=UI.home[lang];$('back').textContent=UI.back[lang];
  btn.textContent=lang==='ja'?'EN':'日本語';btn.setAttribute('aria-label',lang==='ja'?'Switch to English':'日本語に切り替え');
  if(!D)return;
  const c=D.categories[cat];$('name').textContent=c.name[lang];$('intro').textContent=c.intro[lang];
  document.title=c.name[lang]+(lang==='ja'?'｜':' | ')+UI.home[lang];
  $('list').replaceChildren(...D.items.filter(x=>x.cat===cat).map(x=>{
    const s=el('section');s.id=x.id;const g=el('div','in item'),p=el('div','pics'),t=el('div'),dl=el('dl');
    x.photos.forEach(f=>{const m=el('img');m.src=f.src;m.width=f.w;m.height=f.h;m.alt=f.alt[lang];p.append(m)});
    x.specs.forEach(([a,b])=>{const r=el('div');r.append(el('dt','',a[lang]),el('dd','',b[lang]));dl.append(r)});
    t.append(el('p','maker',x.maker[lang]),el('h2','',x.name[lang]),el('p','say',x.comment[lang]),dl);g.append(p,t);s.append(g);return s;
  }));
};
btn.addEventListener('click',()=>{lang=lang==='ja'?'en':'ja';try{localStorage.setItem('lang',lang)}catch(e){}show()});
show();
fetch('items.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{D=d;show()}).catch(()=>{$('intro').textContent=UI.fail[lang]});
}
