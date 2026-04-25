import Vue from 'vue'
import VueRouter from 'vue-router'


Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/home'  // 默认跳首页
  },

]

const router = new VueRouter({
  mode: 'hash',
  routes
})

export default router