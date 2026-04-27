import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }
   products=[
    {
      productId:'1',
      productName:'DEELMO Men’s Stylish Cotton',
      productPrice:'500',
      productModel:'Perfect for Casual Office and Outing Wear' ,
      productImage:"https://m.media-amazon.com/images/I/41bEGfPRNcL.jpg"
    },
     {
      productId:'2',
      productName:'Ash Blue Abstract Wash Oversized',
      productPrice:'2300',
      productModel:'Summer Shirt For Men' ,
      productImage:"https://drapepanda.com/cdn/shop/files/ash-blue-abstract-wash-oversized-summer-shirt-img-7.jpg?v=1773895960&width=980"
     },
      {
      productId:'3',
      productName:'Lineon Shirt',
      productPrice:'13000',
      productModel:'FIKA_KG_LILIES',
      productImage:"https://cdn.pixelbin.io/v2/falling-surf-7c8bb8/fyprod/t.resize(w:480,dpr:1.2)/products/pictures/item/free/original/FIKA_KG_LILIES-KissaGoi-Ivory-S/fMeIjKOgQp-(1)(keep-original-image).jpeg"
     }
  ];
  getProducts(){
    return of(this.products);
  }
  getProductsById(pid:any){
    var reqproduct=this.products.find((p)=>p.productId==pid);
    return reqproduct;
  }
 
}
