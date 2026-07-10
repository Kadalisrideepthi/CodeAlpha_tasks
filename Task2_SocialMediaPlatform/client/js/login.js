async function login(){

    const email=document.getElementById("email").value;

    const password=document.getElementById("password").value;

    const response=await fetch("http://localhost:5000/api/auth/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            email,
            password
        })

    });

    const data=await response.json();
    console.log(data);

    if(data.token){

        localStorage.setItem("username", data.username);
        
        alert("Login Successful");

        localStorage.setItem("token",data.token);

        window.location.href="home.html";

    }

    else{

        alert(data.message);

    }

}
const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    }else{

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});