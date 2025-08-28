import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlataformaCreditoIndexComponent } from './plataforma-credito-index.component';

describe('PlataformaCreditoIndexComponent', () => {
  let component: PlataformaCreditoIndexComponent;
  let fixture: ComponentFixture<PlataformaCreditoIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlataformaCreditoIndexComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlataformaCreditoIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
