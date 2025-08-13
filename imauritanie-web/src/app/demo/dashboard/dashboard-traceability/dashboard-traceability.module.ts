import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardTraceabilityComponent } from './dashboard-traceability.component';
import { DashboardTraceabilityAnalyticsRoutingModule } from './dashboard-traceability-routing.module';
import { NgbDropdownModule, NgbCollapseModule, NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [DashboardTraceabilityComponent],
  imports: [
    CommonModule,
    DashboardTraceabilityAnalyticsRoutingModule,
    NgbDropdownModule,
    NgbCollapseModule,
    NgbAccordionModule,
    SharedModule,
    HttpClientModule,
  ], exports: [DashboardTraceabilityComponent]
})
export class DashboardTraceabilityModule { }
