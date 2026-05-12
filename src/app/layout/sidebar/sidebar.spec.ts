import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Sidebar } from './sidebar';

describe('Sidebar', () => {
  let component: Sidebar;
  let fixture: ComponentFixture<Sidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Sidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('renderiza los tres enlaces de navegación en el menú de la barra lateral', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll('.sidebar-link');
    expect(links.length).toBe(3);
    expect(links[0].textContent?.trim()).toContain('Gastos');
    expect(links[1].textContent?.trim()).toContain('Ingresos');
    expect(links[2].textContent?.trim()).toContain('Settings');
  });
});
