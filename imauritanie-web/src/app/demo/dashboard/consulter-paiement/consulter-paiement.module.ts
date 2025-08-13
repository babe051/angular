import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';


import { SharedModule } from '../../../theme/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule,NgbButtonsModule, NgbPaginationModule, NgbCollapseModule, NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { StorageServiceModule } from 'angular-webstorage-service';
import { ConsulterPaiementRoutingModule } from './consulter-paiement-routing.module';
import { ConsulterPaiementComponent } from './consulter-paiement.component';
import { HttpClientModule } from '@angular/common/http'
import { AngularFireFunctionsModule } from '@angular/fire/functions';
import { ConsulterTransactionsModule } from '../consulter-transactions/consulter-transactions.module';
import { DetailsDemandeModule } from '../consulter-demandes/details-demande/details-demande.module';
import { ClaimDetailsModule } from '../consulter-claims/claim-details/claim-details.module';
import { ConsultNotificationsModule } from '../consulter-notifications/consulter-notifications.module';

@NgModule({
  imports: [
    CommonModule,
    ConsulterPaiementRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgbProgressbarModule,
    NgbPopoverModule,
    NgbTabsetModule,
    StorageServiceModule,
    NgbCollapseModule,
    NgbAccordionModule,
    HttpClientModule,
    AngularFireFunctionsModule,
    ConsulterTransactionsModule,
    DetailsDemandeModule,
    ClaimDetailsModule,
    ConsultNotificationsModule,
    NgbButtonsModule, NgbPaginationModule,
  ],
  declarations: [
    ConsulterPaiementComponent,
  ],
  providers:[
    
  ],
})
export class ConsulterPaiementService { }
