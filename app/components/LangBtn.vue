<template>
  <div class="px-5 py-2 flex justify-start items-center">
    <button
      v-for="locale in availableLocales"
      :key="locale.code"
      @click="setLocale(locale.code)"
      class="flex gap-2 items-center bg-blue-300 hover:bg-blue-500 duration-1000 text-gray-500 hover:text-white px-3 py-1 font-semibold rounded-lg"
    >
      <i class="pi pi-globe"></i>
      {{ locale.name }}
      <Icon name="ic:twotone-translate" width="32" height="32" />
    </button>
  </div>
</template>
<!-- 
<script setup>
import { useI18n } from "#imports";

const { locale, locales, setLocale } = useI18n();

const availableLocales = computed(() => {
  return locales.value.filter((i) => i.code !== locale.value);
});
</script> -->
<script setup>
import { useI18n } from "#imports";

const { locale, locales, setLocale } = useI18n();

const availableLocales = computed(() => {
  return locales.value.filter((i) => i.code !== locale.value);
});

// تابع تغيّر اللغة وغيّر اتجاه الصفحة
watch(locale, (newLocale) => {
  if (newLocale === "ar") {
    document.documentElement.setAttribute("dir", "rtl");
  } else {
    document.documentElement.setAttribute("dir", "ltr");
  }
});
</script>

<style scoped></style>
