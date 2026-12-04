const list = document.getElementById("ft_list");
const newBtn = document.getElementById("newBtn");

let todos = [];

function saveCookie() {
    document.cookie = "todos=" +
        encodeURIComponent(JSON.stringify(todos)) +
        "; max-age=31536000; path=/";
}

function renderTodos() {
    list.innerHTML = "";

    todos.forEach(function (todo, index) {
        const item = document.createElement("div");

        item.className = "todo";
        item.textContent = todo;

        item.addEventListener("click", function () {
            if (confirm("Do you want to delete this TO DO?")) {
                todos.splice(index, 1);
                saveCookie();
                renderTodos();
            }
        });

        list.appendChild(item);
    });
}

newBtn.addEventListener("click", function () {
    const todo = prompt("Enter a new TO DO:");

    if (todo !== null && todo.trim() !== "") {
        todos.unshift(todo.trim());
        saveCookie();
        renderTodos();
    }
});

function loadCookie() {
    const cookies = document.cookie.split("; ");

    for (let cookie of cookies) {
        if (cookie.startsWith("todos=")) {
            try {
                todos = JSON.parse(
                    decodeURIComponent(cookie.substring(6))
                );
                if (!Array.isArray(todos)) {
                    todos = [];
                }
            } catch (error) {
                todos = [];
            }
            break;
        }
    }

    renderTodos();
}

loadCookie();
