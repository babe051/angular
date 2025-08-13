import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../theme/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule, NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';

import { ClaimDetailsModule } from './claim-details/claim-details.module';
import { HttpClientModule } from '@angular/common/http';
import { ConsulterClaimsArchRoutingModule } from './consulter-claims-arch-routing.module';
import { ConsulterClaimsArchComponent } from './consulter-claims-arch.component';




@NgModule({
  imports: [
    CommonModule,
    ConsulterClaimsArchRoutingModule,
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
    ConsulterClaimsArchComponent,

  ],
  providers: [

  ],
})
export class ConsulterClaimsArchModule { }
