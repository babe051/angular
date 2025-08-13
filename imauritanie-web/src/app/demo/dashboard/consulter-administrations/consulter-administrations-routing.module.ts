import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterAdminstrationComponent } from './consulter-administrations.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterAdminstrationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterAdminstrationRoutingModule { }
