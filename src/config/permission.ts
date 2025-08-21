/**
 * 权限配置管理
 */

// 权限配置接口
export interface PermissionConfig {
  /** 是否开启权限控制 */
  enabled: boolean;
  /** 登录页面路径 */
  loginPath: string;
  /** 404页面路径 */
  error404Path: string;
  /** 首页路径 */
  homePath: string;
  /** 白名单路径 */
  whiteList: string[];
  /** 权限规则 */
  rules: PermissionRule[];
}

// 权限规则接口
export interface PermissionRule {
  /** 路径匹配模式 */
  path: string | RegExp;
  /** 是否需要登录 */
  needLogin?: boolean;
  /** 所需权限 */
  permissions?: string[];
  /** 角色要求 */
  roles?: string[];
  /** 自定义验证函数 */
  validator?: (userInfo: any) => boolean;
}

// 默认权限配置
export const defaultPermissionConfig: PermissionConfig = {
  enabled: true,
  loginPath: '/pages/common/login/index',
  error404Path: '/pages/common/404/index',
  homePath: '/pages/tab/home/index',
  whiteList: ['/'],
  rules: [
    // 主包页面规则
    {
      path: '/pages/tab/home/index',
      needLogin: false,
    },
    {
      path: '/pages/tab/list/index',
      needLogin: false,
    },
    {
      path: '/pages/tab/user/index',
      needLogin: true,
    },
    // 子包页面规则
    {
      path: '/pages/common/login/index',
      needLogin: false,
    },
    {
      path: '/pages/common/webview/index',
      needLogin: false,
    },
    {
      path: '/pages/common/404/index',
      needLogin: false,
    },
    {
      path: '/pages/common/theme/index',
      needLogin: false,
    },
  ],
};

// 获取权限配置
export function getPermissionConfig(): PermissionConfig {
  const config = { ...defaultPermissionConfig };

  // 从环境变量读取配置
  config.enabled = import.meta.env.VITE_ENABLE_PERMISSION === 'true';

  return config;
}
