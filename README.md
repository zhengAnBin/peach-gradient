# Peach Gradient

一个用 React 和 WebGL 2 绘制的蜜桃色动态渐变背景。默认每 6.08 秒循环一次，不需要图片、视频或额外的着色器库。

## 查看效果

[在线预览](https://zhenganbin.github.io/peach-gradient/)

用浏览器打开 `docs/index.html`。移动鼠标或轻触页面可唤出控制栏，暂停动画、切换速度或更换渐变色。

## 在 React 项目里使用

复制 `PeachGradient.tsx` 到项目中，放入有高度的相对定位容器：

```tsx
import PeachGradient from './PeachGradient';

export default function Hero() {
  return (
    <section style={{ position: 'relative', minHeight: '100vh' }}>
      <PeachGradient color="#f9caae" baseColor="#fdfdfd" speed={1} />
      <div style={{ position: 'relative' }}>Hello</div>
    </section>
  );
}
```

可通过 `paused` 暂停，或者传入 `progress`（0 到 1）直接控制动画进度。组件默认遵循系统的减弱动态效果设置，WebGL 2 不可用时显示静态渐变。

## 构建预览页

```sh
npm ci
npm run typecheck
npm run build
```

`demo.tsx` 和 `demo.html` 是预览页源码。构建后将 `docs/index.html` 和源码一起提交并推送到 `main`，再运行 `npm run deploy`。脚本将已提交的 `docs/` 内容同步到 `gh-pages` 分支根目录，GitHub Pages 会自动部署该分支。只推送 `main` 不会更新线上页面。

## 许可证

本项目的原创代码和文档采用 [MIT + No Capture 1.1](./LICENSE)（`LicenseRef-MITNC-1.1`），版权归 zhengAnBin 所有。该许可证允许符合条件的使用者商用，但对第 2 条定义的排除对象及相关用途设有限制。它不是标准 MIT 许可证，也不是 OSI 认可的开源许可证。

复制或分发组件时，请保留文件中的版权声明、许可证标识和完整条款。React、React DOM 和 Scheduler 等第三方依赖仍遵循各自的许可证。
