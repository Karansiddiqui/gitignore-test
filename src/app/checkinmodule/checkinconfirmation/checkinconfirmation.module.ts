import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckinconfirmationPageRoutingModule } from './checkinconfirmation-routing.module';

import { CheckinconfirmationPage } from './checkinconfirmation.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckinconfirmationPageRoutingModule
  ],
  declarations: [CheckinconfirmationPage]
})
export class CheckinconfirmationPageModule {}
