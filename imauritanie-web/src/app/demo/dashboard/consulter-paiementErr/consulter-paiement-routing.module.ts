import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterPaiementErrComponent } from './consulter-paiement.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterPaiementErrComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterPaiementErrRoutingModule { }
