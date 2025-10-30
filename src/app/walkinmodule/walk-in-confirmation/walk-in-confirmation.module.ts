import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WalkInConfirmationPageRoutingModule } from './walk-in-confirmation-routing.module';

import { WalkInConfirmationPage } from './walk-in-confirmation.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WalkInConfirmationPageRoutingModule
  ],
  declarations: [WalkInConfirmationPage]
})
export class WalkInConfirmationPageModule {}
