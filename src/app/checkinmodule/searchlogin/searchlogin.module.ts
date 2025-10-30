import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SearchloginPageRoutingModule } from './searchlogin-routing.module';

import { SearchloginPage } from './searchlogin.page';
import { MaskssnPipe } from '../../common/pipes/maskssn.pipe';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SearchloginPageRoutingModule
  ],
  declarations: [SearchloginPage]
})
export class SearchloginPageModule {}
