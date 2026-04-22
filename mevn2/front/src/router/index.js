import { createRouter, createWebHistory } from "vue-router";
import danilo from "@/router/routes.js";

const router = createRouter({
    history: createWebHistory(),
    routes: danilo
})


export default router;