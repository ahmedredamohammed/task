<template>
  <div class="flex justify-center items-center">
    <form @submit.prevent="handleTask" class="py-3 flex items-center gap-4">
      <input
        style="border: 1px solid blue"
        class="w-96 px-3 py-1 rounded-md border border-blue-400 focus:outline-0"
        type="text"
        v-model="newTask"
        placeholder="New Task Is ..."
      />
      <button
        @click="handleTask"
        class="flex items-center hover:bg-blue-500 bg-blue-200 duration-700 px-3 py-1 rounded-md"
      >
        <Icon
          class="text-gray-50 text-xl w-6 h-6"
          name="material-symbols:add"
        />
      </button>
    </form>
  </div>
</template>

<script setup>
import { useTaskStore } from "#imports";

const store = useTaskStore();
const { addTask } = store;

const newTask = ref("");
const handleTask = () => {
  if (newTask.value.length > 0) {
    addTask({
      id: Math.floor(Math.random() * 10000),
      title: newTask.value,
      isFav: false,
    });
    newTask.value = "";
  }
};
</script>

<style lang="scss" scoped></style>
