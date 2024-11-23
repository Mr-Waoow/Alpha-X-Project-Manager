import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ProductsComponent } from './features/products/products.component';
import { NavBarComponent } from './shared/components/nav-bar/nav-bar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { PreloadComponent } from './shared/components/preload/preload.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ConvertToSpacePipe } from './shared/pipes/convert-to-space.pipe';
import { StarComponent } from './shared/components/star/star.component';
import { ProductsListComponent } from './features/products/products-list/products-list.component';
import { HomeComponent } from './features/home/home.component';
import { ProductComponent } from './features/products/product/product.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductsComponent,
    NavBarComponent,
    FooterComponent,
    PreloadComponent,
    ConvertToSpacePipe,
    StarComponent,
    ProductsListComponent,
    HomeComponent,
    ProductComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FontAwesomeModule,
    NgbModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: (http: HttpClient) =>
          new TranslateHttpLoader(http, '/i18n/', '.json'),
        deps: [HttpClient],
      },
    }),
    FormsModule,
    CommonModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  providers: [provideHttpClient(), [CookieService, provideAnimationsAsync()]],
  bootstrap: [AppComponent],
})
export class AppModule {}
