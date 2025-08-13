import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterClaimsArchComponent } from './consulter-claims-arch.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterClaimsArchComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterClaimsArchRoutingModule { }
