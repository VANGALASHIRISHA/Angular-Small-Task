import { Component } from '@angular/core';
import { ProductService } from '../product.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-productdetails',
  templateUrl: './productdetails.component.html',
  styleUrl: './productdetails.component.css'
})
export class ProductdetailsComponent {
  reqpid:any;
  product:any;
  constructor(private si:ActivatedRoute,private service:ProductService){}
  ngOnInit(){
    this.reqpid=this.si.snapshot.paramMap.get('pid');
    this.product=this.service.getProductsById(this.reqpid);
  }
 

}
