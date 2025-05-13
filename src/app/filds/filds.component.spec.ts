import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FildsComponent } from './filds.component';

describe('FildsComponent', () => {
  let component: FildsComponent;
  let fixture: ComponentFixture<FildsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FildsComponent]
    });
    fixture = TestBed.createComponent(FildsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
