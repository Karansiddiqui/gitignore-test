import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

import { ScreenOrientation } from '@awesome-cordova-plugins/screen-orientation/ngx';

@Component({
    selector: 'app-apphome',
    templateUrl: './apphome.page.html',
    styleUrls: ['./apphome.page.scss'],
    standalone: false
})
export class ApphomePage implements OnInit {
  
  todaydate: any;
  todaytime: any;
  homeTitle: any;
  clientLogoURL: any;
  homePageFields: any;
  locationName: any;
  callHelpFlag: boolean =  false;
  loadFlag: boolean = false;
  selectedAppsList: any;
  selectedAppsCount: number;
  appVersion: any;
  callHelpInterval: any;
  callHelpTimeout: any;
  classVariable: any;
  appHomePageData: any;

  constructor(
    public alertController: AlertController,
    private router: Router,
    private storage: Storage,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
    private screenOrientation: ScreenOrientation
    ) { 
      this.appVersion = this.globalserviceService.appVersion();

      this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
        let contentKeyArray = kioskAppPagesNew.homescreen[0].contentKey.split('~');
        let contentValueArray = kioskAppPagesNew.homescreen[0].contentValue.split('~');
        let dataText = {};

        for(var i in contentKeyArray) {   
          dataText[contentKeyArray[i]] = contentValueArray[i]; 
        }
        this.appHomePageData = dataText;
      });

      this.storage.get('selectedStyle').then((style) => {
        this.classVariable = style.styleValue;
        // detect orientation changes
        this.screenOrientation.onChange().subscribe( () => {
          let radioBtnsList = this.globalserviceService.orientationCheck(this.screenOrientation.type);
          let radioArray: any;

          radioBtnsList.forEach((radioItem: any) => {
            if (radioItem.id == style.styleId) {
              radioArray = {
                styleValue: radioItem.value,
                styleId: radioItem.id
              }
              this.storage.set('selectedStyle', radioArray);
              this.classVariable =  radioItem.value;
            }
          });
          console.log("apphome this.classVariable :: ", this.classVariable);
        });
      });
    }
    
  ngOnInit() {
    this.globalserviceService.addKiosklogging("Version Number", "App Version Number", "", "8.5.3", "Version Number");
    this.getOnlinePageFields();
  }
  
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
        if (item.pageName === "Home Screen") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }

  startTime() {
    setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }.bind(this),500)
  }

  clearFields() {
    GlobalconstService.customerId = "";
    GlobalconstService.checkoutTokenNumber = "";
    GlobalconstService.searchConfirmNum = "";
    GlobalconstService.tokenNumber = "";
    GlobalconstService.checkinFlagId = "";
  }

  ionViewWillEnter() {    
    this.startTime();
    this.clearFields();

    this.locationName = GlobalconstService.headerLocationName;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.homePageFields = GlobalconstService.homePageFields;
    
    this.homeCallHelpLoop();
    this.loadHomeData(1);
  }
  
  async loadHomeData(id: any) {
    if (id == 1) {
      const labels = await this.storage.get('selectedAppsListLabels')
      
      this.storage.get('selectedAppsList').then((selectedAppsList) => {
        if(selectedAppsList) {
          const selectedApps = selectedAppsList.map((item: any) => {
            const matchingLabel = labels.find((label: any) => label.contentKey === item.contentKey);
            return matchingLabel
              ? { ...item, contentValue: matchingLabel.contentValue }
              : item;
          });

          this.selectedAppsList = selectedApps;
          GlobalconstService.selectedAppsList = selectedAppsList;


          // this.selectedAppsList = selectedAppsList;
          // GlobalconstService.selectedAppsList = selectedAppsList;
          
          this.selectedAppsCount = 0;
          selectedAppsList.forEach((item: any) => {
            
            if (item.boolval == true) {
              console.log("item :: ", item);

              if (item.textvalue.indexOf("/") == -1) {
                // false -- not contains
                this.selectedAppsCount++;
              }
              else {
                // true -- contains
                this.selectedAppsCount = this.selectedAppsCount + 2 ;
              }

              if (item.textvalue.indexOf("Help") !== -1) {
                // Contains Help
                this.selectedAppsCount--;
              }
              console.log("this.selectedAppsCount::", this.selectedAppsCount);
            }
          })
          this.loadFlag = true;
        }
        else {
          this.homePageFields = GlobalconstService.homePageFields;
          this.loadFlag = true;
        }
      })
      
    }
  }
     
  getOnlinePageFields() {
    this.loadingService.present();
    this.appresourceService.getOnlinePageFields(GlobalconstService.clientCode, GlobalconstService.langCode, 
      GlobalconstService.device, "book", GlobalconstService.ccSessionId).subscribe((result: any) => {
        console.log("getOnlinePageFields :: ", result);

        if (result.status) {
          GlobalconstService.getMobilePageFieldsData = result.data;
          this.getOnlineDisplayItems();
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

  getOnlineDisplayItems() {
    this.appresourceService.getOnlineDisplayItems(GlobalconstService.clientCode, GlobalconstService.langCode, 
      GlobalconstService.onlinedevice, GlobalconstService.ccSessionId).subscribe((result: any) => {
        console.log("getOnlineDisplayItems :: ", result);

        if (result.status) {
          this.loadingService.dismiss();
          GlobalconstService.displayFlags = result.data;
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
  
  homeCallHelpLoop() {    
    this.storage.get('selectedAppsList').then((selectedAppsList) => {
      if(selectedAppsList) {
        selectedAppsList.forEach((item: any) => {
          if (item.contentkey == 'callhelp') {
            this.storage.get('deviceCallHelpFlag').then((deviceCallHelpFlag) => {
              console.log("homeCallHelpLoop :: ", deviceCallHelpFlag);
        
              if (deviceCallHelpFlag == true) {
                this.callHelpInterval = setInterval(() => { 

                  let APIToken = this.globalserviceService.createCCSessionId("callHelpStatus");
                  this.appresourceService.callHelpStatus(GlobalconstService.clientCode, GlobalconstService.locationId, 
                    GlobalconstService.device, APIToken, GlobalconstService.langCode, GlobalconstService.transId,
                    GlobalconstService.ccSessionId).subscribe((result: any) => {
                    console.log("home loop callHelpStatus :: ", result);
                    
                    if (result.status) {
                      // Enable Stop Call Help Button
                      GlobalconstService.callHelpFlag = true;
                      this.callHelpFlag = true;
                      
                      if (GlobalconstService.canBeep == 'Y') {
                        GlobalconstService.canBeep = 'N';
                      }
                    } 
                    else { 
                      // Enable Call Help Button
                      GlobalconstService.callHelpFlag = false;
                      this.callHelpFlag = false;

                      clearInterval(this.callHelpInterval);
                      clearTimeout(this.callHelpTimeout);
                      
                      GlobalconstService.canBeep = 'Y';
                    }
                  })
                }, 30000);
                
                this.callHelpTimeout = setTimeout(() => {
                  if (GlobalconstService.callHelpFlag == true) {

                    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
                    this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
                      GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, APIToken, 
                      GlobalconstService.transId, GlobalconstService.ccSessionId).subscribe((result: any) => {
                        console.log("stopCallHelp :: ", result);
                                                
                        if (result.status) {
                          GlobalconstService.callHelpFlag = false;
                          this.callHelpFlag = false;
                          GlobalconstService.canBeep = 'Y';
                        }
                    })
                  }
                }, 600000);
              }
              else {
                GlobalconstService.callHelpFlag = false;
                this.callHelpFlag = false;

                clearInterval(this.callHelpInterval);
                clearTimeout(this.callHelpTimeout);
              }
            })
          }
        })
      }
    })
  }

  // *********  Home Page Buttons  **********
            
    checkInClicked() {
      if (!this.callHelpFlag) {
        this.router.navigate(['/searchlogin']);
      }
    }
    
    checkOutClicked() {
      if (!this.callHelpFlag) {
        this.router.navigate(['/checkoutticketlogin']);
      }
    }
    
    walkinClicked() {
      if (!this.callHelpFlag) {
        this.router.navigate(['/walk-in-landing']);
      }
    }

    schedulerClicked() {
      if (!this.callHelpFlag) {
        this.router.navigate(['/landing']);
      }
    }
    
    surveyClicked(id: any) {
      if (!this.callHelpFlag) {
        if(id == 1) {
          // With Authentication
          this.router.navigate(['/surveylogin'], { queryParams: {screen: 'survey'}});
        }
        else {
          // Without Authentication
          this.router.navigate(['/surveyforms'], { queryParams: {screenId: '2'}});
        }
      }
    }
    
    intakeformsClicked() {
      if (!this.callHelpFlag) {
        this.router.navigate(['/surveylogin'], { queryParams: {screen: 'intake'}});
      }
    }
    
    docScanClicked() {
      if (!this.callHelpFlag) {
        this.router.navigate(['/customerlogin']);
      }
    }
        
    getTokenClicked() {
      // this.globalserviceService.getLocResSerInfo(2);
    }

    checkTokenStatusClicked() {
      if (!this.callHelpFlag) {
        this.router.navigate(['/token-auth-login']);
      }
    }

  // ********* Call Help Logic **********
       
    callHelpClicked() {
      this.loadingService.present();
      let APIToken = this.globalserviceService.createCCSessionId("callHelp");
      this.appresourceService.callHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
        GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, 
        APIToken, GlobalconstService.transId, GlobalconstService.ccSessionId).subscribe((result: any) => {
          console.log("callHelp :: ", result);
                    
          if (result.status) {
            this.loadingService.dismiss();

            this.storage.get('kioskMobilePageStates').then((pageValue) => {
              let pageId = 0;
              pageValue.forEach((item: any) => {
                if (item.pageName === "Call Help") {
                  pageId = item.id;
                }
              });
              this.globalserviceService.updateTransaction(pageId);
            });

            this.storage.set('deviceCallHelpFlag', true);
            GlobalconstService.callHelpFlag = true;
            this.callHelpFlag = true;
            GlobalconstService.canBeep = 'N';
            
            this.callHelpAlert();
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
          
    stopCallHelpClicked() {

      this.loadingService.present();
      let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
      this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
        GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, 
        APIToken, GlobalconstService.transId, GlobalconstService.ccSessionId).subscribe((result: any) => {
          console.log("stopCallHelp :: ", result);
                    
          if (result.status) {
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
            
            GlobalconstService.canBeep = 'Y';
            this.storage.set('deviceCallHelpFlag', false);

            clearInterval(this.callHelpInterval);
            clearTimeout(this.callHelpTimeout);

            this.globalserviceService.publishDynamicData({
              callHelpFlag: false
            })
            
          } else {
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
              this.router.navigate(['/home']);
            else;
            // Response Error
          }
        }]
      });
      await alert.present();
    }

    async callHelpAlert() {
      const alert = await this.alertController.create({
        header: 'Alert',
        subHeader: '',
        message: "Alert has been sent to our help staff. Someone will be with you shortly.",
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: (blah) => {
            this.homeCallHelpLoop();
          }
        }]
      });
      await alert.present();
    }

    get callHelpEnabled() {
      return this.selectedAppsList?.find((item: any) => item.contentKey === 'callhelp')?.boolVal;
    }
    
    ionViewWillLeave() {
      clearInterval(this.callHelpInterval);
      clearTimeout(this.callHelpTimeout);
    }
}
                  