// LANGUAGE SWITCHER
const langButtons = document.querySelectorAll(".lang-btn");
const elements = document.querySelectorAll("[data-en]");
langButtons.forEach(btn=>{
  btn.addEventListener("click", ()=>{
    langButtons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    const lang = btn.dataset.lang;
    elements.forEach(el=>{ el.textContent = el.dataset[lang]; });
  });
});
