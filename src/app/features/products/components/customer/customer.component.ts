import { Component, OnInit } from '@angular/core';
import { SharedStatesService } from '../../../../core/services/shared-states.service';

@Component({
  selector: 'x-customer',
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent implements OnInit {

  constructor(private sharedStatesService: SharedStatesService) {}

  ngOnInit(): void {
    this.sharedStatesService.setPreviousPage('/products');
  }
}
