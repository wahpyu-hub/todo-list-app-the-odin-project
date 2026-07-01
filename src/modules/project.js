class Project {
    constructor (name, todos){
        this.name = name;
        this.todos = [];
    }
    addTodo(todo){
        this.todos.push(todo)
    }
    removeTodo(index){
        this.todos.splice(index, 1)
    }

};

export default Project;