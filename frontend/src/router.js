import { createWebHashHistory } from "vue-router";
import DefaulteLayout from "./components/DefaultLayout.vue";
import Home from "./pages/Home.vue"
import Signup from "./pages/Signup.vue"
import Login from "./pages/Login.vue"
import MyImages from "./pages/MyImages.vue"

const routes = [
  {
    path: "/",
    component: DefaulteLayout,
    children: [
      {
        path: "/",
        name: "Home",
        component: Home,
      },
      {
        path: "/images",
        name: "MyImages",
        component: MyImages,
      },
    ],
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
  }, 
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
