import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../theme/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule, NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';

import { HttpClientModule } from '@angular/common/http';
import { ConsulterClaimsRoutingModule } from './consulter-tags-routing.module';
import { ClaimDetailsModule } from '../consulter-claims/claim-details/claim-details.module';
import { ConsulterTagsComponent } from './consulter-tags.component';




@NgModule({
  imports: [
    CommonModule,
    ConsulterClaimsRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgbProgressbarModule,
    NgbPopoverModule,
    NgbTabsetModule,
    NgbCollapseModule,
    ClaimDetailsModule,
    HttpClientModule,
  ],
  declarations: [
    ConsulterTagsComponent,

  ],
  providers: [

  ],
})
export class ConsulterTagsModule { }
