const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const errorMsg = document.querySelector("#errorMsg");
const taskList = document.querySelector("#taskList");
const searchBtn = document.querySelector("#searchBtn");
const searchInput = document.querySelector("#searchInput");

class managerTask{

    constructor(){
        this.tasks = [];
    }
    
    addTask(newTask){
        console.log("Clicked");
        let entry = {
            id: Date.now(),
            task: newTask,
            completed: false
        };
        this.tasks.push(entry);
        return entry;
    }

    deleteTask(id){
        this.tasks = this.tasks.filter(day =>{
            return day.id !== id
        });
    }

    editTask(id, newTask){
        this.tasks = this.tasks.map(task =>
            task.id === id? { ...task, task: newTask } : task
        );
    }

    toggleTask(id){
        this.tasks = this.tasks.map(task =>
            task.id === id? { ...task, completed: !task.completed } : task
        );
    }
}

const manager = new managerTask();
renderFunction();

function renderFunction(tasks = manager.tasks){
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.task;

        if(task.completed){
            li.classList.add("completed");
        }

        li.addEventListener("click", ()=>{
            manager.toggleTask(task.id);
            renderFunction();
        });

        const delBtn = document.createElement("button");
        delBtn.textContent = "DELETE";

        delBtn.addEventListener("click", (e)=>{
            e.stopPropagation();
            manager.deleteTask(task.id);
            renderFunction();
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "EDIT";

        editBtn.addEventListener("click", (e)=>{
            e.stopPropagation();
            const newTask = prompt("Edit the task:", task.task);
            if(newTask && newTask.trim() !== ""){
                manager.editTask(task.id, newTask.trim());
                renderFunction();
            }
        });

        li.appendChild(editBtn);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

function addTask(){
    const value = taskInput.value.trim();

    if(!value){
        errorMsg.textContent = "Enter the task";
        taskInput.focus()
        return;
    }

    errorMsg.textContent = "";
    manager.addTask(value);
    renderFunction();

    taskInput.value = "";
    taskInput.focus();
}
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e)=>{
    if(e.key === "Enter"){
        addTask();
    }
});

taskInput.addEventListener("input", ()=>{
    errorMsg.textContent = "";
    addBtn.disabled = taskInput.value.trim() === "";
});

function searchKeyword(){
    const searchValue = searchInput.value.trim().toLowerCase();

    if(searchValue === ""){
        alert("There is no element to search");
        renderFunction();
        return;
    }

    const filteredTasks = manager.tasks.filter(task =>
        task.task.toLowerCase().includes(searchValue)
    );

    renderFunction(filteredTasks);
}

searchBtn.addEventListener("click", searchKeyword);

searchInput.addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){
        searchKeyword();
    }
});