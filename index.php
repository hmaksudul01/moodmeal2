<?php
session_start();
if(!isset($_SESSION["user"])){ header("Location: login.php"); exit; }
?>
<!DOCTYPE html><html><head>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600&family=Dancing+Script:wght@700&display=swap" rel="stylesheet">
  <title>MoodMeal</title>
<link rel="stylesheet" href="style.css"></head><body>

<header class="navbar">
  <h2 class="logo"> MoodMeal</h2>
  <div>Hi, <?php echo $_SESSION["user"]; ?> &nbsp;
    <a href="logout.php" class="logout-btn">Logout</a>
  </div>
</header>

<div class="hero">
  <h1>Eat Based on <span>Your Mood</span></h1>
  <p>Pick your mood, set your budget, get 5 meal ideas.</p>
  <a href="#moods" class="btn red">Get Started →</a>
</div>

<div class="section" id="moods">
  <h2>What's Your Situation?</h2>
  <div class="mood-grid">
    <div class="mood-card" onclick="pick('sad',this)">😔<br>Long Day</div>
    <div class="mood-card" onclick="pick('lazy',this)">😩<br>Too Lazy</div>
    <div class="mood-card" onclick="pick('broke',this)">💸<br>Broke</div>
    <div class="mood-card" onclick="pick('fun',this)">😄<br>Feeling Good</div>
    <div class="mood-card" onclick="pick('hungry',this)">🍽️<br>Starving</div>
    <div class="mood-card" onclick="pick('healthy',this)">🥗<br>Healthy</div>
    <div class="mood-card" onclick="pick('adventurous',this)">🌶️<br>Adventur</div>
    <div class="mood-card" onclick="pick('romantic',this)">❤️<br>Romantic</div>
    <div class="mood-card" onclick="pick('sick',this)">🤧<br>Not Well</div>
    <div class="mood-card" onclick="pick('nostalgic',this)">🏡<br>Nostalgic</div>
  </div>
</div>

<div class="section hidden" id="budget-sec">
  <h2>Set Your Budget</h2>
  <div class="budget-box">
    <div class="big-num">৳<span id="bval">100</span></div>
    <input type="range" min="20" max="500" value="100" id="slider"
           oninput="document.getElementById('bval').textContent=this.value">
    <div class="row-labels"><span>৳20</span><span>৳150</span><span>৳300</span><span>৳500</span></div>
    <button class="btn red full" onclick="showMeals()">Show Meals 🍽️</button>
  </div>
</div>

<div class="section hidden" id="results-sec">
  <h2>5 Suggestions For You</h2>
  <div id="metaRow" class="meta-row"></div>
  <div class="food-grid" id="foodGrid"></div>
  <div style="text-align:center;margin-top:16px">
    <!-- <button class="btn dark" onclick="showMeals()">🔄 Flip</button> -->
    <button class="btn ghost" onclick="startOver()">↑ Start Over</button>
  </div>
</div>

<div class="toast" id="toast"></div>
<div class="modal hidden" id="modal" onclick="if(event.target===this)closeM()">
  <div class="modal-box">
    <div id="mEmoji" style="font-size:48px"></div>
    <h3 style="margin:8px 0">Great Choice!</h3>
    <p id="mName" style="color:#ff3b30;font-weight:700;font-size:17px;margin-bottom:16px"></p>
    <button class="btn red full" onclick="closeM()">Sounds Delicious ✓</button>
  </div>
</div>
<script src="script.js"></script>

<footer style="
    background-image: linear-gradient(rgba(0, 0, 0, 0.82), rgba(0,0,0,0.5)), url('footer2.jpg');  /*← এখানে image path দাও */
    background-size: cover;
    background-position: center;
    background-color:rgba(224, 41, 41, 0.95);
    padding: 10px;
    text-align: center;
    color: white;
    text-shadow: 0 2px 10px rgba(0,0,0,0.6);">
    <p>© 2025 MoodMeal — Eat Based on Your Mood 🍽️</p>
</footer>
</body></html>
