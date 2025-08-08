import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeuilleRouteListComponent } from './feuille-route-list.component';

describe('FeuilleRouteListComponent', () => {
  let component: FeuilleRouteListComponent;
  let fixture: ComponentFixture<FeuilleRouteListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeuilleRouteListComponent]
    });
    fixture = TestBed.createComponent(FeuilleRouteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
