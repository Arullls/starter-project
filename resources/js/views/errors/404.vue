<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-6 transition-colors duration-300 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]">
    
    <div class="text-center relative">
      <h1 class="text-[10rem] md:text-[12rem] font-black text-blue-600/20 dark:text-blue-500/10 tracking-tighter absolute -top-32 left-1/2 -translate-x-1/2 select-none">
        404
      </h1>

      <div class="relative z-10">
        <div class="inline-block bg-blue-600 text-white px-3 py-1 text-xs font-black rounded-full uppercase tracking-widest mb-6 shadow-lg shadow-blue-500/30">
          Page Not Found
        </div>

        <h2 class="text-3xl md:text-5xl font-black text-slate-800 dark:text-white mb-4 tracking-tight uppercase italic">
          NYASAR <span class="text-blue-600">BRE?</span>
        </h2>
        
        <p class="text-slate-500 dark:text-slate-400 mb-10 max-w-md mx-auto font-medium">
          Kayaknya lo nyasar atau link yang lo tuju udah pindah ke lain hati. 
          Mending balik ke jalan yang benar sebelum tersesat lebih jauh.
        </p>
        
        <div class="flex flex-col md:flex-row gap-4 justify-center items-center">
          <router-link 
            :to="{ name: 'home' }" 
            class="w-full md:w-auto px-8 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-500/25 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 uppercase text-sm tracking-wider"
          >
            Balik ke Home
          </router-link>
          
          <button 
            @click="$router.go(-1)" 
            class="w-full md:w-auto px-8 py-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-black rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 uppercase text-sm tracking-wider"
          >
            Kembali
          </button>
        </div>
      </div>

      <div class="mt-16 text-slate-300 dark:text-slate-800 font-mono text-[10px] uppercase tracking-[0.5em]">
        Error Code: 0x404_NOT_FOUND
      </div>
    </div>
  </div>
</template>

<script setup>
// Gak perlu logic berat, visual is number one!
</script>