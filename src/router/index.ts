import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/IssuesView.vue'),
    },
    {
      path: '/issues/:id',
      name: 'issue',
      component: () => import('../views/IssueView.vue'),
    },
    {
      path: '/create-issue',
      name: 'create-issue',
      component: () => import('../views/CreateIssueView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
  ],
})

export default router
