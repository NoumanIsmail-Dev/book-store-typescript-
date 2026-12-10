import { Routes } from '@angular/router';


export const routes: Routes = [
    {path: '' , loadComponent:()=> import('./home/home').then((m)=>m.Home)},
    {path:'about', loadComponent:()=> import('./about/about').then((m)=>m.About)},
    {path:'contact', loadComponent:()=> import('./contact/contact').then((m)=>m.Contact)},
    {path:'service', loadComponent:()=> import('./service/service').then((m)=>m.Service)},
    {path:'register', loadComponent:()=> import('./auth/register/register').then((m)=>m.Register)},
    {path:'login', loadComponent:()=> import('./auth/login/login').then((m)=>m.Login)},
    {path:'cart', loadComponent:()=> import('./cart/cart').then((m)=>m.Cart)},
    {path:'books',children:[
        {path:'', loadComponent:()=> import('./book/book-list/book-list').then((m)=>m.BookList)},
        {path:'new', loadComponent:()=> import('./book/book-new/book-new').then((m)=>m.BookNew)},
        {path:'edit/:id', loadComponent:()=> import('./book/book-edit/book-edit').then((m)=>m.BookEdit)},
        {path:':id', loadComponent:()=> import('./book/book-detail/book-detail').then((m)=>m.BookDetail)},
    ]},
    {path:'**', loadComponent:()=> import('./not-found/not-found').then((m)=>m.NotFound) },
];
