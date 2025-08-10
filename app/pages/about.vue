<template>
  <main class="container">
    <section>
      <header class="bh-gray-200 flex items-center justify-center py-2">
        <img src="/icon-green.png" alt="App Logo" class="w-10 h-10" />
        <h1 class="text-blue-500 font-semibold text-2xl">Do Those Tasks</h1>
      </header>
      <hr />
      <TaskAdder />
      <hr />
      <TaskCard />
    </section>
  </main>
</template>

<script setup>
import { useTaskStore } from "~/stores/tasksStore";

const store = useTaskStore();
const { tasks, addTask } = storeToRefs(store);
</script>

<style lang="scss" scoped></style>
