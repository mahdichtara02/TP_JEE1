import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.html',  // correspond à ton fichier HTML
  styleUrls: ['./product-form.css']
})
export class ProductFormComponent {

  @Input() product: Product = { name: '', price: 0, quantity: 0 };
  @Output() saved = new EventEmitter<void>();
  @Output() canceled = new EventEmitter<void>();

  constructor(private productService: ProductService) { }

  onSubmit(): void {

    if (this.product.id) {
      // <-- méthode existante dans product.service.ts
      this.productService.update(this.product.id, this.product).subscribe({
        next: () => this.saved.emit(),
        error: (error: any) => console.error('Erreur lors de la modification:', error)
      });
    } else {
      this.productService.create(this.product).subscribe({
        next: () => this.saved.emit(),
        error: (error: any) => console.error('Erreur lors de la création:', error)
      });
    }
  }

  onCancel(): void {
    this.canceled.emit();
  }
}
