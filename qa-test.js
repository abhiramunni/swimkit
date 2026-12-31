// SwimKit QA — jsdom. Hand-checked: 20 lengths x 25 m = 500 m; 30 min over 500 m
// = 6:00 per 100 m; speed 0.5 km / 0.5 h = 1.0 km/h; freestyle MET 8 x 70 kg x 0.5 h = 280 kcal.
// Butterfly MET 11 x 70 x 0.5 = 385 kcal. 40 x 50 m = 2000 m.
const fs=require('fs');const{JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m));};const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/swimkit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));
    w.HTMLElement.prototype.scrollIntoView=function(){};}});
const d=dom.window.document,$=id=>d.getElementById(id);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const state=()=>JSON.parse(dom.window.localStorage.getItem('swimkit_v1')||'{}');
const fire=(el,type)=>el.dispatchEvent(new dom.window.Event(type,{bubbles:true}));

(async()=>{await sleep(150);
// intro + coach
ok($('introTitle').querySelectorAll('span').length===7,'intro title 7 letters');
$('intro').click();ok($('intro').classList.contains('done'),'intro tap-skip');
await sleep(600);
ok($('coach').classList.contains('show'),'coach opens first visit');
ok($('coachStep').textContent==='Step 1 of 3','coach step1');
$('coachBtn').click();ok($('coachStep').textContent==='Step 2 of 3','coach step2');
$('coachBtn').click();ok($('coachBtn').textContent==='Start swimming','coach final label');
$('coachBtn').click();ok(!$('coach').classList.contains('show'),'coach closes');
ok(state().seen===true,'seen persisted');

// defaults hand-checked
ok($('resDistance').textContent==='500','default 500m got '+$('resDistance').textContent);
ok($('resPace').textContent==='6:00','pace 6:00 got '+$('resPace').textContent);
ok($('resSpeed').textContent==='1.0','speed 1.0');
ok($('resKcal').textContent==='280','kcal 280 got '+$('resKcal').textContent);
ok($('poolFill').style.width==='50%','pool fill 50%');
ok($('poolLabel').textContent.includes('50%'),'pool label 50%');

// seeded sample + stats
ok(state().sessions.length===1,'one sample session');
ok($('statDistance').textContent==='500 m','stat total 500 m');
ok($('statSessions').textContent==='1','stat sessions 1');
ok($('statSkills').textContent==='3 / 12','stat skills 3/12');
ok($('statWeek').textContent==='500 m','stat week 500 m (sample 2 days ago)');
ok($('sessionList').textContent.includes('sample'),'sample labelled');
ok($('goalWords').textContent.includes('1.5 km to go'),'goal words 1500 to go: '+$('goalWords').textContent);

// calculator changes
$('poolLen').value='50';fire($('poolLen'),'change');
ok($('resDistance').textContent==='1,000','50m pool x20 = 1000');
ok($('poolLabel').textContent.includes('kilometre'),'km label');
$('lengths').value='40';fire($('lengths'),'input');
ok($('resDistance').textContent==='2,000','40x50=2000');
$('lenMinus').click();ok($('lengths').value==='39','stepper minus');
$('lenPlus').click();$('lenPlus').click();ok($('lengths').value==='41','stepper plus x2');
$('lengths').value='20';$('poolLen').value='25';fire($('lengths'),'input');
$('strokeSel').value='butterfly';fire($('strokeSel'),'change');
ok($('resKcal').textContent==='385','butterfly kcal 385 got '+$('resKcal').textContent);
$('strokeSel').value='freestyle';fire($('strokeSel'),'change');
$('minutes').value='20';fire($('minutes'),'input');
ok($('resPace').textContent==='4:00','20min/500m pace 4:00 got '+$('resPace').textContent);
$('minutes').value='30';fire($('minutes'),'input');

// save session
$('saveSession').click();
ok(state().sessions.length===2,'session saved');
ok($('saveMsg').textContent.includes('Saved'),'save msg');
ok($('statDistance').textContent==='1 km','total now 1.0 km got '+$('statDistance').textContent);
ok($('goalWords').textContent.includes('1 km to go'),'goal 1000 to go');

// validation
$('lengths').value='0';fire($('lengths'),'input');$('saveSession').click();
ok(state().sessions.length===2,'zero lengths not saved');
ok($('saveMsg').textContent.includes('at least 1 length'),'validation msg');
$('lengths').value='20';fire($('lengths'),'input');

// delete session (first = newest)
d.querySelector('[data-del]').click();
ok(state().sessions.length===1,'delete works');
ok($('statDistance').textContent==='500 m','total back to 500');

// goal change
$('goalInput').value='500';fire($('goalInput'),'input');
ok(state().goal===500,'goal persisted');
ok($('goalWords').textContent.includes('Goal reached'),'goal reached words');
$('goalInput').value='2000';fire($('goalInput'),'input');

// ladder
ok(d.querySelectorAll('[data-skill]').length===12,'12 skills');
ok(d.querySelectorAll('.level').length===3,'3 levels');
ok($('ladderPct').textContent==='25% of the ladder','ladder 25%');
let cb=d.querySelector('[data-skill="3"]');cb.checked=true;fire(cb,'change');
ok(Object.keys(state().skills).length===4,'skill tick persisted');
ok($('ladderWords').textContent.includes('Moving'),'ladder words update');
cb=d.querySelector('[data-skill="3"]');cb.checked=false;fire(cb,'change');
ok(Object.keys(state().skills).length===3,'skill untick persisted');

// strokes accordion
ok(d.querySelectorAll('.stroke').length===5,'5 strokes');
ok(d.querySelectorAll('.stroke.open').length===1,'first stroke open');
d.querySelector('[data-stroke="1"]').click();
ok(d.querySelectorAll('.stroke.open').length===2,'second stroke opens');
ok(d.querySelector('[data-stroke="1"]').getAttribute('aria-expanded')==='true','aria expanded');
d.querySelector('[data-stroke="1"]').click();
ok(d.querySelectorAll('.stroke.open').length===1,'stroke closes');
ok($('strokes').textContent.includes('Catch-up drill'),'drill content present');

// breathing timer
$('breathStart').click();
ok($('breathStart').textContent==='Pause','breath running label');
ok($('bubble').textContent.includes('In'),'inhale phase first');
await sleep(1150);
ok($('bubble').textContent.includes('In')||$('bubble').textContent.includes('Bubbles'),'breath ticking');
$('breathStart').click();
ok($('breathStart').textContent==='Resume breathing','breath pause');
$('breathReset').click();
ok($('bubble').textContent==='Ready?','breath reset');
ok($('breathCount').textContent.includes('0 of 10'),'breath count reset');

// gear
ok(d.querySelectorAll('[data-gear]').length===8,'8 gear items');
let g=d.querySelector('[data-gear="0"]');g.checked=true;fire(g,'change');
ok($('gearWords').textContent.includes('1 of 8'),'gear words');
ok(state().gear['0']===true,'gear persisted');

// guides
ok(d.querySelectorAll('.guide').length===6,'6 guides');
ok($('guides').textContent.includes('Lane manners'),'guide content');

// remove samples
$('removeSamples').click();
ok(state().sessions.length===0,'sample session removed');
ok(Object.keys(state().skills).length===0,'sample skills cleared');
ok(state().samples===false,'samples flag off');
ok($('sessionList').textContent.includes('No swims logged'),'empty log message');
$('removeSamples').click();
ok($('dataMsg').textContent.includes('already removed'),'second remove guarded');
ok(state().gear['0']===true,'gear survives sample removal');

// erase two-tap
$('eraseBtn').click();
ok($('eraseBtn').textContent.includes('Tap again'),'erase armed');
ok(state().gear['0']===true,'not erased on first tap');
$('eraseBtn').click();
ok(Object.keys(state().gear).length===0,'erased on second tap');
ok(state().seen===true,'seen survives erase');
ok($('statSessions').textContent==='0','stats zeroed');

ok(errors.length===0,'zero uncaught JS errors: '+errors.join('; '));
console.log(pass+'/'+(pass+fail)+' assertions passed');
process.exit(fail?1:0);
})();
