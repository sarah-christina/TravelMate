/* TravelMate app logic — no framework or API key required */
"use strict";

const STORAGE_KEY = "travelmate.v1";
const destinations = [
  {id:"goa",name:"Goa",country:"India",category:"Beach",budget:"mid",price:8500,days:4,rating:"4.9",description:"Golden beaches, colourful markets and relaxed coastal days.",image:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85"},
  {id:"jaipur",name:"Jaipur",country:"India",category:"Culture",budget:"low",price:6500,days:3,rating:"4.8",description:"Discover royal architecture, lively bazaars and local flavours.",image:"https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=85"},
  {id:"munnar",name:"Munnar",country:"India",category:"Nature",budget:"mid",price:7200,days:3,rating:"4.9",description:"Rolling tea gardens, misty hills and peaceful mountain air.",image:"https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=900&q=85"},
  {id:"bali",name:"Bali",country:"Indonesia",category:"Adventure",budget:"high",price:42000,days:6,rating:"4.9",description:"Tropical landscapes, island culture and unforgettable sunsets.",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85"},
  {id:"paris",name:"Paris",country:"France",category:"City",budget:"high",price:95000,days:5,rating:"4.8",description:"Art, beautiful streets, cafés and iconic city views.",image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85"},
  {id:"ladakh",name:"Ladakh",country:"India",category:"Adventure",budget:"high",price:26000,days:6,rating:"4.9",description:"Dramatic mountain scenery, monasteries and open roads.",image:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85"},
  {id:"pondicherry",name:"Puducherry",country:"India",category:"Culture",budget:"low",price:4500,days:2,rating:"4.7",description:"Seaside promenades, heritage lanes and relaxed cafés.",image:"https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=85"},
  {id:"singapore",name:"Singapore",country:"Singapore",category:"City",budget:"high",price:55000,days:4,rating:"4.8",description:"Futuristic gardens, vibrant neighbourhoods and food culture.",image:"https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=85"},
  {id:"varkala",name:"Varkala",country:"India",category:"Beach",budget:"low",price:5200,days:3,rating:"4.8",description:"Cliffside views, calm beaches and slow coastal living.",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85"}
];

const defaultPacking = [
  {group:"Travel essentials",items:["ID card / passport","Tickets and reservations","Wallet and payment cards","Phone and charger","Emergency contact details"]},
  {group:"Clothing",items:["Everyday outfits","Comfortable footwear","Sleepwear","Weather-appropriate layer"]},
  {group:"Personal care",items:["Toothbrush and toothpaste","Basic toiletries","Sunscreen","Personal medication, if applicable"]},
  {group:"Extras",items:["Reusable water bottle","Sunglasses","Book or headphones","Small day bag"]}
];

function loadState(){
  try{
    const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(saved && typeof saved==="object") return {...saved,trips:Array.isArray(saved.trips)?saved.trips:[],savedPlaces:Array.isArray(saved.savedPlaces)?saved.savedPlaces:[],packing:Array.isArray(saved.packing)?saved.packing:makePacking()};
  }catch(error){console.warn("TravelMate data could not be read:",error)}
  return {trips:[],savedPlaces:[],packing:makePacking()};
}
function makePacking(){return defaultPacking.flatMap(group=>group.items.map((name,index)=>({id:`${group.group}-${index}`,group:group.group,name,done:false,custom:false})));}
let state=loadState();
let activeBudget={};
let toastTimer;

function saveState(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(error){showToast("Could not save data. Check your browser storage settings.");}}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
function money(value){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(value)||0);}
function showToast(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);}
function destinationById(id){return destinations.find(place=>place.id===id);}
function destinationCard(place){
  const saved=state.savedPlaces.includes(place.id);
  return `<article class="destination-card">
    <div class="destination-image" style="background-image:url('${place.image}')">
      <span class="destination-tag">${escapeHTML(place.category)}</span>
      <button class="heart-button ${saved?"saved":""}" data-action="favorite" data-id="${place.id}" aria-label="${saved?"Remove from":"Add to"} saved places">${saved?"♥":"♡"}</button>
    </div>
    <div class="destination-info">
      <div class="destination-title-row"><h3>${escapeHTML(place.name)}</h3><span class="small">★ ${place.rating}</span></div>
      <p class="destination-country">${escapeHTML(place.country)} · ${place.days} days suggested</p>
      <p class="destination-description">${escapeHTML(place.description)}</p>
      <div class="destination-meta"><span class="price-hint">From ${money(place.price)}</span><button class="card-add" data-action="add-destination" data-id="${place.id}">＋ Plan trip</button></div>
    </div>
  </article>`;
}
function renderDestinations(list=destinations){document.getElementById("destinationGrid").innerHTML=list.map(destinationCard).join("");document.getElementById("resultsCount").textContent=`Showing ${list.length} destination${list.length===1?"":"s"}`;document.getElementById("noResults").classList.toggle("hidden",list.length>0);}
function renderFeatured(){document.getElementById("featuredGrid").innerHTML=destinations.slice(0,3).map(destinationCard).join("");}
function renderStats(){
  document.getElementById("statTrips").textContent=state.trips.length;
  document.getElementById("statPlaces").textContent=state.savedPlaces.length;
  document.getElementById("statBudget").textContent=money(state.trips.reduce((sum,trip)=>sum+(Number(trip.budget)||0),0));
  document.getElementById("tripCount").textContent=state.trips.length;
}
function tripCard(trip){
  const place=destinationById(trip.destinationId);
  const image=place?place.image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85";
  const destination=place?`${place.name}, ${place.country}`:trip.destination;
  return `<article class="trip-card">
    <div class="trip-card-cover" style="background-image:url('${image}')"><span>${escapeHTML(trip.status||"PLANNING")}</span></div>
    <div class="trip-card-body"><h3>${escapeHTML(trip.name)}</h3><p>${escapeHTML(destination)} · ${escapeHTML(trip.startDate||"Date not set")} · ${trip.days} days</p>
      <p>${trip.activities.length} planned activities · ${money(trip.budget)}</p>
      <div class="trip-card-actions"><button class="button button-primary button-small" data-action="edit-trip" data-id="${trip.id}">Open itinerary</button><button class="button button-outline button-small" data-action="export-trip" data-id="${trip.id}">Export</button><button class="button button-outline button-small" data-action="delete-trip" data-id="${trip.id}">Delete</button></div>
    </div>
  </article>`;
}
function renderTrips(){
  const empty=state.trips.length===0;
  document.getElementById("emptyTrips").classList.toggle("hidden",!empty);
  document.getElementById("allTrips").innerHTML=state.trips.map(tripCard).join("");
  const upcoming=document.getElementById("upcomingTrips");
  upcoming.innerHTML=state.trips.slice(0,3).map(trip=>{
    const place=destinationById(trip.destinationId);
    return `<div class="trip-row"><div class="trip-thumb" style="background-image:url('${place?place.image:""}')"></div><div class="trip-row-main"><strong>${escapeHTML(trip.name)}</strong><span>${escapeHTML(place?place.name:trip.destination)} · ${trip.days} days</span></div><div class="trip-row-end"><strong>${money(trip.budget)}</strong><span>${escapeHTML(trip.startDate||"Date not set")}</span></div></div>`;
  }).join("")||`<p class="muted small">Your saved trips will appear here.</p>`;
}
function renderPacking(){
  const groups=[...new Set(state.packing.map(item=>item.group))];
  document.getElementById("packingGroups").innerHTML=groups.map(group=>{
    const items=state.packing.filter(item=>item.group===group);
    return `<div class="packing-group"><h3>${escapeHTML(group)}</h3>${items.map(item=>`<label class="packing-item ${item.done?"done":""}"><input type="checkbox" data-action="toggle-packing" data-id="${escapeHTML(item.id)}" ${item.done?"checked":""}><span>${escapeHTML(item.name)}</span>${item.custom?`<button class="remove-item" data-action="remove-packing" data-id="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(item.name)}">×</button>`:""}</label>`).join("")}</div>`;
  }).join("");
  const total=state.packing.length,done=state.packing.filter(item=>item.done).length,percent=total?Math.round(done/total*100):0;
  document.getElementById("packingProgress").style.width=`${percent}%`;
  document.getElementById("packingPercent").textContent=`${percent}%`;
}
function renderAll(){renderStats();renderFeatured();renderDestinations();renderTrips();renderPacking();}

function navigate(view){
  const valid=["home","explore","my-trips","budget","packing"].includes(view)?view:"home";
  document.querySelectorAll(".view").forEach(section=>section.classList.remove("active-view"));
  document.getElementById(`${valid}View`).classList.add("active-view");
  document.querySelectorAll(".nav-link").forEach(link=>link.classList.toggle("active",link.dataset.view===valid));
  document.getElementById("pageLabel").textContent=({"home":"Overview","explore":"Explore places","my-trips":"My trips","budget":"Budget planner","packing":"Packing list"})[valid];
  document.getElementById("sidebar").classList.remove("open");
  history.replaceState(null,"",`#${valid}`);
  window.scrollTo({top:0,behavior:"smooth"});
}
function filterDestinations(){
  const query=document.getElementById("searchInput").value.trim().toLowerCase();
  const category=document.getElementById("categoryFilter").value;
  const budget=document.getElementById("budgetFilter").value;
  const filtered=destinations.filter(place=>(`${place.name} ${place.country} ${place.category}`.toLowerCase().includes(query))&&(category==="all"||place.category===category)&&(budget==="all"||place.budget===budget));
  renderDestinations(filtered);
}
function openModal(content){document.getElementById("modalContent").innerHTML=content;document.getElementById("modalBackdrop").classList.remove("hidden");document.getElementById("modalClose").focus();}
function closeModal(){document.getElementById("modalBackdrop").classList.add("hidden");}
function newTripModal(destinationId=""){
  const place=destinationById(destinationId);
  openModal(`<p class="eyebrow">START PLANNING</p><h2 id="modalTitle">Create your next trip</h2><p class="modal-sub">Give your adventure a name, choose a destination and set your travel dates.</p>
  <form id="tripForm">
    <div class="modal-form-grid">
      <div class="full"><label class="field-label" for="tripName">Trip name</label><input class="field" id="tripName" maxlength="60" placeholder="e.g. Summer escape" required></div>
      <div class="full"><label class="field-label" for="tripDestination">Destination</label><select class="field" id="tripDestination" required><option value="">Choose a destination</option>${destinations.map(item=>`<option value="${item.id}" ${place&&place.id===item.id?"selected":""}>${escapeHTML(item.name)}, ${escapeHTML(item.country)}</option>`).join("")}</select></div>
      <div><label class="field-label" for="tripStart">Start date</label><input class="field" id="tripStart" type="date"></div>
      <div><label class="field-label" for="tripDays">Duration (days)</label><input class="field" id="tripDays" type="number" min="1" max="90" value="${place?place.days:3}" required></div>
      <div class="full"><label class="field-label" for="tripBudget">Estimated budget (₹)</label><input class="field" id="tripBudget" type="number" min="0" value="${place?place.price:10000}"></div>
    </div>
    <div class="modal-actions"><button type="button" class="button button-outline" data-action="close-modal">Cancel</button><button class="button button-primary" type="submit">Create trip →</button></div>
  </form>`);
}
function createTrip(form){
  const destinationId=form.tripDestination.value,place=destinationById(destinationId);
  if(!place){showToast("Please choose a destination.");return;}
  const trip={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name:form.tripName.value.trim(),destinationId,destination:place.name,startDate:form.tripStart.value,days:Math.max(1,Math.min(90,Number(form.tripDays.value)||1)),budget:Math.max(0,Number(form.tripBudget.value)||0),status:"PLANNING",activities:[]};
  state.trips.unshift(trip);saveState();closeModal();renderAll();navigate("my-trips");showToast("Your trip has been created!");
}
function editTrip(id){
  const trip=state.trips.find(item=>item.id===id);if(!trip)return;
  const place=destinationById(trip.destinationId);
  const days=Array.from({length:trip.days},(_,i)=>i+1);
  openModal(`<p class="eyebrow">YOUR ITINERARY</p><h2 id="modalTitle">${escapeHTML(trip.name)}</h2><p class="modal-sub">${escapeHTML(place?place.name:trip.destination)} · ${trip.days} days · ${money(trip.budget)}</p>
    <form id="activityForm"><label class="field-label" for="activityDay">Add activity to day</label><select class="field" id="activityDay">${days.map(day=>`<option value="${day}">Day ${day}</option>`).join("")}</select><label class="field-label" for="activityName">Activity or place</label><input class="field" id="activityName" maxlength="80" placeholder="e.g. Visit the local market" required><div class="modal-actions"><button class="button button-primary" type="submit">＋ Add activity</button><button type="button" class="button button-outline" data-action="export-trip" data-id="${trip.id}">Export trip</button></div></form>
    <div id="itineraryList">${days.map(day=>`<div class="itinerary-day"><h4>Day ${day}</h4>${trip.activities.filter(activity=>activity.day===day).map(activity=>`<div class="activity-row"><span>• ${escapeHTML(activity.name)}</span><button data-action="remove-activity" data-trip="${trip.id}" data-activity="${activity.id}" aria-label="Remove activity">Remove</button></div>`).join("")||`<p class="muted small">Nothing planned yet.</p>`}</div>`).join("")}</div>`);
}
function addActivity(form,tripId){
  const trip=state.trips.find(item=>item.id===tripId);if(!trip)return;
  trip.activities.push({id:String(Date.now()),day:Number(form.activityDay.value),name:form.activityName.value.trim()});
  saveState();editTrip(tripId);renderTrips();showToast("Activity added to your itinerary.");
}
function removeActivity(tripId,activityId){
  const trip=state.trips.find(item=>item.id===tripId);if(!trip)return;
  trip.activities=trip.activities.filter(item=>item.id!==activityId);saveState();editTrip(tripId);renderTrips();
}
function exportTrip(id){
  const trip=state.trips.find(item=>item.id===id);if(!trip)return;
  const place=destinationById(trip.destinationId);
  const lines=[`TRAVELMATE — ${trip.name}`,`Destination: ${place?place.name:trip.destination}`,`Start date: ${trip.startDate||"Not set"}`,`Duration: ${trip.days} days`,`Estimated budget: ${money(trip.budget)}`,"","ITINERARY",...Array.from({length:trip.days},(_,index)=>[`Day ${index+1}`,...trip.activities.filter(a=>a.day===index+1).map(a=>`  - ${a.name}`),""]).flat()];
  const blob=new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"});downloadBlob(blob,`${safeFilename(trip.name)}-itinerary.txt`);showToast("Your itinerary has been exported.");
}
function safeFilename(name){return String(name).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"travelmate-trip";}
function downloadBlob(blob,filename){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}
function calculateBudget(){
  const values={Transport:num("transportCost"),Accommodation:num("stayCost"),Food:num("foodCost"),Activities:num("activityCost"),Other:num("otherCost")};
  const total=Object.values(values).reduce((sum,value)=>sum+value,0),people=Math.max(1,num("budgetPeople")),days=Math.max(1,num("budgetDays"));
  activeBudget={name:document.getElementById("budgetTripName").value.trim()||"Travel budget",days,people,values,total};
  document.getElementById("budgetResultTitle").textContent=activeBudget.name;
  document.getElementById("budgetTotal").textContent=money(total);
  document.getElementById("perPerson").textContent=`${money(total/people)} per traveller · ${money(total/(people*days))} per person / day`;
  document.getElementById("budgetBreakdown").innerHTML=Object.entries(values).map(([label,value])=>`<div class="breakdown-row"><span>${label}</span><strong>${money(value)}</strong><div class="breakdown-track"><span style="width:${total?value/total*100:0}%"></span></div></div>`).join("");
}
function num(id){return Math.max(0,Number(document.getElementById(id).value)||0);}
function saveBudget(){
  if(!activeBudget.total && !Object.keys(activeBudget).length){calculateBudget();}
  const trip={id:String(Date.now()),name:activeBudget.name||"Travel budget",destination:"Custom budget",destinationId:"",startDate:"",days:activeBudget.days||1,budget:activeBudget.total||0,status:"BUDGET",activities:[]};
  state.trips.unshift(trip);saveState();renderAll();showToast("Budget saved to My trips.");
}
function toggleFavorite(id){
  state.savedPlaces=state.savedPlaces.includes(id)?state.savedPlaces.filter(item=>item!==id):[...state.savedPlaces,id];
  saveState();renderAll();filterDestinations();
  showToast(state.savedPlaces.includes(id)?"Place added to saved places.":"Place removed from saved places.");
}
function addDestination(id){newTripModal(id);}
function handleAction(target){
  const action=target.dataset.action,id=target.dataset.id;
  if(!action)return;
  if(action==="go-explore")navigate("explore");
  if(action==="new-trip")newTripModal();
  if(action==="favorite")toggleFavorite(id);
  if(action==="add-destination")addDestination(id);
  if(action==="edit-trip")editTrip(id);
  if(action==="delete-trip"){if(confirm("Delete this saved trip?")){state.trips=state.trips.filter(trip=>trip.id!==id);saveState();renderAll();showToast("Trip deleted.");}}
  if(action==="export-trip")exportTrip(id);
  if(action==="close-modal")closeModal();
  if(action==="remove-activity")removeActivity(target.dataset.trip,target.dataset.activity);
  if(action==="clear-filters"){document.getElementById("searchInput").value="";document.getElementById("categoryFilter").value="all";document.getElementById("budgetFilter").value="all";filterDestinations();}
  if(action==="remove-packing"){state.packing=state.packing.filter(item=>item.id!==id);saveState();renderPacking();}
}
document.addEventListener("click",event=>{
  const nav=event.target.closest("[data-view]");if(nav){event.preventDefault();navigate(nav.dataset.view);return;}
  const action=event.target.closest("[data-action]");if(action)handleAction(action);
});
document.addEventListener("change",event=>{
  if(event.target.matches('[data-action="toggle-packing"]')){const item=state.packing.find(entry=>entry.id===event.target.dataset.id);if(item){item.done=event.target.checked;saveState();renderPacking();}}
});
document.addEventListener("submit",event=>{
  if(event.target.id==="tripForm"){event.preventDefault();createTrip(event.target);}
  if(event.target.id==="activityForm"){event.preventDefault();const trip=state.trips.find(item=>item.id===document.querySelector('[data-action="export-trip"]')?.dataset.id);if(trip)addActivity(event.target,trip.id);}
  if(event.target.id==="addPackingForm"){event.preventDefault();const name=document.getElementById("newPackingItem").value.trim();if(name){state.packing.push({id:`custom-${Date.now()}`,group:"My extras",name,done:false,custom:true});saveState();renderPacking();event.target.reset();}}
});
document.getElementById("searchInput").addEventListener("input",filterDestinations);
document.getElementById("categoryFilter").addEventListener("change",filterDestinations);
document.getElementById("budgetFilter").addEventListener("change",filterDestinations);
document.getElementById("calculateBudget").addEventListener("click",calculateBudget);
document.getElementById("saveBudget").addEventListener("click",saveBudget);
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",event=>{if(event.target.id==="modalBackdrop")closeModal();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal();});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("resetPacking").addEventListener("click",()=>{if(confirm("Reset the packing checklist?")){state.packing=makePacking();saveState();renderPacking();}});
document.getElementById("todayLabel").textContent=new Intl.DateTimeFormat("en-IN",{weekday:"short",day:"numeric",month:"short"}).format(new Date());

renderAll();
const initialView=location.hash.replace("#","");if(["home","explore","my-trips","budget","packing"].includes(initialView))navigate(initialView);
calculateBudget();
