import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadcrumbPaging } from './breadcrumb-paging';

describe('BreadcrumbPaging', () => {
  let component: BreadcrumbPaging;
  let fixture: ComponentFixture<BreadcrumbPaging>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbPaging]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreadcrumbPaging);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
