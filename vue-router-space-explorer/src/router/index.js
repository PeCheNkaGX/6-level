import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    // Плавная прокрутка к якорям
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    // Сохранение позиции прокрутки
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'Главная - Исследователь планет'
      }
    },
    {
      path: '/planets',
      name: 'planets',
      component: () => import('../views/PlanetsView.vue'),
      meta: {
        title: 'Все планеты'
      }
    },
    {
      path: '/planets/:id',
      name: 'planet-detail',
      component: () => import('../views/PlanetDetailView.vue'),
      props: true,
      meta: {
        title: 'Детали планеты'
      }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: {
        title: 'О проекте',
        requiresAuth: true
      }
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: {
        requiresAuth: true
      },
      children: [
        {
          path: '',
          name: 'dashboard-main',
          component: () => import('../components/DashboardMain.vue')
        },
        {
          path: 'stats',
          name: 'dashboard-stats',
          component: () => import('../components/DashboardStats.vue')
        },
        {
          path: 'settings',
          name: 'dashboard-settings',
          component: () => import('../components/DashboardSettings.vue')
        }
      ]
    },
    // НОВЫЙ МАРШРУТ: Vuex Demo
    {
      path: '/vuex-demo',
      name: 'vuex-demo',
      component: () => import('../views/VuexDemoView.vue'),
      meta: {
        title: 'Vuex Демонстрация'
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        title: 'Страница не найдена'
      }
    }
  ]
})

// Навигационный гард для защиты маршрутов
router.beforeEach((to, from, next) => {
  // Устанавливаем заголовок страницы
  if (to.meta.title) {
    document.title = to.meta.title
  }
  
  // Проверяем требуется ли аутентификация
  if (to.meta.requiresAuth) {
    const store = require('../store').default
    const isAuthenticated = store.state.user.isAuthenticated
    
    if (!isAuthenticated) {
      // Перенаправляем на главную если не авторизованы
      next({ name: 'home' })
      return
    }
  }
  
  next()
})

export default router