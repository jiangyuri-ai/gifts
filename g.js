/* 所有禮物頁共用：傳到電腦、第一次用、複製、填空、收合長文字 */
(()=>{
const $=(s,r=document)=>[...r.querySelectorAll(s)],B=document.body,app=B.dataset.app,needPC='pc' in B.dataset;
const phone=matchMedia('(hover:none) and (pointer:coarse)').matches;
const css=document.createElement('style');css.textContent=`
.g-pc{background:#F6CF57;border-radius:18px;padding:16px 18px;margin-top:18px}.g-pc b{font-size:20px}.g-pc button{background:#173A2E;color:#F4F0E3;margin:12px 0 0}
details.g-first{background:#fff;border:2px solid #173A2E;border-radius:18px;padding:14px 18px;margin-top:14px}details.g-first summary,details.more summary{font-weight:900;cursor:pointer;padding:4px 0}
.g-first ol{padding-left:24px;margin-top:6px}.g-first a{color:inherit;font-weight:800}
.box button.done{background:#2F7A58;color:#fff}
.g-clip{max-height:190px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent)}
.box button.g-more{background:none;color:#F6CF57;border:2px solid #F6CF57;font-size:16px;padding:8px;margin:10px 0 0}
.g-fill{display:block;font-weight:900;margin-top:14px}.g-fill input{display:block;width:100%;font:inherit;font-weight:700;color:#173A2E;background:#fff;border:2px solid #173A2E;border-radius:12px;padding:12px 14px;margin-top:6px}
.box mark{background:#F6CF57;color:#173A2E;border-radius:6px;padding:0 6px}
.g-toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,20px);background:#173A2E;color:#F4F0E3;border:2px solid #F6CF57;border-radius:14px;padding:12px 18px;font-weight:800;width:max-content;max-width:calc(100% - 32px);opacity:0;transition:.2s;pointer-events:none;z-index:9}.g-toast.on{opacity:1;transform:translate(-50%,0)}
.g-all{display:block;margin-top:36px;text-align:center;border:2px solid #173A2E;border-radius:14px;padding:12px;color:inherit;font-weight:900;text-decoration:none}
@media(prefers-reduced-motion:reduce){.g-toast{transition:none}}`;document.head.append(css);
const toast=document.createElement('div');toast.className='g-toast';toast.setAttribute('role','status');B.append(toast);let tm;
const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>toast.classList.remove('on'),3500)};
const copy=async(text)=>{try{await navigator.clipboard.writeText(text);return true}catch(_){const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;top:0;opacity:0';B.append(a);a.select();a.setSelectionRange(0,text.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}};
const paste={cc:'複製好了！貼到 Claude Code 的輸入框，按 Enter',claude:'複製好了！貼給 Claude，按 Enter',muse:'複製好了！貼到 Muse 的聊天框'}[app]||'複製好了！';
const url=location.origin+location.pathname;
if(needPC&&phone){const d=document.createElement('div');d.className='g-pc';d.innerHTML='<b>這份要在電腦上用</b><br>先傳給自己，等等用電腦打開。<button>傳到我的電腦</button>';
 d.querySelector('button').onclick=async()=>{if(navigator.share){try{await navigator.share({title:document.title,url});return}catch(e){if(e.name==='AbortError')return}}
  say(await copy(url)?'網址複製好了！貼到自己的 LINE，再用電腦打開':'請長按這個網址複製：'+url)};
 (B.querySelector('main>p')||B.querySelector('h1')).after(d)}
if(app==='cc'){const d=document.createElement('details');d.className='g-first';d.innerHTML='<summary>第一次用 Claude Code？看這 4 步</summary><ol><li>電腦下載 Claude 桌面版，登入。要付費方案才有 Claude Code。<br><a href="https://code.claude.com/docs/zh-TW/desktop-quickstart" target="_blank" rel="noopener">官方下載和說明</a></li><li>點側邊欄最上面的「Code」。</li><li>選「Local」，再選一個資料夾。</li><li>把這頁複製的話貼到輸入框，按 Enter。</li></ol><small>照官方說明整理（2026 年 12 月），畫面可能會變。</small>';
 const c=B.querySelector('main>.card'),h=B.querySelector('main>h2');c&&(c.compareDocumentPosition(h)&4)?c.after(d):(B.querySelector('.g-pc')||B.querySelector('main>p')).after(d)}
$('.box').forEach(b=>{const p=b.querySelector('pre');if(p&&!p.style.maxHeight&&p.scrollHeight>260){p.classList.add('g-clip');const m=document.createElement('button');m.type='button';m.className='g-more';m.textContent='看全部內容';m.onclick=()=>{const c=p.classList.toggle('g-clip');m.textContent=c?'看全部內容':'收起來'};b.append(m)}});
$('[data-fill]').forEach(i=>{const s=document.getElementById(i.dataset.fill),d=s.textContent;i.oninput=()=>s.textContent=i.value.trim()||d;i.value=''});
$('button[data-c]').forEach(b=>{const t=b.textContent;b.onclick=async()=>{const e=document.getElementById(b.dataset.c),f=b.dataset.need&&document.getElementById(b.dataset.need);
 if(f&&!f.value.trim()){f.focus();say('先在格子裡填你的工作');return}
 const ok=await copy(e.textContent);if(ok){b.classList.add('done');b.textContent='複製好了 ✓';say(paste);setTimeout(()=>b.textContent='✓ 複製過了，再按可重複製',2500)}else{b.textContent=t;e.classList.remove('g-clip');const r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r);say('請長按選起來的文字，再按複製')}}});
const m=B.querySelector('main'),a=document.createElement('a');a.className='g-all';a.href='../';a.textContent='看其他免費禮物';m.append(a);
})();
