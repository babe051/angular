import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClaimDetailsComponent } from './claim-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbProgressbarModule, NgbPopoverModule, NgbTabsetModule, NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [ClaimDetailsComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgbProgressbarModule,
    NgbPopoverModule,
    NgbTabsetModule,
    NgbCollapseModule,
    SharedModule,
    HttpClientModule,
  ],
  exports: [
    ClaimDetailsComponent,


  ]
})
export class ClaimDetailsModule { }
