<template>
  <div class="dashboard-stats">
    <h4>📊 Статистика исследований</h4>
    <p>Здесь представлена статистика по исследованию планет.</p>
    
    <div class="table-responsive mt-4">
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Планета</th>
            <th>Посещений</th>
            <th>Время исследования</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="stat in statistics" :key="stat.id">
            <td>{{ stat.planet }}</td>
            <td>{{ stat.visits }}</td>
            <td>{{ stat.researchTime }}</td>
            <td>
              <span :class="['badge', stat.statusClass]">
                {{ stat.status }}
              </span>
            </td>
            <td>
              <router-link 
                :to="`/planets/${stat.id}`" 
                class="btn btn-sm btn-outline-primary"
              >
                Перейти
              </router-link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <div class="row mt-4">
      <div class="col-md-6">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Последние активности</h5>
            <ul class="list-group list-group-flush">
              <li 
                v-for="activity in recentActivities" 
                :key="activity.id"
                class="list-group-item"
              >
                <small class="text-muted">{{ activity.time }}</small><br>
                {{ activity.text }}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Навигация по статистике</h5>
            <div class="list-group">
              <router-link 
                :to="{ name: 'dashboard-main' }" 
                class="list-group-item list-group-item-action"
              >
                ← Вернуться к обзору
              </router-link>
              <button @click="exportStats" class="list-group-item list-group-item-action">
                📥 Экспортировать статистику
              </button>
              <button @click="refreshStats" class="list-group-item list-group-item-action">
                🔄 Обновить данные
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DashboardStats',
  data() {
    return {
      statistics: [
        { id: 'mercury', planet: 'Меркурий', visits: 15, researchTime: '2 года', status: 'Завершено', statusClass: 'bg-success' },
        { id: 'venus', planet: 'Венера', visits: 8, researchTime: '1 год', status: 'В процессе', statusClass: 'bg-warning' },
        { id: 'earth', planet: 'Земля', visits: '∞', researchTime: 'Постоянно', status: 'Активно', statusClass: 'bg-primary' },
        { id: 'mars', planet: 'Марс', visits: 22, researchTime: '5 лет', status: 'Завершено', statusClass: 'bg-success' },
        { id: 'jupiter', planet: 'Юпитер', visits: 5, researchTime: '6 месяцев', status: 'Планируется', statusClass: 'bg-info' }
      ],
      recentActivities: [
        { id: 1, time: '10:30', text: 'Завершено исследование атмосферы Марса' },
        { id: 2, time: '09:15', text: 'Добавлены новые данные о кольцах Сатурна' },
        { id: 3, time: 'Вчера', text: 'Запущена новая миссия к Венере' },
        { id: 4, time: '2 дня назад', text: 'Обновлена карта поверхности Меркурия' }
      ]
    }
  },
  methods: {
    exportStats() {
      alert('Статистика экспортирована в CSV файл!')
    },
    refreshStats() {
      alert('Статистика обновлена!')
    }
  }
}
</script>

<style scoped>
.table th {
  background-color: #f8f9fa;
}

.badge {
  font-size: 0.8em;
}
</style>