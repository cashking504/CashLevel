const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
for (const file of ['index.html','cloud.html']) {
 const local=file==='index.html';
 const html=fs.readFileSync(file,'utf8');
 const source=html.split('</nav>')[1].split('<script').at(-1).split('</script>')[0].replace(/^[^>]*>/,'');
 new vm.Script(source);
 const lines=source.split('\n').filter(x=>/^(const (exampleSeed|seed|app=|bills=|sampleLabels|sampleCosts|demoProfiles|key=|head=)|let s=JSON|function (cleanBudget|cleanDemoProfile|cleanSamplePlan|cleanChat|cleanChatSources|demoTransactions|save)\()/.test(x));
 const events={}, card={dataset:{local:String(local),month:String(new Date().getFullYear()*100+new Date().getMonth()+1)}};
 const ctx=vm.createContext({window:{},setInterval(){},localStorage:{getItem(){},setItem(k,v){ctx.saved=v}},document:{getElementById:()=>card,addEventListener:(k,f)=>events[k]=f,querySelector:()=>null}});
 const run=x=>vm.runInContext(x,ctx);
 run(fs.readFileSync('payday.js','utf8'));
 run(lines.join('\n'));
 if(!local)run('s=cleanBudget(exampleSeed)');
 run('if(typeof line==="undefined")globalThis.line=(a,b)=>a+b');
 const panel=()=>run('Payday.panel('+local+')');
 const toggle=(id,checked)=>events.change({target:{closest:()=>card,matches:q=>q==='[data-paid]',dataset:{paid:id},checked}});
 const before=run('left()');
 assert.match(panel(),/2,180.00 unpaid/);
 toggle('0',true);
 if(local)run('s=JSON.parse(saved)');else run('s=cleanBudget(JSON.parse(JSON.stringify(s)))');
 assert.match(panel(),/980.00 unpaid/);
 assert.equal(run('left()'),before);
 toggle('0',false);
 assert.match(panel(),/2,180.00 unpaid/);
 run('s.bills[0].paidMonth=199901;s.bills[0].name="<script>"');
 assert.match(panel(),/2,180.00 unpaid/);
 assert.match(panel(),/&lt;script&gt;/);
 if(local){run('s.oneTime=29.95');assert.match(panel(),/2,209.95 unpaid/);toggle('once',true);assert.match(panel(),/2,180.00 unpaid/)}
 const result=run("Payday.analyze(demoTransactions('variable'))");
 assert.equal(result.deposit.amount,1900);
 assert.equal(result.recurring.length,5);
 assert.equal(result.recurring.reduce((n,r)=>n+r.amount,0),1580);
 assert.equal(run("Payday.analyze(demoTransactions('steady').filter(r=>r.month!==2)).recurring.length"),0);
 assert.equal(run("Payday.analyze([{pending:true,category:'income',direction:'in',amount:20,month:1}]).deposit"),undefined);
 console.log(file,'passed');
}
