<?php
session_start();
include "db.php"; $error="";
if($_SERVER["REQUEST_METHOD"]=="POST"){
  $email=$_POST["email"];
  $pass=$_POST["password"];
  $s=$conn->prepare("SELECT id,name,password FROM users WHERE email=?");
  $s->bind_param("s",$email);
  $s->execute();
  $u=$s->get_result()->fetch_assoc();
  if($u && password_verify($pass,$u["password"])){
    $_SESSION["user"]=$u["name"]; header("Location: index.php"); exit;
  } else { $error="Wrong email or password!"; }
}
?>
<!DOCTYPE html><html><head><title>Login - MoodMeal</title>
<link rel="stylesheet" href="style.css"></head><body>
<div class="auth-box">
  <h2>🍽️ MoodMeal Login</h2>
  <?php if($error) echo '<p class="err">'.$error.'</p>'; ?>
  <form method="POST">
    <input type="email" name="email" placeholder="Email" required>
    <input type="password" name="password" placeholder="Password" required>
    <button>Login</button>
  </form>
  <p>No account? <a href="register.php">Sign Up</a></p>
</div></body></html>
