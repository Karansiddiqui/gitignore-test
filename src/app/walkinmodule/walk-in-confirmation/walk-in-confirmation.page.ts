import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

@Component({
    selector: 'app-walk-in-confirmation',
    templateUrl: './walk-in-confirmation.page.html',
    styleUrls: ['./walk-in-confirmation.page.scss'],
    standalone: false
})
export class WalkInConfirmationPage implements OnInit {

  appVersion: any;
 
  getBasicLocationsAPI: any;
  getMessagesAPI: any;
  getListOfDocsTOBringAPI: any;
   
  confirmPageLabels: any;
  confirmPageData: any;
  confirmPageFields: any;
  serviceInfo: any;
 
  confirmPageDataArray = new Array();
  todaydate: any;
  todaytime: any;
  homeTitle: any;
  callHelpFlag: any;
  clientLogoURL: any;
 
  Object = Object;
 
  stars = "**********";
  loadFlag: boolean = false;
   
   constructor(
     private router: Router,
     private storage: Storage,
     public alertController: AlertController,
     public loadingService: LoadingService,
     private appresourceService: AppresourceService,
     private globalserviceService: GlobalserviceService,
   ) { 
    this.loadFlag = false;
    this.storage.get('onlineStepsData').then((stepsData) => {
      console.log("stepsData :: ", stepsData);
      stepsData.forEach((item: any) => {
        if (item.type === "walkin" && item.folderName === "appt-confirmation") {
          this.confirmPageLabels = item;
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
             if (item.pageName === "Book - Confirmation") {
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
     
     this.confirmationPage();

     let timeout = setTimeout(() => {
       this.router.navigate(['/apphome']);
       // this.presentAlert();
     }, 180000);
 
   }
 
   confirmationPage() {
    this.confirmPageData  = GlobalconstService.bookAppointmentPageData;
    this.confirmPageDataArray = [];
    let displayKeysArray = this.confirmPageData.data.displayKeys.split("|");
    let displayItems = this.confirmPageData.data.displayItems.split("|");
    let displayLabels = this.confirmPageData.data.displayLabels.split("|");
    let displayValues = this.confirmPageData.data.displayValues.split("|");
    let valData: any;
    let docFlag: boolean = false;

    for(let i in displayKeysArray) {
      docFlag = false;
      displayItems.forEach(displayitem => {
        if(displayKeysArray[i] == displayitem) {

          if (displayKeysArray[i] !== "locationGoogleMapLink" && displayKeysArray[i] !== "locationGoogleMap") {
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
              this.confirmPageDataArray.push(data1);

              data2 = {
                key: displayKeysArray[i],
                label: apptDateTimeLabelArray[1],
                value: apptDateTimeValueArray[4] + ' ' + apptDateTimeValueArray[5]
              }
              this.confirmPageDataArray.push(data2);
            }
            else {
              if( displayKeysArray[i] == "listOfDocs") {
                docFlag = true;
              }
              valData = {
                label: displayLabels[i],
                value: displayValues[i],
                docFlag: docFlag
              }
              this.confirmPageDataArray.push(valData);
            }
          }
        }
      })
    }
    console.log("confirmPageDataArray :: ", this.confirmPageDataArray);
    this.loadFlag = true;
   }

   confirmBack() {
     this.router.navigate(['/walk-in-verification']);
   }
 
   doneClicked() {
     this.router.navigate(['/apphome']);
   }
 
   async sessionpresentAlert() {
     const alert = await this.alertController.create({
       header: 'Alert',
       subHeader: 'Session Expired',
       message: 'In order to protect your privacy, we have closed your session.',
       cssClass: 'alertcss',
       buttons: [{
         text: 'OK',
         cssClass: 'alertButton',
         handler: data => {
           this.router.navigate(['/apphome']);
         }
       }]
     });
 
     await alert.present();
     let result = await alert.onDidDismiss();
   }

 }
 