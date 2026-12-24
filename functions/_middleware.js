const BRAND = "مشتل الشروق النموذجي (NCC)";
const TEL = "201080703003";
const ORDER_TEL = "201014822210";

const CSS = `<style>
.ordb{display:inline-block;background:#0f6b3f;color:#fff;border-radius:7px;padding:2px 8px;font-size:11px;text-decoration:none;margin:2px 4px;white-space:nowrap}
.ordb:hover{background:#148a51}
</style>`;

const JS = `<script>(function(){try{
var BRAND=${JSON.stringify(BRAND)},TEL=${JSON.stringify(TEL)},ORDER_TEL=${JSON.stringify(ORDER_TEL)};
function wa(t,isOrder){return "https://wa.me/"+(isOrder?ORDER_TEL:TEL)+"?text="+encodeURIComponent(t);}
function apply(){
document.querySelectorAll(".card").forEach(function(card){
 if(card.getAttribute("data-ord")||card.querySelector(".ord"))return;card.setAttribute("data-ord","1");
 var img=card.querySelector(".ch img");
 if(img&&!img.closest("a")){var a=document.createElement("a");a.href=img.getAttribute("src");a.target="_blank";a.rel="noopener";img.parentNode.insertBefore(a,img);a.appendChild(img);}
 var nm=card.querySelector(".nm"),name=nm?nm.textContent.trim():"";
 card.querySelectorAll(".rw").forEach(function(rw){
  if(rw.querySelector(".ordb"))return;
  var sz=rw.querySelector(".sz"),pr=rw.querySelector(".pr");
  var sizeTxt=sz?sz.textContent.trim():"",priceTxt=pr?pr.textContent.trim():"";
  var has=pr&&/ج\.م/.test(priceTxt);
  var col=card.getAttribute("data-selected-color");
  var b=document.createElement("a");b.className="ordb";b.target="_blank";b.rel="noopener";
  b.textContent=has?"اطلب على واتساب":"استفسار";
  b.href=wa(has?("السلام عليكم، عايز أطلب من "+BRAND+": "+name+" — "+sizeTxt+" — "+priceTxt+(col?" — اللون: "+col:"")):("السلام عليكم، عايز أعرف سعر "+name+" — "+sizeTxt),has);
  rw.appendChild(b);
 });
});
document.querySelectorAll("td.sizes").forEach(function(td){
 if(td.getAttribute("data-ord"))return;td.setAttribute("data-ord","1");
 var st=td.parentNode.querySelector("strong"),name=st?st.textContent.trim():"";
 td.innerHTML=td.innerHTML.split(/<br\\s*\\/?>/i).map(function(line){
  if(!line.trim())return line;
  var plain=line.replace(/<[^>]+>/g," ").replace(/\\s+/g," ").trim();
  var has=/([\\d,]{3,})\\s*ج\\.م/.test(plain);
  var b=' <a class="ordb" target="_blank" rel="noopener" href="'+wa(has?("السلام عليكم، عايز أطلب من "+BRAND+": "+name+" — "+plain):("السلام عليكم، عايز أعرف سعر "+name+" — "+plain),has)+'">'+(has?"اطلب":"استفسار")+'</a>';
  return line+b;
 }).join("<br>");
});
}
apply();setTimeout(apply,400);setTimeout(apply,1200);setTimeout(apply,2500);
window.addEventListener("load",apply);
try{new MutationObserver(function(){clearTimeout(window.__ordT);window.__ordT=setTimeout(apply,250);}).observe(document.body,{childList:true,subtree:true});}catch(e){}
}catch(e){}})();</script>`;

export async function onRequest(context) {
  const res = await context.next();
  try {
    const ct = res.headers.get("content-type") || "";
    if (!ct.includes("text/html")) return res;
    let html = await res.text();
    if (html.indexOf("class=\"ordb\"") !== -1) return new Response(html, res);
    if (html.indexOf("</body>") === -1) return new Response(html, res);
    html = html.replace("</body>", CSS + JS + "</body>");
    const h = new Headers(res.headers);
    h.delete("content-length");
    return new Response(html, { status: res.status, headers: h });
  } catch (e) {
    return res;
  }
}
