import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import {
  CreateProductRequest,
  ProductDto,
  UpdateProductRequest,
} from '../models/product.model';
import { environment } from '@app/environments';
import { AuthService } from '@app/shared';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(
    private readonly http: HttpClient,
    private readonly authService: AuthService,
  ) {}

  loadProducts(): Observable<ProductDto[]> {
    return this.http.get<ProductDto[]>(
      `${environment.apiBaseUrl}/api/products`,
    );
  }

  getProductById(id: string | number): Observable<ProductDto> {
    return this.http.get<ProductDto>(
      `${environment.apiBaseUrl}/api/products/${id}`,
    );
  }

  createProduct(request: CreateProductRequest): Observable<ProductDto> {
    return this.http.post<ProductDto>(
      `${environment.apiBaseUrl}/api/products`,
      request,
      this.buildAuthOptions(),
    );
  }

  updateProduct(
    id: string | number,
    request: UpdateProductRequest,
  ): Observable<ProductDto> {
    return this.http.put<ProductDto>(
      `${environment.apiBaseUrl}/api/products/${id}`,
      request,
      this.buildAuthOptions(),
    );
  }

  deleteProduct(id: string | number): Observable<void> {
    return this.http.delete<void>(
      `${environment.apiBaseUrl}/api/products/${id}`,
      this.buildAuthOptions(),
    );
  }

  private buildAuthOptions(): { headers?: HttpHeaders } {
    const token = this.authService.getToken();
    if (!token) {
      return {};
    }

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
      }),
    };
  }
}
