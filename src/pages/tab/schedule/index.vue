<template>
  <web-view class="h-full" :src="homeUrl" />
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app';
import { useI18n } from 'vue-i18n';
import { useAppStore } from '@/store';

const { t } = useI18n();

const appStore = useAppStore();

const homeUrl = computed(() => {
  return appStore.lang === 'en' ? 'https://www.zimshipping.com.cn/schedules/point-to-point' : 'https://www.zimshipping.com.cn/za-cn/schedules/point-to-point';
});

onShow(() => {
  uni.setNavigationBarTitle({ title: t('tabbar.schedule') });
});
</script>

<style scoped lang="scss">

</style>
