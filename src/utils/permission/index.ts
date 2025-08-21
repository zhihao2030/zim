import type { PermissionConfig, PermissionRule } from '@/config/permission';
import { getPermissionConfig } from '@/config/permission';
import { currentRoute, removeQueryString } from '@/router';
import { getToken, isLogin } from '@/utils/auth';

/**
 * 权限管理器
 */
export class PermissionManager {
  private config: PermissionConfig;
  private userInfo: any = null;

  constructor() {
    this.config = getPermissionConfig();
  }

  /**
   * 设置用户信息
   */
  setUserInfo(userInfo: any) {
    this.userInfo = userInfo;
  }

  /**
   * 获取用户信息
   */
  getUserInfo() {
    return this.userInfo;
  }

  /**
   * 检查路径是否匹配规则
   */
  private matchPath(path: string, rule: PermissionRule): boolean {
    if (typeof rule.path === 'string') {
      return path === rule.path;
    }
    if (rule.path instanceof RegExp) {
      return rule.path.test(path);
    }
    return false;
  }

  /**
   * 获取路径对应的权限规则
   */
  private getPathRule(path: string): PermissionRule | null {
    const cleanPath = removeQueryString(path);

    for (const rule of this.config.rules) {
      if (this.matchPath(cleanPath, rule)) {
        return rule;
      }
    }

    return null;
  }

  /**
   * 检查是否有权限访问
   */
  hasPermission(path: string): boolean {
    // 如果权限控制未开启，直接放行
    if (!this.config.enabled) {
      return true;
    }

    const cleanPath = removeQueryString(path);

    // 检查白名单
    if (this.config.whiteList.includes(cleanPath)) {
      return true;
    }

    // 获取路径规则
    const rule = this.getPathRule(cleanPath);
    if (!rule) {
      // 没有找到规则，默认需要登录
      return isLogin();
    }

    // 检查是否需要登录
    if (rule.needLogin && !isLogin()) {
      return false;
    }

    // 检查自定义验证函数
    if (rule.validator && !rule.validator(this.userInfo)) {
      return false;
    }

    // 检查权限
    if (rule.permissions && rule.permissions.length > 0) {
      const userPermissions = this.userInfo?.permissions || [];
      const hasPermission = rule.permissions.some(permission =>
        userPermissions.includes(permission),
      );
      if (!hasPermission) {
        return false;
      }
    }

    // 检查角色
    if (rule.roles && rule.roles.length > 0) {
      const userRoles = this.userInfo?.roles || [];
      const hasRole = rule.roles.some(role =>
        userRoles.includes(role),
      );
      if (!hasRole) {
        return false;
      }
    }

    return true;
  }

  /**
   * 权限校验并处理跳转
   */
  checkPermission(path: string): boolean {
    if (!this.hasPermission(path)) {
      this.redirectToLogin(path);
      return false;
    }
    return true;
  }

  /**
   * 跳转到登录页
   */
  redirectToLogin(targetPath?: string) {
    const redirect = targetPath ? `?redirect=${encodeURIComponent(targetPath)}` : '';
    uni.redirectTo({
      url: `${this.config.loginPath}${redirect}`,
    });
  }

  /**
   * 跳转到404页面
   */
  redirectTo404() {
    uni.redirectTo({
      url: this.config.error404Path,
    });
  }

  /**
   * 跳转到首页
   */
  redirectToHome() {
    uni.redirectTo({
      url: this.config.homePath,
    });
  }
}

// 创建全局权限管理器实例
export const permissionManager = new PermissionManager();
