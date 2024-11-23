import { NgModule } from '@angular/core';

import { FeaturesRoutingModule } from './features-routing.module';
import { SharedModule } from '../shared/shared.module';
import { ProductsModule } from './products/products.module';
import { HomeComponent } from './home/home.component';


@NgModule({
  declarations: [
    HomeComponent
  ],
  imports: [
    ProductsModule,
    SharedModule,
    FeaturesRoutingModule
  ],
  exports: [
    HomeComponent,
    ProductsModule
  ]
})
export class FeaturesModule { }
