import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CheckinconfirmationPage } from './checkinconfirmation.page';

const routes: Routes = [
  {
    path: '',
    component: CheckinconfirmationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CheckinconfirmationPageRoutingModule {}
