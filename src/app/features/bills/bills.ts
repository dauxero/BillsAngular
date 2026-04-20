import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Gasto } from './gasto.model';
import { GastoModal } from './gasto-modal/gasto-modal';
import { BillsService } from '../../servicebills';

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CommonModule, GastoModal],
  templateUrl: './bills.html',
  styleUrl: './bills.css',
})
export class Bills implements OnInit {
  gastos = signal<Gasto[]>([]);

  modalVisible = signal(false);
  gastoSeleccionado = signal<Gasto | null>(null);

  constructor(private service: BillsService) {}

  ngOnInit(): void {
    this.cargarGastos();
  }

  cargarGastos(): void {
    this.service.getExpenses().subscribe({
      next: (lista) => this.gastos.set(lista),
      error: (err) => console.error('Error al cargar gastos:', err),
    });
  }

  abrirModalNuevo(): void {
    this.gastoSeleccionado.set(null);
    this.modalVisible.set(true);
  }

  abrirModalEditar(gasto: Gasto): void {
    this.gastoSeleccionado.set({ ...gasto });
    this.modalVisible.set(true);
  }

  cerrarModal(): void {
    this.modalVisible.set(false);
    this.gastoSeleccionado.set(null);
  }

  guardarGasto(datos: Gasto): void {
    if (datos.id !== undefined && datos.id > 0) {
      this.service.updateExpense(datos.id, datos).subscribe({
        next: () => {
          this.cargarGastos();
          this.cerrarModal();
        },
        error: (err) => console.error('Error al actualizar:', err),
      });
    } else {
      this.service.addExpense(datos).subscribe({
        next: () => {
          this.cargarGastos();
          this.cerrarModal();
        },
        error: (err) => console.error('Error al crear:', err),
      });
    }
  }

  eliminarGasto(id: number): void {
    if (!confirm('¿Estás seguro de eliminar este gasto?')) return;
    this.service.deleteExpense(id).subscribe({
      next: () => this.cargarGastos(),
      error: (err) => console.error('Error al eliminar:', err),
    });
  }

  formatCOP(valor: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(valor);
  }
}
