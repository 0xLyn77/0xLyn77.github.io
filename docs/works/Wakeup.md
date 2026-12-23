---
title: Wakeup
date: 2026-07
stack: Go
summary: 终端里的 Wake-on-LAN 工具 —— 快速、纯键盘、单文件。
repo: https://github.com/0xLyn77/Wakeup
---

WakeUp 是一个基于 [Bubble Tea](https://github.com/charmbracelet/bubbletea) 的 TUI 应用，用于管理设备并发送网络唤醒魔术包。设备数据本地存储，按键操作遵循 Vim 习惯，界面主题自动适配终端亮/暗模式。

## 功能

- **网络唤醒** — 选中设备，`Enter` 发送魔术包。结果异步回传，不阻塞界面。
- **设备管理** — 支持新增、编辑、删除设备。每条记录包含名称、MAC 地址、端口和广播地址。
- **Vim 式操作** — `j`/`k` 浏览、`dd` 删除、`a` 新增、`e` 编辑。`Esc` 始终回退到上一级。
- **自适应主题** — 全部样式使用 `lipgloss.AdaptiveColor` + 16 色 ANSI，自动跟随终端亮/暗模式。
- **单文件部署** — 一个静态编译的二进制文件。无运行时依赖、无守护进程、无配置文件。