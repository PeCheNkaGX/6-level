export default {
  namespaced: true,
  
  state: () => ({
    planetsList: [
      {
        id: 'mercury',
        name: 'Меркурий',
        type: 'Каменная планета',
        description: 'Самая маленькая и ближайшая к Солнцу планета.',
        fullDescription: 'Меркурий — самая маленькая планета в Солнечной системе и ближайшая к Солнцу. Из-за близости к Солнцу поверхность планеты нагревается до 430°C.',
        diameter: '4,879 км',
        distance: '57.9 млн км',
        orbitalPeriod: '88 земных дней',
        temperature: '-173°C до 427°C',
        visited: false,
        rating: 0
      },
      {
        id: 'venus',
        name: 'Венера',
        type: 'Каменная планета',
        description: 'Самая горячая планета с кислотными облаками.',
        fullDescription: 'Венера — вторая планета от Солнца, самая горячая планета в Солнечной системе с температурой до 462°C. Имеет плотную атмосферу из углекислого газа.',
        diameter: '12,104 км',
        distance: '108.2 млн км',
        orbitalPeriod: '225 дней',
        temperature: '462°C',
        visited: false,
        rating: 0
      },
      {
        id: 'earth',
        name: 'Земля',
        type: 'Каменная планета',
        description: 'Наш дом, единственная известная планета с жизнью.',
        fullDescription: 'Земля — третья планета от Солнца и единственное известное небесное тело, населённое живыми организмами. Имеет уникальную атмосферу и жидкую воду на поверхности.',
        diameter: '12,742 км',
        distance: '149.6 млн км',
        orbitalPeriod: '365.25 дней',
        temperature: '-88°C до 58°C',
        visited: true,
        rating: 5
      },
      {
        id: 'mars',
        name: 'Марс',
        type: 'Каменная планета',
        description: 'Красная планета, возможные следы древней воды.',
        fullDescription: 'Марс — четвёртая планета от Солнца, известная как "Красная планета" из-за оксида железа на её поверхности. На Марсе находятся самые большие вулканы в Солнечной системе.',
        diameter: '6,779 км',
        distance: '227.9 млн км',
        orbitalPeriod: '687 земных дней',
        temperature: '-125°C до 20°C',
        visited: false,
        rating: 0
      },
      {
        id: 'jupiter',
        name: 'Юпитер',
        type: 'Газовая планета',
        description: 'Самая большая планета в Солнечной системе.',
        fullDescription: 'Юпитер — крупнейшая планета Солнечной системы, газовый гигант. Имеет мощное магнитное поле и более 75 спутников, включая крупные Галилеевы спутники.',
        diameter: '139,820 км',
        distance: '778.5 млн км',
        orbitalPeriod: '11.86 земных лет',
        temperature: '-108°C',
        visited: false,
        rating: 0
      },
      {
        id: 'saturn',
        name: 'Сатурн',
        type: 'Газовая планета',
        description: 'Известна своими красивыми кольцами.',
        fullDescription: 'Сатурн — шестая планета от Солнца, известная своей системой колец, состоящих из льда и камней. Это наименее плотная планета в Солнечной системе.',
        diameter: '116,460 км',
        distance: '1.4 млрд км',
        orbitalPeriod: '29.5 лет',
        temperature: '-139°C',
        visited: false,
        rating: 0
      },
      {
        id: 'uranus',
        name: 'Уран',
        type: 'Ледяной гигант',
        description: 'Планета, которая вращается "на боку".',
        fullDescription: 'Уран — седьмая планета от Солнца, ледяной гигант. Уникален тем, что вращается вокруг своей оси, "лёжа на боку" под углом 98 градусов.',
        diameter: '50,724 км',
        distance: '2.9 млрд км',
        orbitalPeriod: '84 года',
        temperature: '-197°C',
        visited: false,
        rating: 0
      },
      {
        id: 'neptune',
        name: 'Нептун',
        type: 'Ледяной гигант',
        description: 'Самая ветреная планета с сильнейшими бурями.',
        fullDescription: 'Нептун — восьмая и самая дальняя планета от Солнца. Имеет самые сильные ветры в Солнечной системе, достигающие скорости 2100 км/ч.',
        diameter: '49,244 км',
        distance: '4.5 млрд км',
        orbitalPeriod: '165 лет',
        temperature: '-201°C',
        visited: false,
        rating: 0
      }
    ],
    
    favorites: ['earth'], // ID избранных планет
    
    // Статистика исследований
    researchStats: {
      mercury: { visits: 15, researchTime: '2 года', status: 'Завершено' },
      venus: { visits: 8, researchTime: '1 год', status: 'В процессе' },
      earth: { visits: 999, researchTime: 'Постоянно', status: 'Активно' },
      mars: { visits: 22, researchTime: '5 лет', status: 'Завершено' },
      jupiter: { visits: 5, researchTime: '6 месяцев', status: 'Планируется' }
    }
  }),
  
  getters: {
    // Получить все планеты
    allPlanets: (state) => state.planetsList,
    
    // Получить избранные планеты
    favoritePlanets: (state) => {
      return state.planetsList.filter(planet => 
        state.favorites.includes(planet.id)
      )
    },
    
    // Получить посещенные планеты
    visitedPlanets: (state) => {
      return state.planetsList.filter(planet => planet.visited)
    },
    
    // Получить планету по ID
    getPlanet: (state) => (id) => {
      return state.planetsList.find(planet => planet.id === id)
    },
    
    // Получить статистику по планете
    getPlanetStats: (state) => (planetId) => {
      return state.researchStats[planetId] || { 
        visits: 0, 
        researchTime: 'Нет данных', 
        status: 'Не исследована' 
      }
    },
    
    // Получить общую статистику
    totalStats: (state) => {
      return {
        totalPlanets: state.planetsList.length,
        visitedCount: state.planetsList.filter(p => p.visited).length,
        favoritesCount: state.favorites.length,
        averageRating: state.planetsList.reduce((acc, planet) => acc + planet.rating, 0) / state.planetsList.length
      }
    }
  },
  
  mutations: {
    // Добавить планету в избранное
    ADD_TO_FAVORITES(state, planetId) {
      if (!state.favorites.includes(planetId)) {
        state.favorites.push(planetId)
        
        // Сохраняем в localStorage
        localStorage.setItem('planetFavorites', JSON.stringify(state.favorites))
      }
    },
    
    // Удалить планету из избранного
    REMOVE_FROM_FAVORITES(state, planetId) {
      const index = state.favorites.indexOf(planetId)
      if (index > -1) {
        state.favorites.splice(index, 1)
        
        // Сохраняем в localStorage
        localStorage.setItem('planetFavorites', JSON.stringify(state.favorites))
      }
    },
    
    // Отметить планету как посещенную
    MARK_AS_VISITED(state, planetId) {
      const planet = state.planetsList.find(p => p.id === planetId)
      if (planet && !planet.visited) {
        planet.visited = true
        
        // Увеличиваем счетчик посещений
        if (state.researchStats[planetId]) {
          state.researchStats[planetId].visits += 1
        } else {
          state.researchStats[planetId] = { 
            visits: 1, 
            researchTime: 'Новое', 
            status: 'В процессе' 
          }
        }
      }
    },
    
    // Установить рейтинг планеты
    SET_PLANET_RATING(state, { planetId, rating }) {
      const planet = state.planetsList.find(p => p.id === planetId)
      if (planet) {
        planet.rating = Math.max(0, Math.min(5, rating)) // Ограничиваем от 0 до 5
      }
    },
    
    // Загрузить избранное из localStorage
    LOAD_FAVORITES_FROM_STORAGE(state) {
      const saved = localStorage.getItem('planetFavorites')
      if (saved) {
        state.favorites = JSON.parse(saved)
      }
    },
    
    // Обновить статистику исследований
    UPDATE_RESEARCH_STATS(state, { planetId, stats }) {
      if (state.researchStats[planetId]) {
        state.researchStats[planetId] = { 
          ...state.researchStats[planetId], 
          ...stats 
        }
      } else {
        state.researchStats[planetId] = stats
      }
    }
  },
  
  actions: {
    // Переключить избранное для планеты
    toggleFavorite({ commit, state }, planetId) {
      if (state.favorites.includes(planetId)) {
        commit('REMOVE_FROM_FAVORITES', planetId)
        return false // Удалили из избранного
      } else {
        commit('ADD_TO_FAVORITES', planetId)
        return true // Добавили в избранное
      }
    },
    
    // Отметить посещение планеты
    visitPlanet({ commit }, planetId) {
      commit('MARK_AS_VISITED', planetId)
      
      // В реальном приложении здесь был бы API вызов
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({ success: true, planetId })
        }, 300)
      })
    },
    
    // Загрузить избранное
    loadFavorites({ commit }) {
      commit('LOAD_FAVORITES_FROM_STORAGE')
    },
    
    // Оценить планету
    ratePlanet({ commit }, { planetId, rating }) {
      commit('SET_PLANET_RATING', { planetId, rating })
      
      // В реальном приложении здесь был бы API вызов
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({ success: true, planetId, rating })
        }, 500)
      })
    }
  }
}