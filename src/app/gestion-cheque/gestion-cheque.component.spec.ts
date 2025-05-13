import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionChequeComponent } from './gestion-cheque.component';

describe('GestionChequeComponent', () => {
  let component: GestionChequeComponent;
  let fixture: ComponentFixture<GestionChequeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionChequeComponent]
    });
    fixture = TestBed.createComponent(GestionChequeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
