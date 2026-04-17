# vue2_job

> 用于记录工作项目中使用的 Vue 2 模块的示例项目，展示 Vue 2 + Element UI 的常见业务场景实现。

## 技术栈

- **前端框架**: Vue 2.5.2 + Vue Router 3.0.1 + Vuex 3.6.2
- **UI 组件库**: Element UI 2.15.14
- **构建工具**: Webpack 3.6.0 + Babel 6
- **代码规范**: ESLint
- **测试**: Jest (单元测试) + Nightwatch (E2E测试)

## 项目结构

```
├── src/
│   ├── main.js          # 入口文件
│   ├── App.vue          # 根组件
│   ├── router/          # 路由配置
│   ├── store/           # Vuex 状态管理
│   ├── views/           # 页面视图
│   └── components/      # 公共组件
├── build/               # Webpack 配置
├── test/                # 测试文件
└── package.json
```

## Build Setup

``` bash
# install dependencies
npm install

# serve with hot reload at localhost:8080
npm run dev

# build for production with minification
npm run build

# build for production and view the bundle analyzer report
npm run build --report

# run unit tests
npm run unit

# run e2e tests
npm run e2e

# run all tests
npm test
```

For a detailed explanation on how things work, check out the [guide](http://vuejs-templates.github.io/webpack/) and [docs for vue-loader](http://vuejs.github.io/vue-loader).