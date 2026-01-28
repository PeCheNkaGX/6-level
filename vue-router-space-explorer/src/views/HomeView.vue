<template>
  <div class="home">
    <!-- Герой секция -->
    <div class="hero-section text-center py-5 mb-5">
      <h1 class="display-4">🚀 Vue Router + Vuex Space Explorer</h1>
      <p class="lead">Демонстрация Vue Router 4 и Vuex 4 в одном проекте!</p>
      <div class="mt-4">
        <router-link to="/planets" class="btn btn-primary btn-lg me-2">
          Исследовать планеты
        </router-link>
        <router-link to="/vuex-demo" class="btn btn-success btn-lg me-2">
          Vuex Демо
        </router-link>
        <button @click="goToRandomPlanet" class="btn btn-outline-primary btn-lg">
          Случайная планета
        </button>
      </div>
    </div>

    <!-- Статистика из Vuex -->
    <div class="row mb-5">
      <div class="col-12">
        <div class="card">
          <div class="card-header bg-info text-white">
            <h5 class="mb-0">📊 Статистика приложения (из Vuex Store)</h5>
          </div>
          <div class="card-body">
            <div class="row text-center">
              <div class="col-md-3 mb-3" v-if="globalStats">
                <div class="card bg-light h-100">
                  <div class="card-body">
                    <h3 class="text-primary">{{ globalStats.totalFavorites }}</h3>
                    <small class="text-muted">Избранных планет</small>
                  </div>
                </div>
              </div>
              <div class="col-md-3 mb-3" v-if="globalStats">
                <div class="card bg-light h-100">
                  <div class="card-body">
                    <h3 class="text-primary">{{ globalStats.totalVisits }}</h3>
                    <small class="text-muted">Посещений маршрутов</small>
                  </div>
                </div>
              </div>
              <div class="col-md-3 mb-3" v-if="userInfo">
                <div class="card bg-light h-100">
                  <div class="card-body">
                    <h3 class="text-primary">{{ userInfo.isAuthenticated ? '✅' : '❌' }}</h3>
                    <small class="text-muted">Статус авторизации</small>
                  </div>
                </div>
              </div>
              <div class="col-md-3 mb-3" v-if="totalStats">
                <div class="card bg-light h-100">
                  <div class="card-body">
                    <h3 class="text-primary">{{ totalStats.visitedCount }}/{{ totalStats.totalPlanets }}</h3>
                    <small class="text-muted">Планет посещено</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Карточки с фичами -->
    <div class="row">
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body text-center">
            <h5 class="card-title">🌍 Динамические маршруты</h5>
            <p class="card-text">Каждая планета имеет свою уникальную страницу с параметрами URL.</p>
            <router-link to="/planets/earth" class="btn btn-outline-success mb-2">
              Пример: Планета Земля
            </router-link>
            <div class="mt-3">
              <small class="text-muted">Параметры: <code>/planets/:id</code></small>
            </div>
          </div>
        </div>
      </div>
      
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body text-center">
            <h5 class="card-title">🛡 Навигационные гарды</h5>
            <p class="card-text">Некоторые маршруты защищены и требуют авторизации через Vuex.</p>
            <router-link to="/dashboard" class="btn btn-outline-warning mb-2">
              Панель управления
            </router-link>
            <div class="mt-3">
              <small class="text-muted">Проверка: <code>beforeEach</code></small>
            </div>
          </div>
        </div>
      </div>
      
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body text-center">
            <h5 class="card-title">🌀 Вложенные маршруты</h5>
            <p class="card-text">Панель управления содержит вложенные представления для навигации.</p>
            <router-link to="/dashboard/stats" class="btn btn-outline-info mb-2">
              Статистика
            </router-link>
            <div class="mt-3">
              <small class="text-muted">Структура: <code>/dashboard/*</code></small>
            </div>
          </div>
        </div>
      </div>

      <!-- НОВАЯ КАРТОЧКА: Vuex -->
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body text-center">
            <h5 class="card-title">🔄 Управление состоянием (Vuex)</h5>
            <p class="card-text">Централизованное хранилище состояния с модулями и persistence.</p>
            <router-link to="/vuex-demo" class="btn btn-outline-primary mb-2">
              Vuex Демо
            </router-link>
            <div class="mt-3">
              <small class="text-muted">Модули: planets, user, navigation, settings</small>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body text-center">
            <h5 class="card-title">⚡ Отложенная загрузка</h5>
            <p class="card-text">Компоненты загружаются динамически для оптимизации производительности.</p>
            <router-link to="/about" class="btn btn-outline-secondary mb-2">
              О проекте
            </router-link>
            <div class="mt-3">
              <small class="text-muted">Использование: <code>() => import()</code></small>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <div class="card-body text-center">
            <h5 class="card-title">🎨 Анимации переходов</h5>
            <p class="card-text">Плавные переходы между страницами с настраиваемыми эффектами.</p>
            <button @click="testTransition" class="btn btn-outline-dark mb-2">
              Тест анимации
            </button>
            <div class="mt-3">
              <small class="text-muted">Компонент: <code>&lt;Transition&gt;</code></small>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Быстрые действия -->
    <div class="row mt-5">
      <div class="col-12">
        <div class="card">
          <div class="card-header bg-dark text-white">
            <h5 class="mb-0">⚡ Быстрые действия</h5>
          </div>
          <div class="card-body">
            <div class="d-flex flex-wrap gap-2">
              <button @click="toggleTheme" class="btn btn-outline-dark">
                {{ currentTheme === 'dark' ? '☀️ Светлая тема' : '🌙 Тёмная тема' }}
              </button>
              <button @click="toggleAuth" class="btn btn-outline-primary">
                {{ userInfo.isAuthenticated ? '👤 Выйти' : '👤 Войти' }}
              </button>
              <button @click="addRandomFavorite" class="btn btn-outline-warning">
                ★ Добавить случайную в избранное
              </button>
              <button @click="visitAllPlanets" class="btn btn-outline-success">
                ✓ Отметить все как посещенные
              </button>
              <button @click="clearHistory" class="btn btn-outline-danger">
                🗑 Очистить историю
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Список реализованных функций -->
    <div class="mt-5">
      <h3 class="mb-4">📚 Реализованные функции</h3>
      <div class="row">
        <div class="col-md-6">
          <div class="card mb-4">
            <div class="card-header bg-success text-white">
              <h6 class="mb-0">✅ Vue Router 4</h6>
            </div>
            <div class="card-body">
              <ul class="mb-0">
                <li>Базовая настройка и конфигурация</li>
                <li>Динамические маршруты с параметрами</li>
                <li>Вложенные маршруты (Nested Routes)</li>
                <li>Навигационные гарды (guards)</li>
                <li>Отложенная загрузка компонентов</li>
                <li>Параметры как пропсы (props)</li>
                <li>Программная навигация</li>
                <li>Плавные переходы (transitions)</li>
                <li>Обработка 404 ошибок</li>
                <li>Управление прокруткой</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card mb-4">
            <div class="card-header bg-primary text-white">
              <h6 class="mb-0">✅ Vuex 4</h6>
            </div>
            <div class="card-body">
              <ul class="mb-0">
                <li>Централизованное хранилище состояния</li>
                <li>Модульная структура (4 модуля)</li>
                <li>Геттеры для вычисляемых данных</li>
                <li>Мутации для синхронных изменений</li>
                <li>Экшены для асинхронных операций</li>
                <li>Сохранение в localStorage</li>
                <li>Интеграция с Vue Router</li>
                <li>DevTools поддержка</li>
                <li>Строгая типизация</li>
                <li>Глобальные и локальные состояния</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Информация о проекте -->
    <div class="alert alert-info mt-4">
      <h5>💡 Как использовать этот проект:</h5>
      <ol class="mb-0">
        <li>Используйте навигационное меню для перехода между страницами</li>
        <li>Посетите <strong>Vuex Демо</strong> для тестирования управления состоянием</li>
        <li>Проверьте защищенные маршруты через Панель управления</li>
        <li>Используйте DevTools для отладки Vuex состояния</li>
        <li>Все настройки сохраняются в localStorage</li>
      </ol>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'HomeView',
  
  computed: {
    ...mapGetters({
      globalStats: 'globalStats',
      userInfo: 'user/userInfo',
      currentTheme: 'settings/currentTheme',
      totalStats: 'planets/totalStats',
      allPlanets: 'planets/allPlanets'
    })
  },
  
  methods: {
    ...mapActions({
      toggleTheme: 'settings/toggleTheme',
      login: 'user/login',
      logout: 'user/logout',
      toggleFavorite: 'planets/toggleFavorite',
      visitPlanet: 'planets/visitPlanet',
      clearHistory: 'navigation/clearHistory'
    }),
    
    goToRandomPlanet() {
      const planets = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']
      const randomPlanet = planets[Math.floor(Math.random() * planets.length)]
      this.$router.push(`/planets/${randomPlanet}`)
    },
    
    async toggleAuth() {
      if (this.userInfo.isAuthenticated) {
        await this.logout()
        alert('Вы вышли из системы')
      } else {
        try {
          await this.login({
            username: 'SpaceExplorer',
            password: 'vuex123'
          })
          alert('Вход выполнен успешно!')
        } catch (error) {
          alert('Ошибка входа: ' + error.message)
        }
      }
    },
    
    async addRandomFavorite() {
      if (!this.allPlanets || this.allPlanets.length === 0) {
        alert('Нет доступных планет')
        return
      }
      
      const availablePlanets = this.allPlanets.filter(planet => {
        return !this.$store.getters['planets/isPlanetFavorite'](planet.id)
      })
      
      if (availablePlanets.length === 0) {
        alert('Все планеты уже в избранном!')
        return
      }
      
      const randomPlanet = availablePlanets[Math.floor(Math.random() * availablePlanets.length)]
      await this.toggleFavorite(randomPlanet.id)
      alert(`Планета "${randomPlanet.name}" добавлена в избранное!`)
    },
    
    async visitAllPlanets() {
      if (!this.allPlanets || this.allPlanets.length === 0) {
        alert('Нет доступных планет')
        return
      }
      
      for (const planet of this.allPlanets) {
        if (!planet.visited) {
          await this.visitPlanet(planet.id)
        }
      }
      
      alert('Все планеты отмечены как посещенные!')
    },
    
    testTransition() {
      this.$router.push('/planets')
      setTimeout(() => {
        this.$router.push('/')
      }, 1000)
    },
    
    async clearHistory() {
      await this.clearHistory()
      alert('История навигации очищена!')
    }
  },
  
  created() {
    // Загружаем начальные данные
    this.$store.dispatch('planets/loadFavorites')
    this.$store.dispatch('settings/loadSettings')
    this.$store.dispatch('user/loadPreferences')
  }
}
</script>

<style scoped>
.home {
  padding-bottom: 2rem;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  color: white;
  margin-top: 1rem;
}

.card {
  transition: transform 0.3s, box-shadow 0.3s;
  border: none;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

.card-header {
  border-bottom: none;
}

.btn {
  transition: all 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
}

code {
  background-color: #f8f9fa;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}

ul {
  padding-left: 1.2rem;
}

li {
  margin-bottom: 0.3rem;
}

.alert {
  border: none;
  border-left: 4px solid #17a2b8;
}

/* Адаптивность */
@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 2.5rem;
  }
  
  .btn-lg {
    width: 100%;
    margin-bottom: 0.5rem;
    margin-right: 0 !important;
  }
  
  .d-flex.flex-wrap {
    justify-content: center;
  }
  
  .d-flex.flex-wrap .btn {
    margin-bottom: 0.5rem;
    flex: 1 0 auto;
    max-width: 48%;
  }
}
</style>