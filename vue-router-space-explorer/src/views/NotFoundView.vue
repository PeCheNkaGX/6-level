<template>
  <div class="not-found-view text-center py-5">
    <div class="container">
      <h1 class="display-1">404</h1>
      <h2 class="mb-4">🚀 Страница потерялась в космосе!</h2>
      
      <p class="lead mb-5">
        Похоже, страница, которую вы ищете, не существует или была перемещена.
      </p>
      
      <div class="row justify-content-center">
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Возможные причины:</h5>
              <ul class="text-start">
                <li>Опечатка в URL адресе</li>
                <li>Страница была удалена или перемещена</li>
                <li>У вас нет доступа к этой странице</li>
                <li>Маршрут не был определен в роутере</li>
              </ul>
              
              <div class="mt-4">
                <h6>Попробуйте следующие действия:</h6>
                <div class="d-grid gap-2">
                  <button @click="goBack" class="btn btn-primary">
                    ← Вернуться назад
                  </button>
                  <router-link to="/" class="btn btn-success">
                    🏠 На главную страницу
                  </router-link>
                  <router-link to="/planets" class="btn btn-outline-primary">
                    🪐 Исследовать планеты
                  </router-link>
                </div>
              </div>
            </div>
          </div>
          
          <div class="mt-4">
            <p class="text-muted">
              <small>
                Текущий путь: <code>{{ $route.path }}</code><br>
                Если вы считаете, что это ошибка, сообщите об этом.
              </small>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFoundView',
  methods: {
    goBack() {
      if (window.history.length > 1) {
        this.$router.back()
      } else {
        this.$router.push('/')
      }
    }
  }
}
</script>

<style scoped>
.not-found-view {
  min-height: 70vh;
  display: flex;
  align-items: center;
}

.display-1 {
  font-size: 8rem;
  color: #dc3545;
  font-weight: bold;
}

.card {
  border: 2px dashed #dee2e6;
}

ul {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}
</style>