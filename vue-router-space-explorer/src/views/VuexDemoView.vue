<template>
  <div class="vuex-demo-view">
    <!-- Заголовок с индикатором состояния -->
    <div class="text-center mb-5">
      <h1>🔄 Vuex State Management Demo</h1>
      <p class="lead">Демонстрация управления состоянием с помощью Vuex</p>
      
      <div class="alert alert-info d-inline-block">
        <strong>Текущий пользователь:</strong> {{ userInfo.name }}
        <span v-if="userInfo.isAuthenticated" class="badge bg-success ms-2">Авторизован</span>
        <span v-else class="badge bg-danger ms-2">Не авторизован</span>
      </div>
    </div>

    <div class="row">
      <!-- Панель управления состоянием -->
      <div class="col-lg-4 mb-4">
        <div class="card h-100">
          <div class="card-header bg-primary text-white">
            <h5 class="mb-0">🛠 Панель управления</h5>
          </div>
          <div class="card-body">
            <div class="mb-3">
              <h6>Пользователь:</h6>
              <div class="btn-group w-100 mb-2">
                <button 
                  @click="loginUser" 
                  class="btn btn-success"
                  :disabled="userInfo.isAuthenticated"
                >
                  👤 Войти
                </button>
                <button 
                  @click="logoutUser" 
                  class="btn btn-warning"
                  :disabled="!userInfo.isAuthenticated"
                >
                  🚪 Выйти
                </button>
              </div>
              
              <div class="input-group mb-3">
                <input 
                  v-model="newUserName" 
                  type="text" 
                  class="form-control" 
                  placeholder="Имя пользователя"
                >
                <button 
                  @click="updateUserName" 
                  class="btn btn-outline-primary"
                  :disabled="!userInfo.isAuthenticated"
                >
                  Обновить
                </button>
              </div>
            </div>

            <div class="mb-3">
              <h6>Настройки темы:</h6>
              <div class="btn-group w-100">
                <button 
                  @click="toggleTheme" 
                  class="btn"
                  :class="currentTheme === 'dark' ? 'btn-light' : 'btn-dark'"
                >
                  {{ currentTheme === 'dark' ? '☀️ Светлая тема' : '🌙 Тёмная тема' }}
                </button>
              </div>
            </div>

            <div class="mb-3">
              <h6>Анимации:</h6>
              <div class="form-check form-switch">
                <input 
                  v-model="animationsEnabled" 
                  @change="toggleAnimations" 
                  class="form-check-input" 
                  type="checkbox" 
                  role="switch"
                >
                <label class="form-check-label">
                  {{ animationsEnabled ? 'Включены' : 'Выключены' }}
                </label>
              </div>
            </div>

            <button 
              @click="resetSettings" 
              class="btn btn-outline-danger w-100"
            >
              🔄 Сбросить настройки
            </button>
          </div>
        </div>
      </div>

      <!-- Управление планетами -->
      <div class="col-lg-4 mb-4">
        <div class="card h-100">
          <div class="card-header bg-success text-white">
            <h5 class="mb-0">🪐 Управление планетами</h5>
          </div>
          <div class="card-body">
            <div v-if="isLoadingPlanets" class="text-center py-3">
              <div class="spinner-border text-success" role="status">
                <span class="visually-hidden">Загрузка...</span>
              </div>
            </div>
            
            <div v-else>
              <div class="mb-3">
                <h6>Избранные планеты ({{ favoritePlanets.length }})</h6>
                <div v-if="favoritePlanets.length > 0" class="list-group mb-3">
                  <div 
                    v-for="planet in favoritePlanets" 
                    :key="planet.id"
                    class="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {{ planet.name }}
                    <button 
                      @click="toggleFavorite(planet.id)" 
                      class="btn btn-sm btn-outline-danger"
                    >
                      ❌
                    </button>
                  </div>
                </div>
                <p v-else class="text-muted">Нет избранных планет</p>
              </div>

              <div class="mb-3">
                <h6>Доступные планеты:</h6>
                <div class="list-group">
                  <div 
                    v-for="planet in availablePlanets" 
                    :key="planet.id"
                    class="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <div>
                      {{ planet.name }}
                      <span v-if="planet.visited" class="badge bg-info ms-2">Посещена</span>
                      <span v-if="isPlanetFavorite(planet.id)" class="badge bg-warning ms-2">★</span>
                    </div>
                    <div>
                      <button 
                        @click="toggleFavorite(planet.id)" 
                        class="btn btn-sm me-1"
                        :class="isPlanetFavorite(planet.id) ? 'btn-warning' : 'btn-outline-warning'"
                        title="Избранное"
                      >
                        {{ isPlanetFavorite(planet.id) ? '★' : '☆' }}
                      </button>
                      <button 
                        @click="visitPlanet(planet.id)" 
                        class="btn btn-sm btn-outline-success"
                        :disabled="planet.visited"
                      >
                        {{ planet.visited ? '✓' : 'Посетить' }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Информация о состоянии -->
      <div class="col-lg-4 mb-4">
        <div class="card h-100">
          <div class="card-header bg-info text-white">
            <h5 class="mb-0">📊 Информация о состоянии</h5>
          </div>
          <div class="card-body">
            <h6>Общая статистика:</h6>
            <div class="mb-3">
              <div class="row text-center">
                <div class="col-6 mb-3">
                  <div class="card bg-light">
                    <div class="card-body">
                      <h3>{{ totalStats.totalPlanets }}</h3>
                      <small>Всего планет</small>
                    </div>
                  </div>
                </div>
                <div class="col-6 mb-3">
                  <div class="card bg-light">
                    <div class="card-body">
                      <h3>{{ totalStats.visitedCount }}</h3>
                      <small>Посещено</small>
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="card bg-light">
                    <div class="card-body">
                      <h3>{{ totalStats.favoritesCount }}</h3>
                      <small>В избранном</small>
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div class="card bg-light">
                    <div class="card-body">
                      <h3>{{ totalStats.averageRating.toFixed(1) }}</h3>
                      <small>Средний рейтинг</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h6>Навигация:</h6>
            <div class="mb-3">
              <div class="alert alert-secondary">
                <div><strong>Всего посещений:</strong> {{ navigationStats.totalVisits }}</div>
                <div><strong>Уникальных маршрутов:</strong> {{ navigationStats.uniqueRoutes }}</div>
              </div>
              
              <div v-if="popularRoutes.length > 0">
                <small class="text-muted">Популярные маршруты:</small>
                <div class="mt-2">
                  <span 
                    v-for="route in popularRoutes" 
                    :key="route.path"
                    class="badge bg-primary me-1 mb-1"
                  >
                    {{ route.path }} ({{ route.count }})
                  </span>
                </div>
              </div>
            </div>

            <h6>Действия с состоянием:</h6>
            <div class="d-grid gap-2">
              <button 
                @click="loadFavorites" 
                class="btn btn-outline-primary"
              >
                🔄 Загрузить избранное
              </button>
              <button 
                @click="clearNavigationHistory" 
                class="btn btn-outline-secondary"
              >
                🗑 Очистить историю
              </button>
              <button 
                @click="exportState" 
                class="btn btn-outline-success"
              >
                📥 Экспорт состояния
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Отладка состояния -->
    <div class="row mt-4">
      <div class="col-12">
        <div class="card">
          <div class="card-header bg-dark text-white">
            <h5 class="mb-0">🐛 Отладка состояния Vuex</h5>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-6">
                <h6>Текущее состояние пользователя:</h6>
                <pre class="bg-light p-3 rounded">{{ JSON.stringify(userInfo, null, 2) }}</pre>
              </div>
              <div class="col-md-6">
                <h6>Текущие настройки:</h6>
                <pre class="bg-light p-3 rounded">{{ JSON.stringify(uiSettings, null, 2) }}</pre>
              </div>
            </div>
            
            <div class="mt-3">
              <button 
                @click="showState = !showState" 
                class="btn btn-sm btn-outline-dark"
              >
                {{ showState ? 'Скрыть полное состояние' : 'Показать полное состояние' }}
              </button>
              
              <div v-if="showState" class="mt-3">
                <h6>Полное состояние Vuex:</h6>
                <pre class="bg-light p-3 rounded" style="max-height: 300px; overflow: auto;">
{{ JSON.stringify(fullState, null, 2) }}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'VuexDemoView',
  
  data() {
    return {
      newUserName: '',
      showState: false
    }
  },
  
  computed: {
    // Маппинг состояния из Vuex
    ...mapState({
      isLoadingPlanets: state => state.settings.loading.planets
    }),
    
    // Маппинг геттеров из Vuex
    ...mapGetters({
      userInfo: 'user/userInfo',
      currentTheme: 'settings/currentTheme',
      animationsEnabled: 'settings/areAnimationsEnabled',
      uiSettings: 'settings/uiSettings',
      allPlanets: 'planets/allPlanets',
      favoritePlanets: 'planets/favoritePlanets',
      isPlanetFavorite: 'planets/isPlanetFavorite',
      totalStats: 'planets/totalStats',
      navigationStats: 'navigation/getNavigationStats',
      popularRoutes: 'navigation/popularRoutes'
    }),
    
    // Дополнительные вычисляемые свойства
    availablePlanets() {
      return this.allPlanets || []
    },
    
    fullState() {
      return {
        planets: this.$store.state.planets,
        user: this.$store.state.user,
        navigation: this.$store.state.navigation,
        settings: this.$store.state.settings
      }
    }
  },
  
  created() {
    // Загружаем данные при создании компонента
    this.loadFavorites()
    this.newUserName = this.userInfo.name
  },
  
  methods: {
    // Маппинг actions из Vuex
    ...mapActions({
      login: 'user/login',
      logout: 'user/logout',
      updateProfile: 'user/updateProfile',
      toggleTheme: 'settings/toggleTheme',
      toggleAnimations: 'settings/toggleAnimations',
      resetSettings: 'settings/resetSettings',
      toggleFavorite: 'planets/toggleFavorite',
      visitPlanet: 'planets/visitPlanet',
      loadFavorites: 'planets/loadFavorites',
      clearNavigationHistory: 'navigation/clearHistory'
    }),
    
    // Вход пользователя
    async loginUser() {
      try {
        const credentials = {
          username: 'SpaceExplorer',
          password: 'vuex123'
        }
        
        const result = await this.login(credentials)
        alert(result.message)
        this.newUserName = this.userInfo.name
      } catch (error) {
        alert('Ошибка входа: ' + error.message)
      }
    },
    
    // Выход пользователя
    async logoutUser() {
      try {
        await this.logout()
        alert('Выход выполнен успешно!')
        this.newUserName = ''
      } catch (error) {
        alert('Ошибка выхода: ' + error.message)
      }
    },
    
    // Обновление имени пользователя
    async updateUserName() {
      if (!this.newUserName.trim()) {
        alert('Введите имя пользователя')
        return
      }
      
      try {
        await this.updateProfile({ name: this.newUserName })
        alert('Имя пользователя обновлено!')
      } catch (error) {
        alert('Ошибка обновления: ' + error.message)
      }
    },
    
    // Посещение планеты
    async visitPlanet(planetId) {
      try {
        await this.visitPlanet(planetId)
        alert(`Планета отмечена как посещенная!`)
      } catch (error) {
        alert('Ошибка: ' + error.message)
      }
    },
    
    // Экспорт состояния
    exportState() {
      const dataStr = JSON.stringify(this.fullState, null, 2)
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)
      
      const exportFileDefaultName = `vuex-state-${new Date().toISOString().split('T')[0]}.json`
      
      const linkElement = document.createElement('a')
      linkElement.setAttribute('href', dataUri)
      linkElement.setAttribute('download', exportFileDefaultName)
      linkElement.click()
      
      alert('Состояние экспортировано в JSON файл!')
    }
  }
}
</script>

<style scoped>
.vuex-demo-view {
  min-height: 80vh;
}

.card {
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.list-group-item {
  transition: background-color 0.2s;
}

.list-group-item:hover {
  background-color: #f8f9fa;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

pre {
  font-size: 0.8rem;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.badge {
  font-size: 0.7em;
}
</style>