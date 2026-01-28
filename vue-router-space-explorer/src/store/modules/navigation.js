export default {
  namespaced: true,
  
  state: () => ({
    visitedRoutes: JSON.parse(localStorage.getItem('vuex_visited_routes') || '[]'),
    currentRoute: null,
    previousRoute: null,
    
    // Статистика навигации
    navigationStats: {
      totalVisits: 0,
      uniqueRoutes: 0,
      averageTimePerRoute: 0
    },
    
    // История переходов
    routeHistory: []
  }),
  
  getters: {
    // Получить посещенные маршруты
    getVisitedRoutes: (state) => state.visitedRoutes,
    
    // Получить историю переходов
    getRouteHistory: (state) => state.routeHistory,
    
    // Получить статистику навигации
    getNavigationStats: (state) => state.navigationStats,
    
    // Получить самые популярные маршруты
    popularRoutes: (state) => {
      const routeCounts = {}
      
      state.visitedRoutes.forEach(route => {
        routeCounts[route.path] = (routeCounts[route.path] || 0) + 1
      })
      
      return Object.entries(routeCounts)
        .map(([path, count]) => ({ path, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)
    },
    
    // Получить последний маршрут
    lastRoute: (state) => {
      return state.visitedRoutes[state.visitedRoutes.length - 1] || null
    }
  },
  
  mutations: {
    // Добавить посещенный маршрут
    ADD_VISITED_ROUTE(state, route) {
      // Не добавляем дубликаты подряд
      const lastRoute = state.visitedRoutes[state.visitedRoutes.length - 1]
      if (lastRoute && lastRoute.path === route.path) return
      
      const routeWithMeta = {
        ...route,
        timestamp: new Date().toISOString(),
        id: Date.now()
      }
      
      state.visitedRoutes.push(routeWithMeta)
      state.previousRoute = state.currentRoute
      state.currentRoute = routeWithMeta
      
      // Сохраняем в localStorage
      if (state.visitedRoutes.length > 100) {
        state.visitedRoutes = state.visitedRoutes.slice(-100)
      }
      
      localStorage.setItem('vuex_visited_routes', JSON.stringify(state.visitedRoutes))
    },
    
    // Обновить статистику навигации
    UPDATE_NAVIGATION_STATS(state) {
      const totalVisits = state.visitedRoutes.length
      const uniqueRoutes = [...new Set(state.visitedRoutes.map(r => r.path))].length
      
      state.navigationStats = {
        totalVisits,
        uniqueRoutes,
        averageTimePerRoute: totalVisits > 0 ? Math.round(totalVisits / uniqueRoutes) : 0
      }
    },
    
    // Добавить запись в историю переходов
    ADD_TO_HISTORY(state, { from, to }) {
      const historyEntry = {
        from: from?.path || '/',
        to: to?.path || '/',
        timestamp: new Date().toISOString(),
        id: Date.now()
      }
      
      state.routeHistory.push(historyEntry)
      
      // Ограничиваем историю 50 записями
      if (state.routeHistory.length > 50) {
        state.routeHistory = state.routeHistory.slice(-50)
      }
    },
    
    // Очистить историю навигации
    CLEAR_NAVIGATION_HISTORY(state) {
      state.visitedRoutes = []
      state.routeHistory = []
      localStorage.removeItem('vuex_visited_routes')
    }
  },
  
  actions: {
    // Зарегистрировать переход по маршруту
    registerRouteVisit({ commit, rootState }, route) {
      commit('ADD_VISITED_ROUTE', route)
      commit('UPDATE_NAVIGATION_STATS')
      
      // Если это маршрут планеты, отмечаем посещение
      if (route.name === 'planet-detail' && route.params.id) {
        rootState.planets.planetsList.forEach(planet => {
          if (planet.id === route.params.id && !planet.visited) {
            // В реальном приложении здесь был бы вызов action
            console.log(`Планета ${planet.name} отмечена как посещенная`)
          }
        })
      }
    },
    
    // Зарегистрировать переход между маршрутами
    registerRouteChange({ commit }, { from, to }) {
      commit('ADD_TO_HISTORY', { from, to })
    },
    
    // Очистить историю
    clearHistory({ commit }) {
      commit('CLEAR_NAVIGATION_HISTORY')
      return Promise.resolve({ success: true })
    }
  }
}