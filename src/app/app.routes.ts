import { Routes } from '@angular/router';
import { Home } from './Page/home/home';
import { Product } from './Page/product/product';
import { Contact } from './Page/contact/contact';
import { ProductDetails } from './Page/product-details/product-details';
import { Abt } from './Page/abt/abt';
import { Courses } from './Page/courses/courses';
import { Login } from './Page/login/login';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'products', component: Product },
    { path: 'products/:id', component: ProductDetails },
    { path: 'contact', component: Contact },
    {path:'abt',component:Abt}
    ,{path:'courses',component:Courses},
    {path:'login',component:Login}
];
