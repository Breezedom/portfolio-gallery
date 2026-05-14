# Portfolio Gallery

个人作品集主页 — 日系柔和弥散光风格。

纯静态页面，基于 HTML + CSS + JavaScript，无需后端服务。

## 使用

直接用浏览器打开 `index.html` 即可预览。

### 自定义内容

编辑 `js/data.js` 文件：

- `hero` — 姓名、标语、自我介绍
- `works` — 作品列表（标题、分类、描述、图片路径）
- `journal` — 日常记录（日期、标题、内容）
- `about` — 个人简介和详细信息
- `social` — 社交链接
- `footer` — 版权信息

### 添加作品图片

图片放在 `assets/images/` 目录，在 `data.js` 中对应项目的 `image` 字段填入相对路径。

## 部署到 GitHub Pages

1. 在 GitHub 创建仓库
2. 推送代码到 `main` 分支
3. 在仓库 Settings → Pages 中，选择 `main` 分支的根目录 `/` 作为源
4. 等待几分钟，访问 `https://<你的用户名>.github.io/<仓库名>/`

## 设计

- **风格**：日系和风、柔和弥散光、白金/暖白色调
- **配色**：暖白底 `#FFF8F0`、樱花粉 `#F2D0D0`、淡金 `#E8D5B7`
- **字体**：Noto Serif SC（标题）、Noto Sans SC（正文）、Zen Maru Gothic（装饰）
- **效果**：玻璃拟态卡片、背景光晕浮动动画、滚动淡入、移动端适配
