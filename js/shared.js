import {uiIcon} from './icons.js';
export const VISUALS = {
  canva:{symbol:'C',tag:'CANVA',accent:'#55d9ff',weak:'rgba(21,159,245,.25)'},
  discord:{symbol:'◕',tag:'NITRO',accent:'#ad93ff',weak:'rgba(138,99,255,.25)'},
  iptv:{symbol:'▣',tag:'IPTV',accent:'#bd80ff',weak:'rgba(147,66,240,.25)'},
  netflix:{symbol:'N',tag:'NETFLIX',accent:'#ff454f',weak:'rgba(225,40,45,.24)'},
  spotify:{symbol:'◉',tag:'SPOTIFY',accent:'#47ff8a',weak:'rgba(31,205,99,.23)'},
  games:{symbol:'✣',tag:'GAMING',accent:'#9afd44',weak:'rgba(137,242,30,.21)'},
  ai:{symbol:'✦',tag:'AI TOOLS',accent:'#6df4db',weak:'rgba(65,235,197,.18)'},
  social:{symbol:'↗',tag:'SOCIAL',accent:'#ffae4b',weak:'rgba(240,155,34,.2)'},
  generic:{symbol:'D',tag:'DIGITAL',accent:'#9dff39',weak:'rgba(130,246,39,.22)'}
};
export const el=(sel,root=document)=>root.querySelector(sel);
export const all=(sel,root=document)=>[...root.querySelectorAll(sel)];
export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const cash=value=>Number(value)>0?`${Number(value).toLocaleString('fr-MA',{maximumFractionDigits:2})} DH`:'اسأل عن الثمن';
export function visualOf(p){return VISUALS[p?.visual]||VISUALS.generic}
export function artStyle(p){const v=visualOf(p);return `--product-accent:${v.accent};--product-accent-weak:${v.weak}`}
// Preserve this specific uploaded poster and render its current price without cropping.
export function productImageHTML(p,cls='',alt=''){
  const source=String(p.image_url||'');
  const klass=esc(cls);
  if(p.id==='87a1f3dd-912a-41ad-9f3e-e1dfe9491a78' && source.endsWith('/93ebd2b9-cc53-4fc4-a719-9e40ee330d12.png')){
    const price=esc(Number(p.price).toLocaleString('en-US',{maximumFractionDigits:2}));
    const gid='boost-price-'+(cls||'related').replace(/[^a-z0-9-]/gi,'');
    return `<svg class="${klass}" role="img" aria-label="${esc(alt)}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid meet" style="display:block;width:100%;height:100%;inset:0;max-width:100%;max-height:100%;transform:none"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0.16" y2="1"><stop stop-color="#d9fb68"/><stop offset=".37" stop-color="#c0fc27"/><stop offset=".7" stop-color="#8efb04"/><stop offset="1" stop-color="#65f703"/></linearGradient></defs><image href="${esc(source)}" x="0" y="0" width="1672" height="941"/><rect x="738" y="812" width="350" height="79" fill="url(#${gid})"/><text x="913" y="888" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-style="italic" font-weight="900" font-size="94" letter-spacing="-4" fill="#030503" textLength="330" lengthAdjust="spacingAndGlyphs">${price} DH</text></svg>`;
  }
  return `<img class="${klass}" src="${esc(source)}" alt="${esc(alt)}" loading="lazy" onerror="this.style.display='none'"/>`;
}
export function artHTML(p,withImage=true){const v=visualOf(p);return withImage&&p.image_url?productImageHTML(p,"actual-image",p.name_ar):`<div class="product-art"><span class="art-symbol">${uiIcon(p.visual==="games"?"gamepad":p.visual==="ai"?"cpu":p.visual==="social"?"users":p.visual==="iptv"?"monitor":"package")}</span><small>${v.tag}</small></div>`}
export const cleanPhone=number=>String(number||'').replace(/\D/g,'');
export const whatsappUrl=(number,message)=>number?`https://wa.me/${cleanPhone(number)}?text=${encodeURIComponent(message)}`:null;
let toastTimer;
export function toast(message){const box=el('#toast');if(!box)return;box.textContent=message;box.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('show'),4000)}
export function openModal(id){const node=document.getElementById(id);if(!node)return;node.hidden=false;document.body.style.overflow='hidden';node.querySelector('button')?.focus()}
export function closeModal(id){const node=document.getElementById(id);if(!node)return;node.hidden=true;if(!all('.modal-backdrop:not([hidden])').length)document.body.style.overflow=''}
export function initModals(){document.addEventListener('click',e=>{const btn=e.target.closest('[data-close]');if(btn)closeModal(btn.dataset.close);if(e.target.matches('.modal-backdrop'))closeModal(e.target.id)});document.addEventListener('keydown',e=>{if(e.key==='Escape')all('.modal-backdrop:not([hidden])').forEach(x=>closeModal(x.id))})}
