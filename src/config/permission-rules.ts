import type { PermissionRule } from './permission';
import { currentRoute } from '@/router';

// 自定义权限规则
export const customPermissionRules: PermissionRule[] = [
  // 管理员页面
  {
    path: '/pages/admin/index',
    needLogin: true,
    roles: ['admin'],
  },

  // 高级功能页面
  {
    path: '/pages/premium/features',
    needLogin: true,
    permissions: ['premium:access'],
  },

  // 自定义验证
  {
    path: '/pages/vip/content',
    needLogin: true,
    validator: (userInfo) => {
      return userInfo?.vipLevel >= 2;
    },
  },

  // 正则匹配
  {
    path: /^\/pages\/user\/\d+$/,
    needLogin: true,
    validator: (userInfo) => {
      // 只能访问自己的用户页面
      const path = currentRoute();
      const userId = path.match(/\/pages\/user\/(\d+)/)?.[1];
      return userInfo?.id === userId;
    },
  },
];
