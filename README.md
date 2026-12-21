# 甘露别院 · 小程序原型

用来定方案的网页原型：固定成手机尺寸（390 × 844），在电脑浏览器里就能点着看。
视觉只做了简单版本，重点是页面结构和跳转流程。

## 页面与流程

- **过渡页** → 3 秒后自动（或点「进入」）到首页
- 底部五个导航：**首页 / 参访预约 / 空间导览 / 生活练习 / 我的**
- 首页点活动卡片 → **详情页**
- 空间导览点地图上的点（或列表）→ **空间介绍**（空间故事 + 这里的课程）→ 点课程 → **详情页**
- 详情页：选场次 → 前往预约 → 确认弹窗 → 我的（凭证）
- 参访预约里点任意场次 → 详情页

## 本地运行

需要 Node.js 18+。

```bash
npm install
npm run dev
```

打开终端里显示的地址（一般是 http://localhost:5173）。

## 改哪里

| 想改的 | 文件 |
| --- | --- |
| 文案、空间、课程、场次 | `src/data.js` |
| 颜色、字体、间距 | `src/styles.css` 顶部的变量 |
| 某个页面的结构 | `src/pages/` 里对应的文件 |
| 底部导航 | `src/components/TabBar.jsx` |
| 新增页面 | 在 `src/pages/` 写组件，再加到 `src/App.jsx` 的 `routes` |
| 图片 | `public/img/` |

每个页面都有自己的地址，比如 `#/detail/chanxiu`、`#/space/xuanfochang`，可以直接发链接给别人看某一页。

## 两个人一起改

1. 改之前先 `git pull`
2. 大一点的改动开新分支：`git checkout -b 你的名字/改了什么`
3. 改完 `git add . && git commit -m "说明" && git push`，在 GitHub 上开 Pull Request 让对方看一眼再合并
4. 小改动可以直接推 `main`

## 在线预览

推到 `main` 后会自动发布到 GitHub Pages（需要先在仓库 Settings → Pages → Source 选 **GitHub Actions**）。

设计稿：Figma「空间即课堂」→ 页面「甘露别院 - 小程序 - 1.0」
