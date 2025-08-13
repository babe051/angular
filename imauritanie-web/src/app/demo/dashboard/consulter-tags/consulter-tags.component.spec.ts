import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsulterTagsComponent } from './consulter-tags.component';


describe('ConsulterTagsComponent', () => {
  let component: ConsulterTagsComponent;
  let fixture: ComponentFixture<ConsulterTagsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterTagsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterTagsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
