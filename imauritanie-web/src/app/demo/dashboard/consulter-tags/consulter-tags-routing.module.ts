import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterTagsComponent } from './consulter-tags.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterTagsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterClaimsRoutingModule { }
