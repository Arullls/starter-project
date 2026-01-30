<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 relative overflow-hidden transition-colors duration-300">
    <div class="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-50"></div>

    <div class="w-full max-w-md relative z-10">
      <div class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-8 md:p-10 shadow-2xl shadow-blue-500/10 transition-all">
        
        <div class="text-center mb-10">
          <div class="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-blue-500/40 mx-auto mb-6">
            S
          </div>
          <h1 class="text-2xl font-black text-slate-800 dark:text-white italic tracking-tight uppercase">
            STARTER<span class="text-blue-600 font-black">PROJECT</span>
          </h1>
          <p class="text-sm text-slate-500 dark:text-slate-400 font-medium mt-2">
            Login dulu bre buat lanjut ngoding!
          </p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-2 ml-1">Alamat Email</label>
            <input 
              v-model="form.email"
              type="email" 
              placeholder="nama@deepcode.test"
              class="w-full px-5 py-4 bg-slate-100/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all dark:text-white font-medium"
              required
            >
          </div>

          <div>
            <div class="flex justify-between items-center mb-2 ml-1">
              <label class="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Password</label>
              <a href="#" class="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Lupa?</a>
            </div>
            <input 
              v-model="form.password"
              type="password" 
              placeholder="••••••••"
              class="w-full px-5 py-4 bg-slate-100/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all dark:text-white font-medium"
              required
            >
          </div>

          <div class="flex items-center gap-2 px-1">
            <input type="checkbox" id="remember" class="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600">
            <label for="remember" class="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider cursor-pointer">Ingat Saya</label>
          </div>

          <button 
            type="submit" 
            class="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase text-sm shadow-xl shadow-blue-500/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
          >
            Masuk Sekarang
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
          </button>
        </form>

        <div class="mt-8 text-center border-t border-slate-100 dark:border-slate-800 pt-6">
          <p class="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
            Belum punya akun? <a href="#" class="text-blue-600 hover:underline">Daftar Bre</a>
          </p>
        </div>
      </div>
      
      <p class="mt-8 text-center text-[10px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.4em]">
        © 2026 DEEPCODE STARTER KIT
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const form = ref({
    email: '',
    password: ''
});

const handleLogin = () => {
    // Simulasi Login bre
    console.log('Login data:', form.value);
    // Gas masuk dashboard
    router.push({ name: 'admin.dashboard' });
};
</script>