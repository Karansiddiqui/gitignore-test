import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AdvsettingsPageRoutingModule } from './advsettings-routing.module';

import { AdvsettingsPage } from './advsettings.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AdvsettingsPageRoutingModule
  ],
  declarations: [AdvsettingsPage]
})
export class AdvsettingsPageModule {}
