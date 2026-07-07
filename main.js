const list = document.getElementById('list');
const Input = document.getElementById('myInput')
const entBtn = document.getElementById('getBtn')
const tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addNote() {
    if (Input.value != ""){
        let text = Input.value
        const task = {name: text,
            completed: false
         }
         tasks.push(task)
         saveTasks()
        
const element = document.createElement('li')
const phrase = document.createElement('p')
const choice = document.createElement('div')
choice.className = "decisions"
const check = document.createElement('button')
const del = document.createElement('button')
del.textContent= "❌";
check.textContent= "✓";
phrase.textContent = text
list.appendChild(element)
element.appendChild(phrase)
element.appendChild(choice)
choice.appendChild(del)
choice.appendChild(check)
Input.value = '';
del.onclick = () =>{
    tasks.splice(tasks.indexOf(task),1);
    saveTasks()
    list.removeChild(element)

}
check.onclick = () =>{ 
    task.completed = !task.completed;
    saveTasks()
   element.classList.toggle("completed");

};


}

};

entBtn.addEventListener('click', addNote) 
Input.addEventListener('keydown', (event) => {
    if (event.key === "Enter"){
         addNote();
    
}})

function rebuild (){
    for (let i = 0; i < tasks.length; i++){
        const task = tasks[i];
const element = document.createElement('li')
const phrase = document.createElement('p')
const choice = document.createElement('div')
choice.className = "decisions"
const check = document.createElement('button')
const del = document.createElement('button')
del.textContent= "❌";
check.textContent= "✓";
phrase.textContent = task.name;
element.classList.toggle("completed", task.completed);
list.appendChild(element)
element.appendChild(phrase)
element.appendChild(choice)
choice.appendChild(del)
choice.appendChild(check)

del.onclick = () =>{
    tasks.splice(tasks.indexOf(task),1);
     saveTasks();
    list.removeChild(element)

}
check.onclick = () =>{ 
    task.completed = !task.completed;
     saveTasks();

   element.classList.toggle("completed", task.completed);
};
    }

}
rebuild();