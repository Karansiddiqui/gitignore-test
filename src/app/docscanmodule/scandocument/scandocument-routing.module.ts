import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ScandocumentPage } from './scandocument.page';

const routes: Routes = [
  {
    path: '',
    component: ScandocumentPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ScandocumentPageRoutingModule {}
