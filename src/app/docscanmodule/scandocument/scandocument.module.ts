import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ScandocumentPageRoutingModule } from './scandocument-routing.module';

import { ScandocumentPage } from './scandocument.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ScandocumentPageRoutingModule
  ],
  declarations: [ScandocumentPage]
})
export class ScandocumentPageModule {}
