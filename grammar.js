const questions = [
    {q:"Choose the correct sentence:", options:["He go to school","He goes to school","He going to school","He gone to school"], answer:1},
    {q:"Which is correct?", options:["I has a book","I have a book","I having a book","I haved a book"], answer:1},
    {q:"Select correct form:", options:["She don't like tea","She doesn't like tea","She not likes tea","She do not likes tea"], answer:1},
    {q:"Choose correct tense:", options:["I am working now","I working now","I works now","I be working now"], answer:0},
    {q:"Select correct article:", options:["I saw a elephant","I saw an elephant","I saw the elephant","I saw elephant"], answer:1},
    {q:"Choose correct sentence:", options:["They is happy","They are happy","They am happy","They be happy"], answer:1},
    {q:"Which is correct?", options:["He don't know","He doesn't know","He not know","He no know"], answer:1},
    {q:"Select correct preposition:", options:["She is good in English","She is good at English","She is good on English","She is good for English"], answer:1},
    {q:"Choose correct form:", options:["I have eaten","I has eaten","I had ate","I has ate"], answer:0},
    {q:"Select correct plural:", options:["Childs","Childes","Children","Child"], answer:2},
    {q:"Choose correct tense:", options:["He will goes","He will go","He will going","He will gone"], answer:1},
    {q:"Select correct sentence:", options:["I am agree","I agree","I agreeing","I agrees"], answer:1},
    {q:"Choose correct form:", options:["She has visited London","She have visited London","She had visited London","She having visited London"], answer:0},
    {q:"Which is correct?", options:["Do you can swim?","Can you swim?","You can swim?","Are you can swim?"], answer:1},
    {q:"Select correct form:", options:["I enjoy to play","I enjoy playing","I enjoying play","I enjoys to play"], answer:1},
    {q:"Choose correct sentence:", options:["They likes pizza","They like pizza","They liking pizza","They liked pizza"], answer:1},
    {q:"Select correct tense:", options:["She was went","She went","She going","She has go"], answer:1},
    {q:"Which is correct?", options:["He do his homework","He does his homework","He doing his homework","He did his homework"], answer:1},
    {q:"Choose correct article:", options:["A apple a day","An apple a day","The apple a day","Apple a day"], answer:1},
    {q:"Select correct preposition:", options:["He is good on football","He is good at football","He is good in football","He is good for football"], answer:1}
  ];
  
  let current=0;
  
  function showQuestion(){
    const area=document.getElementById("question-area");
    if(current>=questions.length){
      area.innerHTML="<h3>Test finished ✅</h3>";
      document.getElementById("result").textContent="";
      return;
    }
    const q=questions[current];
    let html=`<div>${q.q}</div><div class="answers">`;
    q.options.forEach((o,i)=>{
      html+=`<button onclick="check(${i})">${o}</button>`;
    });
    html+="</div>";
    area.innerHTML=html;
    document.getElementById("result").textContent="";
  }
  
  function check(i){
    const r=document.getElementById("result");
    if(i===questions[current].answer){
      r.textContent="Correct ✅";
      r.style.color="green";
    }else{
      r.textContent="Wrong ❌";
      r.style.color="red";
    }
  }
  
  function nextQuestion(){
    current++;
    showQuestion();
  }
  
  function back(){
    window.location.href="practice.html";
  }
  
  showQuestion();
  