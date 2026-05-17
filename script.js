const inputText = document.getElementById('taskInput');
const createBtn = document.getElementById('addBtn');
const listedasks = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCount');
const filterAllBtn = document.getElementById('filterAll');
const filterCompletedBtn = document.getElementById('filterCompleted');
const filterPendingBtn = document.getElementById('filterPending');

let tasks = [];
let savedTasks = localStorage.getItem("tasks");
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
if (savedTasks) {tasks = JSON.parse(savedTasks);
};

renderTasks();
function addTask () {
    const userInput = inputText.value;
    const cleanInput = userInput.trim();
    if (cleanInput === "") {
        console.log("Please enter a task");
        return;
    }
    const newTask = {
        id: Date.now(),
        text: cleanInput,
        completed: false
    }
    console.log(newTask);
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    inputText.value = "";
    console.log(tasks);
 
    
};

createBtn.addEventListener('click', addTask);

inputText.addEventListener('keydown', function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }
});

filterAllBtn.addEventListener("click", function() {
    currentFilter = "all";
    renderTasks();
});

filterCompletedBtn.addEventListener("click", function() {
    currentFilter = "completed";
    renderTasks();
});

filterPendingBtn.addEventListener("click", function() {
    currentFilter = "pending";
    renderTasks();
});

function renderTasks() {
    listedasks.innerHTML = "";
    let filteredTasks;

    if (currentFilter === "all") {
    filteredTasks = tasks;
    } else if (currentFilter === "completed") {
    filteredTasks = tasks.filter(function(task) {
        return task.completed;
    });
    } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter(function(task) {
        return task.completed;
    });
    }

    filteredTasks.forEach(function(task) {
        let li = document.createElement("li");
        let span = document.createElement("span");
        let btn = document.createElement("button");
        li.classList.add("bg-gray-100","p-3","rounded-lg","mb-2","flex","justify-between","items-center");
        btn.classList.add("bg-red-500","text-white","px-3","py-1","rounded");
        btn.textContent = "Delete";
        li.appendChild(span);
        li.appendChild(btn);
        listedasks.appendChild(li);
        span.textContent = task.text;
        span.classList.add("cursor-pointer");
        if (task.completed) {
        span.classList.add("line-through", "text-gray-400");
        }

        btn.addEventListener("click", function(){
            tasks = tasks.filter(function(t) {
            return t.id !== task.id;
            });
            saveTasks();
            renderTasks();
        });

        span.addEventListener("click", function() {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
        });
        
        span.addEventListener("dblclick", function() {
        let newText = prompt("Edit your task:", task.text);

        if (newText !== null) {
        let cleanText = newText.trim();

        if (cleanText !== "") {
            task.text = cleanText;
            saveTasks();
            renderTasks();
        }
    }
});
       
    });

    let remainingTasks = tasks.filter(function(task) {
    return !task.completed;
    });
    let count = remainingTasks.length;
    taskCounter.textContent = count + " tasks remaining";

}


