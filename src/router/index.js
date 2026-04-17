import Vue from "vue";
import Router from "vue-router";
import VirtualList from "@/components/VirtualList";

Vue.use(Router);

export default new Router({
  routes: [
    {
      path: "/",
      redirect: "/login",
    },
    {
      path: "/login",
      name: "Login",
      component: () => import("@/views/Login.vue"),
    },
    {
      path: "/home",
      name: "Home",
      component: () => import("@/views/home/Home.vue"),
      children: [
        {
          path: "/",
          name: "Dashboard",
          component: () => import("@/views/dashboard/Dashboard.vue"),
        },
        {
          path: "/virtual-list",
          name: "VirtualList",
          component: VirtualList,
        },
        {
          path: "/image-gallery",
          name: "ImageGallery",
          component: () => import("@/views/lazy/ImageGallery.vue"),
        },
      ],
    },
  ],
});
