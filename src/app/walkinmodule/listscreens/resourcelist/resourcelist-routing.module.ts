import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ResourcelistPage } from './resourcelist.page';

const routes: Routes = [
  {
    path: '',
    component: ResourcelistPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ResourcelistPageRoutingModule {}
