'use strict';
const GRADES=['Early Years','KG','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'];
const STATUSES=['Applied','Assessment','Waitlist','Offered','Accepted','Enrolled','Declined','Withdrawn'];
const ACTIVE=['Applied','Assessment','Waitlist','Offered'];
const I18N={
en:{title:'Admissions Tracker',subtitle:'No applicant forgotten. Every contact logged.',demoBanner:'Prototype demo — data stays on this device only. Do not enter real children\u2019s data until proper accounts/access control exist.',dashboard:'Dashboard',queue:'Waitlist queue',followup:'Follow-ups',add:'Add applicant',data:'Sample & backup',capacity:'Capacity by grade',capacityHelp:'Set spots per grade to see applicants vs spots. Leave blank if unknown.',allApplicants:'All applicants',searchPh:'Search child, parent, phone…',allStatuses:'All statuses',allGrades:'All grades',allCampuses:'All campuses',queueTitle:'Priority queue',queueHelp:'Transparent score: sibling +30, deposit paid +25, assessment done +20, waiting time up to +25. Earlier application breaks ties. This is a demo rule — the school sets the real one.',followTitle:'Follow-up queue',followHelp:'Red = offered a place but not contacted in 3+ days. Amber = no contact in 7+ days. Log every contact — entries cannot be deleted.',addTitle:'Add applicant',child:'Child name',parent:'Parent name',phone:'Parent phone',grade:'Grade applying',campus:'Campus',status:'Status',priorityFactors:'Priority factors',sibling:'Sibling at school (+30)',deposit:'Deposit paid (+25)',assessment:'Assessment done (+20)',notes:'Notes',save:'Save applicant',sampleTitle:'Sample data',sampleHelp:'Load ~30 invented, deliberately messy applicants to try the queue and follow-ups. Flagged SAMPLE and removable.',loadSample:'Load sample applicants',clearSample:'Clear sample data',backupTitle:'Backup',importJson:'Import JSON',backupWarn:'Exported files contain applicant data — store safely.',footer:'Prototype for validation — built to show, then fix with real workflow answers.',applied:'Applied',lastContact:'Last contact',never:'never',daysAgo:'days ago',score:'Score',logContact:'Log contact',close:'Close',method:'Method',outcome:'Outcome',addLog:'Add to log (cannot be deleted)',history:'Contact history (immutable)',noLog:'No contact logged yet.',duplicate:'Possible duplicate: same child + parent phone already exists. Save anyway?',saved:'Saved.',sampleLoaded:'Sample applicants loaded.',sampleCleared:'Sample data cleared.',spots:'spots',applicants:'applicants',over:'over capacity',call:'Call',telegram:'Telegram',inPerson:'In person',email:'Email',other:'Other',noResults:'No applicants match.',followNow:'Needs follow-up',waiting:'waiting'},
am:{title:'የምዝገባ መከታተያ',subtitle:'ምንም አመልካች አይረሳም። እያንዳንዱ ግንኙነት ይመዘገባል።',demoBanner:'የሙከራ ቅጂ — መረጃ በዚህ መሣሪያ ላይ ብቻ ይቆያል። ትክክለኛ መለያ/ቁጥጥር እስኪኖር የልጆችን እውነተኛ መረጃ አታስገቡ።',dashboard:'ዳሽቦርድ',queue:'የጥበቃ ዝርዝር',followup:'ክትትል',add:'አመልካች ጨምር',data:'ናሙና እና ምትኬ',capacity:'በክፍል አቅም',capacityHelp:'በእያንዳንዱ ክፍል ያሉ ቦታዎችን ያስገቡ። ካልታወቀ ባዶ ይተው።',allApplicants:'ሁሉም አመልካቾች',searchPh:'ልጅ፣ ወላጅ፣ ስልክ ፈልግ…',allStatuses:'ሁሉም ሁኔታዎች',allGrades:'ሁሉም ክፍሎች',allCampuses:'ሁሉም ካምፓሶች',queueTitle:'የቅድሚያ ዝርዝር',queueHelp:'ግልጽ ነጥብ፦ ወንድም/እህት +30፣ ተቀማጭ +25፣ ግምገማ +20፣ የጥበቃ ጊዜ እስከ +25። ይህ የሙከራ ህግ ነው።',followTitle:'የክትትል ዝርዝር',followHelp:'ቀይ = ቦታ ተሰጥቶት ለ3+ ቀናት ያልተገናኘ። ብርቱካን = ለ7+ ቀናት ግንኙነት የለም። ምዝገባ አይሰረዝም።',addTitle:'አመልካች ጨምር',child:'የልጅ ስም',parent:'የወላጅ ስም',phone:'የወላጅ ስልክ',grade:'የሚያመለክትበት ክፍል',campus:'ካምፓስ',status:'ሁኔታ',priorityFactors:'የቅድሚያ ነገሮች',sibling:'ወንድም/እህት በትምህርት ቤቱ (+30)',deposit:'ተቀማጭ ተከፍሏል (+25)',assessment:'ግምገማ ተደርጓል (+20)',notes:'ማስታወሻ',save:'አስቀምጥ',sampleTitle:'የናሙና መረጃ',sampleHelp:'~30 የተፈጠሩ አመልካቾችን ጫን። ናሙና ተብለው ምልክት ተደርጎባቸዋል።',loadSample:'ናሙና ጫን',clearSample:'ናሙና አጽዳ',backupTitle:'ምትኬ',importJson:'JSON አስገባ',backupWarn:'የወጡ ፋይሎች የአመልካች መረጃ ይይዛሉ — በጥንቃቄ ያስቀምጡ።',footer:'ለማረጋገጫ የተሰራ ሙከራ።',applied:'ያመለከተበት',lastContact:'የመጨረሻ ግንኙነት',never:'ምንም',daysAgo:'ቀናት በፊት',score:'ነጥብ',logContact:'ግንኙነት መዝግብ',close:'ዝጋ',method:'መንገድ',outcome:'ውጤት',addLog:'ወደ ምዝገባ ጨምር (አይሰረዝም)',history:'የግንኙነት ታሪክ (አይሰረዝም)',noLog:'እስካሁን ግንኙነት አልተመዘገበም።',duplicate:'ምናልባት ድግግሞሽ፦ ተመሳሳይ ልጅ + የወላጅ ስልክ አለ። ሆኖም ይቀመጥ?',saved:'ተቀምጧል።',sampleLoaded:'ናሙና ተጭኗል።',sampleCleared:'ናሙና ጸድቷል።',spots:'ቦታዎች',applicants:'አመልካቾች',over:'ከአቅም በላይ',call:'ጥሪ',telegram:'ቴሌግራም',inPerson:'በአካል',email:'ኢሜይል',other:'ሌላ',noResults:'ምንም አመልካች አልተገኘም።',followNow:'ክትትል ይፈልጋል',waiting:'በጥበቃ ላይ'}
};
let lang=localStorage.getItem('sat-lang')||'en';
let records=JSON.parse(localStorage.getItem('sat-records')||'[]');
let capacity=JSON.parse(localStorage.getItem('sat-capacity')||'{}');
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const daysSince=iso=>iso?Math.floor((Date.now()-new Date(iso).getTime())/864e5):9999;
function score(r){const wait=Math.min(25,Math.max(0,daysSince(r.applied)));return (r.sibling?30:0)+(r.deposit?25:0)+(r.assessment?20:0)+wait;}
function scoreParts(r){return [r.sibling?'sibling +30':'',r.deposit?'deposit +25':'',r.assessment?'assessment +20':'','wait +'+Math.min(25,Math.max(0,daysSince(r.applied)))].filter(Boolean).join(' · ');}
function lastContact(r){return r.log&&r.log.length?r.log[r.log.length-1].ts:null;}
function followLevel(r){if(!ACTIVE.includes(r.status))return null;const d=daysSince(lastContact(r)||r.applied);if(r.status==='Offered'&&d>=3)return'red';if(d>=7)return'amber';return null;}
function save(){localStorage.setItem('sat-records',JSON.stringify(records));localStorage.setItem('sat-capacity',JSON.stringify(capacity));}
function isDuplicate(child,phone,excludeId){const norm=s=>String(s||'').toLowerCase().replace(/\D/g,'');const cn=String(child||'').trim().toLowerCase();return records.some(r=>r.id!==excludeId&&r.child.trim().toLowerCase()===cn&&phone&&norm(r.phone)===norm(phone));}
function card(r,pos){const lvl=followLevel(r);return `<article class="card ${lvl||''}">
${pos?`<span class="pos">#${pos}</span>`:''}
<h3>${esc(r.child)} ${r.demo?'<span class="pill sample">SAMPLE</span>':''}</h3>
<div><span class="pill">${esc(r.status)}</span><span class="pill">${esc(r.grade)}</span><span class="pill">${esc(r.campus)}</span><span class="pill score">${t('score')} ${score(r)}</span>${lvl?`<span class="pill sample">⚠ ${t('followNow')}</span>`:''}</div>
<p class="meta">${esc(r.parent||'—')} · ${r.phone?`<a href="tel:${esc(r.phone)}">${esc(r.phone)}</a>`:'no phone'}<br>
${t('applied')}: ${esc((r.applied||'').slice(0,10))} (${daysSince(r.applied)} ${t('daysAgo')}) · ${t('lastContact')}: ${lastContact(r)?esc(lastContact(r).slice(0,10))+' ('+daysSince(lastContact(r))+' '+t('daysAgo')+')':t('never')}<br>
${esc(scoreParts(r))}${r.notes?'<br>'+esc(r.notes):''}</p>
<button class="ghost" onclick="openDetail('${r.id}')">${t('logContact')} / ${t('history')}</button></article>`;}
function render(){
 document.documentElement.lang=lang==='am'?'am':'en';
 $$('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
 $$('[data-i18n-ph]').forEach(e=>e.placeholder=t(e.dataset.i18nPh));
 $('#langBtn').textContent=lang==='en'?'አማርኛ':'English';
 // stats
 const counts={};STATUSES.forEach(s=>counts[s]=records.filter(r=>r.status===s).length);
 $('#stats').innerHTML=`<div class="stat"><b>${records.length}</b><span>${t('applicants')}</span></div>`+STATUSES.map(s=>`<div class="stat"><b>${counts[s]}</b><span>${s}</span></div>`).join('');
 const follows=records.filter(r=>followLevel(r)).sort((a,b)=>(followLevel(a)==='red'?0:1)-(followLevel(b)==='red'?0:1));
 $('#followBadge').textContent=follows.length||'';
 $('#followList').innerHTML=follows.length?follows.map(r=>card(r)).join(''):`<p class="muted">${t('noResults')}</p>`;
 // capacity
 $('#capacityGrid').innerHTML=GRADES.map(g=>{const n=records.filter(r=>r.grade===g&&ACTIVE.concat('Accepted').includes(r.status)).length;const cap=capacity[g];return `<div class="cap"><b>${g}</b><br><span class="muted">${n} ${t('applicants')}${cap?` / ${cap} ${t('spots')}${n>cap?' ⚠ '+t('over'):''}`:''}</span><input type="number" min="0" value="${cap??''}" placeholder="${t('spots')}" onchange="setCap('${g}',this.value)"></div>`;}).join('');
 // list filtered
 const q=($('#search').value||'').toLowerCase(),fs=$('#filterStatus').value,fg=$('#filterGrade').value;
 const filtered=records.filter(r=>(!fs||r.status===fs)&&(!fg||r.grade===fg)&&(!q||(r.child+' '+r.parent+' '+r.phone).toLowerCase().includes(q)));
 $('#list').innerHTML=filtered.length?filtered.map(r=>card(r)).join(''):`<p class="muted">${t('noResults')}</p>`;
 // queue
 const qg=$('#queueGrade').value,qc=$('#queueCampus').value;
 const queue=records.filter(r=>ACTIVE.includes(r.status)&&(!qg||r.grade===qg)&&(!qc||r.campus===qc))
   .sort((a,b)=>score(b)-score(a)||new Date(a.applied)-new Date(b.applied));
 $('#queueList').innerHTML=queue.length?queue.map((r,i)=>card(r,i+1)).join(''):`<p class="muted">${t('noResults')}</p>`;
 save();
}
window.setCap=(g,v)=>{if(v==='')delete capacity[g];else capacity[g]=Number(v);render();};
window.openDetail=id=>{const r=records.find(x=>x.id===id);if(!r)return;const d=$('#detail');
 d.innerHTML=`<h2>${esc(r.child)}</h2><p class="meta">${esc(r.parent)} · ${esc(r.phone||'no phone')} · ${esc(r.grade)} · ${esc(r.campus)} · ${esc(r.status)}</p>
 <h3>${t('history')}</h3><div class="log">${r.log&&r.log.length?r.log.map(e=>`<div>🔒 ${esc(e.ts.slice(0,16).replace('T',' '))} — <b>${esc(e.method)}</b>: ${esc(e.outcome)}</div>`).join(''):`<div>${t('noLog')}</div>`}</div>
 <form id="logForm"><label>${t('method')}<select name="method"><option>${t('call')}</option><option>${t('telegram')}</option><option>${t('inPerson')}</option><option>${t('email')}</option><option>${t('other')}</option></select></label>
 <label>${t('outcome')}<input name="outcome" required placeholder="e.g. Parent confirmed, visiting Saturday"></label>
 <label>${t('status')}<select name="status">${STATUSES.map(s=>`<option ${s===r.status?'selected':''}>${s}</option>`).join('')}</select></label>
 <button class="primary">${t('addLog')}</button> <button class="ghost" type="button" onclick="document.querySelector('#detail').close()">${t('close')}</button></form>`;
 d.showModal();
 $('#logForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
   r.log=r.log||[];r.log.push({ts:new Date().toISOString(),method:f.get('method'),outcome:f.get('outcome')});
   r.status=f.get('status');render();openDetail(id);};
};
// init selects
$('#gradeSelect').innerHTML=GRADES.map(g=>`<option>${g}</option>`).join('');
$('#statusSelect').innerHTML=STATUSES.map(s=>`<option>${s}</option>`).join('');
$('#filterStatus').innerHTML='<option value="">All statuses</option>'+STATUSES.map(s=>`<option>${s}</option>`).join('');
$('#filterGrade').innerHTML='<option value="">All grades</option>'+GRADES.map(g=>`<option>${g}</option>`).join('');
$('#queueGrade').innerHTML='<option value="">All grades</option>'+GRADES.map(g=>`<option>${g}</option>`).join('');
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('active',x===b));['dashboard','queue','followup','add','data'].forEach(x=>$('#tab-'+x).hidden=x!==b.dataset.tab);});
$('#langBtn').onclick=()=>{lang=lang==='en'?'am':'en';localStorage.setItem('sat-lang',lang);render();};
['search','filterStatus','filterGrade','queueGrade','queueCampus'].forEach(id=>$('#'+id).addEventListener('input',render));
$('#addForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 if(isDuplicate(f.get('child'),f.get('phone'))&&!confirm(t('duplicate')))return;
 records.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),child:f.get('child').trim(),parent:f.get('parent').trim(),phone:f.get('phone').trim(),grade:f.get('grade'),campus:f.get('campus'),status:f.get('status'),sibling:!!f.get('sibling'),deposit:!!f.get('deposit'),assessment:!!f.get('assessment'),notes:f.get('notes').trim(),applied:new Date().toISOString(),log:[]});
 e.target.reset();$('#addMsg').textContent=t('saved');render();};
function download(name,content,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();}
$('#exportJson').onclick=()=>download('admissions-backup.json',JSON.stringify({records,capacity},null,2),'application/json');
$('#exportCsv').onclick=()=>{const head='child,parent,phone,grade,campus,status,applied,score,lastContact,notes\n';const rows=records.map(r=>[r.child,r.parent,r.phone,r.grade,r.campus,r.status,(r.applied||'').slice(0,10),score(r),(lastContact(r)||'').slice(0,10),r.notes].map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(','));download('admissions.csv',head+rows.join('\n'),'text/csv');};
$('#importFile').onchange=e=>{const file=e.target.files[0];if(!file)return;file.text().then(txt=>{const data=JSON.parse(txt);records=data.records||data;capacity=data.capacity||capacity;render();});};
$('#loadSample').onclick=()=>{records=records.filter(r=>!r.demo).concat(sampleData());render();alert(t('sampleLoaded'));};
$('#clearSample').onclick=()=>{records=records.filter(r=>!r.demo);render();alert(t('sampleCleared'));};
function sampleData(){
 const first=['Abebe','Meron','Samuel','Hanna','Yonas','Selam','Bereket','Tigist','Dawit','Rahel','Kaleb','Marta','Eyob','Lidya','Nahom','Feven','Henok','Bethlehem','Robel','Saron','Tesfaye','Almaz','Girma','Worknesh','Fikru','Zewditu','Mekonnen','Aster','Solomon','Genet'];
 const last=['Kebede','Tesfaye','Alemu','Bekele','Haile','Girma','Worku','Tadesse','Assefa','Mengistu'];
 const ago=d=>new Date(Date.now()-d*864e5).toISOString();
 return first.map((fn,i)=>{const appliedDays=[2,5,9,14,21,30,45,60][i%8]+(i%3);const status=i%9===0?'Offered':STATUSES[i%5];
  const log=i%4===0?[]:[{ts:ago(Math.max(0,appliedDays-2)),method:'Call',outcome:'Parent asked about fees'}];
  if(i===3||i===12)log.length=0; // forgotten offered/applied
  return{id:'sample'+i,demo:true,child:fn+' '+last[i%last.length],parent:(i%7===0?'':last[(i+3)%last.length]+' '+last[(i+1)%last.length]),phone:i%6===0?'':'+2519'+String(10000000+i*137913).slice(0,8),grade:GRADES[i%7],campus:['Summit (CMC)','Lancha','Vatican'][i%3],status,sibling:i%5===0,deposit:i%4===0,assessment:i%3===0,notes:i===3?'Promised place this semester — parent waiting':i%8===0?'Paper form, phone unclear':'',applied:ago(appliedDays),log};})
  .concat([{id:'sampleDup',demo:true,child:'Abebe Kebede',parent:'',phone:'+251910000000',grade:'KG',campus:'Lancha',status:'Applied',sibling:false,deposit:false,assessment:false,notes:'Possible duplicate paper form',applied:ago(18),log:[]}]);
}
render();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
