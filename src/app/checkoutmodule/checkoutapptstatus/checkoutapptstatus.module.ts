import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckoutapptstatusPageRoutingModule } from './checkoutapptstatus-routing.module';

import { CheckoutapptstatusPage } from './checkoutapptstatus.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckoutapptstatusPageRoutingModule
  ],
  declarations: [CheckoutapptstatusPage]
})
export class CheckoutapptstatusPageModule {}
