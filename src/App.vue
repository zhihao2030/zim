<script setup lang="ts">
import { onHide, onLaunch, onShow } from '@dcloudio/uni-app';
import { useAppStore } from '@/store';
import { mpUpdate } from '@/utils/index';
import { updateTabBarLanguage } from '@/utils/language';

const appStore = useAppStore();

onLaunch(() => {
  console.log('App Launch');

  // 初始化系统信息
  appStore.initSystemInfo();

  // 初始化 tabbar 语言
  const currentLang = uni.getLocale() || 'zh-Hans';
  updateTabBarLanguage(currentLang);

  // #ifdef MP-WEIXIN
  mpUpdate();
  // #endif
});

onShow(() => {
  console.log('App Show');
});

onHide(() => {
  console.log('App Hide');
});
</script>

<style lang="scss">
/* 每个页面公共css */
@import 'uview-plus/index.scss';
@import '@/static/styles/common.scss';
</style>
