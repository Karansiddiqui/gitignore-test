import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CheckoutapptstatusPage } from './checkoutapptstatus.page';

const routes: Routes = [
  {
    path: '',
    component: CheckoutapptstatusPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CheckoutapptstatusPageRoutingModule {}
