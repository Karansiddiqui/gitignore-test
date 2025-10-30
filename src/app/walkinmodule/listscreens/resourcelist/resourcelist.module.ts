import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ResourcelistPageRoutingModule } from './resourcelist-routing.module';

import { ResourcelistPage } from './resourcelist.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ResourcelistPageRoutingModule
  ],
  declarations: [ResourcelistPage]
})
export class ResourcelistPageModule {}
