<template>
  <div class="dashboard-settings">
    <h4>⚙️ Настройки приложения</h4>
    <p>Настройте параметры вашего космического исследователя.</p>
    
    <div class="row mt-4">
      <div class="col-md-6">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Настройки маршрутизации</h5>
            
            <div class="mb-3">
              <label class="form-label">Режим истории маршрутизации:</label>
              <select v-model="historyMode" class="form-select">
                <option value="history">HTML5 History Mode</option>
                <option value="hash">Hash Mode</option>
              </select>
              <div class="form-text">
                Текущий режим: {{ currentHistoryMode }}
              </div>
            </div>
            
            <div class="mb-3 form-check">
              <input 
                v-model="lazyLoading" 
                type="checkbox" 
                class="form-check-input" 
                id="lazyLoading"
              >
              <label class="form-check-label" for="lazyLoading">
                Включить отложенную загрузку маршрутов
              </label>
            </div>
            
            <div class="mb-3">
              <label class="form-label">Тип анимации переходов:</label>
              <div>
                <div class="form-check form-check-inline">
                  <input 
                    v-model="animationType" 
                    type="radio" 
                    class="form-check-input" 
                    id="fade" 
                    value="fade"
                  >
                  <label class="form-check-label" for="fade">Fade</label>
                </div>
                <div class="form-check form-check-inline">
                  <input 
                    v-model="animationType" 
                    type="radio" 
                    class="form-check-input" 
                    id="slide" 
                    value="slide"
                  >
                  <label class="form-check-label" for="slide">Slide</label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="col-md-6">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Информация о маршрутах</h5>
            
            <div class="mb-3">
              <label class="form-label">Всего маршрутов:</label>
              <div class="alert alert-info">
                {{ routesCount }} активных маршрутов
              </div>
            </div>
            
            <div class="mb-3">
              <label class="form-label">Текущий путь:</label>
              <input 
                type="text" 
                class="form-control" 
                :value="$route.fullPath" 
                readonly
              >
            </div>
            
            <div class="mb-3">
              <label class="form-label">Дочерние маршруты:</label>
              <ul class="list-group">
                <li 
                  v-for="child in childRoutes" 
                  :key="child.path"
                  class="list-group-item d-flex justify-content-between align-items-center"
                >
                  {{ child.name }}
                  <span class="badge bg-primary rounded-pill">{{ child.path }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="mt-4">
      <button @click="saveSettings" class="btn btn-primary me-2">
        Сохранить настройки
      </button>
      <button @click="resetSettings" class="btn btn-outline-secondary">
        Сбросить настройки
      </button>
      <router-link 
        :to="{ name: 'dashboard-stats' }" 
        class="btn btn-outline-success float-end"
      >
        Перейти к статистике →
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DashboardSettings',
  data() {
    return {
      historyMode: 'history',
      lazyLoading: true,
      animationType: 'fade',
      childRoutes: [
        { name: 'Обзор', path: '/dashboard' },
        { name: 'Статистика', path: '/dashboard/stats' },
        { name: 'Настройки', path: '/dashboard/settings' }
      ]
    }
  },
  computed: {
    currentHistoryMode() {
      return window.history ? 'HTML5 History' : 'Hash'
    },
    routesCount() {
      return this.$router.getRoutes().length
    }
  },
  methods: {
    saveSettings() {
      alert('Настройки успешно сохранены!')
      // В реальном приложении здесь был бы API вызов
      localStorage.setItem('routerSettings', JSON.stringify({
        historyMode: this.historyMode,
        lazyLoading: this.lazyLoading,
        animationType: this.animationType
      }))
    },
    resetSettings() {
      this.historyMode = 'history'
      this.lazyLoading = true
      this.animationType = 'fade'
      alert('Настройки сброшены к значениям по умолчанию!')
    }
  },
  mounted() {
    // Загружаем сохраненные настройки
    const savedSettings = localStorage.getItem('routerSettings')
    if (savedSettings) {
      const settings = JSON.parse(savedSettings)
      this.historyMode = settings.historyMode || 'history'
      this.lazyLoading = settings.lazyLoading !== false
      this.animationType = settings.animationType || 'fade'
    }
  }
}
</script>