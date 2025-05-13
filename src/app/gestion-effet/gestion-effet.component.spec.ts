import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionEffetComponent } from './gestion-effet.component';

describe('GestionEffetComponent', () => {
  let component: GestionEffetComponent;
  let fixture: ComponentFixture<GestionEffetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionEffetComponent]
    });
    fixture = TestBed.createComponent(GestionEffetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
