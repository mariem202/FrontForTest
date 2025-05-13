import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiverFilialComponent } from './activer-filial.component';

describe('ActiverFilialComponent', () => {
  let component: ActiverFilialComponent;
  let fixture: ComponentFixture<ActiverFilialComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActiverFilialComponent]
    });
    fixture = TestBed.createComponent(ActiverFilialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
