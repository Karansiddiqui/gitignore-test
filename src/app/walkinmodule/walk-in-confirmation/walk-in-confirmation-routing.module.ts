import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WalkInConfirmationPage } from './walk-in-confirmation.page';

const routes: Routes = [
  {
    path: '',
    component: WalkInConfirmationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WalkInConfirmationPageRoutingModule {}
