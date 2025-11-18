import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { DefaultApolloClient } from '@vue/apollo-composable';
import VueApexCharts from 'vue3-apexcharts';
import App from './App.vue';
import router from './router';
import { apolloClient } from './apollo';
import './style.css';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(VueApexCharts);
app.provide(DefaultApolloClient, apolloClient);

app.mount('#app');

// Initialize theme after app is mounted
import { useThemeStore } from './stores/theme';
useThemeStore();

