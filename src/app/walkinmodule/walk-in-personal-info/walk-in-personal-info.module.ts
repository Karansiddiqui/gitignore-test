import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WalkInPersonalInfoPageRoutingModule } from './walk-in-personal-info-routing.module';

import { WalkInPersonalInfoPage } from './walk-in-personal-info.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WalkInPersonalInfoPageRoutingModule
  ],
  declarations: [WalkInPersonalInfoPage]
})
export class WalkInPersonalInfoPageModule {}
