import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WalkInVerificationPage } from './walk-in-verification.page';

const routes: Routes = [
  {
    path: '',
    component: WalkInVerificationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WalkInVerificationPageRoutingModule {}
