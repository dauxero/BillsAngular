import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GastoModal } from './gasto-modal';

describe('GastoModal', () => {
  let component: GastoModal;
  let fixture: ComponentFixture<GastoModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GastoModal],
    }).compileComponents();

    fixture = TestBed.createComponent(GastoModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('mostrar "editar gasto" como titulo cuando se proporciona un gasto para editar', () => {
    component.gastoEditar = { id: 1, descripcion: 'Test', monto: 5000, fecha: '2026-01-01', categoria: 'Salud' };
    component.ngOnChanges({
      gastoEditar: {
        currentValue: component.gastoEditar,
        previousValue: null,
        firstChange: true,
        isFirstChange: () => true,
      },
    });

    expect(component.titulo).toBe('Editar Gasto');
    expect(component.form.descripcion).toBe('Test');
  });
});
