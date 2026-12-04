const input = document.getElementById("text");
const btn = document.getElementById("btn");
const taskList = document.getElementById("taskList");

//create array
let tasks = [];

//add function

function addTask(){
    const task = input.value.trim();

    if(task === "")
    {
        alert("Please enter a task");
        return;
    }

    //add task to array
    tasks.push(task);

    //clear input
    input.value = "";

    //diplay tasks
    displayTasks();
}
//dlete task function
function deleteTask(index){
    tasks.splice(index, 1);
    displayTasks();
}

//display task function
function displayTasks(){
    taskList.innerHTML = "";
    tasks.forEach(function(task, index){
        const li = document.createElement("li");
        li.textContent = task;
        
        //create deleteBtn
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function(){
            deleteTask(index);
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

btn.addEventListener("click", addTask);
displayTasks();