import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SurveyloginPageRoutingModule } from './surveylogin-routing.module';

import { SurveyloginPage } from './surveylogin.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SurveyloginPageRoutingModule
  ],
  declarations: [SurveyloginPage]
})
export class SurveyloginPageModule {}
