import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WalkInVerificationPageRoutingModule } from './walk-in-verification-routing.module';

import { WalkInVerificationPage } from './walk-in-verification.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WalkInVerificationPageRoutingModule
  ],
  declarations: [WalkInVerificationPage]
})
export class WalkInVerificationPageModule {}
