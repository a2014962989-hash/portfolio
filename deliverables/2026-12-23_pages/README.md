# 镜间与局绘 · 首次静态发布

[首页](https://a2014962989-hash.github.io/portfolio/) · [镜间](https://a2014962989-hash.github.io/portfolio/cutroom/) · [局绘](https://a2014962989-hash.github.io/portfolio/region-editor/)

## 发布范围

工作树根目录即 GitHub Pages 的发布目录，分支为 `main`，版本为 `portfolio-2026-12-23`。源码仓库的提交历史、服务端程序、配置和私人上传内容均不属于此发布。页面中的代码仅为选取的实现片段。

| 路径 | 内容与依据 |
|---|---|
| 根目录 | 首页、导航、项目说明、版本说明与静态站点配置 |
| [cutroom](../../cutroom/) | 2026-12-23 试剪导出的 5 条样片、15 条成片、20 张静帧或时间轴图。另含 2026-12-22 的检索对照与 Agent 复测摘录。[署名和许可](../../cutroom/SOURCES.md) |
| [region-editor](../../region-editor/) | 2026-12-23 六组对照中的 6 张内置原图、12 张模型图块、12 张成图及运行记录。边缘过渡指标来自单独的固定输出对照。 |
| 各项目的 preview.jpg 和局绘的 thumbs | 浏览器渲染预览及导航缩略图，演示使用原尺寸成图 |
| deliverables | 版本索引、发布范围、验证说明和文件校验值 |

## 核验与恢复

- 本地 Chrome 检查 320、390、768、900、1100、1366 像素宽度。核对 15 条成片时长和播放、5 个原片定位入口、40 条工具轨迹、检索指标切换。局绘遍历 6 组案例、2 条路线、4 种视图，检查图像解码、滑块位置与案例跳转。
- [SHA256SUMS](SHA256SUMS) 以仓库根目录为基准，列出除清单本身外的版本文件。检出标签后可在仓库根目录执行 `sha256sum -c deliverables/2026-12-23_pages/SHA256SUMS`。
- 使用 `git worktree add --detach ../portfolio-view portfolio-2026-12-23` 在独立目录查看本次发布，原工作区保持不变。远端同步情况可用 `git ls-remote origin refs/heads/main 'refs/tags/portfolio-2026-12-23*'` 核对。
