<script setup>
import { ref } from 'vue';

// State dummy buat profile & notifikasi
const isProfileOpen = ref(false);
const notificationsCount = ref(3);

// Mocking user data (sesuaikan sama Sidebar)
const user = {
    name: "Admin Bre",
    role: "Developer"
};

const toggleProfile = () => {
    isProfileOpen.value = !isProfileOpen.value;
};
</script>

<template>
    <header class="h-16 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between sticky top-0 z-40 transition-colors duration-300">
        
        <div class="flex items-center gap-4">
            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
            </button>
            
            <div class="hidden sm:flex items-center gap-2 text-sm font-medium">
                <span class="text-slate-400 uppercase tracking-wider text-[10px]">Pages</span>
                <span class="text-slate-300 dark:text-slate-700">/</span>
                <span class="text-slate-700 dark:text-slate-200 capitalize">Dashboard</span>
            </div>
        </div>

        <div class="flex items-center gap-2 sm:gap-4">
            
            <button class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 relative group transition-all">
                <svg class="w-5 h-5 group-hover:rotate-12 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span v-if="notificationsCount > 0" class="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-950"></span>
            </button>

            <div class="h-6 w-[1px] bg-slate-200 dark:border-slate-800 mx-1"></div>

            <div class="relative">
                <button 
                    @click="toggleProfile"
                    class="flex items-center gap-3 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-all outline-none"
                >
                    <div class="hidden sm:block text-right">
                        <p class="text-xs font-bold text-slate-700 dark:text-white leading-tight">{{ user.name }}</p>
                        <p class="text-[10px] text-blue-600 dark:text-blue-400 font-medium uppercase tracking-tighter">{{ user.role }}</p>
                    </div>
                    <img 
                        src="https://ui-avatars.com/api/?name=Admin+Bre&background=2563EB&color=fff" 
                        class="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 object-cover shadow-sm"
                        alt="Avatar"
                    >
                </button>

                <transition 
                    enter-active-class="transition ease-out duration-100" 
                    enter-from-class="transform opacity-0 scale-95" 
                    enter-to-class="transform opacity-100 scale-100" 
                    leave-active-class="transition ease-in duration-75" 
                    leave-from-class="transform opacity-100 scale-100" 
                    leave-to-class="transform opacity-0 scale-95"
                >
                    <div v-if="isProfileOpen" class="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-2 z-50">
                        <a href="#" class="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600">Profile Settings</a>
                        <a href="#" class="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600">Account Security</a>
                        <div class="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                        <a href="#" class="block px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium">Sign Out</a>
                    </div>
                </transition>
            </div>
        </div>
    </header>
</template>