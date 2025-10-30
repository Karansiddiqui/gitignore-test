import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ShowscanimagePageRoutingModule } from './showscanimage-routing.module';

import { ShowscanimagePage } from './showscanimage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ShowscanimagePageRoutingModule
  ],
  declarations: [ShowscanimagePage]
})
export class ShowscanimagePageModule {}
