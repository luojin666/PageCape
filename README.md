<p align="center">
  <img src="docs/assets/pagecape.png" width="96" height="96" alt="阅岬图标">
</p>

<h1 align="center">PageCape · 阅岬</h1>

<p align="center">
  在 Mac 上免费阅读和对照多种格式的本地文件。适用于 macOS 15 或更高版本。<br>
  <a href="https://luojin666.github.io/PageCape/">访问官网</a> ·
  <a href="https://github.com/luojin666/PageCape/releases">查看发布记录</a> ·
  <a href="https://github.com/luojin666/PageCape/issues">参与反馈</a>
</p>

**[下载 PageCape 4.2.0 通用版 ZIP](https://github.com/luojin666/PageCape/releases/download/v4.2.0/PageCape-4.2.0-8-universal.zip)** · [SHA-256 校验文件](https://github.com/luojin666/PageCape/releases/download/v4.2.0/PageCape-4.2.0-8-universal.zip.sha256) · [版本说明](https://github.com/luojin666/PageCape/releases/tag/v4.2.0)

支持 Apple 芯片和 Intel Mac。解压后把 PageCape 拖入「应用程序」。压缩包内的应用已使用 Developer ID 签名并通过 Apple 公证。

4.2.0 首发提供 ZIP。应用内更新需要 DMG，因此「检查更新」可能提示没有适用的安装包。你可以正常阅读，无需重装。请到 [GitHub Releases](https://github.com/luojin666/PageCape/releases) 查看最新版本。

![左侧阅读海岸观察手记，右侧高亮对应的 JSON 观测记录](docs/assets/reference.png)

*图中的观测资料均为虚构示例。点击手记里的满潮记录链接，右侧就会高亮 JSON 第 13 至 19 行，方便核对 2.16 米的水位读数。*

## 从文件夹开始阅读

- **快速预览**　在侧栏选中文件，按空格预览，用上下键切换。按回车打开，按 Esc 退出预览。
- **对照原文**　从 Markdown 链接跳到另一份文件的指定行或页面。两张图片可以拖动分界线对比细节。
- **查找数据**　展开 JSON 字段，逐行查看 JSONL，筛选 CSV 和 Excel 表格，复制单元格内容。
- **连续阅读**　用双页模式看 PDF，在 EPUB 中搜索全书，给当前页或章节加书签。

## 常用快捷键

| 操作 | 快捷键 | 操作 | 快捷键 |
| --- | --- | --- | --- |
| 打开文件 | <kbd>⌘O</kbd> | 打开文件夹 | <kbd>⌥⌘O</kbd> |
| 快速切换 | <kbd>⌘P</kbd> | 文件总览 | <kbd>⇧⌘O</kbd> |
| 文内查找 | <kbd>⌘F</kbd> | 全局搜索 | <kbd>⇧⌘F</kbd> |
| 跳到指定位置 | <kbd>⌘L</kbd> | 比较文件 | <kbd>⌘D</kbd> |
| 添加或移除书签 | <kbd>⌘B</kbd> | 专注阅读 | <kbd>⌥⌘R</kbd> |

## 阅读限制与隐私

可用操作取决于文件格式。大文件可能分段显示。阅岬不执行宏、不重算表格公式，也不解密受保护的电子书。部分格式使用 macOS 系统预览，显示效果取决于系统支持。

阅岬以只读方式打开文档，文字识别在本机完成。最近记录可能包含文件路径，可在设置中管理。访问外部链接、云盘文件或系统预览时，相关服务可能联网。

正式版默认每天连接 GitHub 检查更新，不上传文档或阅读记录。可在「PageCape → 检查更新」中关闭自动检查。

## 反馈

[报告问题](https://github.com/luojin666/PageCape/issues/new?template=bug_report.md) · [提出功能建议](https://github.com/luojin666/PageCape/issues/new?template=feature_request.md)

反馈公开可见。请尽量用内置示例说明问题，不要上传私人文档、完整日志或带有个人信息的截图。

本仓库用于官网展示、版本发布与用户反馈。应用源码不公开。
