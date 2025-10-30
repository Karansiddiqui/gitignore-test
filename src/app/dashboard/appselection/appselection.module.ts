import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AppselectionPageRoutingModule } from './appselection-routing.module';

import { AppselectionPage } from './appselection.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AppselectionPageRoutingModule
  ],
  declarations: [AppselectionPage]
})
export class AppselectionPageModule {}
