import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SearchloginPage } from './searchlogin.page';

const routes: Routes = [
  {
    path: '',
    component: SearchloginPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SearchloginPageRoutingModule {}
