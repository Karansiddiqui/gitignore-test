import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckinapptdetailsPageRoutingModule } from './checkinapptdetails-routing.module';

import { CheckinapptdetailsPage } from './checkinapptdetails.page';
import { MaskssnPipe } from '../../common/pipes/maskssn.pipe';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckinapptdetailsPageRoutingModule
  ],
  declarations: [CheckinapptdetailsPage, MaskssnPipe]
})
export class CheckinapptdetailsPageModule {}
