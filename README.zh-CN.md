# Norns Interactive 隐私政策页面

[English](README.md)

Google Play 应用的静态中英双语政策页面实现，不代表每项应用当前实际数据处理行为已验证。index.html 存放两种语言政策，styles.css 响应式样式，script.js 切换语言（默认英语），_headers 为 Pages 安全响应头。此页面自身未加载分析脚本、外部字体或广告代码。

## 本地预览
```bash
python3 -m http.server 8787
```
仓库根目录运行后打开 http://localhost:8787/，测试双语切换、桌面和手机宽度、链接和内容。普通 HTTP 服务不验证 Pages 特定安全头。

## 发布和维护
独立 Pages 项目用仓库根目录（若作为子项目则对应实际子目录），构建命令留空，输出根目录。复核后使用线上 HTTPS 地址作为 Google Play 所需政策 URL。现有 Git 部署可能在推送时自动发布；实际应用行为、SDK 与法规变化后同步两种语言，不将用户资料或秘密写入政策。此次只改 README，未部署或认证法律合规。
