<template>
  <div class="about-view">
    <div class="row">
      <div class="col-lg-8">
        <h1 class="mb-4">О проекте VueRouter Space Explorer</h1>
        
        <div class="card mb-4">
          <div class="card-body">
            <h5 class="card-title">🎯 Цель проекта</h5>
            <p class="card-text">
              Этот проект создан для демонстрации возможностей Vue Router 4 в рамках 
              изучения курса "Vue Router 4 for Everyone". Здесь реализованы все 
              основные концепции современной маршрутизации в Vue.js приложениях.
            </p>
          </div>
        </div>

        <div class="card mb-4">
          <div class="card-body">
            <h5 class="card-title">🚀 Используемые технологии</h5>
            <ul>
              <li><strong>Vue.js 3</strong> - прогрессивный JavaScript фреймворк</li>
              <li><strong>Vue Router 4</strong> - официальная библиотека маршрутизации</li>
              <li><strong>Vite</strong> - современный инструмент сборки</li>
              <li><strong>Bootstrap 5</strong> - CSS фреймворк для стилизации</li>
            </ul>
          </div>
        </div>

        <div class="card">
          <div class="card-body">
            <h5 class="card-title">📚 Изученные концепции Vue Router</h5>
            <div class="row">
              <div class="col-md-6">
                <ul>
                  <li>Базовая настройка роутера</li>
                  <li>Динамические маршруты</li>
                  <li>Вложенные маршруты</li>
                  <li>Навигационные гарды</li>
                </ul>
              </div>
              <div class="col-md-6">
                <ul>
                  <li>Отложенная загрузка</li>
                  <li>Параметры маршрутов</li>
                  <li>Программная навигация</li>
                  <li>Анимации переходов</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card sticky-top" style="top: 20px;">
          <div class="card-body">
            <h5 class="card-title">🔒 Защищенный маршрут</h5>
            <p class="card-text">
              Эта страница защищена навигационным гардом. Попробуйте выйти из системы 
              и вернуться на эту страницу.
            </p>
            
            <div class="alert alert-info">
              <strong>Текущий статус:</strong>
              <span v-if="isAuthenticated" class="text-success"> Авторизован</span>
              <span v-else class="text-danger"> Не авторизован</span>
            </div>
            
            <div class="d-grid gap-2">
              <button 
                @click="toggleAuth" 
                :class="['btn', isAuthenticated ? 'btn-warning' : 'btn-success']"
              >
                {{ isAuthenticated ? 'Выйти из системы' : 'Войти в систему' }}
              </button>
              <router-link to="/dashboard" class="btn btn-primary">
                Перейти в панель управления
              </router-link>
            </div>
          </div>
        </div>

        <!-- История навигации -->
        <div class="card mt-4">
          <div class="card-body">
            <h5 class="card-title">🧭 История навигации</h5>
            <div v-if="navigationHistory.length > 0">
              <div 
                v-for="(item, index) in navigationHistory.slice(-5)" 
                :key="index"
                class="mb-2 p-2 border rounded"
              >
                <small class="text-muted">{{ item.timestamp }}</small><br>
                <strong>{{ item.from }}</strong> → 
                <strong>{{ item.to }}</strong>
              </div>
            </div>
            <p v-else class="text-muted">История навигации пуста</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView',
  data() {
    return {
      isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
      navigationHistory: []
    }
  },
  created() {
    this.loadNavigationHistory()
  },
  methods: {
    toggleAuth() {
      this.isAuthenticated = !this.isAuthenticated
      localStorage.setItem('isAuthenticated', this.isAuthenticated)
      
      if (!this.isAuthenticated) {
        // Если выходим, перенаправляем на главную
        this.$router.push('/')
      }
    },
    loadNavigationHistory() {
      // Загружаем историю из localStorage
      const history = localStorage.getItem('navigationHistory')
      this.navigationHistory = history ? JSON.parse(history) : []
    },
    logNavigation(to, from) {
      const navigationLog = {
        timestamp: new Date().toLocaleTimeString(),
        from: from?.name || 'начало',
        to: to?.name || 'неизвестно'
      }
      
      this.navigationHistory.push(navigationLog)
      
      // Сохраняем только последние 10 записей
      if (this.navigationHistory.length > 10) {
        this.navigationHistory = this.navigationHistory.slice(-10)
      }
      
      localStorage.setItem('navigationHistory', JSON.stringify(this.navigationHistory))
    }
  }
}
</script>

<style scoped>
.sticky-top {
  position: sticky;
  z-index: 100;
}

.alert {
  border-left: 4px solid #0dcaf0;
}
</style>