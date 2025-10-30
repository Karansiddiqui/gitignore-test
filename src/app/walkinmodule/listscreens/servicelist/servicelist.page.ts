import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GlobalconstService } from '../../../common/globalconst.service';

@Component({
    selector: 'app-servicelist',
    templateUrl: './servicelist.page.html',
    styleUrls: ['./servicelist.page.scss'],
    standalone: false
})
export class ServicelistPage implements OnInit {

  serviceDetails = new Array();

  constructor(public modalController: ModalController) { }

  ngOnInit() {
    this.serviceDetails = GlobalconstService.getServiceListData;
  }

  closeModal(){
    if (this.modalController) {
      this.modalController.dismiss().then(() => { this.modalController = null; });
    }
  }

  selectService(servicename, serviceid) {
    this.modalController.dismiss(servicename + '?' + serviceid);
  }

}
