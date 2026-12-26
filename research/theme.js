{
const T=JSON.parse(document.getElementById('t').textContent),btn=document.getElementById('lang');
let lang='ja';try{if(localStorage.getItem('lang')==='en')lang='en'}catch(e){}
const show=()=>{
  document.documentElement.lang=lang;document.title=T.title[lang];
  document.querySelectorAll('[data-k]').forEach(e=>{e.textContent=T[e.dataset.k][lang]});
  btn.textContent=lang==='ja'?'EN':'日本語';btn.setAttribute('aria-label',lang==='ja'?'Switch to English':'日本語に切り替え');
};
btn.addEventListener('click',()=>{lang=lang==='ja'?'en':'ja';try{localStorage.setItem('lang',lang)}catch(e){}show()});
show();
}
