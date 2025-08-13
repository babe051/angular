import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsultNotificationsComponent } from './consulter-notifications.component';

const routes: Routes = [
  {
    path: '',
    component: ConsultNotificationsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsultNotificationsRoutingModule { }