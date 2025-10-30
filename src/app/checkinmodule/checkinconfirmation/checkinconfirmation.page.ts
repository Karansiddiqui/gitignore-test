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
    selector: 'app-checkinconfirmation',
    templateUrl: './checkinconfirmation.page.html',
    styleUrls: ['./checkinconfirmation.page.scss'],
    standalone: false
})
export class CheckinconfirmationPage implements OnInit {

  appVersion: any;

  todaydate: any;
  todaytime: any;
  homeTitle: any;
  callHelpFlag: any;
  clientLogoURL: any;
  waitingTime: any;
  tokenNumber: any;
  checkInConfirmPageFields: any;
  loadFlag: boolean = false;
  tokenInfoPageData: any;

  constructor(
    public httpClient: HttpClient,
    public alertController: AlertController,
    private router: Router,
    private storage: Storage,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
    ) { 
      this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
        let contentKeyArray = kioskAppPagesNew.checkin[2].contentKey.split('~');
        let contentValueArray = kioskAppPagesNew.checkin[2].contentValue.split('~');
        let dataText = {};

        for(var i in contentKeyArray) {   
          dataText[contentKeyArray[i]] = contentValueArray[i]; 
        }
        this.tokenInfoPageData = dataText;
        console.log("this.tokenInfoPageData :: ", this.tokenInfoPageData);

        this.storage.get('clientcode').then((clientcode) => {
          GlobalconstService.clientCode = clientcode;
        });
      });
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
        if (item.pageName === "Checkin - Confirmation") {
            pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }

  ionViewWillEnter() {
    this.startTime();

    this.globalserviceService.getObservable().subscribe((response) => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      GlobalconstService.callHelpFlag = response;
    });

    this.appVersion = this.globalserviceService.appVersion();
    this.callHelpFlag = GlobalconstService.callHelpFlag;
    this.homeTitle = GlobalconstService.homeTitle;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.tokenNumber = GlobalconstService.checkinTokenNumber;
    this.loadFlag = true;
  }

  ngOnInit() {}

  logOutClicked() {
    this.router.navigate(['/apphome']);
  }

  stopCallHelpClicked() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
    this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
      GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, APIToken, 
      GlobalconstService.transId, APIToken)
      .subscribe((response: any) => {
      console.log("stopCallHelp :: ", response);
      
      if (response.status) {
        this.loadingService.dismiss();

        this.storage.get('kioskMobilePageStates').then((pageValue) => {
          let pageId = 0;
          pageValue.forEach((item: any) => {
            if (item.pageName === "Stop Call Help") {
              pageId = item.id;
            }
          });
          this.globalserviceService.updateTransaction(pageId);
        });
        
        GlobalconstService.callHelpFlag = false;
        this.callHelpFlag = false;
        this.storage.set('deviceCallHelpFlag', false);

        GlobalconstService.canBeep = 'Y';
      } else {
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
        this.errorAlert(GlobalconstService.errorMessage);
      }
    })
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
