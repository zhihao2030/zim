## webview组件使用
// 方式一：使用 uni.navigateTo
uni.navigateTo({
  url: '/pages/common/webview/index?url=' + encodeURIComponent('https://example.com')
});

// 方式二：使用 uni.$u.route（项目封装的工具）
uni.$u.route({
  type: 'navigateTo',
  url: '/pages/common/webview/index?url=' + encodeURIComponent('https://example.com')
});

## 权限控制

### 页面级别权限配置：
在 pages.json 中通过 needLogin 字段配置页面是否需要登录：

```json
{
  "path": "pages/tab/user/index",
  "style": {
    "navigationStyle": "custom"
  },
  "needLogin": true // 需要登录才能访问
}
```
 白名单机制：

```ts
const whiteList = ['/'];
routes.forEach((item) => {
  if (item.needLogin !== true) {
    whiteList.push(item.path);
  }
});
```

### 权限拦截机制

路由拦截器：

```ts
function setupPermission() {
  ['navigateTo', 'redirectTo', 'reLaunch', 'switchTab'].forEach((item) => {
    uni.addInterceptor(item, {
      invoke(args) {
        return hasPerm(args.url);
      },
    });
  });
}
```
