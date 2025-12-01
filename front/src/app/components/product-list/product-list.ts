import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ProductFormComponent } from '../product-form/product-form';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductFormComponent],
  templateUrl: './product-list.html', // correspond à ton fichier HTML
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  selectedProduct: Product | null = null;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAll().subscribe({ // <-- méthode corrigée
      next: (data: Product[]) => this.products = data,
      error: (error: any) => console.error('Erreur lors du chargement:', error)
    });
  }

  deleteProduct(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.productService.delete(id).subscribe({ // <-- méthode corrigée
        next: () => {
          this.products = this.products.filter(p => p.id !== id);
        },
        error: (error: any) => console.error('Erreur lors de la suppression:', error)
      });
    }
  }

  editProduct(product: Product): void {
    this.selectedProduct = { ...product };
  }

  onProductSaved(): void {
    this.selectedProduct = null;
    this.loadProducts();
  }
}
