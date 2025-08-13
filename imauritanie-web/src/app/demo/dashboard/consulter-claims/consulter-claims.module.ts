import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../theme/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule, NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { ConsulterClaimsRoutingModule } from './consulter-claims-routing.module';
import { ConsulterClaimsComponent } from './consulter-claims.component';
import { ClaimDetailsModule } from './claim-details/claim-details.module';
import { HttpClientModule } from '@angular/common/http';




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
    ConsulterClaimsComponent,

  ],
  providers: [

  ],
})
export class ConsulterClaimsModule { }
