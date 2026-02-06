export interface ProductDto {
  id: string | number;
  name: string;
  price: number;
  description?: string;
  stockQuantity?: number;
  categoryId?: number;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  price: number;
  stockQuantity?: number;
  categoryId?: number;
}

export interface UpdateProductRequest {
  name: string;
  description?: string;
  price: number;
  stockQuantity?: number;
}
