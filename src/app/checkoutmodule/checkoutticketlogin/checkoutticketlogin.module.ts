import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckoutticketloginPageRoutingModule } from './checkoutticketlogin-routing.module';

import { CheckoutticketloginPage } from './checkoutticketlogin.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckoutticketloginPageRoutingModule
  ],
  declarations: [CheckoutticketloginPage]
})
export class CheckoutticketloginPageModule {}
