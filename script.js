
const list=document.querySelector(".todoList");
const todo=document.querySelectorAll(".todo");
const check=document.querySelectorAll(".check");
const newTodo=document.querySelector(".newTodo");
const tasks=document.querySelectorAll(".todoItem");
const status=document.querySelector(".listStatus-container")
const tasksLeft=document.createElement("p");
const clear=document.createElement("p");
const active=document.querySelector(".active");
const all=document.querySelector(".all");
const completed=document.querySelector(".completed");
const icon=document.querySelector(".icon")
const todoConteiner=document.querySelector(".todo-conteiner")
const newTodoCont=document.querySelector(".newTodo-container");
const checkShow=document.querySelector(".checkShow");

tasksLeft.classList.add("tasksLeft");
status.appendChild(tasksLeft);
tasksLeft.innerHTML="6 items left";
let contTask=6;
clear.classList.add("clear");
status.appendChild(clear);
clear.innerHTML="Clear Completed";
list.addEventListener("click",(e)=>{
    if(e.target.classList.contains("check")){
        const btn=e.target;
        const task = btn.closest(".task-conteiner").querySelector(".todo");

        const checked= btn.classList.toggle("checked");
        if(checked){
            btn.style.backgroundImage = `url("images/icon-check.svg"), linear-gradient(to right, hsl(192, 100%, 67%), hsl(280, 87%,65%`;
            btn.style.backgroundRepeat = "no-repeat";
            btn.style.backgroundPosition = "center";
            task.style.textDecoration = "line-through";
            task.style.color = "var(--Gray600)";
            contTask--;
            if(contTask==1){
            tasksLeft.innerHTML=`${contTask} item left`;    
            } else{
                tasksLeft.innerHTML=`${contTask} items left`;
            }
        }else{
            btn.style.background = "transparent";
            task.style.textDecoration = "none";
            task.style.color = "var(--Navy850)";
            contTask++;
            if(contTask==1){
            tasksLeft.innerHTML=`${contTask} item left`;    
            } else{
                tasksLeft.innerHTML=`${contTask} items left`;
            }
        }
    } else if(e.target.classList.contains("cross")) {
    const cross = e.target;
    const taskItem = cross.closest(".todoItem"); 
    if (taskItem) {
        taskItem.remove(); 
    }
    contTask--
    if(contTask==1){
            tasksLeft.innerHTML=`${contTask} item left`;    
            } else{
                tasksLeft.innerHTML=`${contTask} items left`;
            }
}
})

newTodo.addEventListener("keydown",(e)=>{
    if(e.key==="Enter" && newTodo.value.trim()!==""){
        const task=document.createElement("li");
        task.classList.add("todoItem");
        styleMode=getStyle();
        if(styleMode){
            task.classList.toggle("darkTodoItem");
            task.innerHTML=`
            <div class="task-conteiner">
            <button class="check"></button>
            <p class="todo">${newTodo.value}</p>
            </div>
            <img class="cross" src="images/icon-cross.svg">
            `;
        }else{
            task.classList.toggle("darkTodoItem");
            task.innerHTML=`
            <div class="task-conteiner">
            <button class="check darkCheck"></button>
            <p class="todo darkTodo">${newTodo.value}</p>
            </div>
            <img class="cross darkCross" src="images/icon-cross.svg">
            `;
        }
        list.appendChild(task);
        newTodo.value="";
        contTask++;
        if(contTask==1){
            tasksLeft.innerHTML=`${contTask} item left`;    
            } else{
                tasksLeft.innerHTML=`${contTask} items left`;
            }
    }
})

clear.addEventListener("click",()=>{
    const allTask=document.querySelectorAll(".todoItem");
    allTask.forEach(task=>{
        if(task.querySelector(".check.checked")){
            task.remove();
        }
    })
})

const statusButtons = [all, active, completed];

function setActive(btn) {
    statusButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

all.addEventListener("click", () => {
    setActive(all);
    document.querySelectorAll(".todoItem").forEach(task => {
    task.style.display = "flex";
    });
});

active.addEventListener("click", () => {
    setActive(active);
    document.querySelectorAll(".todoItem").forEach(task => {
    const isChecked = task.querySelector(".checked");
    task.style.display = isChecked ? "none" : "flex";
    });
});

completed.addEventListener("click", () => {
    setActive(completed);
    document.querySelectorAll(".todoItem").forEach(task => {
    const isChecked = task.querySelector(".checked");
    task.style.display = isChecked ? "flex" : "none";
    });
});

setActive(all);

let lightMode=true;
icon.addEventListener("click",()=>{
    if(lightMode){
        icon.src="images/icon-sun.svg";
        lightMode=false;
        todoConteiner.classList.toggle("dark");
        list.classList.toggle("darkList");
        newTodoCont.classList.toggle("darkNewTodoCont");
        status.classList.toggle("darkStatusCont");
        document.body.style.backgroundColor="var(--Navy950)";
        btns=document.querySelectorAll(".check");
        btns.forEach((btn)=>{
            btn.classList.toggle("darkCheck")
        })
        newTodo.classList.toggle("darkNewTodo");
        all.classList.toggle("darkAll");
        active.classList.toggle("darkActive");
        completed.classList.toggle("darkCompleted");
        todos=document.querySelectorAll(".todoItem");
        todos.forEach((todo)=>{
            todo.classList.toggle("darkTodoItem");
        })
        clear.classList.toggle("darkClear");
        checkShow.classList.toggle("darkCheckShow");
        crosses=document.querySelectorAll(".cross");
        crosses.forEach((cross)=>{
            cross.classList.toggle("darkCross");
        })
        tareas=document.querySelectorAll(".todo");
        tareas.forEach((tarea)=>{
            tarea.classList.toggle("darkTodo");
        })
    } else{
        icon.src="images/icon-moon.svg";
        lightMode=true;
        todoConteiner.classList.toggle("dark");
        list.classList.toggle("darkList");
        newTodoCont.classList.toggle("darkNewTodoCont");
        status.classList.toggle("darkStatusCont");
        document.body.style.backgroundColor="var(--Gray300)";
        btns=document.querySelectorAll(".check");
        btns.forEach((btn)=>{
            btn.classList.toggle("darkCheck")
        })
        newTodo.classList.toggle("darkNewTodo");
        all.classList.toggle("darkAll");
        active.classList.toggle("darkActive");
        completed.classList.toggle("darkCompleted");
        todos=document.querySelectorAll(".todoItem");
        todos.forEach((todo)=>{
            todo.classList.toggle("darkTodoItem");
        })
        clear.classList.toggle("darkClear");
        checkShow.classList.toggle("darkCheckShow");
        crosses=document.querySelectorAll(".cross");
        crosses.forEach((cross)=>{
            cross.classList.toggle("darkCross");
        })
        tareas=document.querySelectorAll(".todo");
        tareas.forEach((tarea)=>{
            tarea.classList.toggle("darkTodo");
        })
    }

})

function getStyle(){
    return lightMode 
}
