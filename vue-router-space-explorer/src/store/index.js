import { createStore } from 'vuex'
import planets from './modules/planets'
import user from './modules/user'
import navigation from './modules/navigation'
import settings from './modules/settings'

export default createStore({
  modules: {
    planets,
    user,
    navigation,
    settings
  },
  
  // Глобальные геттеры
  getters: {
    // Получить общую статистику по всем модулям
    globalStats: (state) => {
      return {
        totalFavorites: state.planets.favorites.length,
        totalVisits: state.navigation.visitedRoutes.length,
        isAuthenticated: state.user.isAuthenticated,
        userName: state.user.name,
        settings: state.settings
      }
    },
    
    // Получить планету по ID
    planetById: (state) => (id) => {
      return state.planets.planetsList.find(planet => planet.id === id)
    },
    
    // Проверить, добавлена ли планета в избранное
    isPlanetFavorite: (state) => (planetId) => {
      return state.planets.favorites.includes(planetId)
    }
  }
})