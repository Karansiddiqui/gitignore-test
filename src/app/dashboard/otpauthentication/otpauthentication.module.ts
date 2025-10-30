import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OtpauthenticationPageRoutingModule } from './otpauthentication-routing.module';

import { OtpauthenticationPage } from './otpauthentication.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OtpauthenticationPageRoutingModule
  ],
  declarations: [OtpauthenticationPage]
})
export class OtpauthenticationPageModule {}
