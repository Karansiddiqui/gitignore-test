import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CheckoutticketverifyPage } from './checkoutticketverify.page';

const routes: Routes = [
  {
    path: '',
    component: CheckoutticketverifyPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CheckoutticketverifyPageRoutingModule {}
