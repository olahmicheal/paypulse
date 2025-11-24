import React from "react"
import '../style/landingstyle.css'
function LandingPage() {
return (
<div>
<header class="navbar"> 
    <div class="logo-box"> 
        <img src="logo.png" alt=""/> 
        <h3>Paypulse</h3> </div>
<nav class="nav-links">
  <a href="">HOME</a>
  <a href="">ABOUT US</a>
  <a href="">CONTACT</a>
  <a href="">HELP</a>
</nav>

<div class="auth-buttons">
  <button class="sign-in">Sign in</button>
  <button class="sign-up">Sign up</button>
</div>

</header> 
<section class="hero"> 
    <div class="hero-text"> 
        <h1 class="text1">Your financial security</h1> 
        <h1 class="highlight">is our priority</h1> 
        <p>Paypulse helps over 5 million customers achieve their financial goals with secure and stress free services.</p>
  <div class="store-buttons">
    <button class="store">Get on Iphone</button>
    <button class="store">Get on Android</button>
  </div>
</div>

<div class="hero-image">
  <img src="hero-image.png" alt=""/>
</div>

</section> 
<section class="features"> 
    <div class="feature"> 
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-lock-fill" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 0a4 4 0 0 1 4 4v2.05a2.5 2.5 0 0 1 2 2.45v5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 13.5v-5a2.5 2.5 0 0 1 2-2.45V4a4 4 0 0 1 4-4m0 1a3 3 0 0 0-3 3v2h6V4a3 3 0 0 0-3-3"/>
</svg>
        <h4 class="text2">Your Security is our Priority</h4> 
        <p>Paypulse protects your information using strong encryption and secure protocols.</p> <a>Learn more</a> 
        </div>
<div class="feature">
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check2" viewBox="0 0 16 16">
  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0"/>
  </svg>
  <h4 class="text2">Top Notch Services</h4>
  <p>Receive fast support, personalized finance advice, and quick issue resolution.</p>
  <a>Learn more</a>
</div>

<div class="feature">
  <img src="icon3.png" alt=""/>
  <h4 class="text2">Innovative technology</h4>
  <p>Use mobile banking, smart apps, and seamless online services.</p>
  <a>Learn more</a>
</div>

</section>
 <section class="methods"> 
    <h3 class="text3">Effective Methods to Boost Your Savings</h3> 
    <div class="text4">
        <p class="text6">on</p>
    <h4 class="text5"> Paypulse</h4>
    </div>
    
<div class="method-cards">
  <div class="method">
    <img src="save.png" alt=""/>
    <h4>Quick Saving</h4>
    <p>Savings with a few taps.</p>
  </div>

  <div class="method">
    <img src="invest.png" alt=""/>
    <h4>Unlock Your Financial Potential</h4>
    <p>Earn up to 30 percent in returns.</p>
  </div>
</div>

</section> 
<section class="investment"> 
    <div class="investment-text"> 
        <h3>Every <span class="highlight">Investment</span> you make</h3> 
        <h3 >plants a <span class="highlight">seed for tomorrow</span></h3>
         <p>Invest with Paypulse and enjoy higher interest rates.</p> 
         <button class="invest-btn">Investment Options</button> 
         </div>
<div class="investment-img">
  <img src="tree.png" alt=""/>
</div>

</section> 
<footer class="footer">
     <div class="footer-col"> 
        <h4>Paypulse</h4> 
        <p>Paypulse helps millions reach their financial goals.</p> 
        <button class="sign-up">Sign up</button> 
        </div>
<div class="footer-col">
  <h4>Quick Links</h4>
  <p>Send Feedback</p>
  <p>Contact us</p>
  <p>Whistle Blower</p>
  <p>Account Deletion</p>
  <p>Online Security Tips</p>
</div>

<div class="footer-col">
  <h4>Our Services</h4>
  <p>Savings Account</p>
  <p>Investment Options</p>
  <p>Digital Wallet</p>
  <p>Payment Services</p>
</div>

<div class="footer-col">
  <h4>Contact Us</h4>
  <p>paypulse@mail.com</p>
  <p>Paypulse@facebook.com</p>
  <p>Hotline: +234 0800 090 9690</p>
</div>

</footer>
</div>


)
}

export default LandingPage