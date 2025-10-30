import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IntakeformsPageRoutingModule } from './intakeforms-routing.module';

import { IntakeformsPage } from './intakeforms.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IntakeformsPageRoutingModule,
  ],
  declarations: [IntakeformsPage]
})
export class IntakeformsPageModule {}
