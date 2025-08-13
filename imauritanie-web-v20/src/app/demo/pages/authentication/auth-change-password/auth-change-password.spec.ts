import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthChangePassword } from './auth-change-password';

describe('AuthChangePassword', () => {
  let component: AuthChangePassword;
  let fixture: ComponentFixture<AuthChangePassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthChangePassword]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthChangePassword);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
