<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useUserStore } from './stores/user'
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
const userStore = useUserStore()
const router = useRouter()
const { user } = storeToRefs(userStore)
function logout() {
  userStore.logout().then(() => router.push({ name: 'login' }))
}
onMounted(() => {
  if (userStore.token) {
    userStore.getUserInfo()
  }
})
</script>

<template>
  <div class="navbar bg-base-100 shadow-sm">
    <div class="flex-1">
      <a class="btn btn-ghost text-xl" href="/">
        <span v-if="user?.name">{{ user.name }}</span>
        <span v-else>AddrIssues</span>
      </a>
    </div>
    <div class="flex-none">
      <ul class="menu menu-horizontal px-1">
        <li class="bg-green-200 rounded">
          <RouterLink to="/create-issue">Add issue</RouterLink>
        </li>
        <li><RouterLink to="/">Issues</RouterLink></li>
        <li><a href="" @click.prevent="logout" v-if="userStore.token">Logout</a></li>
      </ul>
    </div>
  </div>
  <main class="px-4 py-6">
    <RouterView />
  </main>
  <footer class="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
    <aside>
      <p>Address issue tracker</p>
    </aside>
  </footer>
</template>
