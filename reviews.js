
// Public reviews stored in the shop system, visible to every visitor.
let publicReviews=[];
function drawReviews(){
 const box=document.getElementById("reviews");
 if(!box)return;
 box.innerHTML="";
 if(publicReviews.length){
  const avg=publicReviews.reduce((a,r)=>a+r.rating,0)/publicReviews.length;
  const head=document.createElement("div");
  head.className="review";
  head.innerHTML="<strong></strong><div class=stars></div>";
  head.querySelector("strong").textContent=avg.toFixed(1)+" / 5 — "+publicReviews.length+" avis";
  head.querySelector(".stars").textContent="★".repeat(Math.round(avg))+"☆".repeat(5-Math.round(avg));
  box.appendChild(head);
 }
 publicReviews.forEach(r=>{
  const d=document.createElement("div");
  d.className="review";
  d.innerHTML="<strong></strong><div class=stars></div><p></p>";
  d.querySelector("strong").textContent=r.name;
  d.querySelector(".stars").textContent="★".repeat(r.rating)+"☆".repeat(5-r.rating);
  d.querySelector("p").textContent=r.comment;
  box.appendChild(d);
 });
 const note=document.getElementById("reviewStorage");
 if(note)note.style.display="none";
}
function loadReviews(){
 if(!ORDER_ENDPOINT)return;
 const cb="tsrev"+Date.now();
 window[cb]=data=>{
  delete window[cb];
  if(data&&Array.isArray(data.reviews)){publicReviews=data.reviews;drawReviews();}
 };
 const script=document.createElement("script");
 script.src=ORDER_ENDPOINT+"?action=reviews&callback="+cb;
 script.onerror=()=>{delete window[cb];script.remove();};
 document.body.appendChild(script);
}
loadReviews();
const reviewFormEl=document.getElementById("reviewForm");
if(reviewFormEl){
 reviewFormEl.onsubmit=e=>{
  e.preventDefault();
  const review={
   action:"review",
   name:document.getElementById("reviewName").value.trim(),
   rating:+document.getElementById("rating").value,
   comment:document.getElementById("reviewText").value.trim()
  };
  if(!review.name||!review.comment)return;
  publicReviews.unshift(review);
  drawReviews();
  e.target.reset();
  if(ORDER_ENDPOINT){
   fetch(ORDER_ENDPOINT,{method:"POST",mode:"no-cors",
    headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify(review)}).then(()=>setTimeout(loadReviews,1500)).catch(()=>{});
  }
 };
}
