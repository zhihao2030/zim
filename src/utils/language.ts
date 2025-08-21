import en from '@/locales/langs/en';
import zhHans from '@/locales/langs/zh-Hans';

// 获取指定语言的翻译文本
export const getTranslation = (key: string, lang: string): string => {
  const messages = lang === 'zh-Hans' ? zhHans : en;

  // 支持嵌套 key，如 'tabbar.home'
  const keys = key.split('.');
  let result: any = messages;

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k];
    }
    else {
      return key; // 如果找不到翻译，返回原始 key
    }
  }

  return typeof result === 'string' ? result : key;
};

// 更新 tabbar 语言
export const updateTabBarLanguage = (lang: string) => {
  // 定义 tabbar 项的索引和对应的翻译 key
  const tabBarItems = [
    { index: 0, key: 'tabbar.schedule' },
    { index: 1, key: 'tabbar.service' },
    { index: 2, key: 'tabbar.home' },
    { index: 3, key: 'tabbar.contact' },
    { index: 4, key: 'tabbar.more' },
  ];

  // 更新每个 tabbar 项的文本
  tabBarItems.forEach((item) => {
    try {
      const text = getTranslation(item.key, lang);
      uni.setTabBarItem({
        index: item.index,
        text,
      });
    }
    catch (error) {
      console.error(`更新 tabbar 项 ${item.index} 失败:`, error);
    }
  });
};
