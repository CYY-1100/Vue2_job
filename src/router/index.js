import Vue from 'vue'
import Router from 'vue-router'
import VirtualList from '@/components/VirtualList'
import Login from '@/views/Login'
import Home from '@/views/Home'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    {
      path: '/home',
      name: 'Home',
      component: Home
    },
    {
      path: '/virtual-list',
      name: 'VirtualList',
      component: VirtualList
    }
  ]
})
