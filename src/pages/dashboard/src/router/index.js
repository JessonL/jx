import Vue from 'vue';
import VueRouter from 'vue-router';
import BoardView from '../views/BoardView.vue';
const originalPush = VueRouter.prototype.push;

VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((err) => err);
};

Vue.use(VueRouter);

const router = new VueRouter({
  routes: [
    {
      path: '/',
      name: 'Home',
      redirect: '/board-designer',
    },
    {
      path: '/board-designer',
      name: 'BoardDesigner',
      component: BoardView,
    },
    {
      path: '/404',
      component: () => import('../views/404.vue'),
      hidden: true,
    },
  ],
});

export default router;
