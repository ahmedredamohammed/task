import { defineStore } from "pinia";

export const useTaskStore = defineStore("taskStore", {
  state: () => ({
    tasks: [
      {
        id: 1,
        title: "Go Shopping",
        isFav: false,
      },
      {
        id: 2,
        title: "Playing Games",
        isFav: true,
      },
      {
        id: 3,
        title: "Go to the Gym",
        isFav: true,
      },
      {
        id: 4,
        title: "Starting Yoga",
        isFav: false,
      },
    ],
  }),
  getters: {
    favTasks() {
      return this.tasks.filter((e) => e.isFav);
    },
    notFavTasks() {
      return this.tasks.filter((e) => !e.isFav);
    },
  },
  actions: {
    // async getTasks() {
    //   const res = await fetch("http://localhost:3000/tasks");
    //   this.tasks = res.json();
    // },
    addTask(task) {
      this.tasks.push(task);
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter((e) => e.id !== id);
    },
    toggleFav(id) {
      const theTarget = this.tasks.find((e) => e.id === id);
      theTarget.isFav = !theTarget.isFav;
    },
  },
});
