import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SurveyloginPage } from './surveylogin.page';

const routes: Routes = [
  {
    path: '',
    component: SurveyloginPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SurveyloginPageRoutingModule {}
