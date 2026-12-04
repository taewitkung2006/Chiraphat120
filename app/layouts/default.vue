<template>
  <div>
      <Drawer v-model:visible="visible" header="Basic Drawer" class="w-full! md:w-80!">
            <p>นาย kwan </p>
            <p>นาง tiwlip </p>
        </Drawer>
    <div class="flex flex-col h-screen">
        <div class="h-20 bg-red-600 items-center flex px-3 shadow-md text-white text-center">
          <Button @click="visible = true" iconOnly>
            <i class="fa-solid fa-bars"></i>
        </Button>
          Header <i class="fa-solid fa-house fa-2xl text-black-500 ml-auto"></i>
        </div>
        <div class="grow py-8 px-5">
          <slot />
        </div>       
        <div class="h-15 bg-red-600 items-center p-4 shadow-md text-center text-white">Footer</div>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue';
import Bars from '@primeicons/vue/bars';
const visible = ref(false);
</script>