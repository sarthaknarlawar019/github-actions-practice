
const API = "http://localhost:5000/tasks";

async function loadTasks() {
    const response = await fetch(API);
    const tasks = await response.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.title + " ";

        const btn = document.createElement("button");
        btn.textContent = "Delete";

        btn.onclick = async () => {
            await fetch(`${API}/${task.id}`, { method: "DELETE" });
            loadTasks();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

window.addTask = async function () {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (!title) return;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    });

    input.value = "";
    loadTasks();
};

loadTasks();
