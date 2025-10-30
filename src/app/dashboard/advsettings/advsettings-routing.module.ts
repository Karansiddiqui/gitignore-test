import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdvsettingsPage } from './advsettings.page';

const routes: Routes = [
  {
    path: '',
    component: AdvsettingsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdvsettingsPageRoutingModule {}
