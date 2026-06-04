# 🧰 ToolBox — 赚钱项目完整指南

## 项目概览

你拥有两个可以直接变现的产品：

| 产品 | 说明 | 变现方式 |
|------|------|----------|
| **tools-site** | 11个在线工具的网站 | 广告 + 付费订阅 + 赞助 |
| **pdf-extension** | Chrome PDF工具扩展 | Chrome商店付费 + Gumroad |

---

## 🚀 立即部署（免费）

### 1. 部署工具网站到 Vercel
```bash
cd tools-site
npx vercel --prod
```
> 免费域名: `your-name.vercel.app`，建议买一个 $10/年的域名

### 2. 发布Chrome扩展
1. 访问 https://chrome.google.com/webstore/devconsole
2. 支付 $5 一次性注册费
3. 上传 `pdf-extension` 文件夹（打包为.zip）
4. 设置价格: 免费版（merge+split）+ Pro版 $9.99

---

## 💰 赚钱路径（按速度排序）

### 路径1: 接外包/自由职业 ⚡最快
- 注册程序员客栈、猪八戒、Upwork、Fiverr
- 把工具网站当作品集展示
- 接1-2个小项目就能赚到$100

### 路径2: 卖Chrome扩展 💰直接
- 发布到Chrome Web Store
- 免费版吸引用户，Pro版 $9.99
- 卖10份就赚$100

### 路径3: 卖源码 💰直接
- 把 `tools-site` 打包放到 Gumroad / CodeCanyon
- 定价 $19-$49
- 卖2-5份就达标

### 路径4: 工具站广告 📈长期
- 接入 Google AdSense 或百度联盟
- 每天1000+访问 ≈ $1-5/天
- 需要SEO优化和时间积累

### 路径5: 赞助/打赏 ❤️
- Buy Me a Coffee: https://buymeacoffee.com
- 爱发电: https://afdian.com
- 微信/支付宝赞赏码

---

## 📊 收入追踪
打开 `tools-site/pricing.html` 可以手动记录收入，追踪$100目标进度。

## 🔧 自定义你的工具站
1. 替换 AdSense 代码: 搜索 `ca-pub-XXXXXXXXXXXXXXXX` → 换成你的
2. 替换支付链接: 搜索 `YOUR_USERNAME` → 换成你的
3. 添加微信/支付宝二维码: 放到 `tools-site/img/` 目录

## 📝 下一步
1. [ ] 部署工具站到 Vercel
2. [ ] 注册 Google AdSense
3. [ ] 注册 Chrome Web Store 开发者
4. [ ] 发布 PDF 扩展
5. [ ] 在外包平台注册接单
6. [ ] 分享到社交媒体/技术论坛
