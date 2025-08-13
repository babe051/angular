import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import {SharedModule} from '../../../theme/shared/shared.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule} from '@ng-bootstrap/ng-bootstrap';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { StorageServiceModule } from 'angular-webstorage-service';
import { RolesModule } from '../roles/roles.module';
import { CreateNotifRoutingModule } from './add-new-notif-routing.module';
import { CreateNotifComponent } from './add-new-notif.component';

@NgModule({
  imports: [
    CommonModule,
    CreateNotifRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgbProgressbarModule,
    NgbPopoverModule,
    NgbTabsetModule,
    HttpClientModule,
    StorageServiceModule,   
    RolesModule,
  ],
  declarations: [
    CreateNotifComponent,
  ],
  providers : [
    HttpClient
  ]
})
export class CreateNNotifModule { }
