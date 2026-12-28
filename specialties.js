'use strict';
/* كتالوج تخصصات UFC — من الصفحات الرسمية ufc.dz/ar/formations و /licence و /master
   تم التحقق 28 ديسمبر 2026. صفحة العروض تقول 22 عرضاً: 17 ماستر + 5 ليسانس
   (صفحة الليسانس تعرض 4 عناوين، والحقوق يتفرع قانون عام / قانون خاص). */
const UFC_FIELDS = {
  econ:'العلوم الاقتصادية والتسيير والعلوم التجارية',
  law:'الحقوق والعلوم السياسية',
  human:'العلوم الإنسانية والاجتماعية',
  lang:'الآداب واللغات الأجنبية',
  math:'الرياضيات والإعلام الآلي',
};
const UFC_SPECIALTIES = [
  // ليسانس (5)
  {id:'lic-econ', cycle:'licence', degree:'ليسانس أكاديمي', field:'econ', name:'علوم اقتصادية وتجارية وعلوم التسيير'},
  {id:'lic-law-public', cycle:'licence', degree:'ليسانس أكاديمي', field:'law', name:'حقوق — قانون عام'},
  {id:'lic-law-private', cycle:'licence', degree:'ليسانس أكاديمي', field:'law', name:'حقوق — قانون خاص'},
  {id:'lic-media', cycle:'licence', degree:'ليسانس أكاديمي', field:'human', name:'إعلام واتصال'},
  {id:'lic-tech-english', cycle:'licence', degree:'ليسانس أكاديمي', field:'lang', name:'اللغة الإنجليزية التقنية'},
  // ماستر — اقتصاد/تسيير/تجارة (6)
  {id:'mas-accounting', cycle:'master', degree:'ماستر أكاديمي', field:'econ', name:'محاسبة'},
  {id:'mas-public-mgmt', cycle:'master', degree:'ماستر أكاديمي', field:'econ', name:'تسيير عمومي'},
  {id:'mas-org-mgmt', cycle:'master', degree:'ماستر أكاديمي', field:'econ', name:'إدارة المنظمات'},
  {id:'mas-e-admin', cycle:'master', degree:'ماستر أكاديمي', field:'econ', name:'إدارة إلكترونية'},
  {id:'mas-digital-marketing', cycle:'master', degree:'ماستر أكاديمي', field:'econ', name:'تسويق رقمي'},
  {id:'mas-bank-finance', cycle:'master', degree:'ماستر أكاديمي', field:'econ', name:'مالية البنوك والتأمينات'},
  // ماستر — حقوق (5)
  {id:'mas-business-law', cycle:'master', degree:'ماستر أكاديمي', field:'law', name:'قانون أعمال'},
  {id:'mas-admin-law', cycle:'master', degree:'ماستر أكاديمي', field:'law', name:'قانون إداري'},
  {id:'mas-labour-law', cycle:'master', degree:'ماستر أكاديمي', field:'law', name:'قانون العمل والضمان الاجتماعي'},
  {id:'mas-criminal-law', cycle:'master', degree:'ماستر أكاديمي', field:'law', name:'قانون جنائي وعلوم جنائية'},
  {id:'mas-anti-corruption', cycle:'master', degree:'ماستر أكاديمي', field:'law', name:'الشفافية ومكافحة الفساد'},
  // ماستر — إنسانية/اجتماعية (3)
  {id:'mas-pr', cycle:'master', degree:'ماستر أكاديمي', field:'human', name:'اتصال وعلاقات عامة'},
  {id:'mas-journalism', cycle:'master', degree:'ماستر أكاديمي', field:'human', name:'صحافة مطبوعة وإلكترونية'},
  {id:'mas-school-psych', cycle:'master', degree:'ماستر أكاديمي', field:'human', name:'علم النفس المدرسي'},
  // ماستر — لغات (2)
  {id:'mas-didactics', cycle:'master', degree:'ماستر أكاديمي', field:'lang', name:'التعليمية واللغات الأجنبية'},
  {id:'mas-english-mgmt', cycle:'master', degree:'ماستر أكاديمي', field:'lang', name:'الإنجليزية للمناجمنت'},
  // ماستر — رياضيات/إعلام آلي (1)
  {id:'mas-networks-security', cycle:'master', degree:'ماستر مهني', field:'math', name:'الشبكات والأمن'},
];
function specialtyById(id){ return UFC_SPECIALTIES.find(s=>s.id===id) || UFC_SPECIALTIES[0]; }
function semesterCount(spec){ return spec.cycle==='master' ? 4 : 6; }
/* قالب مقاييس مثال قابل للتعديل كلياً — ماشي برنامجاً رسمياً لأي تخصص */
function templateModules(){
  return [
    {name:'مقياس أساسي 1 (مثال)', type:'basic', coeff:2, activities:'', exam:''},
    {name:'مقياس أساسي 2 (مثال)', type:'basic', coeff:2, activities:'', exam:''},
    {name:'مقياس استكشافي (مثال)', type:'exploratory', coeff:1, activities:'', exam:''},
    {name:'مقياس منهجي (مثال)', type:'methodological', coeff:1, activities:'', exam:''},
    {name:'لغة أجنبية (أفقية)', type:'horizontal', coeff:1, activities:'', exam:''},
  ];
}
if(typeof module!=='undefined' && module.exports){
  module.exports = { UFC_FIELDS, UFC_SPECIALTIES, specialtyById, semesterCount, templateModules };
}
