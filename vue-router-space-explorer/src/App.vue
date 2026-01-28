<template>
  <div id="app" :class="appTheme">
    <!-- Навигационное меню -->
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top" :class="navBarClass">
      <div class="container">
        <router-link class="navbar-brand" to="/">
          🚀 VueRouter + Vuex Space Explorer
          <span v-if="globalStats" class="badge bg-info ms-2">
            {{ globalStats.totalFavorites }} изб.
          </span>
        </router-link>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Главная</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/planets">
                Планеты
                <span v-if="visitedPlanetsCount > 0" class="badge bg-success ms-1">
                  {{ visitedPlanetsCount }}
                </span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/about">О проекте</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/dashboard">Панель управления</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/vuex-demo">Vuex Demo</router-link>
            </li>
          </ul>
          
          <!-- Информация о пользователе -->
          <div class="d-flex align-items-center ms-3">
            <div v-if="userInfo.isAuthenticated" class="user-info me-3">
              <span class="text-light">{{ userInfo.name }}</span>
              <small class="d-block text-light-50">{{ userInfo.role }}</small>
            </div>
            
            <!-- Кнопки управления -->
            <div class="btn-group">
              <button 
                class="btn btn-outline-light" 
                @click="toggleTheme"
                :title="'Тема: ' + (currentTheme === 'dark' ? 'Тёмная' : 'Светлая')"
              >
                {{ currentTheme === 'dark' ? '☀️' : '🌙' }}
              </button>
              
              <button 
                class="btn btn-outline-light" 
                @click="toggleAuth"
                :title="userInfo.isAuthenticated ? 'Выйти' : 'Войти'"
              >
                {{ userInfo.isAuthenticated ? '👤 Выйти' : '👤 Войти' }}
              </button>
              
              <button 
                class="btn btn-outline-light" 
                @click="toggleAnimations"
                :title="animationsEnabled ? 'Выключить анимации' : 'Включить анимации'"
              >
                {{ animationsEnabled ? '🌀' : '⭕' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Уведомления об ошибках -->
    <div v-if="errors.length > 0" class="container mt-5 pt-5">
      <div 
        v-for="error in errors.slice(-3)" 
        :key="error.id"
        class="alert alert-warning alert-dismissible fade show"
        role="alert"
      >
        {{ error.message }}
        <button 
          type="button" 
          class="btn-close" 
          @click="clearError(error.id)"
        ></button>
      </div>
    </div>

    <!-- Индикатор загрузки -->
    <div v-if="isLoading" class="loading-overlay">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Загрузка...</span>
      </div>
    </div>

    <!-- Основной контент с анимацией переходов -->
    <main class="container mt-5 pt-5">
      <transition :name="transitionName" mode="out-in">
        <router-view v-slot="{ Component }">
          <component :is="Component" />
        </router-view>
      </transition>
    </main>

    <!-- Футер с Vuex статистикой -->
    <footer class="py-4" :class="footerClass">
      <div class="container">
        <div class="row">
          <div class="col-md-4">
            <h5>Vue Router 4 Demo Project &copy; 2023</h5>
            <p>Демонстрация Vue Router + Vuex</p>
          </div>
          
          <div class="col-md-4">
            <h6>Статистика Vuex:</h6>
            <div v-if="globalStats" class="small">
              <div>Избранных планет: {{ globalStats.totalFavorites }}</div>
              <div>Посещений: {{ globalStats.totalVisits }}</div>
              <div>Тема: {{ currentTheme === 'dark' ? 'Тёмная' : 'Светлая' }}</div>
            </div>
          </div>
          
          <div class="col-md-4">
            <h6>Навигация:</h6>
            <div class="d-flex flex-wrap">
              <router-link to="/" class="text-decoration-none me-3 mb-2">Главная</router-link>
              <router-link to="/planets" class="text-decoration-none me-3 mb-2">Планеты</router-link>
              <router-link to="/about" class="text-decoration-none me-3 mb-2">О проекте</router-link>
              <router-link to="/vuex-demo" class="text-decoration-none mb-2">Vuex Demo</router-link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'App',
  
  data() {
    return {
      // Локальное состояние для управления UI
      showNotifications: true
    }
  },
  
  computed: {
    // Получаем данные из Vuex store
    ...mapState({
      isLoading: state => state.settings.loading.planets || state.settings.loading.userData,
      errors: state => state.settings.errors
    }),
    
    ...mapGetters({
      globalStats: 'globalStats',
      userInfo: 'user/userInfo',
      currentTheme: 'settings/currentTheme',
      animationsEnabled: 'settings/areAnimationsEnabled',
      visitedPlanetsCount: 'planets/visitedPlanets'
    }),
    
    // Дополнительные вычисляемые свойства
    appTheme() {
      return `theme-${this.currentTheme}`
    },
    
    navBarClass() {
      return this.currentTheme === 'dark' ? 'bg-dark' : 'bg-primary'
    },
    
    footerClass() {
      return this.currentTheme === 'dark' ? 'bg-dark text-white' : 'bg-light text-dark'
    },
    
    transitionName() {
      return this.animationsEnabled ? 'fade' : 'none'
    },
    
    visitedPlanetsCount() {
      const visited = this.$store.getters['planets/visitedPlanets']
      return visited ? visited.length : 0
    }
  },
  
  created() {
    // Инициализация при загрузке приложения
    this.loadAppData()
    
    // Следим за изменениями маршрута для логирования
    this.$watch(
      () => this.$route,
      (to, from) => {
        this.registerNavigation(to, from)
      }
    )
  },
  
  methods: {
    // Мапим actions из Vuex
    ...mapActions({
      toggleThemeAction: 'settings/toggleTheme',
      toggleAnimationsAction: 'settings/toggleAnimations',
      registerRouteVisit: 'navigation/registerRouteVisit',
      registerRouteChange: 'navigation/registerRouteChange',
      login: 'user/login',
      logout: 'user/logout',
      clearErrors: 'settings/CLEAR_ERRORS'
    }),
    
    // Загрузка данных приложения
    async loadAppData() {
      try {
        // Загружаем настройки
        await this.$store.dispatch('settings/loadSettings')
        
        // Загружаем избранные планеты
        this.$store.commit('planets/LOAD_FAVORITES_FROM_STORAGE')
        
        // Загружаем настройки пользователя
        this.$store.dispatch('user/loadPreferences')
        
        // Регистрируем начальный маршрут
        this.registerRouteVisit(this.$route)
      } catch (error) {
        console.error('Ошибка при загрузке данных:', error)
      }
    },
    
    // Регистрация навигации
    registerNavigation(to, from) {
      this.registerRouteVisit(to)
      this.registerRouteChange({ from, to })
    },
    
    // Переключение темы
    async toggleTheme() {
      try {
        await this.toggleThemeAction()
      } catch (error) {
        console.error('Ошибка при переключении темы:', error)
      }
    },
    
    // Переключение анимаций
    async toggleAnimations() {
      try {
        await this.toggleAnimationsAction()
      } catch (error) {
        console.error('Ошибка при переключении анимаций:', error)
      }
    },
    
    // Переключение авторизации
    async toggleAuth() {
      if (this.userInfo.isAuthenticated) {
        // Выход из системы
        try {
          await this.logout()
          this.$router.push('/')
        } catch (error) {
          console.error('Ошибка при выходе:', error)
        }
      } else {
        // Вход в систему (имитация)
        const credentials = {
          username: 'SpaceExplorer',
          password: 'password123'
        }
        
        try {
          await this.login(credentials)
          alert('Вход выполнен успешно!')
        } catch (error) {
          console.error('Ошибка при входе:', error.message)
        }
      }
    },
    
    // Очистка ошибки
    clearError(errorId) {
      this.$store.commit('settings/CLEAR_ERRORS')
    }
  }
}
</script>

<style>
/* Базовые стили */
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  transition: background-color 0.3s, color 0.3s;
}

main {
  flex: 1;
  padding-bottom: 2rem;
}

/* Темы */
.theme-light {
  background-color: #ffffff;
  color: #212529;
}

.theme-dark {
  background-color: #121212;
  color: #e0e0e0;
}

.theme-dark .card {
  background-color: #1e1e1e;
  color: #e0e0e0;
  border-color: #333;
}

/* Анимации переходов */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from {
  transform: translateX(100%);
}

.slide-leave-to {
  transform: translateX(-100%);
}

.none-enter-active,
.none-leave-active {
  transition: none;
}

/* Индикатор загрузки */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

/* Активные ссылки */
.router-link-exact-active {
  font-weight: bold;
}

.nav-link.router-link-exact-active {
  color: #42b983 !important;
}

/* Пользовательская информация */
.user-info {
  text-align: right;
}

/* Уведомления */
.alert {
  margin-bottom: 0.5rem;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>