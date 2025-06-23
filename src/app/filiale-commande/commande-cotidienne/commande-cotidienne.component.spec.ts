import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommandeCotidienneComponent } from './commande-cotidienne.component';

describe('CommandeCotidienneComponent', () => {
  let component: CommandeCotidienneComponent;
  let fixture: ComponentFixture<CommandeCotidienneComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CommandeCotidienneComponent]
    });
    fixture = TestBed.createComponent(CommandeCotidienneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
