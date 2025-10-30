import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckoutticketverifyPageRoutingModule } from './checkoutticketverify-routing.module';

import { CheckoutticketverifyPage } from './checkoutticketverify.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckoutticketverifyPageRoutingModule
  ],
  declarations: [CheckoutticketverifyPage]
})
export class CheckoutticketverifyPageModule {}
