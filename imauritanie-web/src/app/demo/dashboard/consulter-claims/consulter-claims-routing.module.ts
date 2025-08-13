import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterClaimsComponent } from './consulter-claims.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterClaimsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterClaimsRoutingModule { }
