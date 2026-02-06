import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { EMPTY } from 'rxjs';

import { ProductDto } from '../models/product.model';
import { ProductService } from '../services/product.service';
import {
  AddProduct,
  ClearProductAlert,
  DeleteProduct,
  LoadProductById,
  LoadProducts,
  UpdateProduct,
} from './product.actions';

export interface ProductAlert {
  type: 'success' | 'error';
  message: string;
}

export interface ProductStateModel {
  items: ProductDto[];
  selected: ProductDto | null;
  alert: ProductAlert | null;
  loading: boolean;
  error: string | null;
}

@State<ProductStateModel>({
  name: 'products',
  defaults: {
    items: [],
    selected: null,
    alert: null,
    loading: false,
    error: null,
  },
})
@Injectable()
export class ProductState {
  @Selector()
  static items(state: ProductStateModel): ProductDto[] {
    return state.items;
  }

  @Selector()
  static loading(state: ProductStateModel): boolean {
    return state.loading;
  }

  @Selector()
  static selected(state: ProductStateModel): ProductDto | null {
    return state.selected;
  }

  @Selector()
  static alert(state: ProductStateModel): ProductAlert | null {
    return state.alert;
  }

  @Selector()
  static error(state: ProductStateModel): string | null {
    return state.error;
  }

  constructor(private readonly productService: ProductService) {}

  @Action(LoadProducts)
  load(ctx: StateContext<ProductStateModel>) {
    ctx.patchState({ loading: true, error: null });

    return this.productService.loadProducts().pipe(
      tap((items) => {
        ctx.patchState({ items, loading: false, error: null });
      }),
      catchError(() => {
        ctx.patchState({
          loading: false,
          error: 'Failed to load products.',
          alert: { type: 'error', message: 'Failed to load products.' },
        });
        return EMPTY;
      }),
    );
  }

  @Action(LoadProductById)
  loadById(ctx: StateContext<ProductStateModel>, action: LoadProductById) {
    ctx.patchState({ loading: true, error: null, selected: null });

    return this.productService.getProductById(action.payload).pipe(
      tap((product) => {
        ctx.patchState({
          selected: product,
          loading: false,
          error: null,
        });
      }),
      catchError(() => {
        ctx.patchState({
          selected: null,
          loading: false,
          error: 'Product not found.',
          alert: { type: 'error', message: 'Product not found.' },
        });
        return EMPTY;
      }),
    );
  }

  @Action(AddProduct)
  add(ctx: StateContext<ProductStateModel>, action: AddProduct) {
    ctx.patchState({ loading: true, error: null });

    return this.productService.createProduct(action.payload).pipe(
      switchMap(() => this.productService.loadProducts()),
      tap((items) => {
        ctx.patchState({
          items,
          loading: false,
          error: null,
          alert: { type: 'success', message: 'Product created successfully.' },
        });
      }),
      catchError(() => {
        ctx.patchState({
          loading: false,
          error: 'Failed to add product.',
          alert: { type: 'error', message: 'Failed to add product.' },
        });
        return EMPTY;
      }),
    );
  }

  @Action(UpdateProduct)
  update(ctx: StateContext<ProductStateModel>, action: UpdateProduct) {
    ctx.patchState({ loading: true, error: null });

    return this.productService
      .updateProduct(action.payload.id, action.payload.changes)
      .pipe(
        switchMap(() => this.productService.loadProducts()),
        tap((items) => {
          ctx.patchState({
            items,
            loading: false,
            error: null,
            alert: { type: 'success', message: 'Product updated successfully.' },
          });
        }),
        catchError(() => {
          ctx.patchState({
            loading: false,
            error: 'Failed to update product.',
            alert: { type: 'error', message: 'Failed to update product.' },
          });
          return EMPTY;
        }),
      );
  }

  @Action(DeleteProduct)
  remove(ctx: StateContext<ProductStateModel>, action: DeleteProduct) {
    ctx.patchState({ loading: true, error: null });

    return this.productService.deleteProduct(action.payload).pipe(
      tap(() => {
        const state = ctx.getState();
        ctx.patchState({
          items: state.items.filter((item) => item.id !== action.payload),
          loading: false,
          error: null,
          alert: { type: 'success', message: 'Product deleted successfully.' },
        });
      }),
      catchError(() => {
        ctx.patchState({
          loading: false,
          error: 'Failed to delete product.',
          alert: { type: 'error', message: 'Failed to delete product.' },
        });
        return EMPTY;
      }),
    );
  }

  @Action(ClearProductAlert)
  clearAlert(ctx: StateContext<ProductStateModel>): void {
    ctx.patchState({ alert: null });
  }
}
