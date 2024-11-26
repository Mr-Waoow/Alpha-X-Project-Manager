import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms'; // For handling forms
import { AuthRoutingModule } from './auth-routing.module'; // Import the routing module
import { SignUpComponent } from './components/sign-up/sign-up.component'; // Import Sign-Up Component
import { SignInComponent } from './components/sign-in/sign-in.component'; // Import Sign-In Component
import { SharedModule } from '../../shared/shared.module';
import { CoreModule } from '../../core/core.module';

@NgModule({
  declarations: [
    SignUpComponent,
    SignInComponent,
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

