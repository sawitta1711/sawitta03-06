<template>
  <div class="home-page">
    <HomeComponent />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import HomeComponent from '../Components/HomeComponent.vue';

export default defineComponent({
  name: 'HomePage',
  components: {
    HomeComponent
  }
});
</script>

<style scoped>
.home-page {
  padding: 20px;
  text-align: center;
}
</style>