import { CreateProductRequest, UpdateProductRequest } from '../models/product.model';

export class LoadProducts {
  static readonly type = '[Products] Load';
}

export class LoadProductById {
  static readonly type = '[Products] Load By Id';
  constructor(public readonly payload: string | number) {}
}

export class ClearProductAlert {
  static readonly type = '[Products] Clear Alert';
}

export class AddProduct {
  static readonly type = '[Products] Add';
  constructor(public readonly payload: CreateProductRequest) {}
}

export class UpdateProduct {
  static readonly type = '[Products] Update';
  constructor(
    public readonly payload: { id: string | number; changes: UpdateProductRequest },
  ) {}
}

export class DeleteProduct {
  static readonly type = '[Products] Delete';
  constructor(public readonly payload: string | number) {}
}
