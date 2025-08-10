<template>
  <div>
    <main>
      <section class="bg-[#f1f1f1]">
        <div
          class="container flex flex-col lg:flex-row items-center py-20 gap-10"
        >
          <div class="flex-1 order-2 lg:order-1 text-center lg:text-left">
            <h1 class="text-4xl lg:text-6xl font-extrabold text-balance mb-6">
              {{ t("landing.title") }}
            </h1>
            <p class="text-xl lg:text-xl mb-8 text-balance">
              {{ t("landing.description") }}
            </p>
            <button
              class="px-4 py-2 text-white self-start bg-dodgeroll-gold-500 rounded-lg text-lg cursor-pointer"
            >
              <a href="#recipes">{{ t("landing.btn") }}</a>
            </button>
          </div>
          <div class="flex-1 order-1 lg:order-2">
            <NuxtImg
              width=""
              format="webp"
              densities="x1"
              sizes="xs:100vw sm:667px"
              src="/nuxt-course-hero.png"
            />
          </div>
        </div>
      </section>
      <section class="py-20 container" id="recipes">
        <h1 class="text-3xl lg:text-5xl mb-1">{{ t("recipes.title") }}</h1>
        <p class="text-xl lg:text-lg mb-8">
          {{ t("recipes.description") }}
        </p>
        <div
          v-if="!err"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8"
        >
          <div
            v-for="recipe in recipes.recipes"
            :key="recipe.id"
            class="p-0 m-0 min-h-96"
          >
            <TheCard
              :title="recipe.name"
              :image="recipe.image"
              :cookTimeMinutes="recipe.cookTimeMinutes"
              :caloriesPerServing="recipe.caloriesPerServing"
              :rating="recipe.rating"
              :id="recipe.id"
            />
          </div>
        </div>
        <p class="text-xl text-red-500 font-bold" v-else>
          OPPS, There is some thing wrong, Please try again.
        </p>
      </section>
    </main>
  </div>
</template>

<script setup>
import { useI18n } from "#imports";

const { locale, locales, setLocale } = useI18n();
const { t } = useI18n();
const {
  data: recipes,
  pending,
  error: err,
} = useFetchData("https://dummyjson.com/recipes?limit=12");

const availableLocales = computed(() => {
  return locales.value.filter((i) => i.code !== locale.value);
});
////////////////////////////////////////////////////////
// const { data: recipes, error } = await useAsyncData(
//   "recipes",
//   async () => await $fetch("https://dummyjson.com/recipes?limit=12")
//   // ?limit=12  => to bring a limit of recipes.
// );
////////////////////////////////////////////////////////
// const { data: recipes, error } = useFetch(
//   "https://dummyjson.com/recipes?limit=12"
// );
useSeoMeta({
  title: "NuxtCipes",
});
</script>

<style lang="scss" scoped></style>
