
class Storage {
    static saveProject(projects){
        localStorage.setItem('kunci', JSON.stringify(projects));
    }

    static getProjects (){
        const data = localStorage.getItem('kunci');
        return data ? JSON.parse(data) : [];
    }
}

export default Storage;