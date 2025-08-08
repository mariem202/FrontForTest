import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RSFeuilleRouteComponent } from './rsfeuille-route.component';

describe('RSFeuilleRouteComponent', () => {
  let component: RSFeuilleRouteComponent;
  let fixture: ComponentFixture<RSFeuilleRouteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RSFeuilleRouteComponent]
    });
    fixture = TestBed.createComponent(RSFeuilleRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
