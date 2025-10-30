import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WalkInPersonalInfoPage } from './walk-in-personal-info.page';

const routes: Routes = [
  {
    path: '',
    component: WalkInPersonalInfoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WalkInPersonalInfoPageRoutingModule {}
