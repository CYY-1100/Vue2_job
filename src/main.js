// Vue 构建版本，用于通过 `import` 命令加载
// (runtime-only 或 standalone) 已在 webpack.base.conf 中通过别名设置
import Vue from 'vue'

// 引入根组件 App.vue
import App from './App'

// 引入路由配置
import router from './router'

// 引入 Vuex 状态管理配置
import store from './store'

// 引入 Element UI 组件库
import ElementUI from 'element-ui'

// 引入 Element UI 样式文件
import 'element-ui/lib/theme-chalk/index.css'

// 全局注册 Element UI 插件
Vue.use(ElementUI)

// 设置为 false 以阻止 Vue 在生产环境显示提示信息
Vue.config.productionTip = false

/* eslint-disable no-new */
// 创建 Vue 实例并挂载到 #app 元素
new Vue({
  // 挂载点选择器
  el: '#app',

  // 注入路由实例
  router,

  // 注入 Vuex store 实例
  store,

  // 注册局部组件
  components: { App },

  // 使用模板渲染组件
  template: '<App/>'
})
