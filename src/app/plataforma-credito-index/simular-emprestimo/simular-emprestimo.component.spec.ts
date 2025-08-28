import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimularEmprestimoComponent } from './simular-emprestimo.component';

describe('SimularEmprestimoComponent', () => {
  let component: SimularEmprestimoComponent;
  let fixture: ComponentFixture<SimularEmprestimoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimularEmprestimoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SimularEmprestimoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
