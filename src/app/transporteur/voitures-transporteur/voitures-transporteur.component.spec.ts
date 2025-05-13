import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoituresTransporteurComponent } from './voitures-transporteur.component';

describe('VoituresTransporteurComponent', () => {
  let component: VoituresTransporteurComponent;
  let fixture: ComponentFixture<VoituresTransporteurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VoituresTransporteurComponent]
    });
    fixture = TestBed.createComponent(VoituresTransporteurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
