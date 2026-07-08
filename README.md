# 💭 念头记录器

一个极简的 iPhone PWA 笔记应用，支持**打字**和**语音转文字**记录你的每一个念头。

> 🔒 所有数据仅存储在设备本地，不会上传至任何服务器。

---

## ✨ 功能

| 功能 | 说明 | 离线可用 |
|------|------|:---:|
| ✏️ 打字记录 | 在输入框中写下念头 | ✅ |
| 🎤 语音转文字 | 点击麦克风，说话自动转文字 | ❌ 需联网 |
| 🔍 搜索 | 按关键词搜索历史笔记 | ✅ |
| 📋 复制导出 | 单条复制或一键复制全部 | ✅ |
| 🗑 删除 | 左滑删除、按钮删除、一键清空 | ✅ |
| 🌙 深色模式 | 自动跟随系统主题 | ✅ |
| 📴 离线使用 | 首次加载后可离线打字记录 | ✅ |

---

## 🚀 部署到 iPhone（3 步）

### 第 1 步：上传到 GitHub

1. 打开 [github.com](https://github.com)，登录你的账号
2. 点击右上角 **「+」→「New repository」**
3. 仓库名填 `thoughts`，选择 **Public**，点击 **Create repository**
4. 在终端执行以下命令：

```bash
cd ~/thoughts-app
git remote add origin https://github.com/giantsand26/thoughts-river.git
git add .
git commit -m "初始化念头记录器"
git branch -M main
git push -u origin main
```

### 第 2 步：开启 GitHub Pages

1. 在仓库页面点击 **Settings**
2. 左侧菜单点击 **Pages**
3. 「Branch」下拉选择 `main`，点击 **Save**
4. 等待约 1-2 分钟，你会看到网址：
   ```
   https://giantsand26.github.io/thoughts-river/
   ```

### 第 3 步：添加到 iPhone 主屏幕

1. 用 **Safari** 打开上面的网址
2. 点击底部 **「分享」按钮**（方框 + 箭头图标）
3. 滑动找到 **「添加到主屏幕」**
4. 名称填「念头」，点击 **添加**
5. 🎉 主屏幕出现 💭 图标，像原生 App 一样使用！

---

## 💡 使用技巧

| 操作 | 方法 |
|------|------|
| ✏️ 打字保存 | 输入 → 点「保存念头」或按 `Cmd + Enter` |
| 🎤 语音输入 | 切换到「语音」标签，点麦克风说话 |
| 🔍 搜索 | 顶部搜索框输入关键词 |
| 📋 复制单条 | 笔记底部「📋 复制」→ 粘贴到任何 App |
| 📋 导出全部 | 列表右上角「📋 复制全部」→ 一键导出 |
| 🗑 删除单条 | 卡片底部「🗑 删除」或左滑卡片 |
| 🗑 清空全部 | 右上角红色「清空」→ 二次确认 |
| 📴 离线用 | 没网时自动切为打字模式 |

---

## 🔒 隐私说明

| 数据 | 存储位置 | 是否上传 |
|------|---------|:---:|
| 打字笔记 | 手机 localStorage | ❌ 绝不上传 |
| 语音音频 | 发送至 Apple 服务器处理 | ⚠️ iOS 系统行为 |
| 应用代码 | GitHub Pages（静态托管） | 仅托管代码 |

- **打字笔记完全本地存储**，代码中没有任何 `fetch`、`XMLHttpRequest`、第三方脚本、CDN、统计埋点
- **语音转文字**依赖 iOS Safari 的 Web Speech API，音频会发送至 Apple 云端进行识别，这是系统级行为，应用代码无法控制
- 如果你对语音隐私敏感，建议只用打字模式
- 清除 Safari 网站数据会导致笔记丢失，建议定期用「复制全部」导出备份

---

## ⚙️ 技术架构

| 层级 | 技术 |
|------|------|
| 前端 | 纯 HTML/CSS/JS，零依赖，单文件 |
| 存储 | localStorage（JSON 格式） |
| 离线 | Service Worker（Cache-First + Network-First 混合策略） |
| PWA | Web App Manifest（可安装到主屏幕） |
| 安全 | CSP（Content Security Policy）防注入、防 iframe 嵌入 |
| 部署 | GitHub Pages（免费 HTTPS） |

---

## 📁 项目文件

```
thoughts-app/
├── index.html      # 主应用（HTML + CSS + JS 全部内嵌）
├── sw.js           # Service Worker（离线缓存）
├── manifest.json   # PWA 配置（添加到主屏幕）
└── README.md       # 本文件
```

---

## ⚠️ 注意事项

- **语音转文字需要网络**（Safari 限制，音频发至 Apple 服务器处理）
- **数据存储在手机本地**，清除 Safari 数据会丢失笔记，请定期备份
- **iOS PWA 限制**：如果超过 7 天未打开应用，localStorage 可能被系统清理
- 建议定期用「📋 复制全部」导出笔记粘贴到备忘录备份
