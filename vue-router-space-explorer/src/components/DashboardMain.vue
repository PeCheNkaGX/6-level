<template>
  <div class="dashboard-main">
    <h4>Добро пожаловать в панель управления!</h4>
    <p>Это главная страница вложенного маршрута.</p>
    
    <div class="row mt-4">
      <div class="col-md-4 mb-3">
        <div class="card text-white bg-success">
          <div class="card-body">
            <h5 class="card-title">Исследовано планет</h5>
            <p class="card-text display-6">8</p>
          </div>
        </div>
      </div>
      
      <div class="col-md-4 mb-3">
        <div class="card text-white bg-info">
          <div class="card-body">
            <h5 class="card-title">Активные миссии</h5>
            <p class="card-text display-6">3</p>
          </div>
        </div>
      </div>
      
      <div class="col-md-4 mb-3">
        <div class="card text-white bg-warning">
          <div class="card-body">
            <h5 class="card-title">Новых данных</h5>
            <p class="card-text display-6">42</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="mt-4">
      <h5>Быстрые действия:</h5>
      <div class="btn-group" role="group">
        <router-link to="/planets" class="btn btn-outline-primary">
          Просмотр планет
        </router-link>
        <router-link 
          :to="{ name: 'dashboard-stats' }" 
          class="btn btn-outline-success"
        >
          Статистика
        </router-link>
        <button @click="$router.push('/about')" class="btn btn-outline-info">
          О проекте
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DashboardMain'
}
</script>