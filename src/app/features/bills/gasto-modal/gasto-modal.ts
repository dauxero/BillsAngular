import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Gasto } from '../gasto.model';

@Component({
  selector: 'app-gasto-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gasto-modal.html',
  styleUrl: './gasto-modal.css',
})
export class GastoModal implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() gastoEditar: Gasto | null = null;
  @Output() cerrar = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<Gasto>();

  categorias = ['Alimentación', 'Transporte', 'Entretenimiento', 'Servicios', 'Salud', 'Otros'];

  form: Omit<Gasto, 'id'> & { id?: number } = this.formVacio();

  formVacio(): Omit<Gasto, 'id'> & { id?: number } {
    return {
      descripcion: '',
      monto: 0,
      fecha: new Date().toISOString().substring(0, 10),
      categoria: '',
    };
  }

  ngOnInit(): void {
    this.cargarDatos();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['gastoEditar'] || changes['visible']) {
      this.cargarDatos();
    }
  }

  cargarDatos(): void {
    if (this.gastoEditar) {
      this.form = {
        id: this.gastoEditar.id,
        descripcion: this.gastoEditar.descripcion,
        monto: this.gastoEditar.monto,
        fecha: this.gastoEditar.fecha,
        categoria: this.gastoEditar.categoria,
      };
    } else {
      this.form = this.formVacio();
    }
  }

  onGuardar(): void {
    if (!this.form.descripcion || this.form.monto <= 0 || !this.form.fecha || !this.form.categoria) return;
    this.guardar.emit({ ...this.form } as Gasto);
  }

  onCerrar(): void {
    this.cerrar.emit();
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.onCerrar();
    }
  }

  get titulo(): string {
    return this.gastoEditar ? 'Editar Gasto' : 'Nuevo Gasto';
  }
}
