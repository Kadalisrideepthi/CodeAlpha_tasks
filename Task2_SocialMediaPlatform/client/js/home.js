console.log("NEW HOME.JS LOADED");
const token = localStorage.getItem("token");

if (!token) {

    window.location.href = "login.html";

}
// Get logged-in username
const username = localStorage.getItem("username");
// Show username in the profile card
document.getElementById("username").innerText = username;

document.getElementById("avatar").innerText =
username.charAt(0).toUpperCase();


// Load posts when page opens
window.onload = () => {
    loadPosts();
    loadProfile();
};

//toastify - a reusable function
function showToast(message, color = "#2563eb") {

    Toastify({
        text: message,
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
            background: color,
            borderRadius: "10px"
        }
    }).showToast();

}

// Load logged-in user's profile
async function loadProfile() {

    console.log("loadProfile is running");



    const response = await fetch(
        "http://localhost:5000/api/profile",
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }
    );

    const user = await response.json();
    console.log(user);

    // Username
    document.getElementById("username").innerText = user.username;

    // Profile picture
    if (user.profilePic) {

        document.getElementById("avatar").innerHTML = `
            <img
                src="http://localhost:5000${user.profilePic}"
                style="width:100%;height:100%;border-radius:50%;object-fit:cover;"
            >
        `;

    } else {

        document.getElementById("avatar").innerText =
            user.username.charAt(0).toUpperCase();

    }

}

//create post
async function createPost() {

    const content = document.getElementById("content").value;
    const image = document.getElementById("image").files[0];

    if (content.trim() === "" && !image) {
        showToast("Please write something or choose an image!", "#ef4444");
        return;
    }

    const formData = new FormData();

    formData.append("user", localStorage.getItem("username"));
    formData.append("content", content);

    if (image) {
        formData.append("image", image);
    }

    try {
        
        const response = await fetch("http://localhost:5000/api/posts", {
            method: "POST",

            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            },

            body: formData
        });

        if(response.status === 401){

            alert("Session expired. Please login again.");

            localStorage.clear();

            window.location.href = "login.html";

            return;

        }

        const data = await response.json();

        console.log(data);

        document.getElementById("content").value = "";
        document.getElementById("image").value = "";
        imagePreview.src = "";
        imagePreview.style.display = "none";

        loadPosts();

        showToast("Post created successfully! 🎉", "#22c55e");

    } catch (error) {

        console.error(error);

    }

}

// Load all posts
async function loadPosts() {    
    
    const response = await fetch("http://localhost:5000/api/posts");
    const posts = await response.json();
    const myPosts = posts.filter(post => post.user === username);

    document.getElementById("totalPosts").innerText = myPosts.length;

    const totalLikes = myPosts.reduce((sum, post) => {
        return sum + post.likes;
    }, 0);

    document.getElementById("totalLikes").innerText = totalLikes;

    const totalComments = myPosts.reduce((sum, post) => {
        return sum + post.comments.length;
    }, 0);

    document.getElementById("totalComments").innerText = totalComments;

    console.log("Posts from server:", posts);

    const postContainer = document.getElementById("posts");

    postContainer.innerHTML = "";

    if (posts.length === 0) {
        postContainer.innerHTML = `
            <div class="empty-feed">
                <h2>📭 No Posts Yet</h2>
                <p>Create your first post!</p>
            </div>
        `;
        return;
    }

    posts.forEach(post => {

        const firstLetter = post.user.charAt(0).toUpperCase();

        postContainer.innerHTML += `

        <div class="post">

            <div class="post-header">

                <div class="post-avatar">
                    ${
                        post.profilePic
                            ? `<img src="http://localhost:5000${post.profilePic}" class="post-avatar-img">`
                            : post.user.charAt(0).toUpperCase()
                    }
                </div>
                
                <div>

                    <h3>${post.user}</h3>

                    <small>${getTimeAgo(post.createdAt)}</small>

                </div>

            </div>

            <div class="post-content">

                <p>${post.content}</p>

                ${post.image ? `
                    <img
                        src="http://localhost:5000${post.image}"
                        class="post-image"
                        onerror="this.style.display='none'"
                    >
                ` : ""}

            </div>

            <div class="actions">

                <button onclick="likePost('${post._id}')">
                    ❤️ ${post.likes}
                </button>

                <button onclick="showCommentBox('${post._id}')">
                    💬 ${post.comments.length}
                </button>

                ${post.user === localStorage.getItem("username") ? `

                <button onclick="editPost('${post._id}', \`${post.content.replace(/`/g, "\\`")}\`)">
                    ✏️ Edit
                </button>

                <button onclick="deletePost('${post._id}')">
                    🗑 Delete
                </button>

                ` : ""}

            </div>

            <div class="comment-section">

                <div id="comments-${post._id}">
                    ${post.comments.map(comment => `
                        <p>💬 ${comment.text}</p>
                    `).join("")}
                </div>

                <input
                    type="text"
                    id="comment-${post._id}"
                    placeholder="Write a comment..."
                >

                <button onclick="addComment('${post._id}')">
                    Send
                </button>

            </div>

        </div>

        `;
    });

}

// Like a post
async function likePost(id) {

    await fetch(`http://localhost:5000/api/posts/like/${id}`, {

       method: "PUT",

        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }

    });

    loadPosts();

    showToast("Post liked ❤️", "#ec4899");

}

//delete post
async function deletePost(id){

    if (!confirm("Are you sure you want to delete this post?")) {
        return;
    }

    if(!confirmDelete) return;

    await fetch(`http://localhost:5000/api/posts/${id}`,{
        method:"DELETE",

        headers:{
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }

    });

    loadPosts();

    showToast("Post deleted successfully! 🗑️", "#ef4444");


}

// Logout button
document.getElementById("logoutBtn").addEventListener("click", () => {

    if(confirm("Are you sure you want to logout?")){

        localStorage.clear();

        window.location.href = "login.html";

    }

});

//comments
async function addComment(id) {

    const text = document.getElementById(`comment-${id}`).value;

    if (text.trim() === "") {
        showToast("Enter a comment", "#f59e0b");
        return;
    }

    const response = await fetch(`http://localhost:5000/api/posts/comment/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
        },

        body: JSON.stringify({
            text
        })

    });

    if(response.status === 401){

        alert("Session expired. Please login again.");

        localStorage.clear();

        window.location.href = "login.html";

        return;

    }


    const data = await response.json();

    console.log(data);

    loadPosts();

    showToast("Comment added 💬", "#22c55e");

}

//comment box
function showCommentBox(id){

    const input = document.getElementById(`comment-${id}`);

    input.focus();

}

//function to show time-real timestamps
function getTimeAgo(date) {

    const seconds = Math.floor((new Date() - new Date(date)) / 1000);

    const intervals = [
        { label: "year", seconds: 31536000 },
        { label: "month", seconds: 2592000 },
        { label: "day", seconds: 86400 },
        { label: "hour", seconds: 3600 },
        { label: "minute", seconds: 60 }
    ];

    for (const interval of intervals) {
        const count = Math.floor(seconds / interval.seconds);
        if (count >= 1) {
            return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
        }
    }

    return "Just now";
}

//edit post
async function editPost(id, oldContent) {

    const newContent = prompt("Edit your post:", oldContent);

    if (newContent === null || newContent.trim() === "") {
        return;
    }

    const response = await fetch(`http://localhost:5000/api/posts/edit/${id}`, {
        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
        },

        body: JSON.stringify({
            content: newContent
        })
    });
    if(response.status === 401){

        alert("Session expired. Please login again.");

        localStorage.clear();

        window.location.href = "login.html";

        return;

    }

    const data = await response.json();

    console.log("Status:", response.status);
    console.log("Response:", data);

    loadPosts();

    showToast("Post updated ✏️", "#22c55e");
    

}

//image
const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");

imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];

    if(file){

        imagePreview.src = URL.createObjectURL(file);
        imagePreview.style.display = "block";

    }else{

        imagePreview.style.display = "none";

    }

});

//light mode - dark mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        themeBtn.innerHTML = "☀️";

    }else{

        themeBtn.innerHTML = "🌙";

    }

});

//search box
function searchPosts() {

    const search = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const posts = document.querySelectorAll(".post");

    posts.forEach(post => {

        const username = post
            .querySelector("h3")
            .innerText
            .toLowerCase();

        if (username.includes(search)) {
            post.style.display = "block";
        } else {
            post.style.display = "none";
        }

    });

}