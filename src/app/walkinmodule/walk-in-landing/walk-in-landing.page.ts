import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';
import { DomSanitizer} from '@angular/platform-browser';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

@Component({
    selector: 'app-walk-in-landing',
    templateUrl: './walk-in-landing.page.html',
    styleUrls: ['./walk-in-landing.page.scss'],
    standalone: false
})
export class WalkInLandingPage implements OnInit {

  appVersion: any;
    
    pageContent: any;
    todaydate: any;
    todaytime: any;
    homeTitle: any;
    callHelpFlag: any;
    clientLogoURL: any;
  
    constructor(
      public httpClient: HttpClient,
      public alertController: AlertController,
      public modalController: ModalController,
      private router: Router,
      private storage: Storage,
      private appresourceService: AppresourceService,
      private globalserviceService: GlobalserviceService,
      private loadingService: LoadingService,
      private sanitizer: DomSanitizer,
    ) {}
  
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
            if (item.pageName === "Book - Landing") {
                pageId = item.id;
            }
        });
        this.globalserviceService.updateTransaction(pageId);
      }); 
    }
  
    ionViewWillEnter() {
      this.startTime();

      this.appVersion = this.globalserviceService.appVersion();
      this.callHelpFlag = GlobalconstService.callHelpFlag;
      this.homeTitle = GlobalconstService.homeTitle;
      this.clientLogoURL = GlobalconstService.clientLogoURL;
    }
  
    ngOnInit() {
      this.getOnlineLandingPage();
    }
  
    backClicked() {
      this.router.navigate(['/apphome']);
    }
    
    getOnlineLandingPage() {
  
      this.loadingService.present();
      this.appresourceService.getOnlineLandingPage(GlobalconstService.clientCode, 
        GlobalconstService.langCode, GlobalconstService.schdevice, 
        GlobalconstService.isMobile, GlobalconstService.ccSessionId)
      .subscribe((response: any) => {
        console.log("getOnlineLandingPage :: ", response);
        this.loadingService.dismiss();
  
        if (response.status) {
          this.pageContent = "";

          this.globalserviceService.addKiosklogging("Going to WalkIn Landing page", "Calling inside getOnlineLandingPage", "getOnlineLandingPage", "", "WalkIn Landing");
  
          if(response.data.landingPageText) {
            this.pageContent = this.sanitizer.bypassSecurityTrustHtml(response.data.landingPageText);
          }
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
  
    landingNext() {
      this.appresourceService.getOnlineSteps(GlobalconstService.clientCode, GlobalconstService.langCode, 
        GlobalconstService.onlinedevice, GlobalconstService.isMobile, GlobalconstService.ccSessionId)
      .subscribe((response: any) => {
        console.log("getOnlineSteps :: ", response);
        
        if (response.status) {
          this.globalserviceService.addKiosklogging("WalkIn Landing page Next button click", "Calling inside getOnlineSteps", "getOnlineSteps", "", "WalkIn Landing");

          this.storage.set('onlineStepsData', response.data.steps);
          this.router.navigate(['/walk-in-service']);
        }
        else {
          this.errorAlert(response.errorMessage);
        }
      },
      (error) => {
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
  
