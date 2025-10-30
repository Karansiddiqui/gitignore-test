import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IntakeformsPage } from './intakeforms.page';

const routes: Routes = [
  {
    path: '',
    component: IntakeformsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IntakeformsPageRoutingModule {}
