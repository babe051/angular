import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../theme/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule, NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';

import { HttpClientModule } from '@angular/common/http';
import { ConsulterCategorieRoutingModule } from './consulter-categorie-routing.module';
import { ConsulterCategorieComponent } from './consulter-categorie.component';




@NgModule({
  imports: [
    CommonModule,
    ConsulterCategorieRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgbProgressbarModule,
    NgbPopoverModule,
    NgbTabsetModule,
    NgbCollapseModule,
    HttpClientModule,
  ],
  declarations: [
    ConsulterCategorieComponent,
  ],
  providers: [

  ],
})
export class ConsulterCategorieModule { }
