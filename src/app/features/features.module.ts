import { NgModule } from '@angular/core';

import { FeaturesRoutingModule } from './features-routing.module';
import { SharedModule } from '../shared/shared.module';
import { ProductsModule } from './products/products.module';
import { HomeComponent } from './home/home.component';
import { AuthModule } from './auth/auth.module';
import { CoreModule } from '../core/core.module';


@NgModule({
  declarations: [
    HomeComponent
  ],
  imports: [
    SharedModule,
    CoreModule,
    FeaturesRoutingModule,
    ProductsModule,
    AuthModule
  ],
  exports: []
})
export class FeaturesModule { }
