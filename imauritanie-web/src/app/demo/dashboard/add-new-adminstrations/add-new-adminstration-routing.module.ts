import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {AddNewAdministrationComponent} from './add-new-adminstration.component';

const routes: Routes = [
  {
    path: '',
    component: AddNewAdministrationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AddNewAdminstrationRoutingModule { }
