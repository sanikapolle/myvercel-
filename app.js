function login(){
  let u = document.getElementById("u").value;
  let p = document.getElementById("p").value;
  if(u=="admin" && p=="123") msg.innerText="Login Success!";
  else msg.innerText="Invalid Details";
}
