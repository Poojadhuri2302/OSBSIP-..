// REGISTER

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let password=document.getElementById("password").value;

let confirmPassword=document.getElementById("confirmPassword").value;

let msg=document.getElementById("registerMsg");

if(name==""||email==""||password==""||confirmPassword==""){

msg.style.color="red";

msg.innerHTML="Please fill all fields";

return;

}

if(password!==confirmPassword){

msg.style.color="red";

msg.innerHTML="Passwords do not match";

return;

}

let users=JSON.parse(localStorage.getItem("users"))||[];

let exists=users.find(user=>user.email===email);

if(exists){

msg.style.color="red";

msg.innerHTML="User already exists";

return;

}

users.push({

name:name,

email:email,

password:password

});

localStorage.setItem("users",JSON.stringify(users));

msg.style.color="green";

msg.innerHTML="Registration Successful";

setTimeout(()=>{

window.location.href="index.html";

},1500);

});

}



// LOGIN

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("loginEmail").value.trim();

let password=document.getElementById("loginPassword").value;

let msg=document.getElementById("loginMsg");

let users=JSON.parse(localStorage.getItem("users"))||[];

let user=users.find(u=>u.email===email && u.password===password);

if(user){

localStorage.setItem("loggedInUser",JSON.stringify(user));

window.location.href="dashboard.html";

}

else{

msg.style.color="red";

msg.innerHTML="Invalid Email or Password";

}

});

}



// DASHBOARD

if(window.location.pathname.includes("dashboard.html")){

let currentUser=JSON.parse(localStorage.getItem("loggedInUser"));

if(!currentUser){

window.location.href="index.html";

}

else{

document.getElementById("username").innerHTML=currentUser.name;

}

}



// LOGOUT

function logout(){

localStorage.removeItem("loggedInUser");

window.location.href="index.html";

}