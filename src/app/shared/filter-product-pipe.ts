import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../models/product';

@Pipe({
  name: 'filterProduct',
  standalone: true
})
export class FilterProductPipe implements PipeTransform {
  transform(value: Product[], categoryId: number): Product[] {
      console.log('Category:', categoryId);

    if (categoryId === 0) {
      return value;
    }

    return value.filter(
      product => product.catId === categoryId
    );
  }
}