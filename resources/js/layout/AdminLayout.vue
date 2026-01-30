<template>
  <div class="flex min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
    
    <Sidebar />

    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <Navbar />

      <main class="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 custom-scrollbar">
        <div class="container mx-auto">
          <router-view v-slot="{ Component }">
            <transition name="page-fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
          
          </div>
      </main>

      <BottomNav />

      <footer class="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 p-4 text-center transition-colors duration-300">
        <p class="text-sm text-slate-500 dark:text-slate-400 font-medium">
          &copy; 2026 <span class="text-blue-600 font-bold uppercase tracking-tight">StarterProject</span> - Built with deepcode
        </p>
      </footer>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '@/components/admin/Sidebar.vue';
import Navbar from '@/components/admin/Navbar.vue';
import BottomNav from '@/components/admin/BottomNav.vue';
</script>

<style scoped>
/* Transisi Page Fade + Slide Up dikit biar elegan */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: all 0.3s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Scrollbar lo tetep aman di bawah sini */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
.dark .custom-scrollbar::-webkit-scrollbar-thumb {
  background: #334155;
}
</style>