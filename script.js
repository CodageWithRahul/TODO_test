const API_URL = "http://127.0.0.1:8080/api/todos/";

document.addEventListener("DOMContentLoaded", fetchTodos);

function fetchTodos() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const todos = data.results ? data.results : data; // pagination safe
            const list = document.getElementById("todoList");
            list.innerHTML = "";

            todos.forEach(todo => {
                const li = document.createElement("li");
                li.className = todo.is_done ? "done" : "";

                li.innerHTML = `
                    <span>${todo.title}</span>
                    <input type="checkbox" ${todo.is_done ? "checked" : ""}
                        onchange="toggleTodo(${todo.id}, this.checked)">
                `;
                list.appendChild(li);
            });
        })
        .catch(err => console.error("Error fetching todos:", err));
}

function addTodo() {
    const title = document.getElementById("todoTitle").value;
    if (!title) return alert("Please enter a todo");

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            // "Authorization": "Token YOUR_TOKEN_HERE"
        },
        body: JSON.stringify({ title: title })
    })
    .then(res => res.json())
    .then(() => {
        document.getElementById("todoTitle").value = "";
        fetchTodos();
    });
}

function toggleTodo(id, isDone) {
    fetch(`${API_URL}${id}/`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            // "Authorization": "Token YOUR_TOKEN_HERE"
        },
        body: JSON.stringify({ is_done: isDone })
    })
    .then(() => fetchTodos());
}
