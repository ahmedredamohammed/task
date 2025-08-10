<template>
  <div class="rounded-md flex flex-col shadow">
    <NuxtImg
      :src="image"
      sizes="xs:100vw sm:50vw lg:400px"
      format="webp"
      densities="x1"
    />
    <div class="flex flex-col py-6 px-4 flex-1">
      <p class="text-xl lg:text-2xl mb-2 font-normal">
        {{ title }}
      </p>
      <div
        class="font-normal w-full flex gap-8 bg-white/80 text-lg lg:text-xl mb-4 mt-auto"
      >
        <div class="flex items-center gap-1">
          <Icon
            name="si:clock-duotone"
            width="24"
            height="24"
            style="color: #f79f1a"
          />
          <span>{{ cookTimeMinutes }}</span>
        </div>
        <div class="flex items-center gap-1">
          <Icon style="color: #f79f1a" name="mdi:fire" width="24" height="24" />
          <span>{{ caloriesPerServing }}</span>
        </div>
        <div class="flex items-center gap-1">
          <Icon
            style="color: #f79f1a"
            name="material-symbols:star"
            width="24"
            height="24"
          />
          <span>{{ rating }}</span>
        </div>
      </div>
      <!-- <BaseBtn :to="`/recipes/${recipe.id}`" label="View" /> -->
      <button
        class="px-4 py-2 text-white self-start rounded-md cursor-pointer bg-dodgeroll-gold-500 text-base lg:text-lg"
      >
        <nuxt-link :to="`/recipes/${id}`">{{ t("recipes.recipe") }}</nuxt-link>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from "#imports";

const { t } = useI18n();

defineProps({
  id: {
    type: Number,
  },
  title: {
    type: String,
  },
  image: {
    type: String,
  },
  cookTimeMinutes: {
    type: String,
  },
  caloriesPerServing: {
    type: String,
  },
  rating: {
    type: String,
  },
});
</script>

<style lang="scss" scoped></style>
