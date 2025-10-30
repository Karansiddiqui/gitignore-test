import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProcedurelistPage } from './procedurelist.page';

const routes: Routes = [
  {
    path: '',
    component: ProcedurelistPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProcedurelistPageRoutingModule {}
