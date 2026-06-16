let users = JSON.parse(localStorage.getItem("users")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];

document.getElementById("usersCount").textContent = users.length;
document.getElementById("postsCount").textContent = posts.length;

let usersList = document.getElementById("usersList");

users.forEach((user, index) => {
usersList.innerHTML += `
<div>
    ${user.username}

    <button onclick="openUser('${user.username}')">
        Открыть
    </button>

    <button onclick="deleteUser(${index})">
        Удалить
    </button>
</div>
`;
});

let postsList = document.getElementById("postsList");

posts.forEach((post, index) => {
    postsList.innerHTML += `
        <div>
            Автор: ${post.author}
            <button onclick="deletePost(${index})">
                Удалить пост
            </button>
        </div>
    `;
});

function deleteUser(index) {
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    location.reload();

}

function openUser(username) {
window.location.href =
"admin-user.html?user=" + username;
}

function deletePost(index) {
    posts.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(posts));
    location.reload();
}
function addBanner(){

    let file =
    document.getElementById("bannerUpload").files[0];

    let reader =
    new FileReader();

    reader.onload = function(){

        let banners =
        JSON.parse(
        localStorage.getItem("banners")
        ) || [];

        banners.push(reader.result);

        localStorage.setItem(
        "banners",
        JSON.stringify(banners)
        );

        alert("Баннер добавлен");
    };

    reader.readAsDataURL(file);
}
function deleteBanners() {
    localStorage.removeItem("banners");
    alert("Все баннеры удалены");
}