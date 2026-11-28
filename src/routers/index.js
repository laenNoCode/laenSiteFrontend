import { createRouter, createWebHistory } from 'vue-router'

import projects from '@/components/projects.vue'
import fractals from '@/components/projects/fractals/index.vue'
import julia from '@/components/projects/julia/index.vue'
import project from '@/components/project.vue'
import EnCv from '@/components/en/CV.vue'
import FrCv from '@/components/fr/CV.vue'
import EnCvSupelec from '@/components/en/CV_supelec.vue'
import FrCvSatie from '@/components/fr/CV_Satie.vue'
import FrCvSupelec from '@/components/fr/CV_supelec.vue'
import home from '@/components/home.vue'

const routes = [
    { path: '/', name: 'HelloWorld', component: home },
    { path: '/projectList', name: 'projects', component: projects },
    { path: '/project/:id', name: 'project', component: project },
    { path: '/home', name: 'home', component: home },
    { path: '/frame/fractals', name: 'frameFractals', component: fractals },
    { path: '/frame/julia', name: 'frameJulia', component: julia },
    { path: '/en/CV', name: 'EnCV', component: EnCv },
    { path: '/fr/CV', name: 'FrCV', component: FrCv },
    { path: '/en/CVsupelec', name: 'EnCVSupelec', component: EnCvSupelec },
    { path: '/fr/CVsupelec', name: 'FrCVSupelec', component: FrCvSupelec },
    { path: '/fr/CVSatie', name: 'FrCvSatie', component: FrCvSatie },
    { path: '/:pathMatch(.*)*', name: '404', component: home }
]

export default createRouter({
    history: createWebHistory(),
    routes
})