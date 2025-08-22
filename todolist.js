const form = document.querySelector('#taskForm');
const taskList = document.querySelector('.collection');
const clearBtn = document.querySelector('.clearTask');
const taskInput = document.querySelector('#input-id');



addEvent();
function addEvent() {
    form.addEventListener('submit', addTask);
    taskList.addEventListener('click', removeTask);
    clearBtn.addEventListener('click', clearTask);
}

function addTask(e) {
    if (taskInput.value === '') {
        alert('Add task');
    }
    
    const li = document.createElement('li');
    li.className = 'collectionList';
    li.style.display = 'flex';
    li.style.justifyContent='space-between'
    li.style.alignItems = 'center';

    const taskText = document.createElement('span');
    taskText.textContent = taskInput.value;
    li.appendChild(taskText);

    const link = document.createElement('a');
    link.className = 'deleteItems';
    link.innerHTML = '<i class="fa fa-remove"></i>';
    li.appendChild(link);

    taskList.appendChild(li);

    storeData(taskInput.value);


    taskInput.value = '';

    e.preventDefault();
}
function storeData(task) {
    let tasks;
    if (localStorage.getItem('tasks') === null) {
        tasks = [];
    } else {
        tasks = JSON.parse(localStorage.getItem('tasks'))
    }
    tasks.push(task)
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function removeTask(e) {
    if (e.target.parentElement.classList.contains('deleteItems')) {

        e.target.parentElement.parentElement.remove();
    }
}
function clearTask() {
    taskList.innerHTML = "";
}
// container.addEventListener('mousemove', runEvent);

// function runEvent(e) {
//     heading2.textContent = `mouseX: ${e.offsetX} mouseY: ${e.offsetY}`
//     document.body.style.backgroundColor = `rgb(${e.offsetX}, ${e.offsetY},146)`
// }

