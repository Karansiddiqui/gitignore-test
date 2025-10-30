import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GlobalconstService } from '../../../common/globalconst.service';

@Component({
    selector: 'app-procedurelist',
    templateUrl: './procedurelist.page.html',
    styleUrls: ['./procedurelist.page.scss'],
    standalone: false
})
export class ProcedurelistPage implements OnInit {

  procedureDetails = new Array();
  
  constructor(public modalController: ModalController) { }

  ngOnInit() {
    this.procedureDetails = GlobalconstService.getProcedureListData;
  }

  closeModal(){
    if (this.modalController) {
      this.modalController.dismiss().then(() => { this.modalController = null; });
    }
  }

  selectProcedure(procedurename, procedureid) {
    this.modalController.dismiss(procedurename + '?' + procedureid);
  }

}
