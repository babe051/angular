import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ConsultNotificationsRoutingModule } from './consulter-notifications-routing.module';
import { ConsultNotificationsComponent } from './consulter-notifications.component';
import { SharedModule } from '../../../theme/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbPopoverModule, NgbProgressbarModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';


@NgModule({
  imports: [
    CommonModule,
    ConsultNotificationsRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgbProgressbarModule,
    NgbPopoverModule,
    NgbTooltipModule
  ],
  declarations: [
    ConsultNotificationsComponent,
  ],
  exports: [
    ConsultNotificationsComponent
  ]
  // providers: [NotificationUpdateService],
})
export class ConsultNotificationsModule { }
