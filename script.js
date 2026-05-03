const foods={
 sad:    [{n:"Khichuri",e:"🍲",c:70,d:"Soft spiced rice & lentil."},{n:"Chicken Soup",e:"🍜",c:90,d:"Warm healing broth."},{n:"Dal & Rice",e:"🍚",c:60,d:"Simple lentil over rice."},{n:"Egg Curry",e:"🍳",c:65,d:"Eggs in golden masala."},{n:"Mashed Potato",e:"🥔",c:55,d:"Creamy buttery mash."}],
 lazy:   [{n:"Instant Noodles",e:"🍜",c:25,d:"Ready in 3 minutes."},{n:"Toast & Egg",e:"🍳",c:30,d:"Fast and filling."},{n:"Bread & Jam",e:"🍞",c:15,d:"Simple and quick."},{n:"Biryani Delivery",e:"🍛",c:220,d:"One tap, zero effort."},{n:"Yogurt & Granola",e:"🥛",c:50,d:"Creamy with granola."}],
 broke:  [{n:"Fuchka",e:"🍢",c:25,d:"Tangy tamarind shells."},{n:"Egg Roll",e:"🥙",c:35,d:"Paratha with egg."},{n:"Dal & Rice",e:"🍚",c:50,d:"Cheap and filling."},{n:"Chanachur",e:"🥜",c:20,d:"Spiced crunchy snack."},{n:"Bread & Jam",e:"🍞",c:15,d:"Cheapest meal."}],
 fun:    [{n:"Chicken Biryani",e:"🍛",c:220,d:"Fragrant spiced rice."},{n:"Smash Burger",e:"🍔",c:250,d:"Double patty, melted cheese."},{n:"Pizza",e:"🍕",c:300,d:"Cheese & fresh toppings."},{n:"Chocolate Cake",e:"🎂",c:150,d:"Rich ganache frosting."},{n:"Ice Cream Sundae",e:"🍦",c:120,d:"3 scoops with fudge."}],
 hungry: [{n:"Mutton Kacchi",e:"🍖",c:280,d:"Dum-cooked mutton biryani."},{n:"Beef Rezala",e:"🥩",c:200,d:"Mughal white gravy."},{n:"Smash Burger",e:"🍔",c:250,d:"Double patty, melted cheese."},{n:"Grilled Kebab",e:"🍖",c:130,d:"Smoky charcoal meat."},{n:"Chicken Biryani",e:"🍛",c:220,d:"Fragrant spiced rice."}],
 healthy:[{n:"Grilled Chicken",e:"🍗",c:180,d:"Herb-marinated & tender."},{n:"Garden Salad",e:"🥗",c:140,d:"Crisp greens & vinaigrette."},{n:"Fruit Bowl",e:"🍓",c:80,d:"Fresh fruits with honey."},{n:"Oats Porridge",e:"🥣",c:60,d:"Warm oats with banana."},{n:"Smoothie Bowl",e:"🫐",c:120,d:"Blended berries & granola."}],
 adventurous:[{n:"Shawarma",e:"🌯",c:120,d:"Chicken in flatbread."},{n:"Naga Chicken",e:"🌶️",c:160,d:"Intense heat & flavour."},{n:"Grilled Kebab",e:"🍖",c:130,d:"Smoky charcoal meat."},{n:"Hilsa Fish Curry",e:"🐟",c:350,d:"Ilish in mustard gravy."},{n:"Fuchka",e:"🍢",c:25,d:"Tangy tamarind shells."}],
 romantic:[{n:"Hilsa Fish Curry",e:"🐟",c:350,d:"Ilish in mustard gravy."},{n:"Prawn Curry",e:"🦐",c:320,d:"Tiger prawns in masala."},{n:"Chocolate Cake",e:"🎂",c:150,d:"Rich ganache frosting."},{n:"Pizza",e:"🍕",c:300,d:"Cheese & fresh toppings."},{n:"Ice Cream Sundae",e:"🍦",c:120,d:"3 scoops with fudge."}],
 sick:   [{n:"Chicken Soup",e:"🍜",c:90,d:"Warm healing broth."},{n:"Dal & Rice",e:"🍚",c:50,d:"Light lentil over rice."},{n:"Oats Porridge",e:"🥣",c:60,d:"Warm oats with banana."},{n:"Boiled Eggs",e:"🥚",c:30,d:"Soft-boiled, easy digest."},{n:"Khichuri",e:"🍲",c:70,d:"Gentle on the stomach."}],
 nostalgic:[{n:"Khichuri",e:"🍲",c:70,d:"Ultimate Bengali soul food."},{n:"Mutton Kacchi",e:"🍖",c:280,d:"Dum biryani with saffron."},{n:"Dal Puri",e:"🫓",c:30,d:"Fried bread with lentil."},{n:"Shahi Halwa",e:"🍮",c:60,d:"Semolina with ghee."},{n:"Hilsa Fish Curry",e:"🐟",c:350,d:"Ilish in mustard gravy."}],
};
let mood=null;
function pick(m,el){
  mood=m;
  document.querySelectorAll(".mood-card").forEach(c=>c.classList.remove("active"));
  el.classList.add("active");
  show("budget-sec"); hide("results-sec");
  document.getElementById("budget-sec").scrollIntoView({behavior:"smooth"});
}
function showMeals(){
  if(!mood){alert("Pick a mood first!"); return;}
  const b=parseInt(document.getElementById("slider").value);
  let p=foods[mood].filter(f=>f.c<=b*1.4);
  if(p.length<3) p=foods[mood];
  document.getElementById("metaRow").innerHTML=
    '<span class="chip">'+mood+'</span><span class="chip">৳'+b+'</span>';
  const g=document.getElementById("foodGrid"); g.innerHTML="";
  p.slice(0,5).forEach(f=>{
    const s=f.n.replace(/'/g,"\\'");
    const d=document.createElement("div"); d.className="food-card";
    d.innerHTML= '<div class="card-emoji">'+f.e+'</div>'+
      '<div class="card-body"><div class="card-top"><b>'+f.n+'</b><span class="cost">৳'+f.c+'</span></div>'+
      '<p>'+f.d+'</p><div class="card-btns">'+
      '<button class="btn red sm" onclick="pickMeal(\''+f.e+'\',\''+s+'\')">✓ Pick</button>'+
      '<a href="https://www.foodpanda.com.bd/?lat=23.71325&lng=90.39959 ? q='+encodeURIComponent(f.n)+'" target="_blank" class="btn dark sm">🛵 Order</a>'+
      '</div></div>';
    g.appendChild(d);
  });
  show("results-sec");
  document.getElementById("results-sec").scrollIntoView({behavior:"smooth"});
}
function pickMeal(e,n){
  document.getElementById("mEmoji").textContent=e;
  document.getElementById("mName").textContent=n;
  show("modal");
}
function closeM(){hide("modal");}
function startOver(){
  window.scrollTo({top:0,behavior:"smooth"});
  hide("budget-sec"); hide("results-sec");
  document.querySelectorAll(".mood-card").forEach(c=>c.classList.remove("active"));
  mood=null;
}
function show(id){document.getElementById(id).classList.remove("hidden");}
function hide(id){document.getElementById(id).classList.add("hidden");}
