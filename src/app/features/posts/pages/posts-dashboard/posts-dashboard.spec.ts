import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostsDashboard } from './posts-dashboard';

describe('PostsDashboard', () => {
  let component: PostsDashboard;
  let fixture: ComponentFixture<PostsDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostsDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostsDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
