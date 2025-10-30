import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OtpauthenticationtextPage } from './otpauthenticationtext.page';

const routes: Routes = [
  {
    path: '',
    component: OtpauthenticationtextPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OtpauthenticationtextPageRoutingModule {}
