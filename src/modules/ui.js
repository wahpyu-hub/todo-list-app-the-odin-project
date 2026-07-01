
class Ui {
    static renderProject(projects, activeIndex = 0){
        const projectList = document.getElementById('project-list');
        projectList.innerHTML = '';

        projects.forEach((project, index) => {
            const li = document.createElement('li');

            if (index == activeIndex) {
            li.style.background = '#f0f0f0';
            li.style.fontWeight = '600';
            }
            
            li.dataset.index = index;
            li.innerHTML = `
            <span>${project.name}</span>
            <button class="delete-project" data-index="${index}">X</button>`;
            projectList.appendChild(li);
        })
    }

    static renderTodos(project){
        const todoList = document.getElementById('todo-list');
        todoList.innerHTML = '';

        project.todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.classList.add('todo-item', `priority-${todo.priority}`);
        li.dataset.index = index;
        li.innerHTML = `
        <span>${todo.title}</span> — <span>${todo.dueDate}</span>
        <button class="delete-todo" data-index="${index}">Delete</button>
        `;
        todoList.appendChild(li);
})
    }

    static initEventListeners() {
    const addTodoBtn = document.getElementById('add-todo-btn');
    const cancelTodoBtn = document.getElementById('cancel-todo');
    const modalOverlay = document.getElementById('modal-overlay');

    addTodoBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('hidden');
        });

    cancelTodoBtn.addEventListener('click', () => {
        modalOverlay.classList.add('hidden');
        });
    }

    static renderProjectTitle(project) {
    document.getElementById('project-title').textContent = project.name;
    }
}

export default Ui;

