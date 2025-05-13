import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdMethodeComponent } from './ad-methode.component';

describe('AdMethodeComponent', () => {
  let component: AdMethodeComponent;
  let fixture: ComponentFixture<AdMethodeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdMethodeComponent]
    });
    fixture = TestBed.createComponent(AdMethodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
