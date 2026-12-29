
// After ordering, the customer gets a live tracking page link.
const originalSubmitOrderToShop=submitOrderToShop;
submitOrderToShop=function(order){
 const code="TS"+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 order.track=code;
 try{localStorage.setItem("topSnackTrack",code);}catch(e){}
 originalSubmitOrderToShop(order);
 const link=location.origin+location.pathname.replace(/index\.html$/,"")+"track.html?code="+code;
 let panel=document.getElementById("trackPanel");
 if(!panel){
  panel=document.createElement("div");
  panel.id="trackPanel";
  panel.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#161616;border:2px solid #ffd400;border-radius:16px;padding:16px;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.6)";
  document.body.appendChild(panel);
 }
 panel.innerHTML='<div style="font-size:18px;margin-bottom:10px">📦 Commande envoyée !</div>'+
  '<a href="'+link+'" style="display:block;background:#ffd400;color:#111;font-weight:bold;padding:14px;border-radius:12px;text-decoration:none;font-size:17px">🛵 Suivre ma commande en direct</a>';
};
