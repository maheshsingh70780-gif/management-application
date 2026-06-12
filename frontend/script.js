let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {

    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {

        list.innerHTML += `
        <li>
            ${task}
            <div class="actions">
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        </li>
        `;

    });

}

function addTask() {

    let input = document.getElementById("taskInput");

    if(input.value.trim() == ""){
        alert("Enter Task");
        return;
    }

    tasks.push(input.value);

    saveTasks();

    showTasks();

    input.value = "";

}

function editTask(index){

    let newTask = prompt("Edit Task", tasks[index]);

    if(newTask != null && newTask.trim() != ""){
        tasks[index] = newTask;
        saveTasks();
        showTasks();
    }

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    showTasks();

}

showTasks();