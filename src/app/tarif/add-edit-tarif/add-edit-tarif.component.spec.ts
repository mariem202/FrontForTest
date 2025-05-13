import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditTarifComponent } from './add-edit-tarif.component';

describe('AddEditTarifComponent', () => {
  let component: AddEditTarifComponent;
  let fixture: ComponentFixture<AddEditTarifComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddEditTarifComponent]
    });
    fixture = TestBed.createComponent(AddEditTarifComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
