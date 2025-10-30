import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GlobalconstService } from '../../../common/globalconst.service';

@Component({
    selector: 'app-locationlist',
    templateUrl: './locationlist.page.html',
    styleUrls: ['./locationlist.page.scss'],
    standalone: false
})
export class LocationlistPage implements OnInit {

  locationDetails: any;

  constructor(public modalController: ModalController) { }

  ngOnInit() {
    this.locationDetails = GlobalconstService.getLocationListData;
  }

  closeModal(){
    if (this.modalController) {
      this.modalController.dismiss().then(() => { this.modalController = null; });
    }
  }

  selectLocation(locationname, locationid) {
    this.modalController.dismiss(locationname + '?' + locationid);
  }


}
