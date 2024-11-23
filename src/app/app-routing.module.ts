import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ProductsListComponent } from './features/products/products-list/products-list.component';
import { ProductsComponent } from './features/products/products.component';
import { ProductComponent } from './features/products/product/product.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  {
    path: 'products',
    component: ProductsComponent,
    children: [
      { path: 'list', component: ProductsListComponent },
      { path: 'list/:id', component: ProductComponent },
      { path: '', pathMatch: 'full', redirectTo: 'list' },
    ],
  },
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', pathMatch: 'full', redirectTo: 'home' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
