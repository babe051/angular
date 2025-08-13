import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterCategorieComponent } from './consulter-categorie.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterCategorieComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterCategorieRoutingModule { }
