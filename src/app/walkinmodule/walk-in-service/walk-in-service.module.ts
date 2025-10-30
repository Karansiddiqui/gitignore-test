import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WalkInServicePageRoutingModule } from './walk-in-service-routing.module';

import { WalkInServicePage } from './walk-in-service.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WalkInServicePageRoutingModule
  ],
  declarations: [WalkInServicePage]
})
export class WalkInServicePageModule {}
