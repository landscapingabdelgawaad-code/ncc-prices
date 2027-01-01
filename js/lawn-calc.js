/* حساب النجيل الموحّد لموقعي الأسعار — مقاس اللفة ونسبة الهالك في مكان واحد */
(function(){
  var L={ROLL_SIZE:0.5, WASTE:0.05};
  L.compute=function(area,price){
    area=Math.round((area>0?area:0)*10)/10;
    var qty=Math.round(area*(1+L.WASTE)*10)/10;
    var rolls=qty>0?Math.ceil(qty/L.ROLL_SIZE):0;
    var cost=Math.round(qty*(price>0?price:0));
    return {area:area,qty:qty,rolls:rolls,cost:cost};
  };
  L.rollLabel=function(){return L.ROLL_SIZE+' م²';};
  window.LAWN=L;
})();

/* تصحيح أرقام الهيرو من index.json — البناء بيحط الأرقام في الصفحة، والسكربت ده بيثبّتها لو اتغيّرت */
(function(){
  function fix(){
    var map={"سعر معلن":"1,977","صنف":"1,285","أقسام":"28","قسم":"28","قسمًا":"28"};
    var n=0;
    document.querySelectorAll('#root li').forEach(function(li){
      var sp=li.querySelector('span'),b=li.querySelector('b');
      if(!sp||!b)return;
      var k=(sp.textContent||'').trim();
      if(map[k] && b.textContent!==map[k]){b.textContent=map[k];n++;}
    });
    return n;
  }
  function boot(){ setTimeout(fix,250); setTimeout(fix,1200); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
