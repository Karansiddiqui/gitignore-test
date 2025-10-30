import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GlobalconstService } from '../../../common/globalconst.service';

@Component({
    selector: 'app-companylist',
    templateUrl: './companylist.page.html',
    styleUrls: ['./companylist.page.scss'],
    standalone: false
})
export class CompanylistPage implements OnInit {

  companyDetails: any;

  constructor(public modalController: ModalController) { }

  ngOnInit() {
    this.companyDetails = GlobalconstService.getCompanyListData;
  }

  closeModal(){
    if (this.modalController) {
      this.modalController.dismiss().then(() => { this.modalController = null; });
    }
  }

  selectCompany(companyname, companyid) {
    this.modalController.dismiss(companyname + '?' + companyid);
  }

}
