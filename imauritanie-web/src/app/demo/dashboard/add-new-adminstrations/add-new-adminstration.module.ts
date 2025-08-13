import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AddNewAdminstrationRoutingModule } from './add-new-adminstration-routing.module';
import { AddNewAdministrationComponent } from './add-new-adminstration.component';
import {SharedModule} from '../../../theme/shared/shared.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule} from '@ng-bootstrap/ng-bootstrap';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { StorageServiceModule } from 'angular-webstorage-service';
import { RolesModule } from '../roles/roles.module';


@NgModule({
  imports: [
    CommonModule,
    AddNewAdminstrationRoutingModule,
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
    AddNewAdministrationComponent,
  ],
  providers : [
    HttpClient
  ]
})
export class AddNewAdminstrationModule { }
