import { currentRoute, isPathExists } from '@/router';
import { permissionManager } from '@/utils/permission';

/**
 * 权限校验
 */
export function hasPerm(path = '') {
  // 检查页面是否存在
  if (!isPathExists(path) && path !== '/') {
    permissionManager.redirectTo404();
    return false;
  }

  // 使用权限管理器校验
  return permissionManager.checkPermission(path);
}

/**
 * 设置权限拦截器
 */
function setupPermission() {
  // 拦截页面跳转
  ['navigateTo', 'redirectTo', 'reLaunch', 'switchTab'].forEach((item) => {
    uni.addInterceptor(item, {
      invoke(args) {
        return hasPerm(args.url);
      },
    });
  });
}

export default setupPermission;
