import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';


import { SharedModule } from '../../../theme/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule } from '@ng-bootstrap/ng-bootstrap';
import { StorageServiceModule } from 'angular-webstorage-service';
import { ConsulterTransactionsRoutingModule } from './consulter-transactions-routing.module';
import { ConsulterTransactionsComponent } from './consulter-transactions.component';




@NgModule({
  imports: [
    CommonModule,
    ConsulterTransactionsRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgbProgressbarModule,
    NgbPopoverModule,
    NgbTabsetModule,
    StorageServiceModule,

  ],
  declarations: [
    ConsulterTransactionsComponent,
  ],
  providers: [
  ],
  exports: [
    ConsulterTransactionsComponent
  ]
})
export class ConsulterTransactionsModule { }
