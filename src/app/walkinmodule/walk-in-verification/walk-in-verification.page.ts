import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

@Component({
    selector: 'app-walk-in-verification',
    templateUrl: './walk-in-verification.page.html',
    styleUrls: ['./walk-in-verification.page.scss'],
    standalone: false
})
export class WalkInVerificationPage implements OnInit {
appVersion: any;

  verifyPageLabels: any;
  verifyPageData: any;
  verifyPageFields: any;
  serviceInfo: any;
  providersList: any;

  verifyPageDataArray = new Array();
  todaydate: any;
  todaytime: any;
  homeTitle: any;
  callHelpFlag: any;
  clientLogoURL: any;

  stars = "**********";
  
  Object = Object;
  customerId: any;
  verifyData: any;
  loadFlag: boolean = false;

  constructor(
    private router: Router,
    private httpClient: HttpClient,
    public alertController: AlertController,
    public loadingService: LoadingService,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private storage: Storage,
  ) { 
    this.loadFlag = false;

    this.storage.get('onlineStepsData').then((stepsData) => {
      console.log("stepsData :: ", stepsData);
      stepsData.forEach((item: any) => {
        if (item.type === "walkin" && item.folderName === "verify-appt-details") {
          this.verifyData = item;
        }
      })

      this.storage.get('clientcode').then((clientcode) => {
          GlobalconstService.clientCode = clientcode;
        });
    })
   }

  startTime() {
    let intervalVar = setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }.bind(this),500)
  }

  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
        if (item.pageName === "Book - Verification") {
            pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.appVersion = this.globalserviceService.appVersion();
    this.startTime();
    this.callHelpFlag = GlobalconstService.callHelpFlag;
    this.homeTitle = GlobalconstService.homeTitle;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.serviceInfo =  GlobalconstService.getLocResSerInfoServiceInfo;

    this.getVerifyPageData();
  }

  getVerifyPageData() {
    let APItoken = this.globalserviceService.createCCSessionId("getAppointmentVerify");
    this.appresourceService.getAppointmentVerify(GlobalconstService.clientCode, APItoken, 
      GlobalconstService.onlinedevice, GlobalconstService.scheduleId, GlobalconstService.langCode, 
      GlobalconstService.transId, GlobalconstService.ccSessionId)
    .subscribe((response: any) => {
      console.log("getVerifyPageData :: ", response);

      if (response.status) {
        this.globalserviceService.addKiosklogging("Going to WalkIn Verify Page", "Calling on page load", "getAppointmentVerify", "", "WalkIn Verification");

        this.loadingService.dismiss();
        this.verifyPageDataArray = [];
        let displayKeysArray = response.data.displayKeys.split("|");
        let displayItems = response.data.displayItems.split("|");
        let displayLabels = response.data.displayLabels.split("|");
        let displayValues = response.data.displayValues.split("|");
        let valData: any;

        for(let i in displayKeysArray) {
          displayItems.forEach(displayitem => {
            if(displayKeysArray[i] == displayitem) {

              if (displayKeysArray[i] == "apptDateTime") {
                let apptDateTimeLabelArray = displayLabels[i].split('&');
                let apptDateTimeValueArray = displayValues[i].split(' ');

                let data1: any;
                let data2: any;

                data1 = {
                  key: displayKeysArray[i],
                  label: apptDateTimeLabelArray[0],
                  value: apptDateTimeValueArray[0] + ' ' + apptDateTimeValueArray[1] + ' ' + apptDateTimeValueArray[2] + ' ' + apptDateTimeValueArray[3]
                }
                this.verifyPageDataArray.push(data1);

                data2 = {
                  key: displayKeysArray[i],
                  label: apptDateTimeLabelArray[1],
                  value: apptDateTimeValueArray[4] + ' ' + apptDateTimeValueArray[5]
                }
                this.verifyPageDataArray.push(data2);
              }
              else {
                valData = {
                  key: displayKeysArray[i],
                  label: displayLabels[i],
                  value: displayValues[i]
                }
                this.verifyPageDataArray.push(valData);
              }
            }
          })
        }
        console.log("verifyPageDataArray :: ", this.verifyPageDataArray);
        this.loadFlag = true;
      }
      else {
        this.loadingService.dismiss();
          this.errorAlert(response.errorMessage);
      }
    },
    (error) => {
      this.loadingService.dismiss();

      if (error.status == 0) {
      this.errorAlert(GlobalconstService.internetErrorMessage);
      }
      else {
        this.errorAlert(error.error.errors.message);
      }
    })
  }

  bookAppmnt() {
    this.loadingService.present();
    let APItoken = this.globalserviceService.createCCSessionId("bookAppointment");

    this.appresourceService.bookAppointment(GlobalconstService.clientCode, GlobalconstService.langCode, 
      GlobalconstService.onlinedevice, APItoken, GlobalconstService.scheduleId, GlobalconstService.customerId,
    GlobalconstService.transId, GlobalconstService.ccSessionId).subscribe((response: any) => {
      console.log("bookAppointment :: ", response);

      if (response.status) {
        this.globalserviceService.addKiosklogging("Book Appt button click in WalkIn Verify Page", "Calling on book appt click", "bookAppointment", "", "WalkIn Verification");

        this.loadingService.dismiss();
        GlobalconstService.bookAppointmentPageData  = response;

        this.router.navigate(['/walk-in-confirmation']);
      }
      else {
        this.loadingService.dismiss();
        this.globalserviceService.errorAlert(response.errorMessage);
      }
    },
    (error) => {
      this.loadingService.dismiss();

      if (error.status == 0) {
       this.globalserviceService.errorAlert(GlobalconstService.internetErrorMessage);
      }
      else {
        this.globalserviceService.errorAlert(error.error.errors.message);
      }
    })
  }

  verifyBack() {
    this.router.navigate(['/walk-in-personal-info']);
  }

  async errorAlert(message: string) {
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
          this.router.navigate(['/apphome']);
        }
      }]
    });
    await alert.present();
  }
}
