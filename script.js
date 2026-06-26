const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const total = document.getElementById("total");
const pending = document.getElementById("pending");
const completed = document.getElementById("completed");

const clearBtn = document.getElementById("clearBtn");

let totalTasks = 0;
let completedTasks = 0;

function updateStats(){

    total.innerText = totalTasks;

    completed.innerText = completedTasks;

    pending.innerText = totalTasks - completedTasks;

}

function addTask(){

    let task = taskInput.value.trim();

    if(task===""){
        alert("Please enter a task");
        return;
    }

    totalTasks++;

    updateStats();

    let li = document.createElement("li");

    let text = document.createElement("span");

    text.innerText = task;

    li.appendChild(text);

    let btnBox = document.createElement("div");

    btnBox.className="buttons";

    let completeBtn = document.createElement("button");

    completeBtn.innerText="✔";

    completeBtn.className="complete";

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText="Delete";

    deleteBtn.className="delete";

    btnBox.appendChild(completeBtn);

    btnBox.appendChild(deleteBtn);

    li.appendChild(btnBox);

    taskList.appendChild(li);

    taskInput.value="";

    completeBtn.addEventListener("click",function(){

        text.classList.add("done");

        completedTasks++;

        updateStats();

        completeBtn.disabled=true;

        setTimeout(function(){

            li.remove();

            totalTasks--;

            completedTasks--;

            updateStats();

        },2000);

    });

    deleteBtn.addEventListener("click",function(){

        li.remove();

        totalTasks--;

        updateStats();

    });

}

addBtn.addEventListener("click",addTask);

taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

clearBtn.addEventListener("click",function(){

    taskList.innerHTML="";

    totalTasks=0;

    completedTasks=0;

    updateStats();

});