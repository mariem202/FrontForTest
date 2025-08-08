import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FactureGeneratorComponent } from './facture-generator.component';

describe('FactureGeneratorComponent', () => {
  let component: FactureGeneratorComponent;
  let fixture: ComponentFixture<FactureGeneratorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FactureGeneratorComponent]
    });
    fixture = TestBed.createComponent(FactureGeneratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
