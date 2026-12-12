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
['How do I save my budget?','In the signed-in cloud dashboard, changes save automatically when you are online. Tap Save now if needed and look for Saved to cloud. Sign back in to see your saved plan. The local demo saves only in that browser and is not connected to your account.'],
['I forgot my password. What do I do?','Choose Forgot password on the sign-in page. Enter your registered email and open the newest reset email in Safari. Set a new password. Never share your password or the reset link.'],
['What is Free versus Premium?','Free includes basic budgeting and helpful explanations. Premium adds more planning tools. Both are unlocked for testing. There is no paid subscription yet.'],
['Is the Money Coach real AI?','Not yet. It uses your entered numbers and simple rules to explain your plan. Live conversational AI is not enabled.'],
['Can CashLevel access my bank?','No. There is no bank connection or money movement. This is a test app. Do not enter real financial information or bank credentials yet.'],
['How can I listen or make text bigger?','Use Read this page or Read FAQ. Tap Stop reading at any time. Use Larger text to increase the size and Default text to restore it. High contrast makes text and controls easier to see. On iPhone, you can also use VoiceOver in Settings, Accessibility.']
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
body.cl-contrast{--bg:#000!important;--card:#080808!important;--ink:#fff!important;--muted:#fff!important;--accent:#ffe36e!important;--line:#e6e6e6!important;--hero:#101010!important;--on:#000!important;background:#000!important;color:#fff!important}
body.cl-contrast p,body.cl-contrast label,body.cl-contrast small,body.cl-contrast .muted,body.cl-contrast .notice{color:#fff!important}
body.cl-contrast input{background:#000!important;color:#fff!important;border:2px solid #fff!important}
body.cl-contrast .negative{color:#ffb3b3!important}
body.cl-contrast a{color:#ffe36e!important}
body.cl-contrast button.secondary,body.cl-contrast .cl-tools button{border-color:#fff!important;color:#ffe36e!important;background:#080808!important}
nav button{min-height:48px!important}
#app button,#gate button{min-height:44px}
#app input,#gate input{min-height:44px}
#app .bill{grid-template-columns:minmax(0,1fr) minmax(74px,94px) 44px}
@media(max-width:380px){.cl-tools button{font-size:14px}.cl-help{padding:0 16px}}
`;
const style=document.createElement('style');style.textContent=css;document.head.append(style);
const panel=document.createElement('aside');panel.className='cl-help';panel.setAttribute('aria-label','Help and accessibility');panel.innerHTML='<div class="cl-tools"><button type="button" id="cl-read">🔊 Read this page</button><button type="button" id="cl-stop">Stop reading</button><button type="button" id="cl-test">Test sound</button><button type="button" id="cl-size" aria-pressed="false">Larger text</button><button type="button" id="cl-contrast" aria-pressed="false">High contrast</button><button type="button" id="cl-help-toggle" aria-expanded="false" aria-controls="cl-faq">Help &amp; FAQ</button></div><p class="cl-note" id="cl-voice-note">Open directly in Safari for best voice support. Read-aloud uses your device voice service. It may speak financial amounts out loud. Never reads your password or email fields. Use in a private place.</p><div id="cl-speech-status" role="status" aria-live="polite"></div><div id="cl-faq" hidden><h2>Help &amp; frequently asked questions</h2><button type="button" id="cl-read-faq">Read all FAQ answers</button><div id="cl-questions"></div></div>';
const header=document.querySelector('header');if(header)header.after(panel);else document.querySelector('main').prepend(panel);
const by=id=>document.getElementById(id);const qlist=by('cl-questions');for(const [q,a] of faq){const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent=q;p.textContent=a;d.append(s,p);qlist.append(d)}
const prefKey='cashlevel-accessibility-v1';let prefs={large:false,contrast:false};try{const raw=JSON.parse(localStorage.getItem(prefKey)||'{}');prefs.large=raw.large===true;prefs.contrast=raw.contrast===true}catch(_){}
function apply(){document.body.classList.toggle('cl-large',prefs.large);document.body.classList.toggle('cl-contrast',prefs.contrast);by('cl-size').setAttribute('aria-pressed',String(prefs.large));by('cl-size').textContent=prefs.large?'Default text':'Larger text';by('cl-contrast').setAttribute('aria-pressed',String(prefs.contrast));try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch(_){}}
by('cl-size').onclick=()=>{prefs.large=!prefs.large;apply()};by('cl-contrast').onclick=()=>{prefs.contrast=!prefs.contrast;apply()};apply();
by('cl-help-toggle').onclick=()=>{const f=by('cl-faq');f.hidden=!f.hidden;by('cl-help-toggle').setAttribute('aria-expanded',String(!f.hidden));if(!f.hidden)by('cl-read-faq').focus()};
let speechId=0,activeUtterance=null,startWatch=null;const supported='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
const message=t=>by('cl-speech-status').textContent=t;
const synth=supported?window.speechSynthesis:null;
let voices=[];function loadVoices(){if(synth){try{voices=synth.getVoices()||[]}catch(_){voices=[]}}}
if(synth){loadVoices();synth.addEventListener('voiceschanged',loadVoices)}
function stop(announce=true){speechId++;clearTimeout(startWatch);if(synth&&(synth.speaking||synth.pending||synth.paused))synth.cancel();activeUtterance=null;if(announce)message('Reading stopped.');}
function speak(value){if(!supported){message('Read-aloud is unavailable here. Open CashLevel directly in Safari or use VoiceOver.');return}if(synth.speaking||synth.pending){stop();message('Previous reading stopped. Tap Read again to start.');return}const id=++speechId;let remaining=value.replace(/\s+/g,' ').trim();if(!remaining){message('Nothing to read on this page.');return}loadVoices();message('Starting voice… Turn up media volume.');function next(){if(id!==speechId)return;if(!remaining){activeUtterance=null;message('Finished reading.');return}let end=Math.min(remaining.length,220);if(end<remaining.length){const split=remaining.lastIndexOf(' ',end);if(split>30)end=split}const piece=remaining.slice(0,end);remaining=remaining.slice(end).trim();const u=new SpeechSynthesisUtterance(piece);const local=voices.filter(v=>v.localService&&/^en[-_]/i.test(v.lang));const selected=local.find(v=>/^en[-_]US$/i.test(v.lang)&&v.default)||local.find(v=>/^en[-_]US$/i.test(v.lang))||local[0];if(selected)u.voice=selected;u.lang=selected?selected.lang:'en-US';u.rate=0.95;u.volume=1;u.pitch=1;activeUtterance=u;u.onstart=()=>{if(id===speechId){clearTimeout(startWatch);message('Reading aloud. If silent, check media volume or Bluetooth audio.')}};u.onend=()=>{if(id!==speechId)return;clearTimeout(startWatch);next()};u.onerror=e=>{if(id===speechId){clearTimeout(startWatch);activeUtterance=null;message('Voice could not play ('+(e.error||'unknown error')+'). Try Test sound in Safari or use iPhone Read & Speak.')}};try{if(synth.paused)synth.resume();synth.speak(u);startWatch=setTimeout(()=>{if(id===speechId)message('Voice has not started. Tap Stop reading, open in Safari, and try Test sound. You can also use iPhone Read & Speak.')},3500)}catch(_){message('Voice could not start. Try Safari or your device screen reader.')}}next()}
function readable(root){if(!root)return '';const chunks=[];const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(n){const el=n.nodeType===1?n:n.parentElement;if(!el)return NodeFilter.FILTER_REJECT;if(el.closest('.cl-help,script,style,[hidden],[aria-hidden="true"],#who,input[type="password"],input[type="email"],textarea'))return NodeFilter.FILTER_REJECT;if(el.closest('details:not([open])')&&!el.closest('summary'))return NodeFilter.FILTER_REJECT;if(n.nodeType===1&&getComputedStyle(el).display==='none')return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});let n;while(n=walker.nextNode()){if(n.nodeType===3){const t=n.textContent.trim();if(t&&/[^\s×◆⌂▤↗◎◇]/.test(t))chunks.push(t)}else if(n.tagName==='INPUT'&&n.type==='number')chunks.push(n.value||'0');else if(n.tagName==='BUTTON'&&n.getAttribute('aria-label'))chunks.push(n.getAttribute('aria-label'))}return chunks.join('. ')}
by('cl-read').onclick=()=>{const app=by('app'),gate=by('gate');const root=app&&!app.hidden?app:gate&&!gate.hidden?gate:document.querySelector('main');speak('CashLevel. '+readable(root))};by('cl-read-faq').onclick=()=>speak(faq.map(x=>x[0]+'. '+x[1]).join(' '));by('cl-stop').onclick=()=>stop();by('cl-test').onclick=()=>speak('Welcome to CashLevel. Your sound is working.');if(!supported){by('cl-read').disabled=true;by('cl-stop').disabled=true;by('cl-read-faq').disabled=true;by('cl-test').disabled=true;message('Your browser does not support built-in read-aloud. Use your device screen reader instead.')}
document.addEventListener('click',e=>{if(e.target.closest('[data-tab],#cloudout,#out,a'))stop(false)});window.addEventListener('pagehide',()=>stop(false));document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(false)});
const nav=by('nav');if(nav){nav.setAttribute('aria-label','Main navigation');const update=()=>{for(const b of nav.querySelectorAll('button[data-tab]')){b.setAttribute('aria-current',b.classList.contains('active')?'page':'false');const icon=b.querySelector('b');if(icon)icon.setAttribute('aria-hidden','true')}};new MutationObserver(update).observe(nav,{childList:true});update();nav.addEventListener('click',e=>{if(e.target.closest('[data-tab]')){const heading=by('app')?.querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}})}
})();