<template>
  <div style="max-width:420px;margin:40px auto;padding:20px;border:1px solid #ddd;border-radius:12px;">
    <h2>Login</h2>
    <form @submit.prevent="submit">
      <div><input v-model="email" placeholder="E-mail" style="width:100%;padding:8px;margin:6px 0" /></div>
      <div><input v-model="senha" type="password" placeholder="Senha" style="width:100%;padding:8px;margin:6px 0" /></div>
      <button style="padding:8px 14px">Entrar</button>
    </form>
    <p style="margin-top:12px">Ainda não tem conta? <router-link to="/cadastro">Cadastrar</router-link></p>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import api from '../services/api';
import { useRouter } from 'vue-router';
const router = useRouter();
const email = ref(''); const senha = ref('');
async function submit() {
  try {
    const res = await api.post('/auth/login', { email: email.value, senha: senha.value });
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('role', res.data.user.role);
    const role = res.data.user.role;
    router.push(role === 'admin' || role === 'secretario' ? '/admin' : '/agendamento');
  } catch (err) { alert(err.response?.data?.error || 'Erro no login'); }
}
</script>
