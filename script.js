const form = document.getElementById("todoForm");
const taskList = document.getElementById("taskList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!title || !description) return;

    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    taskDiv.innerHTML = `
        <span>${title}</span>
        <span>${description}</span>
        <button class="delete-btn">X</button>
    `;

    taskDiv.querySelector(".delete-btn").addEventListener("click", () => {
        taskDiv.remove();
    });

    taskList.appendChild(taskDiv);
    form.reset();
});
