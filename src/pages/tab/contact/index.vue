<template>
  <web-view class="h-full" :src="homeUrl" />
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app';
import { useI18n } from 'vue-i18n';
import { useAppStore } from '@/store';

const appStore = useAppStore();
const { t } = useI18n();

const homeUrl = computed(() => {
  return appStore.lang === 'en' ? 'https://www.zimshipping.com.cn/contact-us' : 'https://www.zimshipping.com.cn/za-cn/contact-us';
});

onShow(() => {
  uni.setNavigationBarTitle({ title: t('tabbar.contact') });
});
</script>

<style scoped lang="scss">

</style>
