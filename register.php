<?php
include "db.php"; $error="";
if($_SERVER["REQUEST_METHOD"]=="POST"){
  $name=$_POST["name"]; $email=$_POST["email"]; $pass=$_POST["password"];
  if(strlen($pass)<6){ $error="Password min 6 chars."; }
  else {
    $c=$conn->prepare("SELECT id FROM users WHERE email=?");
    $c->bind_param("s",$email); $c->execute(); $c->store_result();
    if($c->num_rows>0){ $error="Email already exists."; }
    else {
      $i=$conn->prepare("INSERT INTO users(name,email,password)VALUES(?,?,?)");
      $hp=password_hash($pass,PASSWORD_DEFAULT);
      $i->bind_param("sss",$name,$email,$hp);
      $i->execute(); header("Location: login.php"); exit;
    }
  }
}
?>
<!DOCTYPE html><html><head><title>Register - MoodMeal</title>
<link rel="stylesheet" href="style.css"></head><body>
<div class="auth-box">
  <h2>🍽️ Create Account</h2>
  <?php if($error) echo '<p class="err">'.$error.'</p>'; ?>
  <form method="POST">
    <input type="text" name="name" placeholder="Full Name" required>
    <input type="email" name="email" placeholder="Email" required>
    <input type="password" name="password" placeholder="Password (min 6)" required>
    <button>Sign Up</button>
  </form>
  <p>Have account? <a href="login.php">Login</a></p>
</div></body></html>
