<script setup>
import { ref } from 'vue';
import BaseModal from '@/components/BaseModal.vue';

// State buat kontrol Modal
const showModal = ref(false);
const isEdit = ref(false);

// State Form (Modular: bisa dipake buat Tambah/Edit)
const form = ref({
    name: '',
    email: '',
    role: 'Developer'
});

// Logic buka modal
const openModal = (user = null) => {
    if (user) {
        isEdit.value = true;
        form.value = { ...user }; // Copy data user ke form buat di-edit
    } else {
        isEdit.value = false;
        form.value = { name: '', email: '', role: 'Developer' }; // Reset form
    }
    showModal.value = true;
};

const closeModal = () => {
    showModal.value = false;
};

const handleSave = () => {
    // Nanti di sini tinggal sambungin ke API Laravel lo bre
    alert(isEdit.value ? 'Data berhasil di-update!' : 'User baru berhasil ditambah!');
    closeModal();
};
</script>

<template>
    <div class="space-y-6 pb-10">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight uppercase italic">
            User <span class="text-blue-600">Management</span>
          </h1>
          <p class="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Kelola akses dan data pengguna sistem lo di sini, Bre.
          </p>
        </div>
        <button @click="openModal()" class="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-black transition-all shadow-lg shadow-blue-500/25 uppercase tracking-wider group">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 transition-transform group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Tambah User
        </button>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-colors duration-300">
        <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]">
          <div class="relative w-full md:w-80">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3">
              <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </span>
            <input 
              type="text" 
              placeholder="Cari user (nama/email)..." 
              class="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
            />
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-nowrap">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-800/50 text-center">
                <th class="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-left">User</th>
                <th class="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Role</th>
                <th class="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th class="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
              <tr v-for="i in 5" :key="i" class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                <td class="px-6 py-4">
                  <div class="flex items-center gap-3">
                    <img :src="`https://ui-avatars.com/api/?name=User+Bre+${i}&background=random`" class="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700" />
                    <div>
                      <p class="text-sm font-bold text-slate-800 dark:text-white leading-none">User Bre {{ i }}</p>
                      <p class="text-xs text-slate-500 mt-1 italic">user{{ i }}@deepcode.test</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-center">
                  <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase rounded-lg">Developer</span>
                </td>
                <td class="px-6 py-4 text-center text-nowrap">
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase rounded-lg">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Aktif
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex justify-end gap-2">
                    <button @click="openModal({ name: `User Bre ${i}`, email: `user${i}@deepcode.test`, role: 'Developer' })" class="p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all duration-200" title="Edit User">
                      <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                      </svg>
                    </button>
                    <button class="p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200" title="Hapus User">
                      <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <BaseModal :show="showModal" @close="closeModal">
        <template #header>
            {{ isEdit ? 'Edit User' : 'Tambah User Baru' }}
        </template>
        
        <template #body>
            <div class="space-y-5">
                <div>
                    <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Nama Lengkap</label>
                    <input v-model="form.name" type="text" class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 transition-all dark:text-white" placeholder="Masukkan nama user...">
                </div>
                <div>
                    <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Alamat Email</label>
                    <input v-model="form.email" type="email" class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 transition-all dark:text-white" placeholder="contoh@deepcode.test">
                </div>
                <div>
                    <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Role Akses</label>
                    <select v-model="form.role" class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 transition-all dark:text-white">
                        <option value="Developer">Developer</option>
                        <option value="Admin">Admin</option>
                    </select>
                </div>
            </div>
        </template>

        <template #footer>
            <button @click="closeModal" class="px-5 py-2.5 text-slate-500 dark:text-slate-400 font-bold uppercase text-xs hover:text-slate-700 transition-colors">Batal</button>
            <button @click="handleSave" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold uppercase text-xs shadow-lg shadow-blue-500/20 transition-all">
                {{ isEdit ? 'Update Data' : 'Simpan User' }}
            </button>
        </template>
      </BaseModal>
    </div>
</template>