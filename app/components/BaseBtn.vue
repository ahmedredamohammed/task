<template>
  <NuxtLink
    :to="to"
    class="px-4 py-2 text-white self-start rounded-md cursor-pointer bg-dodgeroll-gold-500 text-base lg:text-lg"
  >
    <slot>{{ label }}</slot>
  </NuxtLink>
</template>

<script setup>
defineProps({
  to: String,
  label: String,
});
</script>
