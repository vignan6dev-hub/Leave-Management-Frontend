import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar.component';
import { Router } from '@angular/router';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;
  let mockRouter: any;

  beforeEach(async () => {
    mockRouter = { navigate: jasmine.createSpy('navigate') };
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify({ name: 'Admin User' }));

    await TestBed.configureTestingModule({
      imports: [SidebarComponent],
      providers: [
        { provide: Router, useValue: mockRouter }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set userName from local storage on init', () => {
    expect(component.userName).toBe('Admin User');
  });

  it('should navigate to provided link', () => {
    component.navigateTo({ link: 'test-link' });
    expect(mockRouter.navigate).toHaveBeenCalledWith(['test-link']);
  });
});
