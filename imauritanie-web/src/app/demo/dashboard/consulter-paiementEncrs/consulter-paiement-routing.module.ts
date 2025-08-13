import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterPaiementEncrsComponent } from './consulter-paiement.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterPaiementEncrsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterPaiementEncrsRoutingModule { }
