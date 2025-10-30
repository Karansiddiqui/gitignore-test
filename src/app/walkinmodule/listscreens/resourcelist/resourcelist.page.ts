import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GlobalconstService } from '../../../common/globalconst.service';

@Component({
    selector: 'app-resourcelist',
    templateUrl: './resourcelist.page.html',
    styleUrls: ['./resourcelist.page.scss'],
    standalone: false
})
export class ResourcelistPage implements OnInit {

  resourceDetails = new Array();

  constructor(public modalController: ModalController) { }

  ngOnInit() {
    this.resourceDetails = GlobalconstService.getResourceListData;
  }

  closeModal(){
    if (this.modalController) {
      this.modalController.dismiss().then(() => { this.modalController = null; });
    }
  }

  selectResource(resourcename, resourceid) {
    this.modalController.dismiss(resourcename + '?' + resourceid);
  }

}
