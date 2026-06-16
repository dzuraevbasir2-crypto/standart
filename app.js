
function register() {
    let username = document.querySelector('input[type="text"]').value;
    let password = document.querySelectorAll('input[type="password"]')[0].value;
    let password2 = document.querySelectorAll('input[type="password"]')[1].value;

    if (password !== password2) {
        alert("Пароли не совпадают");
        return;
    }

let users = JSON.parse(localStorage.getItem("users")) || [];

users.push({
    username: username,
    password: password,
    verified: false
});

localStorage.setItem("users", JSON.stringify(users));

alert("Аккаунт создан!");

localStorage.setItem("currentUser", username);

window.location.href = "index.html";
}

function login() {
    let username = document.querySelector('input[type="text"]').value;
    let password = document.querySelector('input[type="password"]').value;

let users = JSON.parse(localStorage.getItem("users")) || [];

let user = users.find(
    u => u.username === username && u.password === password
);

if (user) {
    alert("Вход выполнен!");

    localStorage.setItem("currentUser", user.username);

    window.location.href = "index.html";
} else {
    alert("Неверный логин или пароль");
}
    }
if (document.getElementById("profileName")) {

let user = localStorage.getItem("currentUser");
let nick = localStorage.getItem("currentUser");

let displayName =
localStorage.getItem("name_" + user) || user;

let users =
JSON.parse(localStorage.getItem("users")) || [];

let currentUser =
users.find(u => u.username === user);

document.getElementById("profileName").innerHTML =
displayName +
(currentUser && currentUser.verified
? ' <span class="verify">✓</span>'
: '');

    document.getElementById("profileNick").textContent =
        "@" + nick;
let posts = JSON.parse(localStorage.getItem("posts")) || [];

let myPosts = posts.filter(post =>
    post.author === localStorage.getItem("currentUser")
);

document.getElementById("postsCount").textContent = myPosts.length;
let totalLikes = 0;

posts.forEach(post => {
    totalLikes += post.likes || 0;
});

}

window.editProfile = function() {
    window.location.href = "edit-profile.html";
}
function changeAvatar() {
    let file = document.getElementById("avatarInput").files[0];

let reader = new FileReader();

reader.onload = function() {

    localStorage.setItem(
        "avatar_" + localStorage.getItem("currentUser"),
        reader.result
    );

    document.getElementById("avatar").src = reader.result;
};

reader.readAsDataURL(file);
}

if (document.getElementById("avatar")) {
let avatar = localStorage.getItem(
    "avatar_" + localStorage.getItem("currentUser")
);

if (avatar) {
    document.getElementById("avatar").src = avatar;
} else {
    document.getElementById("avatar").src =
    "https://i.pravatar.cc/200";
}
}
function createPost() {
    let input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";

    input.onchange = function () {
        let file = input.files[0];

        if (!file) return;

        let reader = new FileReader();

        reader.onload = function () {

            let posts =
                JSON.parse(localStorage.getItem("posts")) || [];

            posts.unshift({
                image: reader.result,
                likes: 0,
                author: localStorage.getItem("currentUser")
            });

            localStorage.setItem(
                "posts",
                JSON.stringify(posts)
            );

            loadPosts();
        };

        reader.readAsDataURL(file);
    };

    input.click();
}
async function loadPosts() {
    let feed = document.getElementById("feed");

    if (!feed) return;

let posts = JSON.parse(localStorage.getItem("posts")) || [];
    feed.innerHTML = "";

    posts.forEach((post, index) => {

        if (post.image) {

            feed.innerHTML += `
            <div class="post">
                <img src="${post.image}" class="pin-image">

<div class="post-actions">

    <button onclick="sharePost()">
        <i class="fa-solid fa-arrow-up-from-bracket"></i>
    </button>

<button onclick="savePost('${post.image}')">
    <i class="fa-regular fa-bookmark"></i>
</button>

</div>

<div class="author-box">
    <span>Автор: ${getAuthorName(post.author)}</span>
</div>
`;
        }

    });
}

loadPosts();
async function loadMyPosts() {
    let myPosts = document.getElementById("myPosts");

    if (!myPosts) return;

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    myPosts.innerHTML = "";

const currentUser = localStorage.getItem("currentUser");

posts.forEach((post, index) => {
    if (post.author !== currentUser) return;
        if (post.image) {
myPosts.innerHTML += `
<div class="my-post">
    <img src="${post.image}" class="pin-image">

    <div class="post-actions">

        <button onclick="deletePost(${index})">
            <i class="fa-solid fa-trash"></i>
        </button>
    </div>
</div>
`;
        }
    });
}

loadMyPosts();
 updatePostsCount();
if (document.getElementById("editAvatar")) {
    let avatar = localStorage.getItem(
    "avatar_" + localStorage.getItem("currentUser")
);
    if (avatar) {
        document.getElementById("editAvatar").src = avatar;
    } else {
        document.getElementById("editAvatar").src =
        "https://i.pravatar.cc/200";
    }
}
if (document.getElementById("newAvatar")) {

    document.getElementById("newAvatar").addEventListener("change", function () {

        let file = this.files[0];

        if (file) {
            let reader = new FileReader();

            reader.onload = function () {
                document.getElementById("editAvatar").src = reader.result;
                localStorage.setItem(
    "avatar_" + localStorage.getItem("currentUser"),
    reader.result
);
            };

            reader.readAsDataURL(file);
        }

    });

}
if (document.getElementById("editName")) {

const currentUser = localStorage.getItem("currentUser");

document.getElementById("editName").value =
localStorage.getItem(
    "name_" + currentUser
) || currentUser;

document.getElementById("editNick").textContent =
"@" + currentUser;
}
window.saveProfile = function() {

    let newName = document.getElementById("editName").value;

localStorage.setItem(
    "name_" + localStorage.getItem("currentUser"),
    newName
);

    alert("Профиль сохранён");

    window.location.href = "profile.html";
}
if (document.getElementById("avatar")) {

   let avatar = localStorage.getItem(
    "avatar_" + localStorage.getItem("currentUser")
);

    if (avatar) {
        document.getElementById("avatar").src = avatar;
    }

}
function logout() {

window.location.href = "login.html";

}


window.sharePost = function() {
    if (navigator.share) {
        navigator.share({
            title: "Standart",
            url: window.location.href
        });
    }
}

window.savePost = function(imgSrc) {
    let a = document.createElement("a");
    a.href = imgSrc;
    a.download = "standart.jpg";
    a.click();
}
window.deletePost = function(index) {

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.splice(index, 1);

    localStorage.setItem("posts", JSON.stringify(posts));

    loadPosts();
    loadMyPosts();
    updatePostsCount();
}
window.createPostFromProfile = async function(event) {

    let file = event.target.files[0];

    if (!file) return;

    let reader = new FileReader();

reader.onload = function () {

    let posts = JSON.parse(localStorage.getItem("posts")) || [];

posts.push({
    image: reader.result,
    author: localStorage.getItem("currentUser")
});

    localStorage.setItem("posts", JSON.stringify(posts));

    alert("Пост добавлен");

    location.reload();
};

    reader.readAsDataURL(file);
}
async function updatePostsCount() {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    let count = document.getElementById("postsCount");
    let likesCount = document.getElementById("likesCount");

    if (count) {
        const currentUser = localStorage.getItem("currentUser");

const myPosts = posts.filter(
    post => post.author === currentUser
);

count.textContent = myPosts.length;
    }

    if (likesCount) {
        let totalLikes = 0;

        posts.forEach(post => {
            totalLikes += post.likes || 0;
        });

        likesCount.textContent = totalLikes;
    }
}
window.searchUsers = function() {
    let query = document.getElementById("searchInput").value.toLowerCase();

    let nickname = localStorage.getItem("nickname");

    let results = document.getElementById("searchResults");
    results.innerHTML = "";

    if (!nickname || query === "") return;

    if (nickname.toLowerCase().includes(query)) {
        results.innerHTML = `
            <div class="user-card" onclick="openUserProfile('${nickname}')">
                <img class="user-avatar" src="${localStorage.getItem('avatar') || ''}">
                <div>
                    <h3>${nickname}</h3>
                    <p>Аккаунт найден</p>
                </div>
            </div>
        `;
    }
}
window.clearSearch = function() {
    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").innerHTML = "";
}
window.openUserProfile = function(nickname) {
    localStorage.setItem("viewProfile", nickname);
    window.location.href = "user-profile.html";
}
let myNick = localStorage.getItem("nickname");
let viewedNick = localStorage.getItem("viewProfile");

function getAuthorName(username) {

    let users =
    JSON.parse(localStorage.getItem("users")) || [];

    let user =
    users.find(u => u.username === username);

    if (user && user.verified) {
        return `${username}
        <span class="verify">✓</span>`;
    }

    return username;
}
let banners =
JSON.parse(localStorage.getItem("banners")) || [];

let currentBanner = 0;

function loadBanner() {
    if (!banners.length) return;

    let img = document.getElementById("bannerImage");

    img.style.opacity = "0";

    setTimeout(() => {
        img.src = banners[currentBanner];

        currentBanner++;

        if (currentBanner >= banners.length) {
            currentBanner = 0;
        }

img.style.opacity = "1";

    }, 400);
}

loadBanner();

setInterval(loadBanner, 4000);