import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFilialeDialogComponentComponent } from './add-filiale-dialog-component.component';

describe('AddFilialeDialogComponentComponent', () => {
  let component: AddFilialeDialogComponentComponent;
  let fixture: ComponentFixture<AddFilialeDialogComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddFilialeDialogComponentComponent]
    });
    fixture = TestBed.createComponent(AddFilialeDialogComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
