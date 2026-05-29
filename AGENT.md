# AGENTS.md
> 这是我为 [凤凰山后台管理] 项目设定的AI协作规范。

## 一、项目上下文
- **项目名称:** [凤凰山后台管理]
- **技术栈:** Vue 3.5, TypeScript 6.x, Vite 8, 
- **包管理工具:** npm

## 二、核心开发原则
1.  **类型安全第一**: 绝不使用 `any` 类型。
2.  **可测试性**: 生成的任何逻辑代码，都应附带单元测试。
3.  **注释与文档**: 所有公共函数和复杂逻辑必须包含清晰的中文注释。

## 三、编码规范
- **命名约定**:
    - 组件文件与类: **PascalCase** (如 `UserProfile.tsx`)
    - 工具函数、变量、hooks: **camelCase** (如 `useUserData.ts`)
    - 常量: **UPPER_SNAKE_CASE**
- **代码风格**:
    - 使用函数式组件和Hooks。
    - 组件Props必须显式定义TypeScript接口，并优先使用`interface`关键字。
- **目录结构**:
- src/
├── components/ # 可复用的UI组件
├── features/ # 按业务功能划分的模块
├── hooks/ # 自定义React Hooks
├── pages/ # 页面级组件（通常对应路由）
├── services/ # API调用、数据处理服务
├── stores/ # 全局状态管理（如Zustand/Redux）
└── utils/ # 通用工具函数
## 四、构建与测试命令
- **开发服务器**: `npm run dev`
- **构建项目**: `npm run build`
- **单元测试**: `npm run test:unit`
- **代码检查**: `npm run lint`

## 五、安全与权限
- Codex 可以**自由修改** `src/` 目录下的代码。
- 但**修改** `package.json`, `vite.config.ts` 或**执行系统命令**前，**必须获得批准**。
## 六、项目大概
