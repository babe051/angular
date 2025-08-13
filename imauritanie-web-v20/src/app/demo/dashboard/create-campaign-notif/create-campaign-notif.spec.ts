import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCampaignNotif } from './create-campaign-notif';

describe('CreateCampaignNotif', () => {
  let component: CreateCampaignNotif;
  let fixture: ComponentFixture<CreateCampaignNotif>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCampaignNotif]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCampaignNotif);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
