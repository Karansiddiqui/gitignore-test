import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { GlobalconstService } from '../../../common/globalconst.service';

@Component({
    selector: 'app-departmentlist',
    templateUrl: './departmentlist.page.html',
    styleUrls: ['./departmentlist.page.scss'],
    standalone: false
})
export class DepartmentlistPage implements OnInit {

  departmentDetails: any;

  constructor(public modalController: ModalController) { }

  ngOnInit() {
    this.departmentDetails = GlobalconstService.getDepartmentListData;
  }

  closeModal(){
    if (this.modalController) {
      this.modalController.dismiss().then(() => { this.modalController = null; });
    }
  }

  selectDepartment(departmentname, departmentid) {
    this.modalController.dismiss(departmentname + '?' + departmentid);
  }

}