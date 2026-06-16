let params = new URLSearchParams(window.location.search);

let username = params.get("user");

let users = JSON.parse(localStorage.getItem("users")) || [];

let user = users.find(
    u => u.username === username
);

if (user) {

    document.getElementById("userName").textContent =
    "Логин: " + user.username;

    document.getElementById("userPassword").textContent =
    "Пароль: " + user.password;

    let posts =
    JSON.parse(localStorage.getItem("posts")) || [];

    let userPosts =
    posts.filter(post => post.author === user.username);

    document.getElementById("userPosts").textContent =
    "Публикаций: " + userPosts.length;

let postsList =
document.getElementById("userPostsList");

userPosts.forEach((post, index) => {

    postsList.innerHTML += `
        <div>

            <img
            src="${post.image}"
            width="150">

            <button
            onclick="deletePost(${index})">

            Удалить пост

            </button>

        </div>
    `;
});

    let avatar = localStorage.getItem(
        "avatar_" + user.username
    );

    if (avatar) {
        document.getElementById("userAvatar").src =
        avatar;
    }
}
function giveVerify() {

    user.verified = true;

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Галочка выдана");
}

function removeVerify() {

    user.verified = false;

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Галочка убрана");
}

function deleteUser() {

    let index = users.findIndex(
        u => u.username === user.username
    );

    users.splice(index, 1);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    alert("Пользователь удалён");

    window.location.href = "admin.html";
}
function deletePost(index) {

    let posts =
    JSON.parse(localStorage.getItem("posts")) || [];

    let userPosts =
    posts.filter(
        post => post.author === user.username
    );

    let postToDelete =
    userPosts[index];

    posts =
    posts.filter(
        post => post !== postToDelete
    );

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    location.reload();
}