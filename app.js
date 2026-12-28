'use strict';
/* بوابة طالب تجريبية HiTech AI — بيانات وهمية فقط، بلا أي اتصال خارجي. */

/* --- منطق حساب المعدل (نفس منطق حاسبة UFC المستقلة) --- */
const WEIGHTS = {
  new:     { basic:[0.4,0.6], exploratory:[0.6,0.4], methodological:[0.6,0.4], horizontal:[0,1] },
  unified: { basic:[0.4,0.6], exploratory:[0.4,0.6], methodological:[0.4,0.6], horizontal:[0,1] },
  old:     { basic:[0.5,0.5], exploratory:[0.5,0.5], methodological:[0.5,0.5], horizontal:[0,1] },
};
const TYPE_LABEL = { basic:'أساسية', exploratory:'استكشافية', methodological:'منهجية', horizontal:'أفقية' };
function validGrade(v){ return v!=='' && v!==null && v!==undefined && isFinite(+v) && +v>=0 && +v<=20; }
function moduleAverage(mode,m){
  const w=(WEIGHTS[mode]||WEIGHTS.new)[m.type]||WEIGHTS.new.basic;
  if(!validGrade(m.exam)) return null;
  if(w[0]===0) return +m.exam;
  if(!validGrade(m.activities)) return null;
  return (+m.activities)*w[0] + (+m.exam)*w[1];
}
function neededExam(mode,m,target){
  target = target===undefined?10:target;
  const w=(WEIGHTS[mode]||WEIGHTS.new)[m.type]||WEIGHTS.new.basic;
  if(w[0]===0) return {kind:'value',value:target};
  if(!validGrade(m.activities)) return null;
  const need=(target-(+m.activities)*w[0])/w[1];
  if(need<=0) return {kind:'guaranteed',value:0};
  if(need>20) return {kind:'impossible',value:need};
  return {kind:'value',value:need};
}
function semesterAverage(mode,modules){
  let sum=0,coeffSum=0,counted=0;
  for(const m of modules){
    const avg=moduleAverage(mode,m);
    if(avg===null || !(+m.coeff>0)) continue;
    sum+=avg*(+m.coeff); coeffSum+=+m.coeff; counted++;
  }
  return {average:coeffSum?sum/coeffSum:null, coeffSum, counted, total:modules.length};
}
function mention(avg){
  if(avg===null||avg===undefined) return '—';
  if(avg<10) return 'دون المعدل';
  if(avg<12) return 'مقبول';
  if(avg<14) return 'قريب من الحسن';
  if(avg<16) return 'حسن';
  if(avg<17) return 'جيد';
  if(avg<18) return 'جيد جداً';
  return 'ممتاز';
}
if(typeof module!=='undefined' && module.exports){
  module.exports={WEIGHTS,moduleAverage,neededExam,semesterAverage,mention};
}

/* --- بيانات تجريبية --- */
const STUDENT = {
  name:'طالب تجريبي — أمين بن يوسف', id:'DEMO-2026',
  specialtyId:'lic-law-private', year:'السنة الثانية ليسانس',
  group:'الفوج 3 — القسم ب', td:'مجموعة الأعمال الموجهة 5',
  centre:'مركز جامعي تجريبي', birth:'—',
};
function demoGrades(){
  return {
    'lic-law-private|1':[
      {name:'القانون المدني',type:'basic',coeff:3,activities:15,exam:10},
      {name:'مدخل للعلوم القانونية',type:'basic',coeff:2,activities:14,exam:12},
      {name:'تاريخ النظم القانونية',type:'exploratory',coeff:1,activities:16,exam:11},
      {name:'منهجية البحث القانوني',type:'methodological',coeff:1,activities:13,exam:''},
      {name:'لغة أجنبية',type:'horizontal',coeff:1,activities:'',exam:11},
      {name:'إعلام آلي',type:'horizontal',coeff:1,activities:'',exam:14.5},
    ],
    'lic-law-private|2':[
      {name:'القانون التجاري',type:'basic',coeff:3,activities:12,exam:9},
      {name:'القانون الإداري',type:'basic',coeff:2,activities:15.5,exam:13},
      {name:'اقتصاد سياسي',type:'exploratory',coeff:1,activities:11,exam:12},
      {name:'منهجية إعداد المذكرة',type:'methodological',coeff:1,activities:17,exam:15},
      {name:'إنجليزية قانونية',type:'horizontal',coeff:1,activities:'',exam:9.5},
    ],
  };
}
const SCHEDULE = [
  {day:'السبت', sessions:[
    {time:'09:00 – 10:30', name:'القانون المدني (محاضرة)', where:'المدرج أ · أستاذ تجريبي'},
    {time:'10:45 – 12:15', name:'مدخل للعلوم القانونية', where:'القاعة 12 · أستاذة تجريبية'}]},
  {day:'الأحد', sessions:[
    {time:'13:00 – 14:30', name:'أعمال موجهة — قانون مدني', where:'القاعة 5 · مجموعة 5'}]},
  {day:'الاثنين', sessions:[
    {time:'09:00 – 10:30', name:'تاريخ النظم القانونية', where:'عن بعد (أرضية تجريبية)'},
    {time:'15:00 – 16:30', name:'لغة أجنبية', where:'القاعة 8'}]},
  {day:'الثلاثاء', sessions:[]},
  {day:'الأربعاء', sessions:[
    {time:'10:45 – 12:15', name:'منهجية البحث القانوني', where:'عن بعد (أرضية تجريبية)'}]},
  {day:'الخميس', sessions:[
    {time:'09:00 – 12:15', name:'تجمع حضوري — مقاييس أساسية', where:'المركز التجريبي · المدرج ب'}]},
];
const EXAM_SEED = [
  {name:'القانون المدني', inDays:3, time:'09:00', room:'المدرج أ'},
  {name:'مدخل للعلوم القانونية', inDays:6, time:'13:00', room:'القاعة 12'},
  {name:'تاريخ النظم القانونية', inDays:10, time:'09:00', room:'المدرج ب'},
  {name:'لغة أجنبية', inDays:14, time:'10:45', room:'القاعة 8'},
];
const NOTICES = [
  {when:'اليوم', text:'تذكير تجريبي: آخر أجل لإيداع نشاط منهجية البحث هو نهاية الأسبوع.'},
  {when:'أمس', text:'رزنامة امتحانات السداسي الأول متوفرة في قسم الامتحانات (بيانات وهمية).'},
  {when:'قبل 3 أيام', text:'تأكد من فوجك ومجموعة الأعمال الموجهة في قسم الأفواج والتسجيلات.'},
];

if(typeof document!=='undefined'){
const $=s=>document.querySelector(s);
const KEY='webetu-hitech-demo-v1';
const fmt=v=>v===null||v===undefined?'—':(+v).toFixed(2);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

let state = load() || fresh();
function fresh(){ return {mode:'new', specialtyId:STUDENT.specialtyId, semester:1,
  data:demoGrades(), meal:null, theme:'dark'}; }
function load(){ try{ const s=JSON.parse(localStorage.getItem(KEY));
  return s&&s.data? Object.assign(fresh(),s):null; }catch(e){ return null; } }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(state)); }catch(e){} }
function spec(){ return specialtyById(state.specialtyId); }
function key(){ return state.specialtyId+'|'+state.semester; }
function modules(){
  if(!state.data[key()]) state.data[key()]=templateModules();
  return state.data[key()];
}

/* --- التنقل --- */
const VIEWS=[
  ['home','🏠','الرئيسية'],['card','🪪','بطاقة الطالب'],['grades','📊','النقاط والمعدل'],
  ['schedule','🗓️','جدول التوقيت'],['exams','📝','الامتحانات'],['groups','👥','الأفواج والتسجيلات'],
  ['services','🍽️','الإطعام والخدمات'],['settings','⚙️','الإعدادات'],
];
let current='home';
function buildNav(){
  const html=VIEWS.map(([id,ic,label])=>
    `<button data-view="${id}" aria-current="${id===current?'page':'false'}"><span class="ic" aria-hidden="true">${ic}</span>${label}</button>`).join('');
  $('#sideNav').innerHTML=html; $('#bottomNav').innerHTML=html;
  document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.view)));
}
function show(id){
  current=id;
  VIEWS.forEach(([v])=>{ $('#view-'+v).hidden = v!==id; });
  const v=VIEWS.find(x=>x[0]===id);
  $('#viewTitle').textContent=v[2];
  $('#viewSub').textContent=spec().degree+' · '+spec().name+' · السداسي '+state.semester;
  buildNav(); RENDER[id](); window.scrollTo({top:0});
}

/* --- الرئيسية --- */
function examDate(e){ const d=new Date(); d.setDate(d.getDate()+e.inDays); return d; }
function dateAr(d){ return d.toLocaleDateString('ar-DZ',{weekday:'long',day:'numeric',month:'long',year:'numeric'}); }
function renderHome(){
  const r=semesterAverage(state.mode,modules());
  const next=EXAM_SEED[0];
  $('#view-home').innerHTML=`
    <div class="card"><h3>أهلاً، ${esc(STUDENT.name)} <span class="demo-tag">DEMO</span></h3>
      <p class="fine" style="margin:0">${esc(spec().degree)} · ${esc(spec().name)} · ${esc(STUDENT.group)}</p></div>
    <div class="grid">
      <div class="card"><h3>معدل السداسي ${state.semester}</h3>
        <div class="big-avg"><span class="num ${r.average!==null&&r.average<10?'ko':'ok'}">${fmt(r.average)}</span><small> /20</small></div>
        <p class="fine">${r.average===null?'ما كاش علامات محسوبة بعد':esc(mention(r.average))+' · '+r.counted+'/'+r.total+' مقاييس محسوبة'}</p>
        <button class="btn small" data-go="grades">شوف النقاط</button></div>
      <div class="card"><h3>أقرب امتحان</h3>
        <p style="margin:0"><b>${esc(next.name)}</b></p>
        <p class="fine">${dateAr(examDate(next))} · <span class="num">${next.time}</span> · ${esc(next.room)}</p>
        <p class="fine">باقي <b class="num">${next.inDays}</b> أيام (تاريخ تجريبي متحرك)</p>
        <button class="btn small" data-go="exams">رزنامة الامتحانات</button></div>
      <div class="card"><h3>بطاقتي</h3>
        <p class="fine">رقم تجريبي <span class="num">${STUDENT.id}</span> · ${esc(STUDENT.centre)}</p>
        <button class="btn small" data-go="card">عرض بطاقة الطالب</button></div>
    </div>
    <div class="card"><h3>إشعارات</h3>
      ${NOTICES.map(n=>`<div class="notice"><time>${esc(n.when)}</time><span>${esc(n.text)}</span></div>`).join('')}
    </div>
    <div class="grid">
      ${[['schedule','🗓️','جدول التوقيت'],['groups','👥','الأفواج والتسجيلات'],['services','🍽️','حجز وجبة تجريبي']]
        .map(([id,ic,t])=>`<button class="btn shortcut" data-go="${id}"><span class="ic">${ic}</span>${t}</button>`).join('')}
    </div>`;
  bindGo('#view-home');
}
function bindGo(sel){ document.querySelectorAll(sel+' [data-go]').forEach(b=>
  b.addEventListener('click',()=>show(b.dataset.go))); }

/* --- بطاقة الطالب --- */
function qrSvg(){
  /* نمط زخرفي محلي، ماشي QR حقيقي ولا يحمل بيانات */
  let cells='',seed=42;
  const rnd=()=>{ seed=(seed*1103515245+12345)%2147483648; return seed/2147483648; };
  for(let y=0;y<21;y++)for(let x=0;x<21;x++){
    const corner=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13);
    const on=corner? (x===0||x===6||y===0||y===6||x===14||x===20||y===14||y===20||(x>1&&x<5&&y>1&&y<5)||(x>15&&x<19&&y>1&&y<5)||(x>1&&x<5&&y>15&&y<19)) : rnd()>0.52;
    if(on) cells+=`<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg viewBox="0 0 21 21" role="img" aria-label="رمز زخرفي تجريبي"><rect width="21" height="21" fill="#fff"/><g fill="#12203a">${cells}</g></svg>`;
}
function renderCard(){
  $('#view-card').innerHTML=`
    <div class="student-card">
      <div class="row">
        <div class="avatar" aria-hidden="true">أ</div>
        <div style="flex:1;min-width:0">
          <h3>${esc(STUDENT.name)}</h3>
          <div class="meta">${esc(spec().degree)} · ${esc(spec().name)}</div>
          <div class="meta">${esc(STUDENT.year)} · ${esc(STUDENT.group)}</div>
        </div>
        <div class="qr">${qrSvg()}</div>
      </div>
      <div style="margin-top:16px">
        <div class="kv"><span>الرقم التجريبي</span><b class="num">${STUDENT.id}</b></div>
        <div class="kv"><span>المركز</span><b>${esc(STUDENT.centre)}</b></div>
        <div class="kv"><span>مجموعة الأعمال الموجهة</span><b>${esc(STUDENT.td)}</b></div>
        <div class="kv"><span>الحالة</span><b>مسجل — نسخة تجريبية</b></div>
      </div>
    </div>
    <p class="fine" style="text-align:center">الرمز زخرفي مولّد محلياً للعرض، ما يحمل حتى معلومة وما يصلحش للتحقق.</p>`;
}

/* --- النقاط وحساب المعدل --- */
let gradeSearch='';
function specOptions(filter){
  const f=(filter||'').trim();
  const groups={};
  UFC_SPECIALTIES.forEach(s=>{
    if(f && !(s.name.includes(f)||UFC_FIELDS[s.field].includes(f)||s.degree.includes(f))) return;
    const g=s.degree+' — '+UFC_FIELDS[s.field];
    (groups[g]=groups[g]||[]).push(s);
  });
  const html=Object.entries(groups).map(([g,list])=>
    `<optgroup label="${esc(g)}">${list.map(s=>
      `<option value="${s.id}"${s.id===state.specialtyId?' selected':''}>${esc(s.name)}</option>`).join('')}</optgroup>`).join('');
  return html||'<option value="">ما كاش تخصص يطابق البحث</option>';
}
function renderGrades(){
  const mods=modules(), r=semesterAverage(state.mode,mods);
  const semOpts=Array.from({length:semesterCount(spec())},(_,i)=>i+1)
    .map(n=>`<option value="${n}"${n===state.semester?' selected':''}>السداسي ${n}</option>`).join('');
  const shown=mods.map((m,i)=>({m,i})).filter(({m})=>
    !gradeSearch || m.name.includes(gradeSearch));
  $('#view-grades').innerHTML=`
    <div class="card">
      <h3>التخصص والسداسي</h3>
      <div class="controls">
        <label>ابحث في تخصصات UFC الـ<span class="num">${UFC_SPECIALTIES.length}</span>
          <input id="specSearch" type="search" placeholder="مثال: محاسبة، قانون، إنجليزية…" value=""></label>
        <label>التخصص<select id="specSel">${specOptions('')}</select></label>
        <label>السداسي<select id="semSel">${semOpts}</select></label>
      </div>
      <p class="fine" style="margin:10px 0 0">📌 قالب قابل للتعديل — عدّل المقاييس والمعاملات حسب مركزك وتخصصك. علامات كل تخصص/سداسي تتحفظ وحدها في جهازك.
      القائمة من الصفحات الرسمية لجامعة التكوين المتواصل (تحقق 28 ديسمبر 2026)، والمقاييس أمثلة ماشي برنامجاً رسمياً.</p>
    </div>
    <div class="card">
      <h3>نظام الحساب</h3>
      <div class="modes">
        <label><input type="radio" name="mode" value="new"${state.mode==='new'?' checked':''}>الجديد 60/40 حسب نوع الوحدة
          <small>أساسية 60 امتحان/40 نشاطات · استكشافية ومنهجية 40/60 · أفقية 100 امتحان</small></label>
        <label><input type="radio" name="mode" value="unified"${state.mode==='unified'?' checked':''}>60/40 موحّد
          <small>الكل 60 امتحان/40 نشاطات · أفقية 100 امتحان</small></label>
        <label><input type="radio" name="mode" value="old"${state.mode==='old'?' checked':''}>القديم 50/50
          <small>50 امتحان/50 نشاطات · أفقية 100 امتحان</small></label>
      </div>
      <p class="fine" style="margin:10px 0 0">النسب بعد القرار 2039 فيها قراءات مختلفة، تأكد من مركزك.
      <a href="https://ufc-moyenne.vercel.app" target="_blank" rel="noopener" style="color:var(--accent)">الحاسبة المستقلة لكل التخصصات ↗</a></p>
    </div>
    <div class="card">
      <div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        <div class="big-avg"><span class="num ${r.average!==null&&r.average<10?'ko':'ok'}">${fmt(r.average)}</span><small> /20</small></div>
        <div><b>${r.average===null?'ما كاش علامات محسوبة بعد':esc(mention(r.average))+(r.average>=10?' — ناجح ✅':' — تحت 10')}</b>
        <p class="fine" style="margin:2px 0">المقاييس المحسوبة <span class="num">${r.counted}/${r.total}</span> · مجموع المعاملات <span class="num">${r.coeffSum||'—'}</span></p></div>
      </div>
      <div class="barwrap"><div class="bar ${r.average!==null&&r.average<10?'ko':''}" style="width:${r.average?Math.min(100,r.average/20*100):0}%"></div></div>
    </div>
    <label style="margin:4px 0">ابحث في المقاييس
      <input id="gradeSearch" type="search" placeholder="اسم المقياس…" value="${esc(gradeSearch)}"></label>
    <div id="moduleList">
    ${shown.length?shown.map(({m,i})=>moduleCard(m,i)).join(''):
      '<div class="card">ما كاش مقياس يطابق البحث.</div>'}
    </div>
    <div class="actions">
      <button class="btn primary" id="addModule">➕ زيد مقياس</button>
      <button class="btn" id="printGrades">🖨️ طباعة كشف النقاط</button>
      <button class="btn" id="resetTemplate">إعادة قالب المثال</button>
    </div>
    <div class="card tablewrap"><h3>كشف النقاط — ${esc(spec().name)} · السداسي ${state.semester}</h3>
      <table><thead><tr><th>المقياس</th><th>نوع الوحدة</th><th>المعامل</th><th>النشاطات</th><th>الامتحان</th><th>المعدل</th><th>التقدير</th></tr></thead>
      <tbody>${mods.map(m=>{const a=moduleAverage(state.mode,m);return `<tr>
        <td>${esc(m.name||'—')}</td><td>${TYPE_LABEL[m.type]}</td><td class="num">${esc(m.coeff)}</td>
        <td class="num">${m.activities===''?'—':esc(m.activities)}</td>
        <td class="num">${m.exam===''?'—':esc(m.exam)}</td>
        <td class="num ${a===null?'':a>=10?'ok':'ko'}"><b>${fmt(a)}</b></td>
        <td>${a===null?'ناقص':esc(mention(a))}</td></tr>`;}).join('')}
      </tbody></table>
      <p class="fine">كشف تجريبي ببيانات وهمية/مدخلة يدوياً، ماشي وثيقة رسمية.</p></div>`;

  $('#specSearch').addEventListener('input',e=>{ $('#specSel').innerHTML=specOptions(e.target.value); });
  $('#specSel').addEventListener('change',e=>{
    if(!e.target.value) return;
    state.specialtyId=e.target.value;
    if(state.semester>semesterCount(spec())) state.semester=1;
    save(); show('grades');
  });
  $('#semSel').addEventListener('change',e=>{ state.semester=+e.target.value; save(); show('grades'); });
  document.querySelectorAll('input[name=mode]').forEach(rd=>rd.addEventListener('change',()=>{
    state.mode=rd.value; save(); renderGrades();
  }));
  $('#gradeSearch').addEventListener('input',e=>{
    gradeSearch=e.target.value;
    const pos=e.target.selectionStart; renderGrades();
    const el=$('#gradeSearch'); el.focus(); el.setSelectionRange(pos,pos);
  });
  $('#addModule').addEventListener('click',()=>{
    modules().push({name:'',type:'basic',coeff:1,activities:'',exam:''}); save(); renderGrades();
  });
  $('#printGrades').addEventListener('click',()=>window.print());
  $('#resetTemplate').addEventListener('click',()=>{
    state.data[key()]=templateModules(); save(); renderGrades();
  });
  bindModuleInputs();
}
function moduleCard(m,i){
  const w=WEIGHTS[state.mode][m.type], avg=moduleAverage(state.mode,m);
  let hint='';
  if(avg===null && !validGrade(m.exam)){
    const need=neededExam(state.mode,m);
    if(need){
      if(need.kind==='guaranteed') hint='✅ 10 مضمونة في هذا المقياس حتى لو جبت 0 في الامتحان';
      else if(need.kind==='impossible') hint='⚠️ حتى بـ20 في الامتحان ما توصلش 10 هنا (لازم <span class="num">'+fmt(need.value)+'</span>)';
      else hint='🎯 لازمك <b class="num">'+fmt(need.value)+'</b> في الامتحان باش توصل 10 في هذا المقياس';
    }
  }
  return `<article class="module" data-i="${i}">
    <div class="m-head"><span class="m-num num">${i+1}</span>
      <input class="m-name" data-k="name" placeholder="اسم المقياس" value="${esc(m.name)}" aria-label="اسم المقياس">
      <button class="del" data-del aria-label="حذف المقياس">✕</button></div>
    <div class="m-grid">
      <label>نوع الوحدة<select data-k="type">${Object.keys(TYPE_LABEL).map(t=>
        `<option value="${t}"${t===m.type?' selected':''}>${TYPE_LABEL[t]}</option>`).join('')}</select></label>
      <label>المعامل<input class="num" data-k="coeff" type="number" inputmode="decimal" min="0.5" max="10" step="0.5" value="${esc(m.coeff)}"></label>
      <label>النشاطات /20 ${w[0]===0?'<small>(ما تتحسبش)</small>':'<small class="num">'+Math.round(w[0]*100)+'%</small>'}
        <input class="num ${m.activities!==''&&!validGrade(m.activities)?'bad':''}" data-k="activities" type="number" inputmode="decimal" min="0" max="20" step="0.25" placeholder="—" value="${esc(m.activities)}"${w[0]===0?' disabled':''}></label>
      <label>الامتحان /20 <small class="num">${Math.round(w[1]*100)}%</small>
        <input class="num ${m.exam!==''&&!validGrade(m.exam)?'bad':''}" data-k="exam" type="number" inputmode="decimal" min="0" max="20" step="0.25" placeholder="—" value="${esc(m.exam)}"></label>
    </div>
    <div class="m-foot"><span>معدل المقياس · ${avg===null?'ناقص':esc(mention(avg))}</span>
      <b class="num ${avg===null?'':avg>=10?'ok':'ko'}">${fmt(avg)}</b></div>
    ${hint?`<p class="hint">${hint}</p>`:''}
  </article>`;
}
function bindModuleInputs(){
  document.querySelectorAll('#moduleList .module').forEach(card=>{
    const i=+card.dataset.i;
    card.querySelectorAll('[data-k]').forEach(el=>{
      el.addEventListener('input',()=>{
        modules()[i][el.dataset.k]=el.value; save();
        if(el.dataset.k==='type'){ renderGrades(); return; }
        /* تحديث النتيجة والكشف بلا فقدان التركيز: إعادة رسم خفيفة عند التغيير الكامل */
        const avg=moduleAverage(state.mode,modules()[i]);
        const b=card.querySelector('.m-foot b');
        b.textContent=fmt(avg); b.className='num '+(avg===null?'':avg>=10?'ok':'ko');
      });
      el.addEventListener('change',()=>{ save(); renderGrades(); });
    });
    card.querySelector('[data-del]').addEventListener('click',()=>{
      modules().splice(i,1); save(); renderGrades();
    });
  });
}

/* --- جدول التوقيت --- */
function renderSchedule(){
  const today=new Date().toLocaleDateString('ar-DZ',{weekday:'long'});
  $('#view-schedule').innerHTML=SCHEDULE.map(d=>`
    <div class="day ${d.day===today?'today':''}">
      <h4>${d.day}${d.day===today?' <span class="tag done">اليوم</span>':''}</h4>
      ${d.sessions.length?d.sessions.map(s=>`
        <div class="session"><span class="time num">${s.time}</span>
        <span>${esc(s.name)}</span><span class="where">${esc(s.where)}</span></div>`).join('')
        :'<p class="fine" style="margin:0">ما كاش حصص — نهار للمراجعة.</p>'}
    </div>`).join('')+
    '<p class="fine">جدول تجريبي بأسماء وقاعات وهمية.</p>';
}

/* --- الامتحانات --- */
function renderExams(){
  $('#view-exams').innerHTML='<div class="grid">'+EXAM_SEED.map(e=>`
    <div class="card"><h3>${esc(e.name)}</h3>
      <div class="count num">${e.inDays}</div>
      <p class="fine" style="margin:0">يوم باقي · ${dateAr(examDate(e))}<br>
      التوقيت <span class="num">${e.time}</span> · ${esc(e.room)}</p></div>`).join('')+'</div>'+
    '<p class="fine">تواريخ تجريبية تتولد نسبياً من اليوم باش تبقى دايماً قادمة في العرض.</p>';
}

/* --- الأفواج والتسجيلات --- */
function renderGroups(){
  $('#view-groups').innerHTML=`
    <div class="grid">
      <div class="card"><h3>الفوج والقسم</h3>
        <div class="kv"><span>التخصص</span><b>${esc(spec().name)}</b></div>
        <div class="kv"><span>الطور</span><b>${esc(spec().degree)}</b></div>
        <div class="kv"><span>الفوج</span><b>${esc(STUDENT.group)}</b></div>
        <div class="kv"><span>الأعمال الموجهة</span><b>${esc(STUDENT.td)}</b></div>
        <div class="kv"><span>المركز</span><b>${esc(STUDENT.centre)}</b></div></div>
      <div class="card"><h3>حالة التسجيلات (تجريبية)</h3>
        <ul class="steps">
          <li class="done"><span class="dot">✓</span><span>التسجيل الإداري <span class="tag done">مكتمل</span></span></li>
          <li class="done"><span class="dot">✓</span><span>دفع حقوق التسجيل <span class="tag done">مكتمل</span></span></li>
          <li class="done"><span class="dot">✓</span><span>التسجيل البيداغوجي في المقاييس <span class="tag done">مكتمل</span></span></li>
          <li><span class="dot">…</span><span>استلام بطاقة الطالب الرسمية <span class="tag wait">في الانتظار</span></span></li>
        </ul></div>
    </div>
    <p class="fine">حالات وهمية لعرض الفكرة، ما تعكسش وضعية أي طالب حقيقي.</p>`;
}

/* --- الإطعام والخدمات --- */
function renderServices(){
  const days=['غداً','بعد غد','اليوم الموالي'];
  const meal=state.meal;
  $('#view-services').innerHTML=`
    <div class="card"><h3>🍽️ حجز وجبة — تجريبي</h3>
      <div class="controls" style="grid-template-columns:1fr 1fr">
        <label>اليوم<select id="mealDay">${days.map(d=>
          `<option${meal&&meal.day===d?' selected':''}>${d}</option>`).join('')}</select></label>
        <label>الوجبة<select id="mealType">${['غداء','عشاء'].map(t=>
          `<option${meal&&meal.type===t?' selected':''}>${t}</option>`).join('')}</select></label>
      </div>
      <div class="actions"><button class="btn primary" id="bookMeal">أكّد الحجز التجريبي</button>
      ${meal?'<button class="btn" id="cancelMeal">إلغاء الحجز</button>':''}</div>
      <p class="fine" id="mealMsg">${meal?
        '✅ محجوز تجريبياً: '+esc(meal.type)+' · '+esc(meal.day)+' — الحجز محلي في جهازك برك، ما تبعث لحتى مطعم جامعي.':
        'الحجز يتحفظ محلياً في جهازك برك للعرض، ما يوصل لحتى جهة.'}</p></div>
    <div class="grid">
      ${[['📚','المكتبة الرقمية'],['📄','طلب الوثائق'],['🚌','النقل الجامعي'],['🏠','الإيواء']]
        .map(([ic,t])=>`<div class="card"><h3>${ic} ${t}</h3>
          <p class="fine">خدمة عرض فقط في هذه النسخة.</p>
          <button class="btn small" disabled>قريباً</button></div>`).join('')}
    </div>`;
  $('#bookMeal').addEventListener('click',()=>{
    state.meal={day:$('#mealDay').value,type:$('#mealType').value}; save(); renderServices();
  });
  const c=$('#cancelMeal');
  if(c) c.addEventListener('click',()=>{ state.meal=null; save(); renderServices(); });
}

/* --- الإعدادات --- */
function renderSettings(){
  $('#view-settings').innerHTML=`
    <div class="card"><h3>حول هذه النسخة</h3>
      <p class="warn">⚠️ نسخة تجريبية مستقلة من HiTech AI لعرض الفكرة، ماشي رسمية وماشي تابعة لوزارة التعليم العالي ولا UFC، وكل البيانات وهمية. ما تدخّلش حسابك الحقيقي هنا.</p>
      <p class="fine">ما كاش اسم مستخدم ولا كلمة سر، ما كاش اتصال بـProgres ولا بأي API رسمي، وما كاش جمع بيانات ولا تتبع.
      تخصصات UFC الـ<span class="num">${UFC_SPECIALTIES.length}</span> من الصفحات الرسمية لجامعة التكوين المتواصل (تحقق 28 ديسمبر 2026)،
      والمقاييس قوالب مثال قابلة للتعديل ماشي برامج رسمية.</p></div>
    <div class="card"><h3>البيانات المحلية</h3>
      <p class="fine">العلامات والحجوزات التجريبية تتحفظ غير في هذا الجهاز (localStorage).</p>
      <div class="actions">
        <button class="btn" id="resetDemo">إعادة البيانات الوهمية</button>
        <button class="btn" id="wipeLocal">مسح كل البيانات المحلية</button>
      </div>
      <p class="fine" id="setMsg"></p></div>`;
  $('#resetDemo').addEventListener('click',()=>{
    const theme=state.theme; state=fresh(); state.theme=theme; save(); show('settings');
    $('#setMsg').textContent='رجعت البيانات الوهمية كما كانت ✅';
  });
  $('#wipeLocal').addEventListener('click',()=>{
    try{ localStorage.removeItem(KEY); }catch(e){}
    state=fresh(); save(); show('settings');
    $('#setMsg').textContent='تمسحت البيانات المحلية ورجعت نسخة نظيفة ✅';
  });
}

const RENDER={home:renderHome,card:renderCard,grades:renderGrades,schedule:renderSchedule,
  exams:renderExams,groups:renderGroups,services:renderServices,settings:renderSettings};

/* --- الإقلاع --- */
function applyTheme(){ document.body.classList.toggle('light',state.theme==='light'); }
$('#themeBtn').addEventListener('click',()=>{
  state.theme=state.theme==='light'?'dark':'light'; save(); applyTheme();
});
let deferred=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault(); deferred=e; $('#installBtn').hidden=false;
});
$('#installBtn').addEventListener('click',async()=>{
  if(deferred){ deferred.prompt(); deferred=null; $('#installBtn').hidden=true; }
});
$('#enterDemo').addEventListener('click',()=>{
  try{ sessionStorage.setItem('webetu-demo-entered','1'); }catch(e){}
  $('#gate').hidden=true; $('#app').hidden=false; show('home');
});
applyTheme();
let entered=false;
try{ entered=sessionStorage.getItem('webetu-demo-entered')==='1'; }catch(e){}
if(entered){ $('#gate').hidden=true; $('#app').hidden=false; show('home'); }
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
}
