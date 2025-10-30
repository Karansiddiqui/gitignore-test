import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SurveyformsPageRoutingModule } from './surveyforms-routing.module';

import { SurveyformsPage } from './surveyforms.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SurveyformsPageRoutingModule
  ],
  declarations: [SurveyformsPage]
})
export class SurveyformsPageModule {}
