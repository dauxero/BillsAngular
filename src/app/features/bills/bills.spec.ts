import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { Bills } from './bills';
import { BillsService } from '../../servicebills';
import { Gasto } from './gasto.model';

describe('Bills', () => {
  let component: Bills;
  let fixture: ComponentFixture<Bills>;

  const gastosMock: Gasto[] = [
    { id: 1, descripcion: 'Almuerzo', monto: 15000, fecha: '2026-05-01', categoria: 'Alimentación' },
    { id: 2, descripcion: 'Bus', monto: 3000, fecha: '2026-05-02', categoria: 'Transporte' },
  ];

  const mockService = {
    getExpenses: vi.fn().mockReturnValue(of(gastosMock)),
    addExpense: vi.fn().mockReturnValue(of(undefined)),
    updateExpense: vi.fn().mockReturnValue(of(undefined)),
    deleteExpense: vi.fn().mockReturnValue(of(undefined)),
    login: vi.fn(),
    logout: vi.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bills],
      providers: [
        { provide: BillsService, useValue: mockService },
        provideHttpClient(),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Bills);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('cargar la lista de gastos en el inicio', () => {
    expect(mockService.getExpenses).toHaveBeenCalled();
    expect(component.gastos().length).toBe(2);
    expect(component.gastos()[0].descripcion).toBe('Almuerzo');
  });
});
