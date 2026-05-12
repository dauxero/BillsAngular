import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('renderiza el footer con el año actual', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const footerText = compiled.querySelector('.footer-text');
    expect(footerText).toBeTruthy();
    expect(footerText?.textContent).toContain('2026');
  });
});
