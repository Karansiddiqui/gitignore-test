import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OtpauthenticationPage } from './otpauthentication.page';

const routes: Routes = [
  {
    path: '',
    component: OtpauthenticationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OtpauthenticationPageRoutingModule {}
