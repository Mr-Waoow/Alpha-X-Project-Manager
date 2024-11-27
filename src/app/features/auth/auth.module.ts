import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms'; // For handling forms
import { AuthRoutingModule } from './auth-routing.module'; // Import the routing module
import { SharedModule } from '../../shared/shared.module';
import { CoreModule } from '../../core/core.module';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/registercomponent';

@NgModule({
  declarations: [
    RegisterComponent,
    LoginComponent,
  ],
  imports: [
    SharedModule,          // Provides Angular directives (e.g., *ngIf, *ngFor)
    ReactiveFormsModule,   // Reactive forms
    CoreModule,            // For HTTP requests
    AuthRoutingModule,     // Feature routing
  ],
  providers: [],           // Register services (optional if providedIn is 'root')
})
export class AuthModule {}

