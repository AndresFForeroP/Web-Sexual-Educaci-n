import { createRouter, createWebHashHistory } from 'vue-router'
import { areAllWorldsCompleted, isWorldUnlocked } from '../data/progress'
import FinalView from '../views/FinalView.vue'
import HomeView from '../views/HomeView.vue'
import WorldView from '../views/WorldView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/mundo/:id([1-6])',
      name: 'world',
      component: WorldView,
      props: true,
    },
    {
      path: '/final',
      name: 'final',
      component: FinalView,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to) => {
  if (to.name === 'world' && !isWorldUnlocked(to.params.id)) {
    return '/'
  }
  if (to.name === 'final' && !areAllWorldsCompleted()) {
    return '/'
  }
})

export default router
