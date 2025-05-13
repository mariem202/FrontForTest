import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FieldsDialogComponentComponent } from './fields-dialog-component.component';

describe('FieldsDialogComponentComponent', () => {
  let component: FieldsDialogComponentComponent;
  let fixture: ComponentFixture<FieldsDialogComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FieldsDialogComponentComponent]
    });
    fixture = TestBed.createComponent(FieldsDialogComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
