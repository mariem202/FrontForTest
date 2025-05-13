import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostChequeComponent } from './post-cheque.component';

describe('PostChequeComponent', () => {
  let component: PostChequeComponent;
  let fixture: ComponentFixture<PostChequeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PostChequeComponent]
    });
    fixture = TestBed.createComponent(PostChequeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
