import { createRouter, createWebHistory } from "vue-router";

// Import Layout & Views
import AdminLayout from "@/layout/AdminLayout.vue"; // [PENTING] Induk komponen lo
import Home from "@/views/index.vue";

// Dashboard Admin (Lazy Loading)
const Dashboard = () => import("@/views/admin/Dashboard.vue");
const UserManagement = () => import("@/views/admin/users/index.vue");

const Login = () => import("@/views/auth/Login.vue");

const routes = [
    // --- Public Routes ---
    {
        path: "/",
        name: "home",
        component: Home,
    },

    {
        path: "/login",
        name: "login",
        component: Login,
    },

    // --- Admin Panel Routes ---
    {
        path: "/admin",
        component: AdminLayout, // [PENTING] Semua children bakal muncul di <router-view /> milik layout ini
        redirect: "/admin/dashboard", // Biar pas buka /admin langsung ke dashboard
        children: [
            {
                path: "dashboard",
                name: "admin.dashboard",
                component: Dashboard,
            },
            {
                path: "users", // Jangan pake "/" di depan biar jadinya /admin/users
                name: "admin.users",
                component: UserManagement,
            },
        ],
    },

    // --- 404 Catch All ---
    {
        path: "/:pathMatch(.*)*",
        name: "notfound",
        component: () => import("@/views/errors/404.vue"),
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 };
    },
});

export default router;
