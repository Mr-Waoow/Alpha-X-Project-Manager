import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { FooterComponent } from './components/footer/footer.component';
import { RouterModule } from '@angular/router';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { CookieService } from 'ngx-cookie-service';
import { FeaturesModule } from '../features/features.module';

@NgModule({
  declarations: [NavBarComponent, FooterComponent],
  imports: [
    FeaturesModule,
    SharedModule,
    RouterModule,
    NgbModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: (http: HttpClient) =>
          new TranslateHttpLoader(http, 'i18n/', '.json'),
        deps: [HttpClient],
      },
    }),
    MatFormFieldModule,
    MatSelectModule,
  ],
  providers: [provideHttpClient(), [CookieService, provideAnimationsAsync()]],
  exports: [
    NavBarComponent,
    FooterComponent,
    NgbModule,
    TranslateModule,
    MatFormFieldModule,
    MatSelectModule,
    FeaturesModule
  ],
})
export class CoreModule {}
