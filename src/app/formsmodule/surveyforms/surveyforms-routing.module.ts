import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SurveyformsPage } from './surveyforms.page';

const routes: Routes = [
  {
    path: '',
    component: SurveyformsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SurveyformsPageRoutingModule {}
