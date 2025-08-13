import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterUsers } from './consulter-users';

describe('ConsulterUsers', () => {
  let component: ConsulterUsers;
  let fixture: ComponentFixture<ConsulterUsers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterUsers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterUsers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
