import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import InfoPage from '../views/InfoPage.vue';
import ContactPage from '../views/ContactPage.vue';
import RegisterPage from '../views/RegisterPage.vue';
import VisitorCounter from '../Components/VisitorCounter.vue';
import UserListComponent from '@/Components/UserListComponent.vue';
import PhotoList from '@/Components/PhotoList.vue';
import CameraPage from '@/views/CameraPage.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/info',
    name: 'Info',
    component: InfoPage
  },
  {
    path: '/contact',
    name: 'Contact',
    component: ContactPage
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterPage
  },
  {
    path: '/visitor-counter',
    name: 'VisitorCounter',
    component: VisitorCounter
  },
  {
    path: '/user-list',
    name: 'UserList',
    component: UserListComponent
  },
  {
    path: '/photo-list',
    name: 'PhotoList',
    component: PhotoList
  },
  {
    path: '/camera',
    name: 'Camera',
    component: CameraPage
  }
];
const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;