import { createRouter, createWebHistory } from 'vue-router'
import UserIndex from '@/views/UserIndex.vue'
import RoleIndex from '@/views/RoleIndex.vue'
import MenuIndex from '@/views/MenuIndex.vue'
import Home from '@/views/Home.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'index',
      redirect: '/index/home',
      meta:{
        title:'首页',
        icon:'HomeFilled',
      },
      children: [
        {
          path: '/index/home',
          name: 'home',
          component: Home,
          meta:{
            title:'数据展示',
            icon:'DataBoard',
          },
        },
      ]
    },
    {
      path:'/index/basicinfomanagement',
      name:'basicinfomanagement',
      redirect:'/index/user',
      meta:{
        title:'基础信息管理',
        icon:'WindPower',
      },
      children:[
        {
          path: '/index/user',
          name: 'user',
          component: UserIndex,
          meta:{
            title:'用户管理',
            icon:'ScaleToOriginal',
          },
        },
         
        {
          path: '/index/role',
          name: 'role',
          component: RoleIndex,
          meta:{
            title:'角色管理',
            icon:'ScaleToOriginal',
          },
        },
        {
          path: '/index/menu',
          name: 'menu',
          component: MenuIndex,
          meta:{
            title:'菜单管理',
            icon:'Memo',
          },
        },
      ]
    }

  ],
})

export default router
