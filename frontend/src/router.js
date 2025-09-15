import { createRouter, createWebHistory } from 'vue-router';
import Login from './components/Login.vue';
import Cadastro from './components/Cadastro.vue';
import AgendamentoForm from './components/AgendamentoForm.vue';
import AdminPanel from './components/AdminPanel.vue';

const routes = [
  { path: '/', component: Login },
  { path: '/cadastro', component: Cadastro },
  { path: '/agendamento', component: AgendamentoForm, meta: { requiresAuth: true } },
  { path: '/admin', component: AdminPanel, meta: { requiresAuth: true, requiresRole: ['secretario','admin'] } },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (to.meta.requiresAuth && !token) {
    return next('/');
  }

  if (to.meta.requiresRole) {
    const allowed = Array.isArray(to.meta.requiresRole) ? to.meta.requiresRole : [to.meta.requiresRole];
    if (!allowed.includes(role)) {
      return next('/'); // bloqueia e volta para login
    }
  }

  next();
});

export default router;
