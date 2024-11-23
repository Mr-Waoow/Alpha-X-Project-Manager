import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ProductsComponent } from './features/products/products.component';
import { productDetailGuard } from './core/guards/product-detail.guard';
import { ProductDetailComponent } from './features/products/components/product-detail/product-detail.component';
import { ProductsListComponent } from './features/products/components/products-list/products-list.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  {
    path: 'products',
    component: ProductsComponent,
    children: [
      { path: 'list', component: ProductsListComponent },
      { path: 'list/:id',
        canActivate: [productDetailGuard],
         component: ProductDetailComponent },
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
