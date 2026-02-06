import { TestBed } from '@angular/core/testing';
import { Store } from '@ngxs/store';
import { of } from 'rxjs';

import {
  AddProduct,
  DeleteProduct,
  LoadProductById,
} from '@app/data-access/product';

import { ProductInfoListComponent } from './product-info-list.component';

const storeMock = {
  select: jest.fn(() => of([])),
  dispatch: jest.fn(() => of(null)),
  selectSnapshot: jest.fn(),
};

describe('ProductInfoListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductInfoListComponent],
      providers: [{ provide: Store, useValue: storeMock }],
    }).compileComponents();
  });

  it('creates the component', () => {
    const fixture = TestBed.createComponent(ProductInfoListComponent);
    const component = fixture.componentInstance;

    expect(component).toBeTruthy();
  });

  it('opens add modal and resets form', () => {
    const fixture = TestBed.createComponent(ProductInfoListComponent);
    const component = fixture.componentInstance;

    component.onAddClick();

    expect(component.isModalOpen).toBe(true);
    expect(component.modalMode).toBe('add');
    expect(component.form.name).toBe('');
  });

  it('dispatches AddProduct on save in add mode', () => {
    const fixture = TestBed.createComponent(ProductInfoListComponent);
    const component = fixture.componentInstance;

    component.onAddClick();
    component.form.name = 'New Product';
    component.form.price = 10;

    component.onSave();

    expect(storeMock.dispatch).toHaveBeenCalledWith(expect.any(AddProduct));
    expect(component.isModalOpen).toBe(false);
  });

  it('loads product by id and opens edit modal', () => {
    const fixture = TestBed.createComponent(ProductInfoListComponent);
    const component = fixture.componentInstance;
    const selected = { id: 5, name: 'Test', price: 10 };

    storeMock.selectSnapshot.mockReturnValue(selected);

    component.onEditClick(selected);

    expect(storeMock.dispatch).toHaveBeenCalledWith(
      new LoadProductById(selected.id),
    );
    expect(component.isModalOpen).toBe(true);
    expect(component.modalMode).toBe('edit');
    expect(component.form.id).toBe(5);
  });

  it('dispatches DeleteProduct when confirmed', () => {
    const fixture = TestBed.createComponent(ProductInfoListComponent);
    const component = fixture.componentInstance;
    const product = { id: 3, name: 'Delete', price: 12 };

    jest.spyOn(window, 'confirm').mockReturnValue(true);

    component.onDeleteClick(product);

    expect(storeMock.dispatch).toHaveBeenCalledWith(
      new DeleteProduct(product.id),
    );
  });
});
