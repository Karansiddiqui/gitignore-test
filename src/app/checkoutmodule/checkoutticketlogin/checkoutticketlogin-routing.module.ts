import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CheckoutticketloginPage } from './checkoutticketlogin.page';

const routes: Routes = [
  {
    path: '',
    component: CheckoutticketloginPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CheckoutticketloginPageRoutingModule {}
