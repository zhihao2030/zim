<template>
  <view class="service-page">
    <view v-if="isLoading" class="view-loading" />
    <view v-else class="service-cards">
      <view
        class="service-card card-digital-tools"
        @click="handleServiceClick('digital-tools')"
      >
        <view class="card-content">
          <text class="card-title">
            {{ $t('service.digitalTools.title') }}
          </text>
          <text class="card-description">
            {{ $t('service.digitalTools.description') }}
          </text>
        </view>
      </view>
      <view
        class="service-card card-cargo-services"
        @click="handleServiceClick('cargo-services')"
      >
        <view class="card-content">
          <text class="card-title">
            {{ $t('service.cargoServices.title') }}
          </text>
          <text class="card-description">
            {{ $t('service.cargoServices.description') }}
          </text>
        </view>
      </view>
      <view
        class="service-card card-digital-solutions"
        @click="handleServiceClick('digital-solutions')"
      >
        <view class="card-content">
          <text class="card-title">
            {{ $t('service.digitalSolutions.title') }}
          </text>
          <text class="card-description">
            {{ $t('service.digitalSolutions.description') }}
          </text>
        </view>
      </view>
      <view
        class="service-card card-global-network"
        @click="handleServiceClick('global-network')"
      >
        <view class="card-content">
          <text class="card-title">
            {{ $t('service.globalNetwork.title') }}
          </text>
          <text class="card-description">
            {{ $t('service.globalNetwork.description') }}
          </text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app';
import { useI18n } from 'vue-i18n';
import { useAppStore } from '@/store';

const { t } = useI18n();

onShow(() => {
  uni.setNavigationBarTitle({ title: t('tabbar.service') });
});

const isLoading = ref(true);

const appStore = useAppStore();

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false;
  }, 1200);
});

// const getImageUrl = (url: string) => {
//   return new URL(`../../../static/images/service/${url}`, import.meta.url).href;
// };

// const serviceCards = ref<ServiceCard[]>([
//   {
//     titleKey: 'service.digitalTools.title',
//     descriptionKey: 'service.digitalTools.description',
//     background: getImageUrl('digital.webp'),
//     cardClass: 'card-digital-tools',
//   },
//   {
//     titleKey: 'service.cargoServices.title',
//     descriptionKey: 'service.cargoServices.description',
//     background: getImageUrl('cargo.webp'),
//     cardClass: 'card-cargo-services',
//   },
//   {
//     titleKey: 'service.digitalSolutions.title',
//     descriptionKey: 'service.digitalSolutions.description',
//     background: getImageUrl('digital-solutions.webp'),
//     cardClass: 'card-digital-solutions',
//   },
//   {
//     titleKey: 'service.globalNetwork.title',
//     descriptionKey: 'service.globalNetwork.description',
//     background: getImageUrl('global-network.webp'),
//     cardClass: 'card-global-network',
//   },
// ]);

const jumpUrl = {
  en: {
    'digital-tools': 'https://www.zimshipping.com.cn/tools',
    'cargo-services': 'https://www.zimshipping.com.cn/cargo-services',
    'digital-solutions': 'https://www.zimshipping.com.cn/digital-solutions',
    'global-network': 'https://www.zimshipping.com.cn/global-network#trades',
  },
  zh: {
    'digital-tools': 'https://www.zimshipping.com.cn/za-cn/tools',
    'cargo-services': 'https://www.zimshipping.com.cn/za-cn/cargo-services',
    'digital-solutions': 'https://www.zimshipping.com.cn/za-cn/digital-solutions',
    'global-network': 'https://www.zimshipping.com.cn/za-cn/global-network#trades',
  },
};

const titleList = {
  'digital-tools': t('service.digitalTools.title'),
  'cargo-services': t('service.cargoServices.title'),
  'digital-solutions': t('service.digitalSolutions.title'),
  'global-network': t('service.globalNetwork.title'),
};

const handleServiceClick = (service: string) => {
  console.log('点击服务卡片:', service);
  // 这里可以添加跳转逻辑
  if (appStore.lang === 'zh') {
    uni.navigateTo({
      url: `/pages/common/webview/index?url=${encodeURIComponent(jumpUrl[appStore.lang][service as keyof typeof jumpUrl[typeof appStore.lang]])}&title=${titleList[service as keyof typeof titleList]}`,
    });
  }
  else {
    uni.navigateTo({
      url: `/pages/common/webview/index?url=${encodeURIComponent(jumpUrl[appStore.lang][service as keyof typeof jumpUrl[typeof appStore.lang]])}&title=${titleList[service as keyof typeof titleList]}`,
    });
  }
};
</script>

<style scoped lang="scss">
.service-page {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
  box-sizing: border-box;
}

.page-header {
  margin-bottom: 30rpx;

  .page-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }
}

.service-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.service-card {
  position: relative;
  height: 600rpx;
  border-radius: 16rpx;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  // 初始状态设置为透明，并添加明显阴影
  opacity: 0;
  transform: translateX(0) scale(1);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);

  // 为每个卡片设置不同的延迟和动画方向
  &:nth-child(1) {
    animation: cardFadeInLeft 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    animation-delay: 0s;
  }
  &:nth-child(2) {
    animation: cardFadeInRight 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    animation-delay: 0.2s;
  }
  &:nth-child(3) {
    animation: cardFadeInLeft 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    animation-delay: 0.4s;
  }
  &:nth-child(4) {
    animation: cardFadeInRight 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    animation-delay: 0.6s;
  }

  &:hover {
    transform: translateY(-8rpx);
    box-shadow: 0 16rpx 32rpx rgba(0, 0, 0, 0.2);

    &::before {
      transform: translateY(-8rpx);
    }
    .card-title{
      transform: translateY(-8rpx);
    }
    .card-description{
      transform: translateY(-8rpx);
    }
  }

  // 使用伪元素作为背景
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    filter: brightness(0.7);
    transition: transform 0.3s ease;
    z-index: 1;
  }

  .card-content {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    padding: 120rpx 20rpx;
    text-align: center;

    .card-title {
      font-size: 60rpx;
      font-weight: bold;
      margin-bottom: 16rpx;
      line-height: 1.2;
      height: 140rpx;
      animation: titleEnter 0.6s ease 0.3s forwards;
    }

    .card-description {
      font-size: 32rpx;
      line-height: 1.4;
      opacity: 0.9;
      animation: descriptionEnter 0.6s ease 0.5s forwards;
    }
  }
}

// 卡片从左边淡进动画
@keyframes cardFadeInLeft {
  0% {
    opacity: 0;
    transform: translateX(-60rpx);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

// 卡片从右边淡进动画
@keyframes cardFadeInRight {
  0% {
    opacity: 0;
    transform: translateX(60rpx);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

// 标题进入动画
@keyframes titleEnter {
  0% {
    opacity: 0;
    transform: translateY(20rpx);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

// 描述进入动画
@keyframes descriptionEnter {
  0% {
    opacity: 0;
    transform: translateY(20rpx);
  }
  100% {
    opacity: 0.9;
    transform: translateY(0);
  }
}

// 数字化工具卡片
.card-digital-tools {
  background-color: #fff;

  &::before {
    background-image: url(../../../static/images/service/test1.webp);
  }

  .card-content {
    .card-title {
      color: #fff;
    }

    .card-description {
      color: #fff;
    }
  }
}

// 货运服务卡片
.card-cargo-services {
  background-color: #1e3a8a;

  &::before {
    background-image: url(/static/images/service/cargo.webp);
  }

  .card-content {
    .card-title {
      color: #fff;
      text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
    }

    .card-description {
      color: #fff;
      text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.3);
    }
  }
}

// 数字化解决方案卡片
.card-digital-solutions {
  background-color: #1e3a8a;

  &::before {
    background-image: url(/static/images/service/digital-solutions.webp);
  }

  .card-content {
    .card-title {
      color: #fff;
      text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
    }

    .card-description {
      color: #fff;
      text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.3);
    }
  }
}

// 全球网络卡片
.card-global-network {
  background-color: #1e3a8a;

  &::before {
    background-image: url(/static/images/service/global-network.webp);
  }

  .card-content {
    .card-title {
      color: #fff;
      text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
    }

    .card-description {
      color: #fff;
      text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.3);
    }
  }
}

.view-loading {
  position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    z-index: 9999;
    background: url(../../..//static/images/service/loader_ship.webp) 50% 50% no-repeat #e1e1e1;
    background-repeat: no-repeat;
    background-size: auto;
    background-position: center;
    transition: opacity .3s ease-in-out;
    opacity: 1;
}
</style>
