import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterTicketComponent } from './consulter-ticket.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterTicketComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterTicketRoutingModule { }
