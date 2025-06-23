import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilialeCommandeComponent } from './filiale-commande.component';

describe('FilialeCommandeComponent', () => {
  let component: FilialeCommandeComponent;
  let fixture: ComponentFixture<FilialeCommandeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FilialeCommandeComponent]
    });
    fixture = TestBed.createComponent(FilialeCommandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
