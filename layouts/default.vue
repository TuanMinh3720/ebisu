<script setup lang="ts">
import { FileWatcherEventKind } from "typescript"
</script>

<template>
  <div class="w-full flex flex-col overflow-clip bg-white items-center bg-red">
    <div class="w-full flex-1 flex flex-col bg-white items-center shadow-md sticky top-0 z-50">
      <div class="w-full lg:(w-225 px-0) xl:(w-340) 2xl:(w-360)">
        <Header />
      </div>
    </div>

    <div class="w-full flex-1 flex flex-col items-center justify-center">
      <div class="w-full lg:(w-225 px-0) xl:(w-320) 2xl:(w-340) flex flex-col items-center">
        <slot />
      </div>
    </div>

    <div
      class="flex-1 flex flex-col mt-20 bg-black w-full text-white items-center py-5 border-b border-white"
    >
      <div class="w-full px-4 lg:(w-225 px-0) xl:(w-300) 2xl:(w-340)">
        <Footer />
      </div>
    </div>
  </div>
</template>
