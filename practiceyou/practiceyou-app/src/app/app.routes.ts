import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './pagesRouting/home/home';
import { About } from './pagesRouting/about/about';
import { Profile } from './pagesRouting/profile/profile';
import { Login } from './pagesRouting/login/login';
import { PageNotFound } from './pages/page-not-found/page-not-found';

export const routes: Routes = [
{path:"",component : Home},
{path:"about/name",component:About},
{path: "profile",//component:Profile,
    loadComponent:()=>import('./pagesRouting/profile/profile').then((c)=>c.Profile),//lazy loading implementaion for profile
    children:[{path:'about',component:About}]
},
{path: "login",component:Login},

// {path:"**",redirectTo:''}// redirects to home page
];  
