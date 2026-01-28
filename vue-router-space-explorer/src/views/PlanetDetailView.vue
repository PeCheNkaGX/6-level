<template>
  <div class="planet-detail">
    <div v-if="planet" class="row">
      <div class="col-md-8">
        <div class="d-flex align-items-center mb-4">
          <button @click="goBack" class="btn btn-outline-secondary me-3">
            ← Назад
          </button>
          <h1>{{ planet.name }}</h1>
          <span class="badge bg-info ms-3">{{ planet.type }}</span>
        </div>
        
        <p class="lead">{{ planet.fullDescription }}</p>
        
        <div class="details mt-4">
          <h4>Характеристики:</h4>
          <ul class="list-group">
            <li class="list-group-item">
              <strong>Диаметр:</strong> {{ planet.diameter }}
            </li>
            <li class="list-group-item">
              <strong>Расстояние от Солнца:</strong> {{ planet.distance }}
            </li>
            <li class="list-group-item">
              <strong>Период обращения:</strong> {{ planet.orbitalPeriod }}
            </li>
            <li class="list-group-item">
              <strong>Температура:</strong> {{ planet.temperature }}
            </li>
          </ul>
        </div>
        
        <!-- Программная навигация -->
        <div class="mt-4">
          <h5>Исследовать другие планеты:</h5>
          <div class="btn-group flex-wrap" role="group">
            <button 
              v-for="p in nearbyPlanets" 
              :key="p.id"
              @click="goToPlanet(p.id)"
              class="btn btn-outline-primary m-1"
            >
              {{ p.name }}
            </button>
          </div>
        </div>
      </div>
      
      <div class="col-md-4">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Информация о маршруте</h5>
            <p><strong>Текущий путь:</strong> {{ $route.path }}</p>
            <p><strong>Параметр ID:</strong> {{ $route.params.id }}</p>
            <p><strong>Имя маршрута:</strong> {{ $route.name }}</p>
            <hr>
            <p class="text-muted small">
              Это демонстрация динамического маршрута с параметром :id.
              Данные загружаются на основе параметра URL.
            </p>
          </div>
        </div>
        
        <!-- Навигация по якорям -->
        <div class="card mt-3">
          <div class="card-body">
            <h5 class="card-title">Быстрая навигация</h5>
            <div class="list-group">
              <a href="#characteristics" class="list-group-item list-group-item-action">
                Характеристики
              </a>
              <a href="#gallery" class="list-group-item list-group-item-action">
                Галерея
              </a>
              <a href="#exploration" class="list-group-item list-group-item-action">
                Исследования
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Загрузка...</span>
      </div>
      <p class="mt-3">Загрузка информации о планете...</p>
    </div>
    
    <!-- Якорные разделы -->
    <div id="gallery" class="mt-5">
      <h3>Галерея изображений</h3>
      <p>Здесь могут быть изображения планеты {{ planet?.name }}</p>
    </div>
    
    <div id="exploration" class="mt-5">
      <h3>История исследований</h3>
      <p>Информация о миссиях к {{ planet?.name }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PlanetDetailView',
  props: ['id'], // Получаем параметр как пропс
  data() {
    return {
      planet: null,
      planetsData: {
        mercury: {
          name: 'Меркурий',
          type: 'Каменная планета',
          fullDescription: 'Меркурий — самая маленькая планета в Солнечной системе и ближайшая к Солнцу. Из-за близости к Солнцу поверхность планеты нагревается до 430°C.',
          diameter: '4,879 км',
          distance: '57.9 млн км',
          orbitalPeriod: '88 земных дней',
          temperature: '-173°C до 427°C'
        },
        earth: {
          name: 'Земля',
          type: 'Каменная планета',
          fullDescription: 'Земля — третья планета от Солнца и единственное известное небесное тело, населённое живыми организмами. Имеет уникальную атмосферу и жидкую воду на поверхности.',
          diameter: '12,742 км',
          distance: '149.6 млн км',
          orbitalPeriod: '365.25 дней',
          temperature: '-88°C до 58°C'
        },
        mars: {
          name: 'Марс',
          type: 'Каменная планета',
          fullDescription: 'Марс — четвёртая планета от Солнца, известная как "Красная планета" из-за оксида железа на её поверхности. На Марсе находятся самые большие вулканы в Солнечной системе.',
          diameter: '6,779 км',
          distance: '227.9 млн км',
          orbitalPeriod: '687 земных дней',
          temperature: '-125°C до 20°C'
        },
        jupiter: {
          name: 'Юпитер',
          type: 'Газовая планета',
          fullDescription: 'Юпитер — крупнейшая планета Солнечной системы, газовый гигант. Имеет мощное магнитное поле и более 75 спутников, включая крупные Галилеевы спутники.',
          diameter: '139,820 км',
          distance: '778.5 млн км',
          orbitalPeriod: '11.86 земных лет',
          temperature: '-108°C'
        }
      }
    }
  },
  computed: {
    nearbyPlanets() {
      const allPlanets = [
        { id: 'mercury', name: 'Меркурий' },
        { id: 'venus', name: 'Венера' },
        { id: 'earth', name: 'Земля' },
        { id: 'mars', name: 'Марс' },
        { id: 'jupiter', name: 'Юпитер' }
      ]
      return allPlanets.filter(p => p.id !== this.id)
    }
  },
  created() {
    this.loadPlanetData()
  },
  watch: {
    id() {
      this.loadPlanetData()
    }
  },
  methods: {
    loadPlanetData() {
      // Имитация загрузки данных
      setTimeout(() => {
        this.planet = this.planetsData[this.id] || {
          name: this.id.toUpperCase(),
          type: 'Неизвестный тип',
          fullDescription: 'Информация об этой планете пока недоступна.',
          diameter: 'Нет данных',
          distance: 'Нет данных',
          orbitalPeriod: 'Нет данных',
          temperature: 'Нет данных'
        }
      }, 300)
    },
    goBack() {
      this.$router.back()
    },
    goToPlanet(planetId) {
      this.$router.push({
        name: 'planet-detail',
        params: { id: planetId }
      })
    }
  }
}
</script>

<style scoped>
.planet-detail {
  min-height: 60vh;
}

.badge {
  font-size: 1rem;
  padding: 0.5em 1em;
}

.list-group-item {
  border-left: none;
  border-right: none;
}
</style>