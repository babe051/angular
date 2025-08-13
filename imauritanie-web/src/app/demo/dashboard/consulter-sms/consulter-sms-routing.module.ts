import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterSMSComponent } from './consulter-sms.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterSMSComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterSMSRoutingModule { }
