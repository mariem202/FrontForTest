import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommandeJourMemeComponent } from './commande-jour-meme.component';

describe('CommandeJourMemeComponent', () => {
  let component: CommandeJourMemeComponent;
  let fixture: ComponentFixture<CommandeJourMemeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CommandeJourMemeComponent]
    });
    fixture = TestBed.createComponent(CommandeJourMemeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
