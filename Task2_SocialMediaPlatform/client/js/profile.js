const preview = document.getElementById("preview");

document
.getElementById("profilePic")
.addEventListener("change", e=>{

    const file = e.target.files[0];

    if(file){

        preview.src = URL.createObjectURL(file);

        preview.style.display="block";

    }

});

async function loadProfile() {

    const response = await fetch(
        "http://localhost:5000/api/profile",
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }
    );

    const user = await response.json();

    document.getElementById("bio").value = user.bio || "";
    document.getElementById("location").value = user.location || "";
    document.getElementById("website").value = user.website || "";

    if(user.profilePic){

        preview.src = "http://localhost:5000" + user.profilePic;
        preview.style.display = "block";

    }

}

async function saveProfile(){

    const formData = new FormData();

    formData.append(
        "bio",
        document.getElementById("bio").value
    );

    formData.append(
        "location",
        document.getElementById("location").value
    );

    formData.append(
        "website",
        document.getElementById("website").value
    );


    const file =
    document.getElementById("profilePic").files[0];

    if(file){

        formData.append("profilePic",file);

    }

    const response = await fetch(
        "http://localhost:5000/api/profile",
        {

            method:"PUT",

            headers:{
                Authorization:
                `Bearer ${localStorage.getItem("token")}`
            },

            body:formData

        });

    const data = await response.json();

    window.location.href = "home.html";

    console.log(data);

}

loadProfile();
