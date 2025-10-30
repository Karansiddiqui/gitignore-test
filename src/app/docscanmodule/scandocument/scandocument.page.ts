import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { Device } from '@awesome-cordova-plugins/device/ngx';
import { Storage } from '@ionic/storage-angular';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';
import { UploaddocService } from '../../common/uploaddoc.service';

import { DocumentScanner, DocumentScannerOptions } from '@awesome-cordova-plugins/document-scanner/ngx';
import { File } from '@awesome-cordova-plugins/file/ngx';

import { InstructionsPage } from '../../docscanmodule/instructions/instructions.page';
import { Diagnostic } from '@awesome-cordova-plugins/diagnostic/ngx';

@Component({
  selector: 'app-scandocument',
  templateUrl: './scandocument.page.html',
  styleUrls: ['./scandocument.page.scss'],
  standalone: false
})
export class ScandocumentPage implements OnInit {

  appVersion: any;
  documentSlotList = new Array();
  selectSlotList = new Array();
  slotFlag: boolean;
  select_model: any;
  todaydate: any;
  todaytime: any;
  homeTitle: any;
  clientLogoURL: any;
  internetFlag: boolean = false;
  loadFlag: boolean = false;
  screenId: any;
  custInfoParams = {};
  finalparams: any;
  customerId: any;
  docScanPageData: any;
  missingReqdWarning: any;

  constructor(
    private router: Router,
    private device: Device,
    private diagnostic: Diagnostic,
    private storage: Storage,
    private androidPermissions: AndroidPermissions,
    private activatedRoute: ActivatedRoute,
    public alertController: AlertController,
    public modalController: ModalController,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private uploaddocService: UploaddocService,
    private loadingService: LoadingService,
    private documentScanner: DocumentScanner,
    private file: File,
  ) {
    this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
      let contentKeyArray = kioskAppPagesNew.docscan[1].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.docscan[1].contentValue.split('~');
      let dataText = {};

      for (var i in contentKeyArray) {
        dataText[contentKeyArray[i]] = contentValueArray[i];
      }
      this.docScanPageData = dataText;
      console.log("this.docScanPageData :: ", this.docScanPageData);

      // **************************************************************************

      let contentKeyArray1 = kioskAppPagesNew.docscan[2].contentKey.split('~');
      let contentValueArray1 = kioskAppPagesNew.docscan[2].contentValue.split('~');
      let dataText1 = {};

      for (var i in contentKeyArray1) {
        dataText1[contentKeyArray1[i]] = contentValueArray1[i];
      }
      this.missingReqdWarning = dataText1;
      console.log("this.missingReqdWarning :: ", this.missingReqdWarning);

      this.storage.get('clientcode').then((clientcode) => {
        GlobalconstService.clientCode = clientcode;
      });

    });
  }

  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
        if (item.pageName === "Doc Scan - Start Scan") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }

  ngOnInit() {
  }

  startTime() {
    setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }.bind(this), 500)
  }

  ionViewWillEnter() {
    this.startTime();

    this.activatedRoute.queryParams.subscribe((res) => {
      console.log("res : " + res.id);

      this.slotFlag = null;

      if (res.id == undefined || res.id == null) {
        this.slotFlag = null;
      }
      else {
        if (res.id > 0) { // Empty dropdown
          this.select_model = "";
        }
        else { // Value dropdown
          this.slotFlag = true;
        }
      }

      this.appVersion = this.globalserviceService.appVersion();
      this.homeTitle = GlobalconstService.homeTitle;
      this.clientLogoURL = GlobalconstService.clientLogoURL;
      this.internetFlag = false;
      this.loadFlag = false;

      this.getDocumentUploadSlots();
    });

  }

  getDocumentUploadSlots() {
    this.loadingService.present();
    this.appresourceService.getDocumentUploadSlots(GlobalconstService.clientCode, GlobalconstService.device,
      GlobalconstService.langCode, GlobalconstService.ccSessionId).subscribe((result: any) => {
        console.log('getDocumentUploadSlots: ', result);
        let response = result['data'];

        if (result.status) {
          this.selectSlotList = response;
          // this.globalserviceService.addKiosklogging("Going to Document Scan page", "Calling inside getDocumentUploadSlots API", "getDocumentUploadSlots", response, "Doc Scan");

          if (GlobalconstService.scheduleId) {
            this.getDocumentListGroupBySlots();
          }
          else {
            this.getCustomerDocumentListGroupBySlots();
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

  getDocumentListGroupBySlots() {
    let APIToken = this.globalserviceService.createCCSessionId("getDocumentListGroupBySlots");
    this.appresourceService.getDocumentListGroupBySlots(GlobalconstService.clientCode, GlobalconstService.scheduleId,
      APIToken, GlobalconstService.device, GlobalconstService.langCode, GlobalconstService.ccSessionId,
      GlobalconstService.transId).subscribe((result: any) => {
        console.log('getDocumentListGroupBySlots: ', result);
        let response = result['data'];

        if (result.status) {
          this.loadingService.dismiss();
          this.documentSlotList = response;

          // this.globalserviceService.addKiosklogging("Going to Document Scan page", "Calling inside getDocumentListGroupBySlots API, If scheduleId exists", "getDocumentListGroupBySlots", response, "Doc Scan");
          this.loadFlag = true;
        }
        else {
          this.loadingService.dismiss();
          this.errorAlert(result.errorMessage);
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

  getCustomerDocumentListGroupBySlots() {
    let APIToken = this.globalserviceService.createCCSessionId("getCustomerDocumentListGroupBySlots");
    this.appresourceService.getCustomerDocumentListGroupBySlots(GlobalconstService.clientCode,
      GlobalconstService.customerId, APIToken, GlobalconstService.device, GlobalconstService.langCode,
      GlobalconstService.ccSessionId, GlobalconstService.transId)
      .subscribe((result: any) => {
        console.log('getCustomerDocumentListGroupBySlots: ', result);
        let response = result['data'];

        if (result.status) {
          this.loadingService.dismiss();
          this.documentSlotList = response;
          // this.globalserviceService.addKiosklogging("Going to Document Scan page", "Calling inside getCustomerDocumentListGroupBySlots API, if customerId exists", "getCustomerDocumentListGroupBySlots", response, "Doc Scan");
          this.loadFlag = true;
        }
        else {
          this.loadingService.dismiss();
          this.errorAlert(result.errorMessage);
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

  selectChanged(event: any) {

    this.slotFlag = true;
    this.internetFlag = false;

    let eventVal = event.detail.value.split('@');
    GlobalconstService.slotId = eventVal[0];
    GlobalconstService.slotName = eventVal[1];
  }

  // scanClicked() {

  //     this.diagnostic.getCameraAuthorizationStatus().then(status => {
  //     console.log("getCameraAuthorizationStatus status :: " + status);
  //     if(status === this.diagnostic.permissionStatus.GRANTED ||
  //       status === "not_determined" ||
  //       status === this.diagnostic.permissionStatus.GRANTED_WHEN_IN_USE
  //     ) { // authorized

  //       // this.globalserviceService.addKiosklogging("Scan button click GRANTED block", "Calling inside scan now button click", "getCameraAuthorizationStatus", status, "Doc Scan");

  //       console.log(this.slotFlag);
  //       if (this.slotFlag) {
  //         if (this.device.platform == "iOS") {
  //           this.scanpresentModal();
  //         }
  //         else {
  //           this.continueClicked();
  //         }
  //       }
  //       else {
  //         this.slotFlag = false;
  //       }
  //     }
  //     else if(status === this.diagnostic.permissionStatus.DENIED_ONCE || 
  //       status === this.diagnostic.permissionStatus.DENIED_ALWAYS ||
  //     status === "NOT_REQUESTED") { 
  //       //denied
  //       // this.globalserviceService.addKiosklogging("Scan button click denied block", "Calling inside scan now button click", "getCameraAuthorizationStatus", status, "Doc Scan");

  //       this.cameraErrorAlert();
  //     }
  //     }, function(error){
  //         console.error("The following error occurred: "+error);
  //     }
  //   );

  // }

  // scanClicked() {
  //   // List of required permissions
  //   const perms = [
  //     this.androidPermissions.PERMISSION.CAMERA,
  //     this.androidPermissions.PERMISSION.READ_MEDIA_IMAGES
  //   ];

  //   // Check camera permission first
  //   this.androidPermissions.checkPermission(perms[0]).then(async cameraRes => {
  //     if (cameraRes.hasPermission) {
  //       // Camera is granted → check gallery/images permission
  //       const imagesRes = await this.androidPermissions.checkPermission(perms[1]);

  //       if (imagesRes.hasPermission) {
  //         // All permissions granted → proceed
  //         this.proceedWithScan();
  //       } else {
  //         // Request missing permission
  //         this.androidPermissions.requestPermissions(perms).then(result => {
  //           const allGranted = result.every(r => r.hasPermission);
  //           if (allGranted) {
  //             this.proceedWithScan();
  //           } else {
  //             this.cameraErrorAlert();
  //           }
  //         });
  //       }

  //     } else {
  //       // Camera not granted → request permissions
  //       this.androidPermissions.requestPermissions(perms).then(result => {
  //         const allGranted = result.every(r => r.hasPermission);
  //         if (allGranted) {
  //           this.proceedWithScan();
  //         } else {
  //           this.cameraErrorAlert();
  //         }
  //       });
  //     }
  //   });
  // }

  async scanClicked() {
    if (this.device.platform !== 'Android') {
      // Non-Android platforms → proceed directly
      this.proceedWithScan();
      return;
    }

    const androidVersion = parseFloat(this.device.version) || 0;
    const permissions = [this.androidPermissions.PERMISSION.CAMERA];

    // Conditional permissions based on Android version
    if (androidVersion >= 13) {
      permissions.push(this.androidPermissions.PERMISSION.READ_MEDIA_IMAGES);
    } else {
      permissions.push(
        this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE,
        this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE
      );
    }

    // Check and request permissions one by one
    for (const perm of permissions) {
      const result = await this.androidPermissions.checkPermission(perm);
      if (!result.hasPermission) {
        const requestResult = await this.androidPermissions.requestPermission(perm);
        if (!requestResult.hasPermission) {
          // Permission denied → show error and stop
          this.cameraErrorAlert();
          return;
        }
      }
    }

    // All permissions granted → proceed
    this.proceedWithScan();
  }



  proceedWithScan() {
    if (this.device.platform === "iOS") {
      this.scanpresentModal();
    } else {
      this.continueClicked();
    }
  }


  async scanpresentModal() {
    const modal = await this.modalController.create({
      component: InstructionsPage,
      cssClass: 'scan-custom-class',
      backdropDismiss: false,
    });

    modal.onDidDismiss()
      .then((data) => {

        let res = data['data'];
        this.slotFlag = null;

        console.log("res :: ", res);

        if (res == undefined || res == null) {
          this.slotFlag = null;
        }
        else {
          if (res > 0) { // Empty dropdown
            this.select_model = "";
          }
          else { // Value dropdown
            this.slotFlag = true;
          }
        }
      });
    return await modal.present();
  }

  // continueClicked() {

  //   document.addEventListener('deviceready', () => {

  //     this.loadingService.present();
  //     const opts: DocumentScannerOptions = {
  //       sourceType: 1,
  //       fileName: 'docscan',
  //       quality: 2.0,
  //       returnBase64: true // get local path
  //     };
  //     this.documentScanner.scanDoc(opts).then((scanres: string) => {
  //       console.log("continueClicked scanres ::" + scanres);
  //       // this.globalserviceService.addKiosklogging("continue button click", "Calling inside documentScanner.scanDoc API", "documentScanner", scanres, "Instructions");

  //       GlobalconstService.scanResult = scanres;
  //       this.uploaddocService.aprroveClicked();
  //     })
  //       .catch((error: any) => {
  //         this.loadingService.dismiss();
  //         this.errorAlert(JSON.stringify(error));
  //         console.log("scan error :: ", error);
  //       });
  //   })
  // }

  // deleteClicked(fileName: any, fileId: string) {
  //   this.loadingService.present();
  //   this.appresourceService.isDocumentFileExists(GlobalconstService.clientCode, fileId, 
  //     GlobalconstService.device, GlobalconstService.isMobile, GlobalconstService.ccSessionId)
  //   .subscribe((result) => {
  //     console.log('isDocumentFileExists: ', JSON.stringify(result));
  //     let response = result['data'];

  //     if (response.status) {
  //       if (response.fileExists) {
  //         this.deleteDocument(fileName);
  //       }
  //       else {
  //         this.loadingService.dismiss();
  //         this.warningAlert(response.fileExistsMessage);
  //       }
  //     }
  //     else {
  //       this.loadingService.dismiss();
  //       if (response.message == "Invalid token") {
  //         this.globalserviceService.tokenErrorAlert();
  //       }
  //       else {
  //         this.errorAlert(response.message);
  //       }
  //     }
  //   },
  //   (error) => {
  //     this.loadingService.dismiss();
  //     if (error.status == 0) {
  //       this.errorAlert(GlobalconstService.internetErrorMessage);
  //     }
  //     else {
  //       this.errorAlert(error.error.errors.message);
  //     }
  //   })
  // }

  continueClicked() {
    this.loadingService.present();

    const opts: DocumentScannerOptions = {
      sourceType: 1,
      fileName: 'docscan',
      quality: 2.0,
      returnBase64: true
    };

    this.documentScanner.scanDoc(opts).then((scanres: string) => {
      console.log("Scan result ::", scanres);
      GlobalconstService.scanResult = scanres;
      this.uploaddocService.aprroveClicked();
      this.loadingService.dismiss();
    }).catch((error: any) => {
      console.log("Scan error ::", error);
      this.loadingService.dismiss();
      this.errorAlert(JSON.stringify(error));
    });
  }

  deleteClicked(fileName: any, fileId: string) {
    let APIToken = this.globalserviceService.createCCSessionId("deleteDocument");

    this.appresourceService.deleteDocument(GlobalconstService.clientCode, fileId, GlobalconstService.scheduleId,
      GlobalconstService.device, fileName, APIToken, GlobalconstService.langCode, GlobalconstService.ccSessionId,
      GlobalconstService.transId).subscribe((result: any) => {
        console.log('deleteDocument: ', JSON.stringify(result));
        let response = result['data'];

        if (result.status) {

          // this.globalserviceService.addKiosklogging("delete button click", "Calling inside deleteDocument API", "isDocumentFileExists, deleteDocument", response, "Doc Scan");

          this.storage.get('kioskMobilePageStates').then((pageValue) => {
            let pageId = 0;
            pageValue.forEach((item: any) => {
              if (item.pageName === "Scan Docs - Delete Image") {
                pageId = item.id;
              }
            });
            this.globalserviceService.updateTransaction(pageId);
          });

          this.slotFlag = null;
          this.getDocumentListGroupBySlots();

          let filePath: string;

          if (this.device.platform == "iOS") {
            filePath = this.file.documentsDirectory;
          }
          else {
            filePath = this.file.externalRootDirectory + "/Download";
          }

          this.file.removeFile(filePath, fileName).then(() => console.log('File is removed'))
            .catch(e => console.log('Error removing file', e));
        }
        else {
          this.loadingService.dismiss();
          this.errorAlert(result.errorMessage);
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

  backClicked() {
    let loopval = 0;
    this.documentSlotList.forEach(itemslot => {
      if (itemslot.documentRequired == 'Y' && itemslot.scripts.length == 0) {
        loopval = loopval + 1;
      }
    });

    if (loopval > 0) {
      this.logoutWarningAlert();
    }
    else {
      this.router.navigate(['/apphome']);
    }
  }

  async cameraErrorAlert() {
    const alert = await this.alertController.create({
      header: 'Warning',
      subHeader: '',
      message: "You have not granted camera access. Please go to Settings --> Privacy & Security and enable the camera access for ITFD Kiosk app.",
      cssClass: 'alertcss',
      backdropDismiss: false,
      buttons: [{
        text: 'Ok',
        cssClass: 'alertButton',
        handler: (blah) => {
        }
      }]
    });

    await alert.present();
  }

  async logoutWarningAlert() {
    const alert = await this.alertController.create({
      header: this.missingReqdWarning.titleLabel,
      subHeader: '',
      message: this.missingReqdWarning.titleDesc,
      cssClass: 'alertcss',
      backdropDismiss: false,
      buttons: [
        {
          text: this.missingReqdWarning.btnleft,
          role: 'cancel',
          cssClass: 'alertButton',
          handler: (blah) => {
          },
        },
        {
          text: this.missingReqdWarning.btnright,
          cssClass: 'alertButton',
          handler: () => {
            this.router.navigate(['/apphome']);
          },
        },
      ]
    });

    await alert.present();
  }

  async warningAlert(message: any) {
    const alert = await this.alertController.create({
      header: 'Warning',
      subHeader: '',
      message: message,
      cssClass: 'alertcss',
      backdropDismiss: false,
      buttons: [{
        text: 'Ok',
        cssClass: 'alertButton',
        handler: (blah) => {
        }
      }]
    });

    await alert.present();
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

