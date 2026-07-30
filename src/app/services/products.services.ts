import { OnInit, Service, inject } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { catchError, Observable } from "rxjs";
import { Data } from "../data/product";
import { METHODS } from "http";
import { error } from "console";

@Service()
export class ProductsService  {
  private request = inject(HttpClient);

//   ngOnInit() {
//   public const payload = { 
//     id:0,
//     title: '',
//     description: '',
//     price:0,
//     image:''
//   }
// }


  getAll(): Observable<Data[]> {
    console.log("jhjhjhjh", this.request.get<Data[]>("https://fakestoreapi.com/products", {
        params:new HttpParams({  
        }) 
    }))
    return this.request.get<Data[]>("https://fakestoreapi.com/products", {
        params:new HttpParams({
            
            
        }) 
    });
  }

  save(payload:Data) : Observable<Data> {
    return this.request.post<Data>("https://fakestoreapi.com/products", payload ).pipe(catchError((e) => {
        throw e;
    }))
}
}
