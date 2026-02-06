import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngxs/store';

import {
  AddProduct,
  ClearProductAlert,
  DeleteProduct,
  LoadProductById,
  LoadProducts,
  ProductState,
  UpdateProduct,
} from '@app/data-access/product';

interface ProductInfoItem {
  id: string | number;
  name: string;
  price: number;
  description?: string;
  stockQuantity?: number;
  categoryId?: number;
}

interface ProductInfoColumn {
  key: keyof ProductInfoItem;
  header: string;
}

@Component({
  selector: 'lib-product-info-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-info-list.component.html',
  styleUrl: './product-info-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductInfoListComponent implements OnInit {
  private readonly store = inject(Store);
  isModalOpen = false;
  modalMode: 'add' | 'edit' = 'add';
  form: ProductInfoItem = {
    id: '',
    name: '',
    price: 0,
    description: '',
    stockQuantity: 0,
    categoryId: undefined,
  };
  columns: ProductInfoColumn[] = [
    { key: 'id', header: 'Id' },
    { key: 'name', header: 'Name' },
    { key: 'description', header: 'Description' },
    { key: 'price', header: 'Price' },
    { key: 'stockQuantity', header: 'StockQuantity' },
    { key: 'categoryId', header: 'CategoryId' },
  ];
  products$ = this.store.select(ProductState.items);
  isLoading$ = this.store.select(ProductState.loading);
  alert$ = this.store.select(ProductState.alert);
  selected$ = this.store.select(ProductState.selected);

  ngOnInit(): void {
    this.store.dispatch(new LoadProducts());
  }

  onAddClick(): void {
    this.modalMode = 'add';
    this.resetForm();
    this.isModalOpen = true;
  }

  onEditClick(product: ProductInfoItem): void {
    this.store.dispatch(new LoadProductById(product.id)).subscribe(() => {
      const selected = this.store.selectSnapshot(ProductState.selected);
      if (!selected) {
        return;
      }

      this.modalMode = 'edit';
      this.form = { ...selected };
      this.isModalOpen = true;
    });
  }

  onDeleteClick(product: ProductInfoItem): void {
    const confirmed = window.confirm('Delete this product?');
    if (confirmed) {
      this.store.dispatch(new DeleteProduct(product.id));
    }
  }

  onSave(): void {
    if (!this.form.name.trim()) {
      return;
    }

    if (this.modalMode === 'add') {
      this.store.dispatch(new AddProduct(this.toCreateRequest()));
    } else {
      this.store.dispatch(
        new UpdateProduct({
          id: this.form.id,
          changes: this.toUpdateRequest(),
        }),
      );
    }

    this.isModalOpen = false;
  }

  onAlertClose(): void {
    this.store.dispatch(new ClearProductAlert());
  }

  onCancel(): void {
    this.isModalOpen = false;
  }

  private resetForm(): void {
    this.form = {
      id: '',
      name: '',
      price: 0,
      description: '',
      stockQuantity: 0,
      categoryId: undefined,
    };
  }

  private toCreateRequest() {
    return {
      name: this.form.name.trim(),
      description: this.form.description?.trim() || undefined,
      price: Number(this.form.price) || 0,
      stockQuantity:
        this.form.stockQuantity !== undefined
          ? Number(this.form.stockQuantity)
          : undefined,
      categoryId:
        this.form.categoryId !== undefined
          ? Number(this.form.categoryId)
          : undefined,
    };
  }

  private toUpdateRequest() {
    return {
      name: this.form.name.trim(),
      description: this.form.description?.trim() || undefined,
      price: Number(this.form.price) || 0,
      stockQuantity:
        this.form.stockQuantity !== undefined
          ? Number(this.form.stockQuantity)
          : undefined,
    };
  }
}
