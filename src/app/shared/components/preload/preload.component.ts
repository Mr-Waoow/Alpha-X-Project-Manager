import { Component, ElementRef, OnInit } from '@angular/core';

@Component({
  selector: 'x-preload',
  templateUrl: './preload.component.html',
  styleUrl: './preload.component.css'
})
export class PreloadComponent implements OnInit {
  isIntiated = false;
  constructor(private el: ElementRef) {}

  ngOnInit() {
    setTimeout(() => {
      this.isIntiated = true;
    }, 1000);
  }
}
