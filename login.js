function login(){
  const user=document.getElementById("user").value.trim();
  if(!user) return alert("Enter username");

  localStorage.setItem("user",user);

  if(!localStorage.getItem("practiceUses")){
    localStorage.setItem("practiceUses",3);
  }

  location.href="practice.html";
}
