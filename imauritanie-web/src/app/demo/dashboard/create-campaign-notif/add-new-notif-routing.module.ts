import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {CreateNotifComponent} from './add-new-notif.component';

const routes: Routes = [
  {
    path: '',
    component: CreateNotifComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CreateNotifRoutingModule { }
