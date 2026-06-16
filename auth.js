function register() {
    let username = document.querySelector('input[type="text"]').value;
    let password = document.querySelectorAll('input[type="password"]')[0].value;
    let password2 = document.querySelectorAll('input[type="password"]')[1].value;

    if (!username || !password) {
        alert("Заполните поля");
        return;
    }

    if (password !== password2) {
        alert("Пароли не совпадают");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(u => u.username === username);

    if (exists) {
        alert("Такой пользователь уже существует");
        return;
    }

    users.push({
        username: username,
        password: password
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Аккаунт создан");
    window.location.href = "login.html";
}

function login() {
    let username = document.querySelector('input[type="text"]').value;
    let password = document.querySelector('input[type="password"]').value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(
        u => u.username === username && u.password === password
    );

    if (user) {
        localStorage.setItem("currentUser", user.username);

        alert("Вход выполнен");
        window.location.href = "index.html";
    } else {
        alert("Неверный логин или пароль");
    }
}