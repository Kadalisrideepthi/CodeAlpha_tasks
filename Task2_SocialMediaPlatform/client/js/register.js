const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";

        togglePassword.classList.replace("fa-eye","fa-eye-slash");

    }else{

        password.type = "password";

        togglePassword.classList.replace("fa-eye-slash","fa-eye");

    }

});

async function register(){

    const username=document.getElementById("username").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;

    const response=await fetch("http://localhost:5000/api/auth/register",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            username,
            email,
            password
        })

    });

    const data=await response.json();

    if(response.ok){

        alert("Registration Successful 🎉");

        window.location.href="login.html";

    }else{

        alert(data.message);

    }

}