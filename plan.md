# 广东融舟科技有限公司展示网站 - 开发计划

## 项目概述
为广东融舟科技有限公司打造一个中英双语展示网站，面向军工、研究所、高校及国际客户，充满科技感设计风格。

## 阶段流程

### Phase 1: 项目初始化 (Main Agent)
- 读取 SKILL.md 和 webapp-building-swarm/SKILL.md
- 运行 init-webapp.sh 初始化项目
- 整理公司/产品/竞品研究资料 → info.md

### Phase 2: 设计 (Pro_Designer Subagent)
- 创建 Pro_Designer 子代理
- 基于 design-guide.md 创建完整设计文档
- 输出: design/design.md + 各页面设计文件

### Phase 3: 读取设计 & 分组 (Main Agent)
- 读取 design.md 全局设计
- 决定页面分组和分支策略
- 创建 scaffold 分支

### Phase 4: 脚手架搭建 (Scaffold Subagent)
- 搭建项目基础设施
- 生成媒体资源
- 实现首页 + 共享组件 (Navbar, Footer, Layout)
- 配置 Tailwind 主题、Google Fonts
- 设置 HashRouter 路由骨架

### Phase 5: 合并脚手架 & 创建页面分支 (Main Agent)
- 合并 scaffold 分支到 master
- 为各页面组创建分支

### Phase 6: 并行页面开发 (Parallel Subagents)
- 分组建议（按页面）:
  - Group 1: 关于我们 (About) + 联系我们 (Contact)
  - Group 2: 相控阵天线产品 (Products-Antenna)
  - Group 3: AI主控板产品 (Products-AI)
  - Group 4: 电力物联网产品 (Products-IoT)

### Phase 7: 合并、构建 & 部署 (Main Agent)
- 合并所有分支
- 连接路由
- 构建项目
- 部署网站

## 产品信息概览

### 1. 相控阵天线产品线
- X波段系列化雷达阵面 (64/128/256/384/512/576/1024通道)
- Ka/Ku频段卫通终端
- DEMO验证板系列 (4通道/16通道)

### 2. AI主控板产品线
- 基于RK3588/RK3588J的机载AI主控板
- 6TOPS AI算力，支持多路MIPI摄像头
- 工业级宽温 -40℃~85℃
- 面向无人机视觉探测、边缘计算

### 3. 电力物联网产品线
- WAPI数据接入网关
- ModBus网关/4G DTU
- LoRaWAN网关
- WAPI传感器系列 (温湿度/液位/气象/红外热像仪)
- 智能工器具柜
- 融舟云物联网平台

## 公司信息
- 名称: 广东融舟科技有限公司 (Guangdong Rongzhou Technology Co., Ltd.)
- 地址: 广州市黄埔区归谷科技园
- 联系人: 邹先生
- 电话: 13600029690
- 邮箱: geqiumei@rong-zhou.com
- 网站: www.rong-zhou.com
