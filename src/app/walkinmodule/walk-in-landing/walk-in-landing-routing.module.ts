import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WalkInLandingPage } from './walk-in-landing.page';

const routes: Routes = [
  {
    path: '',
    component: WalkInLandingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WalkInLandingPageRoutingModule {}
