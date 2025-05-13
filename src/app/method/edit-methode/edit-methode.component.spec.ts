import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditMethodeComponent } from './edit-methode.component';

describe('EditMethodeComponent', () => {
  let component: EditMethodeComponent;
  let fixture: ComponentFixture<EditMethodeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EditMethodeComponent]
    });
    fixture = TestBed.createComponent(EditMethodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
