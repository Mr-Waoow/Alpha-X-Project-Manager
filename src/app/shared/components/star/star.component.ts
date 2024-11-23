import { Component, Input, OnChanges } from '@angular/core';
import { faStar } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'x-star',
  templateUrl: './star.component.html',
  styleUrl: './star.component.css'
})
export class StarComponent implements OnChanges {
  @Input()
  rating!: number;
cropWidth: number = 75;
faStar = faStar;

ngOnChanges(): void {
  this.cropWidth = this.rating * 75 / 5;
}
}
