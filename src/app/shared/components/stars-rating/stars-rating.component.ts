import { Component, Input, OnChanges } from '@angular/core';
import { faStar } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'x-stars-rating',
  templateUrl: './stars-rating.component.html',
  styleUrl: './stars-rating.component.css'
})
export class StarsRatingComponent implements OnChanges {
  @Input()
  rating!: number;
cropWidth: number = 75;
faStar = faStar;

ngOnChanges(): void {
  this.cropWidth = this.rating * 75 / 5;
}
}
