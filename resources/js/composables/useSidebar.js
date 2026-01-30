import { ref } from "vue";

// Kita taruh di luar fungsi biar state-nya global (bisa diakses Navbar & Sidebar)
const isSidebarOpen = ref(false);

export function useSidebar() {
    const toggleSidebar = () => {
        isSidebarOpen.value = !isSidebarOpen.value;
    };

    const closeSidebar = () => {
        isSidebarOpen.value = false;
    };

    return {
        isSidebarOpen,
        toggleSidebar,
        closeSidebar,
    };
}
