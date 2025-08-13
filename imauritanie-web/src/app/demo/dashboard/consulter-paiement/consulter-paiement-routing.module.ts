import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterPaiementComponent } from './consulter-paiement.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterPaiementComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterPaiementRoutingModule { }
