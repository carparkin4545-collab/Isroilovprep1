let time=60;
const timer=document.getElementById("time");

setInterval(()=>{
  time--;
  timer.textContent=time;
  if(time<=0){
    alert("Time is up!");
    location.reload();
  }
},1000);
