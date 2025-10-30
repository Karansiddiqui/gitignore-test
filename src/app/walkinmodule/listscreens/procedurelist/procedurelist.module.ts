import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProcedurelistPageRoutingModule } from './procedurelist-routing.module';

import { ProcedurelistPage } from './procedurelist.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProcedurelistPageRoutingModule
  ],
  declarations: [ProcedurelistPage]
})
export class ProcedurelistPageModule {}
