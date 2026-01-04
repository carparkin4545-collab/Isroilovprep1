// -----------------------------
// ELEMENTS
// -----------------------------
const phoneScreen = document.getElementById("phoneScreen");
const phoneInput = document.getElementById("phoneInput");
const phoneBtn = document.getElementById("phoneBtn");
const mainSection = document.getElementById("main");

// -----------------------------
// CHECK PHONE ON LOAD
// -----------------------------
window.onload = function(){
  const phone = localStorage.getItem("userPhone");
  if(phone && phone.length>0){
    phoneScreen.style.display = "none";
    mainSection.classList.remove("hidden");
  } else {
    phoneScreen.style.display = "flex";
    mainSection.classList.add("hidden");
  }
};

// -----------------------------
// SAVE PHONE AND SHOW CATEGORIES
// -----------------------------
phoneBtn.onclick = function(){
  const phone = phoneInput.value.trim();
  if(!phone || phone.length<5){
    alert("Please enter a valid phone number");
    return;
  }
  localStorage.setItem("userPhone", phone);
  phoneScreen.style.display = "none";
  mainSection.classList.remove("hidden");
};

// -----------------------------
// CATEGORY NAVIGATION
// -----------------------------
function goGrammar(){ window.location.href="grammar.html"; }
function goReading(){ window.location.href="reading.html"; }
function goVocabulary(){ alert("Vocabulary coming soon!"); }
function goWriting(){ alert("Writing coming soon!"); }
