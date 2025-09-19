// storage.js
class TaskStorage {
    constructor() {
      this.tasks = JSON.parse(localStorage.getItem("taskBoardTasks") || "[]");
      this.fixOldTasks();
      this.nextId = this.getNewId();
    }
  
    fixOldTasks() {
      let updated = false;
      this.tasks.forEach(task => {
        if (!task.priority) {
          task.priority = "medium";
          updated = true;
        }
      });
      if (updated) {
        this.saveData();
      }
    }
  
    getNewId() {
      let highestId = 0;
      this.tasks.forEach(task => {
        const id = parseInt(task.id);
        if (!isNaN(id) && id > highestId) {
          highestId = id;
        }
      });
      return highestId + 1;
    }
  
    createTask(title, priority = "medium") {
      const newTask = {
        id: this.nextId.toString(),
        title: title,
        status: "todo",
        priority: priority
      };
      this.nextId++;
      return newTask;
    }
  
    addTask(task) {
      this.tasks.push(task);
      this.saveData();
    }
  
    deleteTask(taskId) {
      const oldLength = this.tasks.length;
      this.tasks = this.tasks.filter(t => t.id !== taskId);
      
      if (this.tasks.length === oldLength) {
        console.log("Task not found for deletion:", taskId);
        return false;
      }
      
      this.saveData();
      return true;
    }
  
    updateTaskStatus(taskId, newStatus) {
      const task = this.tasks.find(t => t.id === taskId);
      if (task) {
        task.status = newStatus;
        this.saveData();
        return true;
      }
      console.log("Task not found for status update:", taskId);
      return false;
    }
  
    updateTask(taskId, changes) {
      const task = this.tasks.find(t => t.id === taskId);
      if (task) {
        Object.keys(changes).forEach(key => {
          if (changes[key] !== undefined) {
            task[key] = changes[key];
          }
        });
        this.saveData();
        return true;
      }
      console.log("Task not found for update:", taskId);
      return false;
    }
  
    getTask(taskId) {
      return this.tasks.find(t => t.id === taskId);
    }
  
    getAllTasks() {
      return [...this.tasks];
    }
  
    getTasksByStatus(status) {
      const priorities = { high: 3, medium: 2, low: 1 };
      return this.tasks
        .filter(task => task.status === status)
        .sort((a, b) => {
          const prioA = a.priority || "medium";
          const prioB = b.priority || "medium";
          return priorities[prioB] - priorities[prioA];
        });
    }
  
    getAllTasksSorted() {
      const priorities = { high: 3, medium: 2, low: 1 };
      return [...this.tasks].sort((a, b) => {
        const statusOrder = { todo: 1, inprogress: 2, done: 3 };
        if (statusOrder[a.status] !== statusOrder[b.status]) {
          return statusOrder[a.status] - statusOrder[b.status];
        }
        const prioA = a.priority || "medium";
        const prioB = b.priority || "medium";
        return priorities[prioB] - priorities[prioA];
      });
    }
  
    saveData() {
      localStorage.setItem("taskBoardTasks", JSON.stringify(this.tasks));
    }

    load() {
      this.tasks = JSON.parse(localStorage.getItem("taskBoardTasks") || "[]");
      this.nextId = this.getNewId();
    }
  }
  
  window.TaskStorage = TaskStorage;