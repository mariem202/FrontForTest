import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionCategoriesComponent } from './gestion-categories.component';

describe('GestionCategoriesComponent', () => {
  let component: GestionCategoriesComponent;
  let fixture: ComponentFixture<GestionCategoriesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionCategoriesComponent]
    });
    fixture = TestBed.createComponent(GestionCategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
