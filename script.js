// Dark Mode
const btn = document.getElementById("themeBtn");

btn.onclick = () => {
    document.body.classList.toggle("dark");
};

// Planner
function addTask() {
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");

    if (input.value === "") return;

    const li = document.createElement("li");
    li.textContent = input.value;
    list.appendChild(li);

    input.value = "";
}
