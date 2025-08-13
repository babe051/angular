import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ConsulterTransactionsComponent } from './consulter-transactions.component';

const routes: Routes = [
  {
    path: '',
    component: ConsulterTransactionsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConsulterTransactionsRoutingModule { }
