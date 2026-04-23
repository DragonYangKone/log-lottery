<script setup lang='ts'>
import { useI18n } from 'vue-i18n'

defineProps<{
    addTemporaryPrize: () => void
}>()
const { t } = useI18n()
const prizeShow = defineModel('prizeShow', {
    type: Boolean,
    default: false,
})
</script>

<template>
  <transition name="prize-operate" :appear="true">
    <div>
      <div v-show="prizeShow" class="flex flex-col gap-3">
        <div class="relative group">
          <div
            class="flex items-center w-6 h-8 rounded-r-lg cursor-pointer prize-option bg-slate-500/50"
            @click="prizeShow = !prizeShow"
            :title="t('tooltip.prizeList')"
          >
            <svg-icon name="arrow_left" class="w-full h-full" />
          </div>
          <!-- 自定义tooltip -->
          <div class="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">
            {{ t('tooltip.prizeList') }}
            <div class="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-800"></div>
          </div>
        </div>
        
        <!-- <div class="relative group">
          <div
            class="flex items-center w-6 h-8 rounded-r-lg cursor-pointer prize-option bg-slate-500/50"
            @click="addTemporaryPrize"
            :title="t('tooltip.addActivity')"
          >
            <svg-icon name="add" class="w-full h-full" />
          </div> -->
          <!-- 自定义tooltip -->
          <!-- <div class="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">
            {{ t('tooltip.addActivity') }}
            <div class="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-800"></div>
          </div>
        </div> -->

      </div>
      <div v-show="!prizeShow" class="relative group">
        <div
          class="flex items-center w-6 h-8 rounded-r-lg cursor-pointer prize-option bg-slate-500/50"
          @click="prizeShow = !prizeShow"
          :title="t('tooltip.prizeList')"
        >
          <svg-icon name="arrow_right" class="w-full h-full" />
        </div>
        <!-- 自定义tooltip -->
        <div class="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">
          {{ t('tooltip.prizeList') }}
          <div class="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-800"></div>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>

</style>
