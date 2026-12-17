<p align="center">
  <img src="docs/cover.svg" width="100%" alt="Immersive PDF for Zotero · 双栏沉浸阅读示意图">
</p>

<h1 align="center">Immersive PDF for Zotero</h1>

<p align="center">按下 <kbd>F11</kbd>，把窗口留给论文。需要批注时，将指针移到窗口顶部。</p>

<p align="center">
  <a href="https://github.com/SakuraLoveForever/zotero-immersive-pdf/releases/latest/download/zotero-immersive-pdf.xpi"><img alt="下载 XPI" src="https://img.shields.io/badge/Download-XPI-83ddc1?style=for-the-badge"></a>
  <a href="https://github.com/SakuraLoveForever/zotero-immersive-pdf/releases"><img alt="GitHub Release" src="https://img.shields.io/github/v/release/SakuraLoveForever/zotero-immersive-pdf?style=for-the-badge&amp;color=315763"></a>
  <img alt="Zotero 10" src="https://img.shields.io/badge/Zotero-10-bc3b45?style=for-the-badge">
</p>

<p align="center"><a href="#安装">安装</a> · <a href="#阅读">阅读</a> · <a href="#兼容性">兼容性</a> · <a href="#english">English</a></p>

## 阅读

在 Zotero 主窗口打开 PDF。按一次 <kbd>F11</kbd>，菜单栏、标签栏、批注工具栏与侧栏一起收起。双栏对照时，两侧同时扩展，原来的分栏比例保持不变。

| 想做什么 | 操作 | 结果 |
| --- | --- | --- |
| 进入沉浸阅读 | 按 <kbd>F11</kbd> | PDF 填满当前窗口的可用区域 |
| 临时查看工具 | 指针移到窗口顶部约 8 像素内 | 原有工具栏和侧栏重新出现 |
| 继续阅读 | 指针移回正文 | 约 450 毫秒后再次收起 |
| 恢复原布局 | 再按 <kbd>F11</kbd> | 保留进入前的侧栏开关与宽度 |
| 回到文献库 | 切换标签页 | 自动结束本次沉浸阅读 |

> **对照阅读**　先用已有的双栏插件打开原文与译文，再按 F11。Immersive PDF 负责收起界面，翻译和分栏由原插件提供。

## 安装

1. [下载最新的 zotero-immersive-pdf.xpi](https://github.com/SakuraLoveForever/zotero-immersive-pdf/releases/latest/download/zotero-immersive-pdf.xpi)，保留原文件，无需解压。
2. 打开 Zotero 的 **工具 → 插件**，点击齿轮，选择 **从文件安装插件**。
3. 选中下载的 XPI，按提示完成安装。打开一篇 PDF，按 <kbd>F11</kbd>。部分笔记本需同时按 <kbd>Fn</kbd>。

**更新与移除**　可在插件管理器中检查更新、禁用或移除。首次正式发布从 v1.0.0 起算。若已安装版本号更高的早期构建，Zotero 不会自动降级，请在插件管理器中手动选择正式版 XPI。若之前关闭了自动更新，可在插件管理器中按需开启。

## 兼容性

| 环境 | 验证范围 |
| --- | --- |
| Windows · Zotero 10.0.10 | 在运行中的 Zotero 内用模拟事件验证单栏、双栏、悬停与布局恢复 |
| Zotero 10.x | 安装清单声明的版本范围，其他小版本未逐一验证 |
| macOS、Linux、独立阅读窗口 | 尚未验证 |
| 文献库、EPUB、网页快照 | 插件只在主窗口的 PDF 阅读标签页接管 F11 |

插件通过临时样式调整布局，不改写 PDF、批注或文献数据。阅读逻辑不发起网络请求。启用更新检查时，Zotero 从本仓库读取版本清单。

## 从源码构建

使用 Python 3.9+ 标准库，在仓库根目录运行以下命令。

```sh
python build.py
```

生成的安装包位于 `dist/zotero-immersive-pdf.xpi`。构建脚本固定文件顺序、时间戳和权限，并输出 SHA-256。打包时只包含 [阅读逻辑](src/bootstrap.js) 和 [插件清单](src/manifest.json)。

维护者发布新版本时，先修改清单版本并构建，将 `dist/updates.json` 同步到仓库根目录，使用对应的 `v版本号` 标签发布 XPI。保持附件名不变，以便下载链接和更新校验继续生效。

## English

**Immersive PDF** gives your paper more space inside the Zotero 10 main window. It works with a single PDF or an existing side-by-side reader.

[Download the XPI](https://github.com/SakuraLoveForever/zotero-immersive-pdf/releases/latest/download/zotero-immersive-pdf.xpi), then choose **Tools → Plugins → ⚙ → Install Plugin From File**. Open a PDF and press **F11**. Move the pointer to the top edge to bring the controls back. Return to the page to hide them after 450 ms. Press **F11** again or switch tabs to restore the layout.

Tested with simulated events on Windows and Zotero 10.0.10. The add-on does not translate documents or create split views. It uses Zotero’s internal reader layout, which may change in future versions.
