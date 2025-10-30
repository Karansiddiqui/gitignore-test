import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AppselectionPage } from './appselection.page';

const routes: Routes = [
  {
    path: '',
    component: AppselectionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AppselectionPageRoutingModule {}
