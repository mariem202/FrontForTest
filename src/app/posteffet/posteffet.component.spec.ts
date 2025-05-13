import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PosteffetComponent } from './posteffet.component';

describe('PosteffetComponent', () => {
  let component: PosteffetComponent;
  let fixture: ComponentFixture<PosteffetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PosteffetComponent]
    });
    fixture = TestBed.createComponent(PosteffetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
