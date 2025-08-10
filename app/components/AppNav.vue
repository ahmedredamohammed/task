<template>
  <header class="py-4 border-b">
    <nav class="container flex justify-between">
      <NuxtLink :to="localPath('index')" class="flex gap-1 items-center">
        <NuxtImg
          format="webp"
          width="56px"
          densities="x1"
          src="/icon-green.png"
        />
        <span class="text-3xl font-bold">{{ t("header.logoWord") }}</span>
      </NuxtLink>
      <ul class="flex items-center gap-6 text-xl font-bold capitalize">
        <li>
          <NuxtLink :to="localPath('index')">{{ t("header.home") }}</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="localPath('/about')">{{ t("header.about") }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup>
import { useI18n } from "#imports";
import { NuxtImg } from "#components";
import { useLocalePath } from "#imports";

const localPath = useLocalePath();

const { t } = useI18n();
</script>

<style scoped></style>
