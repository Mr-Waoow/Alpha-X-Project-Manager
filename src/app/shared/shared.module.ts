import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PreloadComponent } from './components/preload/preload.component';
import { StarsRatingComponent } from './components/stars-rating/stars-rating.component';
import { ConvertToSpacePipe } from './pipes/convert-to-space.pipe';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';



@NgModule({
  declarations: [
    PreloadComponent,
    StarsRatingComponent,
    ConvertToSpacePipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,   // Reactive forms
    FontAwesomeModule
  ],
  exports: [
    PreloadComponent,
    StarsRatingComponent,
    ConvertToSpacePipe,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    FontAwesomeModule
  ]
})
export class SharedModule { }
