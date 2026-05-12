import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { Login } from './login';
import { BillsService } from '../../servicebills';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  const mockService = {
    login: vi.fn().mockReturnValue(of(true)),
    logout: vi.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        { provide: BillsService, useValue: mockService },
        provideHttpClient(),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('validar el formulario solo cuando ambos campos tengan valores', () => {
    expect(component.formValid).toBe(false);

    component.username = 'admin';
    expect(component.formValid).toBe(false);

    component.password = '1234';
    expect(component.formValid).toBe(true);
  });
});
