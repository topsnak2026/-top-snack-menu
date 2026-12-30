const SALADS=["Laitue","Oignon","Tomate","Salade mixte","Chou blanc","Carotte","Maïs","Fromage blanc","Cheddar","Olives","Piments au vinaigre","Oignons frits"];
const SAUCES=["Andalouse","Samurai","Pitta","Ketchup","Brazil","Pili Pili","Mayonnaise","Curry Ketchup","Americaine Chef","Cocktail","Tartar","Barbecue","Bolognaise"];
const saladChoice={},sauceChoice={};
function syncVariant(idx,bread,salads,sauces){
 sauces=sauces||sauceChoice[idx]||[];
 const variant=[bread,salads.length?"🥗 "+salads.join(", "):null,sauces.length?"🧴 "+sauces.join(", "):null].filter(Boolean).join(" + ")||null;
 const newId=idx+(bread?"_"+bread:"")+(salads.length?"_"+salads.join("-"):"")+(sauces.length?"_"+sauces.join("-"):"");
 Object.keys(cart).filter(k=>k===idx||k.startsWith(idx+"_")).forEach(k=>{
  const entry=cart[k];delete cart[k];entry.variant=variant;
  if(cart[newId])cart[newId].qty+=entry.qty;else cart[newId]=entry;
 });
 if(typeof updateCart==="function")updateCart();
}
function optionRow(row,label,color,items,selected,onToggle){
 const sl=document.createElement("div");sl.className="salad-label";sl.style.color=color;sl.textContent=label;row.appendChild(sl);
 const sw=document.createElement("div");sw.className="salad-wrap";
 const sc=document.createElement("div");sc.className="bread-choice salad-choice";
 const al=document.createElement("button");al.type="button";al.className="salad-arrow";al.textContent="‹";al.onclick=()=>sc.scrollBy({left:-140,behavior:"smooth"});
 const ar=document.createElement("button");ar.type="button";ar.className="salad-arrow";ar.textContent="›";ar.onclick=()=>sc.scrollBy({left:140,behavior:"smooth"});
 items.forEach(name=>{
  const b=document.createElement("button");b.type="button";b.textContent=name;
  b.className=selected.includes(name)?"active":"";
  b.onclick=()=>onToggle(name);
  sc.appendChild(b);
 });
 sw.append(al,sc,ar);row.appendChild(sw);
}
