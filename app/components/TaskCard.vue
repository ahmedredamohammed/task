<template>
  <main>
    <div
      style="position: relative"
      class="my-5 flex flex-col items-center justify-center gap-4"
    >
      <div
        class="flex items-center gap-2"
        style="position: absolute; top: 0; left: 0"
      >
        <button
          class="bg-red-300 hover:bg-red-500 font-semibold duration-700 text-white rounded-full p-3"
          @click="filter = true"
        >
          Favs
        </button>
        <button
          class="bg-green-300 hover:bg-green-500 font-semibold duration-700 text-white rounded-full p-3"
          @click="filter = false"
        >
          All
        </button>
      </div>
      <h2 v-if="!filter && tasks.length > 0" class="text-xl">
        To Day I Have {{ tasks.length }} Tasks
      </h2>
      <h2 v-else-if="tasks.length > 0" class="text-xl">
        To Day I Have {{ favTasks.length }} Lovely Tasks
      </h2>
      <div
        v-if="!filter"
        class="my-5 flex flex-col items-center justify-center gap-4 w-full"
      >
        <div
          class="w-1/2 rounded-md flex items-center justify-between px-6 py-5 font-bold bg-red-200 text-gray-500"
          v-for="task in tasks"
          :key="task.id"
        >
          <p>{{ task.title }}</p>
          <div class="flex gap-3">
            <Icon
              @click="deleteTask(task.id)"
              name="material-symbols:delete-forever"
              class="cursor-pointer"
              style="font-size: 25px"
            />
            <Icon
              :class="{ active: task.isFav }"
              @click="toggleFav(task.id)"
              name="material-symbols:favorite"
              class="cursor-pointer"
              style="font-size: 25px"
            />
          </div>
        </div>
      </div>
      <div
        v-else
        class="my-5 flex flex-col items-center justify-center gap-4 w-full"
      >
        <div
          class="w-1/2 rounded-md flex items-center justify-between px-6 py-5 font-bold bg-red-200 text-gray-500"
          v-for="task in favTasks"
          :key="task.id"
        >
          <p>{{ task.title }}</p>
          <div class="flex gap-3">
            <Icon
              @click="deleteTask(task.id)"
              name="material-symbols:delete-forever"
              class="cursor-pointer"
              style="font-size: 25px"
            />
            <Icon
              :class="{ active: task.isFav }"
              @click="toggleFav(task.id)"
              name="material-symbols:favorite"
              class="cursor-pointer"
              style="font-size: 25px"
            />
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { useTaskStore } from "#imports";

const store = useTaskStore();
const { tasks, favTasks } = storeToRefs(store);
const { deleteTask, toggleFav } = store;

const filter = ref(false);
</script>

<style scoped>
.active {
  color: red;
}
</style>
