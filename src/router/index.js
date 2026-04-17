import Vue from "vue";
import Router from "vue-router";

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
          path: "/Dashboard",
          name: "Dashboard",
          component: () => import("@/views/dashboard/Dashboard.vue"),
        },
        {
          path: "/virtual-list",
          name: "VirtualList",
          component: VirtualList,
          component: () => import("@/views/lazd/ImageGallery.vue"),
        },
        {
          path: "/image-gallery",
          name: "ImageGallery",
          component: () => import("@/views/lazd/ImageGallery.vue"),
        },
      ],
    },
  ],
});
