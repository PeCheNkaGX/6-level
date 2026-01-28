export default {
  namespaced: true,
  
  state: () => ({
    appSettings: {
      // Настройки маршрутизации
      router: {
        mode: 'history',
        scrollBehavior: 'smooth',
        linkActiveClass: 'router-link-active',
        linkExactActiveClass: 'router-link-exact-active'
      },
      
      // Настройки отображения
      ui: {
        theme: 'light',
        animations: true,
        transitionType: 'fade',
        sidebarCollapsed: false
      },
      
      // Настройки данных
      data: {
        itemsPerPage: 10,
        cacheEnabled: true,
        offlineMode: false,
        syncInterval: 30000 // 30 секунд
      }
    },
    
    // Флаги загрузки
    loading: {
      planets: false,
      userData: false,
      settings: false
    },
    
    // Сообщения об ошибках
    errors: []
  }),
  
  getters: {
    // Получить все настройки
    allSettings: (state) => state.appSettings,
    
    // Получить настройки UI
    uiSettings: (state) => state.appSettings.ui,
    
    // Получить настройки маршрутизации
    routerSettings: (state) => state.appSettings.router,
    
    // Получить статусы загрузки
    isLoading: (state) => (key) => state.loading[key] || false,
    
    // Получить ошибки
    getErrors: (state) => state.errors,
    
    // Проверить, включены ли анимации
    areAnimationsEnabled: (state) => state.appSettings.ui.animations,
    
    // Получить текущую тему
    currentTheme: (state) => state.appSettings.ui.theme
  },
  
  mutations: {
    // Обновить настройки
    UPDATE_SETTINGS(state, { category, settings }) {
      if (category && state.appSettings[category]) {
        state.appSettings[category] = { 
          ...state.appSettings[category], 
          ...settings 
        }
      } else if (!category) {
        // Обновление всех настроек
        state.appSettings = { ...state.appSettings, ...settings }
      }
      
      // Сохраняем в localStorage
      localStorage.setItem('vuex_app_settings', JSON.stringify(state.appSettings))
    },
    
    // Установить флаг загрузки
    SET_LOADING(state, { key, value }) {
      if (state.loading.hasOwnProperty(key)) {
        state.loading[key] = value
      }
    },
    
    // Добавить ошибку
    ADD_ERROR(state, error) {
      state.errors.push({
        ...error,
        id: Date.now(),
        timestamp: new Date().toISOString()
      })
      
      // Ограничиваем количество ошибок
      if (state.errors.length > 20) {
        state.errors = state.errors.slice(-20)
      }
    },
    
    // Очистить ошибки
    CLEAR_ERRORS(state) {
      state.errors = []
    },
    
    // Загрузить настройки из localStorage
    LOAD_SETTINGS_FROM_STORAGE(state) {
      const savedSettings = localStorage.getItem('vuex_app_settings')
      if (savedSettings) {
        state.appSettings = JSON.parse(savedSettings)
      }
    },
    
    // Сбросить настройки к значениям по умолчанию
    RESET_SETTINGS(state) {
      state.appSettings = {
        router: {
          mode: 'history',
          scrollBehavior: 'smooth',
          linkActiveClass: 'router-link-active',
          linkExactActiveClass: 'router-link-exact-active'
        },
        ui: {
          theme: 'light',
          animations: true,
          transitionType: 'fade',
          sidebarCollapsed: false
        },
        data: {
          itemsPerPage: 10,
          cacheEnabled: true,
          offlineMode: false,
          syncInterval: 30000
        }
      }
      
      localStorage.setItem('vuex_app_settings', JSON.stringify(state.appSettings))
    }
  },
  
  actions: {
    // Сохранить настройки
    saveSettings({ commit }, { category, settings }) {
      commit('UPDATE_SETTINGS', { category, settings })
      
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ success: true, category, settings })
        }, 300)
      })
    },
    
    // Переключить тему
    toggleTheme({ commit, state }) {
      const newTheme = state.appSettings.ui.theme === 'light' ? 'dark' : 'light'
      
      commit('UPDATE_SETTINGS', {
        category: 'ui',
        settings: { theme: newTheme }
      })
      
      // Применяем тему к документу
      document.documentElement.setAttribute('data-theme', newTheme)
      
      return Promise.resolve({ success: true, theme: newTheme })
    },
    
    // Переключить анимации
    toggleAnimations({ commit, state }) {
      const newValue = !state.appSettings.ui.animations
      
      commit('UPDATE_SETTINGS', {
        category: 'ui',
        settings: { animations: newValue }
      })
      
      return Promise.resolve({ success: true, animations: newValue })
    },
    
    // Загрузить настройки
    loadSettings({ commit }) {
      commit('LOAD_SETTINGS_FROM_STORAGE')
      
      // Применяем тему
      const savedSettings = localStorage.getItem('vuex_app_settings')
      if (savedSettings) {
        const settings = JSON.parse(savedSettings)
        if (settings.ui?.theme) {
          document.documentElement.setAttribute('data-theme', settings.ui.theme)
        }
      }
      
      return Promise.resolve()
    },
    
    // Сбросить настройки
    resetSettings({ commit }) {
      commit('RESET_SETTINGS')
      
      // Сбрасываем тему
      document.documentElement.setAttribute('data-theme', 'light')
      
      return Promise.resolve({ success: true })
    },
    
    // Начать загрузку
    startLoading({ commit }, key) {
      commit('SET_LOADING', { key, value: true })
    },
    
    // Завершить загрузку
    finishLoading({ commit }, key) {
      commit('SET_LOADING', { key, value: false })
    }
  }
}