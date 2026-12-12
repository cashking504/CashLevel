/* CashLevel accessibility and help. No external services or account data storage. */
(()=>{'use strict';
const faq=[
['How do I start?','Open Budget. Enter your monthly take-home pay. Add bills such as rent, food and your car payment. Choose how much to save. Go to Home to see what is left. Use pretend numbers while CashLevel is being tested.'],
['What is a budget?','A budget is a plan for your money. It helps you decide what to pay, what to save, and what you can spend.'],
['What is monthly income?','The money you receive in a month after taxes and deductions. For example, if you take home $2,000 twice a month, enter $4,000.'],
['What are regular bills and one-time bills?','Regular bills repeat, such as rent and a phone bill. One-time bills happen once, such as a car repair. Enter each expense only once so it is not counted twice.'],
['What is money left?','Your planned income minus your bills, extra spending, planned savings and money set aside for surprises. A positive number is money left in your plan, not a live bank balance. A negative number means your plan costs more than your income.'],
['What is money set aside for surprises?','A little extra money in your monthly plan for unexpected costs. It is separate from the savings you have already built up.'],
['What is emergency savings?','Money saved for unexpected needs, like a repair or losing income. Start with a small goal that fits your budget.'],
['What is APR and extra principal?','APR is the yearly cost of borrowing, shown as a percentage. Extra principal is extra money paid toward the amount you owe. Check with your lender about how extra payments are applied.'],
['What is net worth?','The value of what you own minus what you owe. If you own $5,000 and owe $2,000, your net worth is $3,000.'],
['What does investing mean?','Investing means putting money into something that may grow over time. It can also lose value. CashLevel shows examples, not guaranteed returns or instructions to buy anything.'],
['How do I save my budget?','Changes and totals update automatically. When signed in and online, look for Saved to cloud before closing. If saving fails, CashLevel retries while the page is open. Sign back in to see your saved plan. The local demo saves only in that browser.'],
['I forgot my password. What do I do?','Choose Forgot password on the sign-in page. Enter your registered email and open the newest reset email in Safari. Set a new password. Never share your password or the reset link.'],
['What is Free versus Premium?','Free includes basic budgeting and helpful explanations. Premium adds more planning tools. Both are unlocked for testing. There is no paid subscription yet.'],
['Is the Money Coach real AI?','Not yet. It uses your entered numbers and simple rules to explain your plan. Live conversational AI is not enabled.'],
['Can CashLevel access my bank?','No. There is no bank connection or money movement. This is a test app. Do not enter real financial information or bank credentials yet.'],
['How can I listen or make text bigger?','Tap Read this page to listen, then tap Stop reading to stop. If you cannot hear it, turn off Silent Mode and turn up the volume. Larger text is available in Help. High contrast is always on. On iPhone, you can also use VoiceOver in Settings, Accessibility.']
];
const css=`
.cl-help{max-width:650px;margin:12px auto;padding:0 20px;color:inherit}
.cl-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}
.cl-tools button,.cl-help button{min-height:44px;width:auto;max-width:100%;margin:0;padding:10px 12px;background:var(--card,#1b1b20);color:var(--accent,#e7c579);border:1px solid var(--line,#756344);font:inherit;border-radius:10px}
.cl-help summary{cursor:pointer;min-height:44px;padding:10px 0;font-weight:700}
.cl-help details{border-top:1px solid var(--line,#756344)}
.cl-help p{line-height:1.6;margin:8px 0 16px}
.cl-help .cl-note{font-size:0.88em;color:var(--muted,#c1b7a5)}
.cl-help button:focus-visible,.cl-help summary:focus-visible,a:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid var(--accent,#e7c579);outline-offset:3px}
#cl-faq{padding:14px;border:1px solid var(--line,#756344);border-radius:14px;background:var(--card,#1b1b20);margin:10px 0}
body.cl-large{font-size:21px!important}
body.cl-large h1{font-size:1.65em!important;letter-spacing:normal}
body.cl-large h2{font-size:1.3em!important}
body.cl-large label,body.cl-large small,body.cl-large .notice,body.cl-large .tag{font-size:0.9em!important}
body.cl-large button,body.cl-large input,body.cl-large a{font-size:1em!important}
body.cl-large .grid{grid-template-columns:1fr!important}
body.cl-large .bill{grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto!important}
body.cl-large nav button{font-size:0.72em!important;overflow-wrap:anywhere}
body.cl-large .big{font-size:1.85em!important}
body.cl-large .stat{font-size:1.3em!important}
/* High contrast in both editions; account pages use the dark theme. */
body.cl-contrast{--bg:#000!important;--card:#080808!important;--ink:#fff!important;--muted:#fff!important;--accent:#ffe36e!important;--line:#e6e6e6!important;--hero:#101010!important;--on:#000!important;background:var(--bg)!important;color:var(--ink)!important}
body.cl-contrast:not(.premium):has(#app){--bg:#f6fbf8!important;--card:#ffffff!important;--ink:#102b20!important;--muted:#284d3b!important;--accent:#00653c!important;--line:#739283!important;--hero:#e4f4e9!important;--on:#ffffff!important}
body.cl-contrast p,body.cl-contrast label,body.cl-contrast small,body.cl-contrast .muted,body.cl-contrast .notice{color:var(--ink)!important}
body.cl-contrast input{background:var(--card)!important;color:var(--ink)!important;border:2px solid var(--line)!important}
body.cl-contrast .negative{color:#ffb3b3!important}
body.cl-contrast:not(.premium):has(#app) .negative{color:#a52121!important}
body.cl-contrast a{color:var(--accent)!important}
body.cl-contrast button.secondary,body.cl-contrast .cl-tools button{border-color:var(--line)!important;color:var(--accent)!important;background:var(--card)!important}
body.cl-contrast #cl-faq{background:var(--card)}
body.cl-contrast:not(.premium):has(#app) .bar{background:#c6dacf}
nav button{min-height:48px!important}
#app button,#gate button{min-height:44px}
#app input,#gate input{min-height:44px}
#app .bill{grid-template-columns:minmax(0,1fr) minmax(74px,94px) 44px}
@media(max-width:380px){.cl-tools button{font-size:14px}.cl-help{padding:0 16px}}
 
.cl-top{max-width:650px;margin:8px auto 0;padding:0 20px;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.cl-top button{min-height:44px;margin:0;width:auto;padding:9px 14px;border:1px solid var(--accent,#ffe36e);background:transparent;color:var(--accent,#ffe36e);font:inherit;border-radius:12px}
#cl-speech-status{font-size:0.85em;color:var(--muted,#fff)}
#cl-speech-status:empty{display:none}
.cl-footer{margin-top:4px}
body.cl-contrast main#app{padding-bottom:8px}
body.cl-contrast .cl-footer.has-nav{padding-bottom:110px}
body.cl-contrast button:not(.secondary):not([data-tab]):not(#cl-read){background:var(--accent);color:var(--on)}
body.cl-contrast .cl-help button{background:var(--card)!important;color:var(--accent)!important}
body.cl-contrast nav button{color:var(--muted)}
body.cl-contrast nav .active{color:var(--accent)}
`;
const style=document.createElement('style');style.textContent=css;document.head.append(style);
const top=document.createElement('div');top.className='cl-top';top.setAttribute('aria-label','Read aloud');top.innerHTML='<button type="button" id="cl-read" aria-pressed="false">🔊 Read this page</button><span id="cl-speech-status" role="status" aria-live="polite"></span>';
const panel=document.createElement('aside');panel.className='cl-help cl-footer';panel.setAttribute('aria-label','Help and accessibility');panel.innerHTML='<div class="cl-tools"><button type="button" id="cl-help-toggle" aria-expanded="false" aria-controls="cl-faq">Help &amp; FAQ</button></div><div id="cl-faq" hidden><h2>Help &amp; frequently asked questions</h2><div class="cl-tools"><button type="button" id="cl-read-faq">Read FAQ aloud</button><button type="button" id="cl-size" aria-pressed="false">Larger text</button></div><p class="cl-note">Read-aloud may speak financial amounts. Use it in a private place. If you hear nothing, turn off Silent Mode and turn up the volume.</p><div id="cl-questions"></div></div>';
const header=document.querySelector('header'),main=document.querySelector('main'),navEl=document.getElementById('nav');if(header){header.after(top);if(navEl){panel.classList.add('has-nav');navEl.before(panel)}else main.after(panel)}else{main.prepend(top);main.append(panel)}
const by=id=>document.getElementById(id);const qlist=by('cl-questions');for(const [q,a] of faq){const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent=q;p.textContent=a;d.append(s,p);qlist.append(d)}
const prefKey='cashlevel-accessibility-v1';let prefs={large:false,contrast:true};try{const raw=JSON.parse(localStorage.getItem(prefKey)||'{}');prefs.large=raw.large===true;prefs.contrast=true}catch(_){}
function apply(){document.body.classList.toggle('cl-large',prefs.large);document.body.classList.toggle('cl-contrast',prefs.contrast);by('cl-size').setAttribute('aria-pressed',String(prefs.large));by('cl-size').textContent=prefs.large?'Default text':'Larger text';try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch(_){}}
by('cl-size').onclick=()=>{prefs.large=!prefs.large;apply()};apply();
by('cl-help-toggle').onclick=()=>{const f=by('cl-faq');f.hidden=!f.hidden;by('cl-help-toggle').setAttribute('aria-expanded',String(!f.hidden));if(!f.hidden)by('cl-read-faq').focus()};
let speechId=0,activeUtterance=null,startWatch=null;const supported='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
const message=t=>by('cl-speech-status').textContent=t;function readState(on){const b=by('cl-read');b.setAttribute('aria-pressed',String(on));b.textContent=on?'■ Stop reading':'🔊 Read this page'}
const synth=supported?window.speechSynthesis:null;
let voices=[];function loadVoices(){if(synth){try{voices=synth.getVoices()||[]}catch(_){voices=[]}}}
if(synth){loadVoices();synth.addEventListener('voiceschanged',loadVoices)}
function stop(announce=true){speechId++;clearTimeout(startWatch);if(synth&&(synth.speaking||synth.pending||synth.paused))synth.cancel();activeUtterance=null;readState(false);message(announce?'Reading stopped.':'');}
function speak(value){if(!supported){message('Read-aloud is unavailable here. Open CashLevel directly in Safari or use VoiceOver.');return}if(synth.speaking||synth.pending){stop();message('Previous reading stopped. Tap Read again to start.');return}const id=++speechId;let remaining=value.replace(/\s+/g,' ').trim();if(!remaining){message('Nothing to read on this page.');return}loadVoices();readState(true);message('Starting…');function next(){if(id!==speechId)return;if(!remaining){activeUtterance=null;readState(false);message('');return}let end=Math.min(remaining.length,220);if(end<remaining.length){const split=remaining.lastIndexOf(' ',end);if(split>30)end=split}const piece=remaining.slice(0,end);remaining=remaining.slice(end).trim();const u=new SpeechSynthesisUtterance(piece);const local=voices.filter(v=>v.localService&&/^en[-_]/i.test(v.lang));const selected=local.find(v=>/^en[-_]US$/i.test(v.lang)&&v.default)||local.find(v=>/^en[-_]US$/i.test(v.lang))||local[0];if(selected)u.voice=selected;u.lang=selected?selected.lang:'en-US';u.rate=0.95;u.volume=1;u.pitch=1;activeUtterance=u;u.onstart=()=>{if(id===speechId){clearTimeout(startWatch);message('Reading aloud')}};u.onend=()=>{if(id!==speechId)return;clearTimeout(startWatch);next()};u.onerror=e=>{if(id===speechId){clearTimeout(startWatch);activeUtterance=null;readState(false);message('Voice could not play. Turn off Silent Mode and try again.')}};try{if(synth.paused)synth.resume();synth.speak(u);startWatch=setTimeout(()=>{if(id===speechId)message('Voice has not started. Tap Stop reading, turn off Silent Mode, then try again.')},3500)}catch(_){readState(false);message('Voice could not start. Try Safari or your device screen reader.')}}next()}
function readable(root){if(!root)return '';const chunks=[];const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(n){const el=n.nodeType===1?n:n.parentElement;if(!el)return NodeFilter.FILTER_REJECT;if(el.closest('.cl-help,script,style,[hidden],[aria-hidden="true"],#who,input[type="password"],input[type="email"],textarea'))return NodeFilter.FILTER_REJECT;if(el.closest('details:not([open])')&&!el.closest('summary'))return NodeFilter.FILTER_REJECT;if(n.nodeType===1&&getComputedStyle(el).display==='none')return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});let n;while(n=walker.nextNode()){if(n.nodeType===3){const t=n.textContent.trim();if(t&&/[^\s×◆⌂▤↗◎◇]/.test(t))chunks.push(t)}else if(n.tagName==='INPUT'&&n.type==='number')chunks.push(n.value||'0');else if(n.tagName==='BUTTON'&&n.getAttribute('aria-label'))chunks.push(n.getAttribute('aria-label'))}return chunks.join('. ')}
by('cl-read').onclick=()=>{if(by('cl-read').getAttribute('aria-pressed')==='true'){stop();return}const app=by('app'),gate=by('gate');const root=app&&!app.hidden?app:gate&&!gate.hidden?gate:document.querySelector('main');speak('CashLevel. '+readable(root))};by('cl-read-faq').onclick=()=>speak(faq.map(x=>x[0]+'. '+x[1]).join(' '));if(!supported){by('cl-read').disabled=true;by('cl-read-faq').disabled=true;message('Read-aloud is unavailable here. Use your device screen reader.')}

document.addEventListener('click',e=>{if(e.target.closest('[data-tab],#cloudout,#out,a'))stop(false)});window.addEventListener('pagehide',()=>stop(false));document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(false)});
const nav=by('nav');if(nav){nav.setAttribute('aria-label','Main navigation');const update=()=>{for(const b of nav.querySelectorAll('button[data-tab]')){b.setAttribute('aria-current',b.classList.contains('active')?'page':'false');const icon=b.querySelector('b');if(icon)icon.setAttribute('aria-hidden','true')}};new MutationObserver(update).observe(nav,{childList:true});update();nav.addEventListener('click',e=>{if(e.target.closest('[data-tab]')){const heading=by('app')?.querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}})}
})();