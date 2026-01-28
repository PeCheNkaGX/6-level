export default {
  namespaced: true,
  
  state: () => ({
    isAuthenticated: localStorage.getItem('vuex_auth') === 'true',
    name: localStorage.getItem('vuex_user_name') || 'Космический Исследователь',
    email: localStorage.getItem('vuex_user_email') || 'explorer@space.com',
    role: 'explorer',
    
    // История активности пользователя
    activityHistory: JSON.parse(localStorage.getItem('vuex_user_activity') || '[]'),
    
    // Настройки пользователя
    preferences: {
      theme: 'light',
      notifications: true,
      language: 'ru',
      units: 'metric'
    }
  }),
  
  getters: {
    // Получить информацию о пользователе
    userInfo: (state) => {
      return {
        name: state.name,
        email: state.email,
        role: state.role,
        isAuthenticated: state.isAuthenticated
      }
    },
    
    // Получить настройки пользователя
    userPreferences: (state) => state.preferences,
    
    // Получить последние активности
    recentActivity: (state) => {
      return state.activityHistory.slice(-5).reverse()
    },
    
    // Получить общую статистику активности
    activityStats: (state) => {
      const totalActions = state.activityHistory.length
      const today = new Date().toDateString()
      const todayActions = state.activityHistory.filter(
        action => new Date(action.timestamp).toDateString() === today
      ).length
      
      return {
        totalActions,
        todayActions,
        lastAction: state.activityHistory[state.activityHistory.length - 1]
      }
    }
  },
  
  mutations: {
    // Установить аутентификацию
    SET_AUTHENTICATION(state, { isAuthenticated, userData }) {
      state.isAuthenticated = isAuthenticated
      
      if (userData) {
        state.name = userData.name || state.name
        state.email = userData.email || state.email
        state.role = userData.role || state.role
        
        // Сохраняем в localStorage
        localStorage.setItem('vuex_user_name', state.name)
        localStorage.setItem('vuex_user_email', state.email)
      }
      
      // Сохраняем статус аутентификации
      localStorage.setItem('vuex_auth', isAuthenticated)
    },
    
    // Добавить активность в историю
    ADD_ACTIVITY(state, activity) {
      const newActivity = {
        ...activity,
        timestamp: new Date().toISOString(),
        id: Date.now()
      }
      
      state.activityHistory.push(newActivity)
      
      // Сохраняем в localStorage (ограничиваем 50 записями)
      if (state.activityHistory.length > 50) {
        state.activityHistory = state.activityHistory.slice(-50)
      }
      
      localStorage.setItem('vuex_user_activity', JSON.stringify(state.activityHistory))
    },
    
    // Обновить настройки пользователя
    UPDATE_PREFERENCES(state, preferences) {
      state.preferences = { ...state.preferences, ...preferences }
      localStorage.setItem('vuex_user_preferences', JSON.stringify(state.preferences))
    },
    
    // Обновить профиль пользователя
    UPDATE_PROFILE(state, profileData) {
      if (profileData.name) state.name = profileData.name
      if (profileData.email) state.email = profileData.email
      if (profileData.role) state.role = profileData.role
      
      localStorage.setItem('vuex_user_name', state.name)
      localStorage.setItem('vuex_user_email', state.email)
    },
    
    // Загрузить настройки из localStorage
    LOAD_PREFERENCES_FROM_STORAGE(state) {
      const savedPrefs = localStorage.getItem('vuex_user_preferences')
      if (savedPrefs) {
        state.preferences = JSON.parse(savedPrefs)
      }
    }
  },
  
  actions: {
    // Войти в систему
    login({ commit }, credentials) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // Имитация проверки учетных данных
          if (credentials.username && credentials.password) {
            commit('SET_AUTHENTICATION', { 
              isAuthenticated: true, 
              userData: { 
                name: credentials.username,
                email: `${credentials.username}@space.com`
              }
            })
            
            commit('ADD_ACTIVITY', {
              type: 'login',
              description: 'Успешный вход в систему'
            })
            
            resolve({ success: true, message: 'Вход выполнен успешно!' })
          } else {
            reject(new Error('Неверные учетные данные'))
          }
        }, 1000)
      })
    },
    
    // Выйти из системы
    logout({ commit }) {
      commit('SET_AUTHENTICATION', { isAuthenticated: false, userData: null })
      
      commit('ADD_ACTIVITY', {
        type: 'logout',
        description: 'Выход из системы'
      })
      
      return Promise.resolve({ success: true })
    },
    
    // Регистрация пользователя
    register({ commit }, userData) {
      return new Promise((resolve) => {
        setTimeout(() => {
          commit('SET_AUTHENTICATION', { 
            isAuthenticated: true, 
            userData 
          })
          
          commit('ADD_ACTIVITY', {
            type: 'register',
            description: 'Регистрация нового пользователя'
          })
          
          resolve({ success: true, user: userData })
        }, 1500)
      })
    },
    
    // Обновить настройки
    updatePreferences({ commit }, preferences) {
      commit('UPDATE_PREFERENCES', preferences)
      
      commit('ADD_ACTIVITY', {
        type: 'preferences_update',
        description: 'Обновлены настройки пользователя'
      })
      
      return Promise.resolve({ success: true })
    },
    
    // Обновить профиль
    updateProfile({ commit }, profileData) {
      commit('UPDATE_PROFILE', profileData)
      
      commit('ADD_ACTIVITY', {
        type: 'profile_update',
        description: 'Обновлен профиль пользователя'
      })
      
      return Promise.resolve({ success: true })
    },
    
    // Загрузить настройки
    loadPreferences({ commit }) {
      commit('LOAD_PREFERENCES_FROM_STORAGE')
    }
  }
}