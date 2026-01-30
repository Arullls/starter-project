<script setup>
import { computed, ref } from "vue";
import { useTheme } from '@/composables/useTheme';

const { isDark, toggleTheme } = useTheme() // <--- Ambil logic-nya

// Dummy State (Biar gak error pas data backend belum ada)
const user = ref({
    name: "Admin Bre",
    role: "Developer",
    avatar: null
});

// Mocking theme store logic


// Logic buat nama store (Dummy)
const styledStoreName = computed(() => {
    return { main: "STARTER", highlight: "PROJECT" };
});

// Dummy check role
const hasRole = (roles) => roles.includes('developer');

const handleLogout = () => {
    alert("Logout diklik! Nanti sambungin ke API lo bre.");
};

</script>

<template>
    <aside
        class="w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col p-6 h-screen sticky top-0 transition-colors duration-300 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]"
    >
        <div class="mb-10 flex items-center justify-center gap-3 px-2">
            <div class="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-500/30">
                S
            </div>
            <div class="flex flex-col">
                <h1 class="text-2xl font-black italic text-slate-900 dark:text-white leading-none tracking-wider uppercase truncate max-w-[140px]">
                    {{ styledStoreName.main }}
                    <span class="text-blue-600 dark:text-blue-500">{{ styledStoreName.highlight }}</span>
                </h1>
                <span class="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.3em] leading-tight ml-0.5 mt-1">
                    Control Panel
                </span>
            </div>
        </div>

        <div class="flex items-center gap-3 mb-8 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
            <img
                :src="user.avatar || 'https://ui-avatars.com/api/?name=Admin+Bre&background=2563EB&color=fff'"
                class="w-10 h-10 rounded-full border border-slate-300 dark:border-slate-700 object-cover"
            />
            <div class="overflow-hidden">
                <h4 class="text-sm font-bold text-slate-700 dark:text-white truncate">
                    {{ user.name }}
                </h4>
                <div class="flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span class="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
                        {{ user.role }}
                    </span>
                </div>
            </div>
        </div>

        <nav class="space-y-1 flex-1 overflow-y-auto custom-scrollbar pr-1">
            <div class="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2 px-2">
                Main Menu
            </div>

            <router-link
                to="/admin/dashboard"
                class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900"
                active-class="!bg-blue-600 !text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]"
            >
                <svg class="w-5 h-5 opacity-70 group-[.router-link-active]:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m0 0l-7 7-7-7M19 10v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
                <span>Dashboard Overview</span>
            </router-link>

            <router-link
                to="/admin/users"
                class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900"
            >
                <svg class="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
                <span>User Management</span>
            </router-link>
        </nav>

        <div class="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2">
           <button
        @click="toggleTheme" 
        class="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm group text-slate-500 hover:text-blue-600 dark:hover:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-900"
    >
        <svg v-if="isDark" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
        </svg>
        <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
        </svg>
        <span>{{ isDark ? 'Light Mode' : 'Dark Mode' }}</span>
    </button>

            <button
                @click="handleLogout"
                class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-white hover:bg-red-600 transition-all duration-200 font-medium text-sm group"
            >
                <svg class="w-5 h-5 opacity-70 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                <span>Logout</span>
            </button>
        </div>
    </aside>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #94a3b8; border-radius: 2px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; }
</style>