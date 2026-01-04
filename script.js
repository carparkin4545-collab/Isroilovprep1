// PHOTO MOVE + STOP
const img = document.getElementById("heroImg");
let idleTimeout;
if(img){
  document.addEventListener("mousemove", e=>{
    const x = (window.innerWidth/2 - e.clientX)/20;
    const y = (window.innerHeight/2 - e.clientY)/20;
    img.style.transform = `rotateY(${x}deg) rotateX(${y}deg) scale(1.05)`;
    
    clearTimeout(idleTimeout);
    idleTimeout = setTimeout(()=>{
      img.style.transform = "rotateY(0) rotateX(0) scale(1)";
    }, 100);
  });
  document.addEventListener("mouseleave", ()=>{
    img.style.transform = "rotateY(0) rotateX(0) scale(1)";
  });
}

// LANGUAGE SWITCHER
const langButtons = document.querySelectorAll(".lang-btn");
const elements = document.querySelectorAll("[data-en]");
langButtons.forEach(btn=>{
  btn.addEventListener("click", ()=>{
    langButtons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    const lang = btn.dataset.lang;
    elements.forEach(el=>{
      el.textContent = el.dataset[lang];
    });
  });
});

// START PRACTICE BUTTON
function startPractice(){
  const level = document.getElementById("levelSelect").value;
  alert("Starting practice at level: " + level);
}
