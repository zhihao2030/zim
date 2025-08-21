<template>
  <view class="user-center">
    <!-- 用户信息区域 -->
    <view class="user-info-section">
      <view class="user-profile">
        <image :src="userInfo.avatar" class="user-avatar" />
        <view class="user-details">
          <text class="username">
            {{ userInfo.name }}
          </text>
          <text class="phone-number">
            {{ userInfo.phone }}
          </text>
        </view>
        <view class="verification-status" @click="handleVerification">
          <text class="verified-text">
            已认证
          </text>
          <u-icon name="arrow-right" size="24" color="#999" />
        </view>
      </view>
    </view>

    <!-- 主要功能按钮 -->
    <view class="main-actions">
      <view class="action-button" @click="handleOrders">
        <view class="action-icon orders-icon">
          <u-icon name="list" size="32" color="#fff" />
        </view>
        <text class="action-text">
          {{ t('more.manage-my-cargo') }}
        </text>
      </view>
      <view class="action-button" @click="handleBenefits">
        <view class="action-icon benefits-icon">
          <u-icon name="checkmark" size="32" color="#fff" />
        </view>
        <text class="action-text">
          {{ t('more.instant-quote') }}
        </text>
      </view>
    </view>

    <!-- 菜单列表 -->
    <view class="menu-list">
      <view
        v-for="(item, index) in menuItems"
        :key="index"
        class="menu-item"
        @click="handleMenuClick(item)"
      >
        <text class="menu-text">
          {{ item.name }}
        </text>
        <u-icon name="arrow-right" size="24" color="#ccc" />
      </view>
    </view>

    <!-- 语言选择弹窗 -->
    <u-popup
      :show="showLanguagePopup"
      mode="bottom"
      :safe-area-inset-bottom="true"
      border-radius="16"
      @close="showLanguagePopup = false"
    >
      <view class="language-popup">
        <view class="popup-header">
          <text class="popup-title">
            {{ t('more.language-settings') }}
          </text>
          <view class="close-btn" @click="showLanguagePopup = false">
            <u-icon name="close" size="32" color="#999" />
          </view>
        </view>
        <view class="language-options">
          <view
            v-for="(lang, index) in languageOptions"
            :key="index"
            class="language-option"
            :class="{ active: currentLocale === lang.value }"
            @click="selectLanguage(lang.value)"
          >
            <text class="language-name">
              {{ lang.label }}
            </text>
            <u-icon
              v-if="currentLocale === lang.value"
              name="checkmark"
              size="32"
              color="#007aff"
            />
          </view>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useAppStore } from '@/store';
import { updateTabBarLanguage } from '@/utils/language';

const { t, locale } = useI18n();

const appStore = useAppStore();

interface UserInfo {
  name: string;
  phone: string;
  avatar: string;
}

interface MenuItem {
  name: string;
  action: string;
}

interface LanguageOption {
  label: string;
  value: string;
}

const userInfo = ref<UserInfo>({
  name: '*咏春',
  phone: '182 **** 7372',
  avatar: '/static/images/logo.png',
});

const showLanguagePopup = ref(false);

const currentLocale = computed(() => locale.value);

const jumpUrlList = {
  en: {
    order: 'https://my.zim.com/login',
    instantQuote: 'https://www.ezquote.zim.com/login',
    zimNews: 'https://www.zimshipping.com.cn/customer-updates?countryQuery=China',
    zimBlog: 'https://www.zimshipping.com.cn/zim-blog',
    esgSustainability: 'https://www.zimshipping.com.cn/about-zim/sustainability',
    mediaRelations: 'https://www.zimshipping.com.cn/news/media-relations',
    aboutZim: 'https://www.zimshipping.com.cn/about-zim',
    termsOfUse: 'https://www.zimshipping.com.cn/help/terms-of-use',
    privacyPolicy: 'https://www.zimshipping.com.cn/help/data-protection-policy',
  },
  zh: {
    order: 'https://my.zim.com/login',
    instantQuote: 'https://www.ezquote.zim.com/login',
    zimNews: 'https://www.zimshipping.com.cn/za-cn/customer-updates?countryQuery=China',
    zimBlog: 'https://www.zimshipping.com.cn/za-cn/zim-blog',
    esgSustainability: 'https://www.zimshipping.com.cn/za-cn/about-zim/sustainability',
    mediaRelations: 'https://www.zimshipping.com.cn/za-cn/news/media-relations',
    aboutZim: 'https://www.zimshipping.com.cn/za-cn/about-zim',
    termsOfUse: 'https://www.zimshipping.com.cn/za-cn/help/terms-of-use',
    privacyPolicy: 'https://www.zimshipping.com.cn/za-cn/help/data-protection-policy',
  },
};

const languageOptions = computed<LanguageOption[]>(() => [
  { label: '简体中文', value: 'zh-Hans' },
  { label: 'English', value: 'en' },
]);

const menuItems = ref<MenuItem[]>([
  { name: t('more.zim-news'), action: 'zim-news' },
  { name: t('more.zim-blog'), action: 'zim-blog' },
  { name: t('more.esg-sustainability'), action: 'esg-sustainability' },
  { name: t('more.media-relations'), action: 'media-relations' },
  { name: t('more.about-zim'), action: 'about-zim' },
  { name: t('more.terms-of-use'), action: 'terms-of-use' },
  { name: t('more.privacy-policy'), action: 'privacy-policy' },
  { name: t('more.language-settings'), action: 'language' },
]);

const handleVerification = () => {
  console.log('查看认证信息');
  // 跳转到认证详情页面
};

const handleOrders = () => {
  console.log('我的订单');
  // 跳转到订单页面
  const currentLang = currentLocale.value === 'zh-Hans' ? 'zh' : 'en';
  const urls = jumpUrlList[currentLang];

  if (urls.order) {
    uni.navigateTo({
      url: `/pages/common/webview/index?url=${encodeURIComponent(urls.order)}&title=${encodeURIComponent(t('more.manage-my-cargo'))}`,
    });
  }
};

const handleBenefits = () => {
  console.log('我的权益');
  // 跳转到权益页面
  const currentLang = currentLocale.value === 'zh-Hans' ? 'zh' : 'en';
  const urls = jumpUrlList[currentLang];

  if (urls.instantQuote) {
    uni.navigateTo({
      url: `/pages/common/webview/index?url=${encodeURIComponent(urls.instantQuote)}&title=${encodeURIComponent(t('more.instant-quote'))}`,
    });
  }
};

const handleMenuClick = (item: MenuItem) => {
  console.log('点击菜单:', item.name);

  // 获取当前语言对应的URL列表
  const currentLang = currentLocale.value === 'zh-Hans' ? 'zh' : 'en';
  const urls = jumpUrlList[currentLang];

  switch (item.action) {
    case 'zim-news':
      // 跳转到ZIM新闻页面
      if (urls.zimNews) {
        uni.navigateTo({
          url: `/pages/common/webview/index?url=${encodeURIComponent(urls.zimNews)}&title=${encodeURIComponent(t('more.zim-news'))}`,
        });
      }
      break;
    case 'zim-blog':
      // 跳转到ZIM博客页面
      if (urls.zimBlog) {
        uni.navigateTo({
          url: `/pages/common/webview/index?url=${encodeURIComponent(urls.zimBlog)}&title=${encodeURIComponent(t('more.zim-blog'))}`,
        });
      }
      break;
    case 'esg-sustainability':
      // 跳转到ESG可持续发展页面
      if (urls.esgSustainability) {
        uni.navigateTo({
          url: `/pages/common/webview/index?url=${encodeURIComponent(urls.esgSustainability)}&title=${encodeURIComponent(t('more.esg-sustainability'))}`,
        });
      }
      break;
    case 'media-relations':
      // 跳转到媒体关系页面
      if (urls.mediaRelations) {
        uni.navigateTo({
          url: `/pages/common/webview/index?url=${encodeURIComponent(urls.mediaRelations)}&title=${encodeURIComponent(t('more.media-relations'))}`,
        });
      }
      break;
    case 'about-zim':
      // 跳转到关于ZIM页面
      if (urls.aboutZim) {
        uni.navigateTo({
          url: `/pages/common/webview/index?url=${encodeURIComponent(urls.aboutZim)}&title=${encodeURIComponent(t('more.about-zim'))}`,
        });
      }
      break;
    case 'terms-of-use':
      // 跳转到使用条款页面
      if (urls.termsOfUse) {
        uni.navigateTo({
          url: `/pages/common/webview/index?url=${encodeURIComponent(urls.termsOfUse)}&title=${encodeURIComponent(t('more.terms-of-use'))}`,
        });
      }
      break;
    case 'privacy-policy':
      // 跳转到隐私政策页面
      if (urls.privacyPolicy) {
        uni.navigateTo({
          url: `/pages/common/webview/index?url=${encodeURIComponent(urls.privacyPolicy)}&title=${encodeURIComponent(t('more.privacy-policy'))}`,
        });
      }
      break;
    case 'language':
      // 显示语言选择弹窗
      console.log('打开语言设置弹窗');
      showLanguagePopup.value = true;
      break;
    default:
      console.log('未处理的菜单项:', item.action);
  }
};

const selectLanguage = (lang: string) => {
  locale.value = lang;
  uni.setLocale(lang);
  appStore.setLang(lang);
  updateTabBarLanguage(lang); // 现在调用的是 utils 里的实现
  uni.showToast({ title: lang === 'zh-Hans' ? '已切换到中文' : 'Switched to English', icon: 'success', duration: 2000 });
  showLanguagePopup.value = false;
  setTimeout(() => uni.reLaunch({ url: '/pages/tab/more/index' }), 500);
};

onShow(() => {
  uni.setNavigationBarTitle({ title: t('tabbar.more') });
});
</script>

<style scoped lang="scss">
.user-center {
  background-color: #f8f9fa;
  min-height: 100vh;
  padding: 20rpx;
}

.user-info-section {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);

  .user-profile {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .user-avatar {
      width: 100rpx;
      height: 100rpx;
      border-radius: 50rpx;
      background-color: #e3f2fd;
    }

    .user-details {
      flex: 1;
      margin-left: 20rpx;

      .username {
        font-size: 32rpx;
        font-weight: 600;
        color: #333;
        display: block;
        margin-bottom: 8rpx;
      }

      .phone-number {
        font-size: 26rpx;
        color: #666;
      }
    }

    .verification-status {
      display: flex;
      align-items: center;
      padding: 12rpx 20rpx;
      background-color: #f0f9ff;
      border-radius: 20rpx;

      .verified-text {
        font-size: 24rpx;
        color: #007aff;
        margin-right: 8rpx;
      }
    }
  }
}

.main-actions {
  display: flex;
  gap: 20rpx;
  margin-bottom: 20rpx;

  .action-button {
    flex: 1;
    background-color: #fff;
    border-radius: 16rpx;
    padding: 30rpx 20rpx;
    text-align: center;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);

    .action-icon {
      width: 80rpx;
      height: 80rpx;
      border-radius: 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 16rpx;

      &.orders-icon {
        background: linear-gradient(135deg, #ff9500, #ff6b35);
      }

      &.benefits-icon {
        background: linear-gradient(135deg, #34c759, #30d158);
      }
    }

    .action-text {
      font-size: 28rpx;
      color: #333;
      font-weight: 500;
    }
  }
}

.menu-list {
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);

  .menu-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx 20rpx;
    border-bottom: 1rpx solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    .menu-text {
      font-size: 28rpx;
      color: #333;
    }
  }
}

.language-popup {
  background-color: #fff;
  border-radius: 16rpx 16rpx 0 0;
  padding: 0 0 40rpx;

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx 20rpx;
    border-bottom: 1rpx solid #f0f0f0;

    .popup-title {
      font-size: 32rpx;
      font-weight: 600;
      color: #333;
    }

    .close-btn {
      padding: 10rpx;
    }
  }

  .language-options {
    .language-option {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 30rpx 20rpx;
      border-bottom: 1rpx solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      &.active {
        background-color: #f8f9fa;
      }

      .language-name {
        font-size: 28rpx;
        color: #333;
      }
    }
  }
}
</style>
