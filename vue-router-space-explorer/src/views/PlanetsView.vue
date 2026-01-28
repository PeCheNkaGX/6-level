<template>
  <div class="planets-view">
    <h1 class="mb-4">🪐 Планеты Солнечной системы</h1>
    
    <div class="row">
      <div 
        v-for="planet in planets" 
        :key="planet.id"
        class="col-md-6 col-lg-4 mb-4"
      >
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">{{ planet.name }}</h5>
            <p class="card-text">{{ planet.description }}</p>
            <div class="d-flex justify-content-between align-items-center">
              <small class="text-muted">Тип: {{ planet.type }}</small>
              <div>
                <router-link 
                  :to="{ name: 'planet-detail', params: { id: planet.id } }" 
                  class="btn btn-sm btn-outline-primary me-1"
                >
                  Подробнее
                </router-link>
                <button 
                  @click="goToPlanet(planet.id)"
                  class="btn btn-sm btn-outline-secondary"
                >
                  Навигация
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Навигация -->
    <div class="mt-5">
      <h4>Навигация:</h4>
      <div class="btn-group" role="group">
        <button @click="$router.back()" class="btn btn-outline-secondary">
          ← Назад
        </button>
        <button @click="$router.forward()" class="btn btn-outline-secondary">
          Вперёд →
        </button>
        <router-link to="/" class="btn btn-outline-secondary">
          На главную
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PlanetsView',
  data() {
    return {
      planets: [
        {
          id: 'mercury',
          name: 'Меркурий',
          type: 'Каменная планета',
          description: 'Самая маленькая и ближайшая к Солнцу планета.'
        },
        {
          id: 'venus',
          name: 'Венера',
          type: 'Каменная планета',
          description: 'Самая горячая планета с кислотными облаками.'
        },
        {
          id: 'earth',
          name: 'Земля',
          type: 'Каменная планета',
          description: 'Наш дом, единственная известная планета с жизнью.'
        },
        {
          id: 'mars',
          name: 'Марс',
          type: 'Каменная планета',
          description: 'Красная планета, возможные следы древней воды.'
        },
        {
          id: 'jupiter',
          name: 'Юпитер',
          type: 'Газовая планета',
          description: 'Самая большая планета в Солнечной системе.'
        },
        {
          id: 'saturn',
          name: 'Сатурн',
          type: 'Газовая планета',
          description: 'Известна своими красивыми кольцами.'
        },
        {
          id: 'uranus',
          name: 'Уран',
          type: 'Ледяной гигант',
          description: 'Планета, которая вращается "на боку".'
        },
        {
          id: 'neptune',
          name: 'Нептун',
          type: 'Ледяной гигант',
          description: 'Самая ветреная планета с сильнейшими бурями.'
        }
      ]
    }
  },
  methods: {
    goToPlanet(planetId) {
      // Программная навигация
      this.$router.push({
        name: 'planet-detail',
        params: { id: planetId }
      })
    }
  }
}
</script>