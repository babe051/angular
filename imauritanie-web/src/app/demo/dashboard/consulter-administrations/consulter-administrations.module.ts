import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../theme/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbPopoverModule, NgbProgressbarModule, NgbTabsetModule, NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { ConsulterAdminstrationRoutingModule } from './consulter-administrations-routing.module';
import { ConsulterAdminstrationComponent } from './consulter-administrations.component';
import { HttpClientModule } from '@angular/common/http';




@NgModule({
  imports: [
    CommonModule,
    ConsulterAdminstrationRoutingModule,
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
    ConsulterAdminstrationComponent,
  ],
  providers: [

  ],
})
export class ConsulterAdminstrationModule { }
