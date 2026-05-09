function addTask() {
    const input = document.getElementById('taskInput');
    const list = document.getElementById('taskList');
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Por favor, digite uma tarefa!");
        return;
    }
    const li = document.createElement('li');
    li.innerHTML = `
        ${taskText}
        <button onclick="removeTask(this)" style="background:#dc3545; padding: 5px 10px;">X</button>
    `;
    list.appendChild(li);
    input.value = "";
    input.focus();
}

function removeTask(button) {
    const li = button.parentElement;
    li.remove();
}