<template>
  <div>
    <span v-if="error"> error</span>
    <div v-else class="flex flex-col max-w-screen-lg py-20 container">
      <div class="flex flex-col mb-6">
        <h2 class="text-5xl mb-2 font-semibold">{{ data?.name }}</h2>
      </div>
      <div class="flex gap-4 text-xl mb-6">
        <div class="flex items-center gap-1">
          <Icon
            name="si:clock-duotone"
            width="24"
            height="24"
            style="color: #f79f1a"
          />
          <span>{{ data?.cookTimeMinutes }}</span>
        </div>
        <div class="flex items-center gap-1">
          <Icon style="color: #f79f1a" name="mdi:fire" width="24" height="24" />
          <span>{{ data?.caloriesPerServing }}</span>
        </div>
        <div class="flex items-center gap-1">
          <Icon
            style="color: #f79f1a"
            name="material-symbols:star"
            width="24"
            height="24"
          />
          <span>{{ data?.rating }}</span>
        </div>
      </div>
      <hr />
      <NuxtImg
        :src="data?.image"
        densities="x1"
        sizes="xs:100vw sm:100vw md:100vw lg:100v"
        class="w-full max-h-[500px] rounded-md shadow-sm object-cover mt-6 mb-12"
      />
      <div class="mb-8">
        <h2 class="text-3xl font-semibold mb-4">Ingredients</h2>
        <ul class="grid grid-cols-1 md:grid-cols-2 gap-2 text-lg">
          <li v-for="ingredient in data?.ingredients" :key="ingredient.id">
            <label class="flex gap-2 items-center">
              <input class="hidden peer" type="checkbox" />
              <div
                class="relative w-6 h-6 rounded-full border-2 border-dodgeroll-gold-500 flex items-center justify-center peer-checked:after:absolute peer-checked:after:w-4 peer-checked:after:h-4 peer-checked:after:bg-dodgeroll-gold-500 peer-checked:after:rounded-full"
              ></div>
              <span class="peer-checked:line-through">
                {{ ingredient }}
              </span>
            </label>
          </li>
        </ul>
      </div>
      <div>
        <h2 class="text-3xl font-medium mb-4">Instructions</h2>
        <ul class="flex flex-col text-lg gap-4">
          <li
            v-for="(instruction, index) in data?.instructions"
            :key="instruction.id"
            class="flex gap-2"
          >
            <span
              class="flex items-center justify-center bg-dodgeroll-gold-500 w-7 h-7 rounded-full text-white text-sm"
            >
              {{ index + 1 }}
            </span>
            <span class="flex-1">{{ instruction }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
const { id } = useRoute().params;
const { data, error } = useFetch(`https://dummyjson.com/recipes/${id}`);

if (error.value) {
  throw createError({
    statusCode: data?.value.statusCode,
    statusMessage: data?.value.statusMessage,
  });
}
useSeoMeta({
  title: data.value?.name ? data.value?.name : "details ",
});
</script>
