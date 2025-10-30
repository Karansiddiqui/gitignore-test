import { Component, OnInit } from '@angular/core';
import { ModalController, NavParams, AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

import { OtpauthenticationtextPage } from '../../dashboard/otpauthenticationtext/otpauthenticationtext.page';

@Component({
    selector: 'app-otpauthentication',
    templateUrl: './otpauthentication.page.html',
    styleUrls: ['./otpauthentication.page.scss'],
    standalone: false
})
export class OtpauthenticationPage implements OnInit {

  otpFlag: boolean = false;
  byemail: boolean = false;
  bysms: boolean = false;
  authRadioValList: any;

  constructor(
    public httpClient: HttpClient,
    public modalController: ModalController,
    public alertController: AlertController,
    private navParams: NavParams,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.authRadioValList = this.navParams.get('value');
  }

  authRadioChanged(value:any) {
    this.byemail = false;
    this.byemail = false;
    this.otpFlag = false;

    if (value == 1) {
      this.byemail = true;
    } 

    if (value == 2) {
      this.bysms = true;
    }
  }

  authSubmitClicked() {
    this.otpFlag = false;

    if (!this.byemail && !this.bysms) {
      this.otpFlag = true;
    }
    else {
      this.loadingService.present();
      let APItoken = this.globalserviceService.createCCSessionId("sendOTP");
      var form = {
        byEmail: this.byemail,
        bySMS: this.bysms,
        device: GlobalconstService.device,
        ipAddress: "",
        username: GlobalconstService.userName
      }

      this.appresourceService.sendOTP(form, APItoken, GlobalconstService.clientCode, 
        GlobalconstService.langCode, GlobalconstService.device, GlobalconstService.transId, 
        APItoken).subscribe((result: any) => {
        console.log("sendOTP :: ", result);

        if (result.status) {
          this.loadingService.dismiss();
          this.globalserviceService.addKiosklogging("send OTP button click", "Calling inside sendOTP API", "sendOTP", result, "One Time Passcode");

          this.modalController.dismiss({
            'dismissed': true
          });
          this.presentModal();
        }  
        else {
          this.loadingService.dismiss();
          this.errorAlert(result.errorMessage, 1);
        }
      },
      (error) => {
        this.loadingService.dismiss();
        if (error.status == 0) {
         this.errorAlert(GlobalconstService.internetErrorMessage, 0);
        }
        else {
          this.errorAlert(GlobalconstService.errorMessage, 0);
        }
      })
    }
  };

  async presentModal() {
    const modal = await this.modalController.create({
      component: OtpauthenticationtextPage,
      cssClass: 'my-custom-class',
      backdropDismiss: false,
      id:'modal2'
    });
    return await modal.present();
  }

  authCancelClicked() {
    this.byemail = false;
    this.byemail = false;
    this.otpFlag = false;

    this.modalController.dismiss({
      'dismissed': true
    });
  };

  async errorAlert(message: string, status: any) {
    const alert = await this.alertController.create({
      header: 'Error',
      subHeader: '',
      message: message,
      cssClass: 'alertcss',
      backdropDismiss: false,
      buttons: [{
        text: 'Ok',
        cssClass: 'alertButton',
        handler: (blah) => {
          if (status == 0) 
            // API Error
            this.authCancelClicked();
          else;
          // Response Error
        }
      }]
    });
    await alert.present();
  }
}
