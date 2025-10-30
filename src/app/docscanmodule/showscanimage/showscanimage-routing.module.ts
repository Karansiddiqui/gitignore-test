import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ShowscanimagePage } from './showscanimage.page';

const routes: Routes = [
  {
    path: '',
    component: ShowscanimagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ShowscanimagePageRoutingModule {}
