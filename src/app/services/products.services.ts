import { OnInit, Service, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpParams } from "@angular/common/http";
import { catchError, Observable, of, skip, tap } from 'rxjs';
import { Data } from "../data/product";
import { METHODS } from "http";
import { error } from "console";
import { isPlatformBrowser, JsonPipe } from '@angular/common';

@Service()
export class ProductsService  {
  private platformId = inject(PLATFORM_ID)
  private request = inject(HttpClient);




    getAll(): Observable<Data[]> {
    if (isPlatformBrowser(this.platformId)) {
      const isSaved = localStorage.getItem('products');
      if (isSaved) {
        console.log('isSaved', isSaved);
        console.log("----------------------------------------------------------------------------")
        console.log(JSON.parse(isSaved));
        return of(JSON.parse(isSaved))
      }

    }
      return this.request
        .get<Data[]>('https://fakestoreapi.com/products', {
          params: new HttpParams({ fromObject: { limit: '2' } }),
        })
        .pipe(
          tap((products) => {
            if (isPlatformBrowser(this.platformId)) {
              localStorage.setItem('products', JSON.stringify(products));
            }
          }),
        );

    }

  save(payload:Data) : Observable<Data> {
    return this.request.post<Data>("https://fakestoreapi.com/products", payload ).pipe(

      tap(product => {
        if (isPlatformBrowser(this.platformId)) {
          const idSaved = localStorage.getItem("products");
          const currentData: [Data] = idSaved ? JSON.parse(idSaved) : []
          const updateData = [...currentData, product]
          localStorage.setItem("products", JSON.stringify(updateData))
        }
      })
    )

}
}
