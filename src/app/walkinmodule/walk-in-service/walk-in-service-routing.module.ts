import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WalkInServicePage } from './walk-in-service.page';

const routes: Routes = [
  {
    path: '',
    component: WalkInServicePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WalkInServicePageRoutingModule {}
