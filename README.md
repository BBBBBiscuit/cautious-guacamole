# 杨琦 · 个人项目主页

深蓝实验室电控组第二轮考核 · 前端方向的个人网站项目（F3），同时也是 G1—G3 与方向题共用的同一个仓库。

## 项目目标

做一个可展示个人信息与项目的静态网站，包含导航、个人介绍、技能、项目展示与联系信息；支持项目分类筛选与深浅色主题切换；在手机与桌面宽度下都可正常使用。

> 页面中的项目条目均为本人实际做过的事；每一张卡片标注当前状态（已完成 / 练习 / 长期）。

## 目录结构

```
前端项目/
├─ README.md            本文件
├─ .gitignore           忽略规则
├─ docs/                问答、AI 协作记录、测试记录、交接记录
├─ assets/              图片等静态资源
└─ site/                网站源代码
   ├─ index.html        入口页面
   ├─ style.css         样式
   ├─ app.js            渲染与交互逻辑
   └─ data/projects.json 项目数据（与展示逻辑分离）
```

## 环境

- Windows 11
- 浏览器：Chrome（版本以实际使用为准），Edge 亦可
- 无 Node.js、无构建工具；纯原生 HTML / CSS / JavaScript
- 本地预览使用 Python 自带 HTTP 服务

## 启动方式

**必须先在 `site/` 子目录里执行**，不要在仓库根目录执行（否则服务根目录变成仓库根，`/data/projects.json` 会 404）：

```powershell
cd site
python -m http.server 8000
```

然后浏览器访问 <http://localhost:8000>。

如果 8000 端口已被占用，换一个端口即可：`python -m http.server 8001`，访问地址相应改为 <http://localhost:8001>。

> 不要直接双击 `index.html`。`file://` 协议下页面 origin 为 `null`，浏览器会拦截 `fetch('./data/projects.json')`，项目列表将无法渲染。

## 已完成功能

- 五个区块：导航 / 个人介绍 / 技能 / 项目展示 / 联系
- 项目数据独立存放于 `data/projects.json`，含 4 个分类、6 个项目
- 分类筛选：全部 + 各分类，条目数与数据一致
- 深浅色主题切换
- 响应式布局：360px 与 1280px 视口可用
- 可访问性：跳转链接、`aria-pressed` 状态、可见焦点样式、图片替代文本

## 待办

- [ ] 主题选择持久化（localStorage，含不可用时的降级处理）——G2 增量
- [ ] 补 `assets/` 下的示例图片与替代文本

## 验收记录

测试记录见 `docs/测试记录.md`，AI 协作记录见 `docs/AI协作记录.md`。
