import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OtpauthenticationtextPageRoutingModule } from './otpauthenticationtext-routing.module';

import { OtpauthenticationtextPage } from './otpauthenticationtext.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OtpauthenticationtextPageRoutingModule
  ],
  declarations: [OtpauthenticationtextPage]
})
export class OtpauthenticationtextPageModule {}
