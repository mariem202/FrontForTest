import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejetDialogComponent } from './rejet-dialog.component';

describe('RejetDialogComponent', () => {
  let component: RejetDialogComponent;
  let fixture: ComponentFixture<RejetDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RejetDialogComponent]
    });
    fixture = TestBed.createComponent(RejetDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
