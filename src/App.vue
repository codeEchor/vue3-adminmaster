<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import BasicLayout from "@/layouts/BasicLayout.vue";

</script>

<template>
  <div class="app-container">
    <BasicLayout/>
  </div>

</template>

<style >
* {
   margin: 0;
   padding: 0;
  box-sizing: border-box;
}
html,
body,
#app,
.app-container {
  height: 100%;
  background-color: rgb(240, 241, 243);
}
</style>
