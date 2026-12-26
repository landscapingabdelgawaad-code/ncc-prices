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
