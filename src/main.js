// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import { createApp } from 'vue'
import App from './App.vue'
import router1 from './routers/index'


createApp(App).use(router1).mount("#app")
/* eslint-disable no-new */