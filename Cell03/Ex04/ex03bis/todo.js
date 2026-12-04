$(document).ready(function() {

    let todos = [];

    function saveCookie() {
        document.cookie = "todos=" +
            encodeURIComponent(JSON.stringify(todos)) +
            "; max-age=31536000; path=/";
    }

    function showTodos() {
        $("#ft_list").empty();

        todos.forEach(function(todo, index) {

            const item = $("<div></div>");

            item.addClass("todo");
            item.text(todo);

            item.click(function() {

                if (confirm("Do you want to delete this TO DO?")) {

                    todos.splice(index, 1);

                    saveCookie();
                    showTodos();
                }

            });

            $("#ft_list").prepend(item);

        });
    }

    $("#newBtn").click(function() {

        const todo = prompt("Enter a new TO DO:");

        if (todo !== null && todo.trim() !== "") {

            todos.unshift(todo.trim());

            saveCookie();
            showTodos();
        }

    });

    function loadCookie() {

        const cookies = document.cookie.split("; ");

        cookies.forEach(function(cookie) {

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

            }

        });

        showTodos();
    }

    loadCookie();

});
