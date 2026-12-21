import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard';
import { Projects } from './features/projects/projects';
import { Tasks } from './features/tasks/tasks';
import { Profile } from './features/profile/profile';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'dashboard',
        component: Dashboard
    },
    {
        path: 'projects',
        component: Projects
    },
    {
        path: 'tasks',
        component: Tasks
    },
    {
        path: 'profile',
        component: Profile
    },
    {
        path: '**',
        redirectTo: 'login'
    }
];
