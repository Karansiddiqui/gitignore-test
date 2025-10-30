import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WalkInLandingPageRoutingModule } from './walk-in-landing-routing.module';

import { WalkInLandingPage } from './walk-in-landing.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WalkInLandingPageRoutingModule
  ],
  declarations: [WalkInLandingPage]
})
export class WalkInLandingPageModule {}
