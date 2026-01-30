<template>
  <div class="space-y-6 pb-10">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight uppercase">
          Dashboard <span class="text-blue-600">Overview</span>
        </h1>
        <p class="text-sm text-slate-500 dark:text-slate-400 font-medium">
          Welcome back, Bre! Monitor semua aktivitas project lo di sini.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm">
          Export Data
        </button>
        <button class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-500/25">
          + New Task
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-20 h-20 bg-blue-500/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
        <div class="flex items-center gap-4 text-center">
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mx-auto">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </div>
          <div class="flex-1">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Users</p>
            <h3 class="text-2xl font-black text-slate-800 dark:text-white mt-1">1,250</h3>
          </div>
        </div>
      </div>
      </div>

    <div class="bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 min-h-[400px] relative overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]">
      <div class="relative z-10">
        <h4 class="text-lg font-bold text-slate-800 dark:text-white">Activity Graph</h4>
        <p class="text-sm text-slate-500 mb-6 font-medium">Data transaksi terakhir project lo.</p>
        <div class="w-full h-64 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-center">
          <span class="text-slate-400 font-bold uppercase tracking-widest text-sm opacity-50">Chart Visualization Goes Here</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Gak perlu import AdminLayout di sini bre!
</script>