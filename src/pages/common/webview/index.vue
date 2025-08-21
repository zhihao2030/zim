<template>
  <view class="webview-page">
    <web-view class="webview-content" :src="url" />
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

const url = ref<string>('');
const title = ref<string>('');

onMounted(() => {
  // 获取页面参数
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  const options = currentPage.options || {};

  if (options.url) {
    url.value = decodeURIComponent(options.url);
  }

  if (options.title) {
    title.value = decodeURIComponent(options.title);
    // 设置页面标题
    uni.setNavigationBarTitle({
      title: title.value,
    });
  }
});
</script>

<style scoped lang="scss">
.webview-page {
  width: 100%;
  height: 100vh;

  .webview-content {
    width: 100%;
    height: 100%;
  }
}
</style>
