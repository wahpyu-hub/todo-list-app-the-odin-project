import Styles from "./styles/styles.css";
import Storage from "./modules/storage.js";
import Todo from "./modules/todo.js";
import Project from "./modules/project.js";
import Ui from "./modules/ui.js";


const rawData = Storage.getProjects();
const projects = rawData.map(p => {
    const project = new Project(p.name);
    p.todos.forEach(t => {
        const todo = new Todo(t.title, t.description, t.dueDate, t.priority, t.notes);
        todo.complete = t.complete;
        project.addTodo(todo);
    });
    return project;
});

if(projects.length === 0){
    const defaultProject = new Project ('Default');
    projects.push(defaultProject);
    Storage.saveProject(projects)
}

let activeProjectIndex = 0;

const modalOverlay = document.getElementById('modal-overlay');
const todoDetailOverlay = document.getElementById('todo-detail-overlay');
const submitTodoBtn = document.getElementById('submit-todo');

submitTodoBtn.addEventListener('click', () => {
    const title = document.getElementById('todo-title').value;
    const description = document.getElementById('todo-description').value;
    const dueDate = document.getElementById('todo-duedate').value;
    const priority = document.getElementById('todo-priority').value;
    const notes = document.getElementById('todo-notes').value;
    
    if (title === '') return; // jangan buat todo kalau title kosong
    
    const newTodo = new Todo(title, description, dueDate, priority, notes);
    projects[activeProjectIndex].addTodo(newTodo);
    Storage.saveProject(projects);
    
    Ui.renderTodos(projects[activeProjectIndex]);
    modalOverlay.classList.add('hidden');
    
    document.getElementById('todo-title').value = '';
    document.getElementById('todo-description').value = '';
    document.getElementById('todo-duedate').value = '';
    document.getElementById('todo-priority').value = 'low';
    document.getElementById('todo-notes').value = '';
});

const todoList = document.getElementById('todo-list');
todoList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-todo')) {
        const index = parseInt(e.target.dataset.index);
        projects[activeProjectIndex].removeTodo(index);
        Storage.saveProject(projects);
        Ui.renderTodos(projects[activeProjectIndex]);
        return;
    }
    
    const todoItem = e.target.closest('.todo-item');
    if (todoItem) {
        const index = parseInt(todoItem.dataset.index);
        const todo = projects[activeProjectIndex].todos[index];
        
        document.getElementById('detail-title').value = todo.title;
        document.getElementById('detail-description').value = todo.description;
        document.getElementById('detail-duedate').value = todo.dueDate;
        document.getElementById('detail-priority').value = todo.priority;
        document.getElementById('detail-notes').value = todo.notes || '';
        
        todoDetailOverlay.dataset.index = index;
        todoDetailOverlay.classList.remove('hidden');
    }
});

const projectList = document.getElementById('project-list');
projectList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-project')) {
        const index = parseInt(e.target.dataset.index);
        
        if (projects.length === 1) {
            alert('Tidak bisa menghapus project terakhir.');
            return;
        }
        
        projects.splice(index, 1);
        
        // kalau project yang dihapus adalah yang aktif, reset ke 0
        if (activeProjectIndex >= projects.length) {
            activeProjectIndex = 0;
        }
        
        Storage.saveProject(projects);
        Ui.renderProject(projects, activeProjectIndex);
        Ui.renderTodos(projects[activeProjectIndex]);
        Ui.renderProjectTitle(projects[activeProjectIndex]);
        return;
    }
    
    if (e.target.tagName === 'LI' || e.target.closest('li')) {
        const li = e.target.closest('li');
        activeProjectIndex = parseInt(li.dataset.index);
        Ui.renderTodos(projects[activeProjectIndex]);
        Ui.renderProjectTitle(projects[activeProjectIndex]); // ← tambah ini
        Ui.renderProject(projects, activeProjectIndex);      // ← tambah ini
}
});

const projectModalOverlay = document.getElementById('project-modal-overlay');


document.getElementById('add-project-btn').addEventListener('click', () => {
    projectModalOverlay.classList.remove('hidden');
});

document.getElementById('cancel-project').addEventListener('click', () => {
    projectModalOverlay.classList.add('hidden');
});

document.getElementById('submit-project').addEventListener('click', () => {
    const name = document.getElementById('project-name').value;
    if (name === '') return;
    
    const newProject = new Project(name);
    projects.push(newProject);
    Storage.saveProject(projects);
    
    Ui.renderProject(projects, activeProjectIndex);
    projectModalOverlay.classList.add('hidden');
});


document.getElementById('save-detail').addEventListener('click', () => {
    const index = parseInt(todoDetailOverlay.dataset.index);
    const todo = projects[activeProjectIndex].todos[index];

    todo.title = document.getElementById('detail-title').value;
    todo.description = document.getElementById('detail-description').value;
    todo.dueDate = document.getElementById('detail-duedate').value;
    todo.priority = document.getElementById('detail-priority').value;
    todo.notes = document.getElementById('detail-notes').value;

    Storage.saveProject(projects);
    Ui.renderTodos(projects[activeProjectIndex]);
    todoDetailOverlay.classList.add('hidden');
});

document.getElementById('cancel-detail').addEventListener('click', () => {
    todoDetailOverlay.classList.add('hidden');
});

Ui.renderProject(projects, activeProjectIndex);
Ui.renderTodos(projects[activeProjectIndex])
Ui.initEventListeners();
Ui.renderProjectTitle(projects[activeProjectIndex]);
