import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeuilleRouteValidationDialogComponent } from './feuille-route-validation-dialog.component';

describe('FeuilleRouteValidationDialogComponent', () => {
  let component: FeuilleRouteValidationDialogComponent;
  let fixture: ComponentFixture<FeuilleRouteValidationDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeuilleRouteValidationDialogComponent]
    });
    fixture = TestBed.createComponent(FeuilleRouteValidationDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
