# ArkTech Trade — 企业官网

跨境电商解决方案提供商的企业官方网站，纯 **HTML + CSS + JavaScript** 构建，无需框架或构建工具。支持暗色/亮色主题切换和响应式布局。

## 设计风格

- 🌃 默认暗色科技风主题
- 🎨 蓝紫到青色渐变视觉点缀
- ✨ 毛玻璃卡片效果 + 发光边框
- 📱 全响应式，适配手机/平板/桌面

## 页面结构

```
├── 导航栏    （Logo + 首页/关于/服务/联系 + 主题切换）
├── Hero      （公司名、口号、CTA、数据亮点）
├── 关于我们  （使命、愿景、核心价值）
├── 数据统计  （数字滚动动画）
├── 核心服务  （6个服务卡片）
├── 联系我们  （联系信息 + 咨询表单）
└── 页脚      （导航链接、版权信息）
```

## 本地运行

**方式一（推荐）：使用 VS Code Live Server**
1. 安装 VS Code 插件 Live Server
2. 右键 `index.html` → Open with Live Server

**方式二：使用 Python**
```bash
cd portfolio
python -m http.server 8080
# 打开 http://localhost:8080
```

## 项目结构

```
portfolio/
├── index.html      # 主页（单页）
├── css/style.css   # 样式 + 暗色/亮色主题
├── js/main.js      # 导航、主题切换、动画
└── README.md
```

## 自定义

- **公司信息**: 编辑 `index.html` 中的公司名、地址、邮箱等
- **主题色**: 编辑 `css/style.css` 顶部的 CSS 变量
- **服务内容**: 修改 `index.html` 中 services section
