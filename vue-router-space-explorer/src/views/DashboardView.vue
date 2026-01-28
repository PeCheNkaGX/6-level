<template>
  <div class="dashboard-view">
    <div class="row">
      <div class="col-md-3">
        <!-- Боковая панель навигации -->
        <div class="card">
          <div class="card-header bg-primary text-white">
            <h5 class="mb-0">Панель управления</h5>
          </div>
          <div class="list-group list-group-flush">
            <router-link 
              :to="{ name: 'dashboard-main' }"
              class="list-group-item list-group-item-action"
              :class="{ active: $route.name === 'dashboard-main' }"
            >
              📊 Обзор
            </router-link>
            <router-link 
              :to="{ name: 'dashboard-stats' }"
              class="list-group-item list-group-item-action"
              :class="{ active: $route.name === 'dashboard-stats' }"
            >
              📈 Статистика
            </router-link>
            <router-link 
              :to="{ name: 'dashboard-settings' }"
              class="list-group-item list-group-item-action"
              :class="{ active: $route.name === 'dashboard-settings' }"
            >
              ⚙️ Настройки
            </router-link>
            <router-link 
              to="/planets"
              class="list-group-item list-group-item-action"
            >
              🪐 Планеты
            </router-link>
          </div>
        </div>

        <!-- Информация о вложенных маршрутах -->
        <div class="card mt-3">
          <div class="card-body">
            <h6 class="card-title">Информация о маршруте</h6>
            <p class="small mb-1"><strong>Родитель:</strong> {{ $route.matched[0].path }}</p>
            <p class="small mb-1"><strong>Дочерний:</strong> {{ $route.path }}</p>
            <p class="small mb-0"><strong>Имя:</strong> {{ $route.name }}</p>
          </div>
        </div>
      </div>

      <div class="col-md-9">
        <!-- Контейнер для вложенных маршрутов -->
        <div class="card">
          <div class="card-header">
            <h5 class="mb-0">{{ pageTitle }}</h5>
          </div>
          <div class="card-body">
            <!-- Здесь отображаются вложенные компоненты -->
            <router-view />
          </div>
        </div>

        <!-- Навигационные кнопки -->
        <div class="mt-3 d-flex justify-content-between">
          <button @click="goBack" class="btn btn-outline-secondary">
            ← Назад
          </button>
          <div>
            <button @click="refreshData" class="btn btn-outline-primary me-2">
              Обновить данные
            </button>
            <router-link to="/" class="btn btn-primary">
              На главную
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DashboardView',
  computed: {
    pageTitle() {
      switch (this.$route.name) {
        case 'dashboard-main': return 'Обзор системы'
        case 'dashboard-stats': return 'Статистика исследований'
        case 'dashboard-settings': return 'Настройки приложения'
        default: return 'Панель управления'
      }
    }
  },
  methods: {
    goBack() {
      this.$router.back()
    },
    refreshData() {
      alert('Данные обновлены!')
    }
  },
  beforeRouteEnter(to, from, next) {
    // Навигационный гард
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
    
    if (!isAuthenticated) {
      alert('Для доступа к панели управления необходимо авторизоваться!')
      next('/')
    } else {
      next()
    }
  }
}
</script>

<style scoped>
.list-group-item.active {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.list-group-item-action:hover {
  background-color: #f8f9fa;
}
</style>