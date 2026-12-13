(()=>{
const $=s=>document.querySelector(s);
let ready;
async function create(){
const c=document.createElement('canvas'),g=c.getContext('2d');
c.width=1200;c.height=1740;g.direction='rtl';
await Promise.all([500,800].map(w=>document.fonts.load(w+' 32px Tajawal','أسواق').catch(()=>{})));
const navy='#092747',teal='#00786b',white='#fff';
function rect(x,y,w,h,r,color){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function line(t,x,y,size,color=navy,weight=800,width=1050,align='right'){g.fillStyle=color;g.textAlign=align;g.font=weight+' '+size+'px Tajawal,Arial,sans-serif';g.fillText(t,x,y,width)}
rect(0,0,1200,1740,0,'#edf6fa');rect(0,0,1200,265,0,navy);
line('ASWAQ GROUP',1130,65,40,'#5ae9d4');line('كيف نسوّق مشروعي جمعيتكم؟',1130,147,58,white);
line('باقات التسويق لمرة واحدة عبر البريد الإلكتروني',1130,214,36,white,500);
let logo=$('.brand-icon');if(logo.naturalWidth){rect(58,50,145,145,30,white);g.drawImage(logo,73,65,115,115)}
document.querySelectorAll('.flow article').forEach((el,i)=>{
let y=290+146*i;rect(45,y,1110,132,20,white);rect(1030,y+30,76,76,38,teal);
let [n,t]=el.querySelector('h3').textContent.split('. ');
line(n,1068,y+82,40,white,800,64,'center');line(t,998,y+53,36,navy,800,895);
line(el.querySelector('p').textContent,998,y+103,30,'#25465e',500,900)
});
rect(45,1320,1110,201,20,navy);line('مشروعان   •   ٣٠ يومًا من اعتماد المحتوى   •   تبدأ من ١٬٥٠٠ ريال',600,1387,35,white,800,1050,'center');
line('يختلف عدد الجهات المستهدفة حسب الباقة المختارة.',600,1441,30,'#55e6cf',800,1050,'center');
line('رسوم لمرة واحدة دون عمولة أو نسبة من التبرعات',600,1491,29,white,500,1050,'center');
line('يصل الدعم المالي إلى حساب الجمعية المعتمد أو متجرها الإلكتروني.',600,1574,30,navy,800,1100,'center');
line('ويُنسَّق الدعم العيني مباشرةً مع الجمعية.',600,1620,30,navy,800,1100,'center');
rect(0,1660,1200,80,0,teal);g.direction='ltr';line('055 115 7297     |     info@aswaq.group     |     aswaq.group',600,1713,33,white,800,1120,'center');
return new Promise(res=>c.toBlob(res,'image/png'))
}
function save(file){let a=document.createElement('a');a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
async function run(share){let msg=$('#msg');msg.textContent='';try{
let file=new File([await (ready??=create())],'ASWAQ-steps.png',{type:'image/png'});
if(share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:document.title});return}
save(file);if(share)msg.textContent='تم طلب تنزيل الصورة لمشاركتها من جهازك.'
}catch(e){if(e.name!=='AbortError'){ready=null;msg.textContent='تعذّر تجهيز الصورة. أعد المحاولة.'}}}
$('#share').onclick=()=>run(true);$('#download').onclick=()=>run(false);
})();