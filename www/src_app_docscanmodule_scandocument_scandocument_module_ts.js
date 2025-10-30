(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_docscanmodule_scandocument_scandocument_module_ts"],{

/***/ 12317:
/*!*******************************************************************!*\
  !*** ./src/app/docscanmodule/scandocument/scandocument.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ScandocumentPageModule: () => (/* binding */ ScandocumentPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _scandocument_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./scandocument-routing.module */ 88924);
/* harmony import */ var _scandocument_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./scandocument.page */ 67206);







let ScandocumentPageModule = class ScandocumentPageModule {};
ScandocumentPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _scandocument_routing_module__WEBPACK_IMPORTED_MODULE_5__.ScandocumentPageRoutingModule],
  declarations: [_scandocument_page__WEBPACK_IMPORTED_MODULE_6__.ScandocumentPage]
})], ScandocumentPageModule);


/***/ }),

/***/ 67206:
/*!*****************************************************************!*\
  !*** ./src/app/docscanmodule/scandocument/scandocument.page.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ScandocumentPage: () => (/* binding */ ScandocumentPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _scandocument_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./scandocument.page.html?ngResource */ 68158);
/* harmony import */ var _scandocument_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./scandocument.page.scss?ngResource */ 87590);
/* harmony import */ var _scandocument_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_scandocument_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _awesome_cordova_plugins_device_ngx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @awesome-cordova-plugins/device/ngx */ 90735);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _awesome_cordova_plugins_android_permissions_ngx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @awesome-cordova-plugins/android-permissions/ngx */ 14113);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../common/loading.service */ 11971);
/* harmony import */ var _common_uploaddoc_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../common/uploaddoc.service */ 18978);
/* harmony import */ var _awesome_cordova_plugins_document_scanner_ngx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @awesome-cordova-plugins/document-scanner/ngx */ 28719);
/* harmony import */ var _awesome_cordova_plugins_file_ngx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @awesome-cordova-plugins/file/ngx */ 66411);
/* harmony import */ var _docscanmodule_instructions_instructions_page__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../docscanmodule/instructions/instructions.page */ 29952);
/* harmony import */ var _awesome_cordova_plugins_diagnostic_ngx__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @awesome-cordova-plugins/diagnostic/ngx */ 31730);

var _staticBlock;


















let ScandocumentPage = (class ScandocumentPage {
  constructor(router, device, diagnostic, storage, androidPermissions, activatedRoute, alertController, modalController, appresourceService, globalserviceService, uploaddocService, loadingService, documentScanner, file) {
    this.router = router;
    this.device = device;
    this.diagnostic = diagnostic;
    this.storage = storage;
    this.androidPermissions = androidPermissions;
    this.activatedRoute = activatedRoute;
    this.alertController = alertController;
    this.modalController = modalController;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.uploaddocService = uploaddocService;
    this.loadingService = loadingService;
    this.documentScanner = documentScanner;
    this.file = file;
    this.documentSlotList = new Array();
    this.selectSlotList = new Array();
    this.internetFlag = false;
    this.loadFlag = false;
    this.custInfoParams = {};
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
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
      this.storage.get('clientcode').then(clientcode => {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode = clientcode;
      });
    });
  }
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
        if (item.pageName === "Doc Scan - Start Scan") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ngOnInit() {}
  startTime() {
    setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });
    }.bind(this), 500);
  }
  ionViewWillEnter() {
    this.startTime();
    this.activatedRoute.queryParams.subscribe(res => {
      console.log("res : " + res.id);
      this.slotFlag = null;
      if (res.id == undefined || res.id == null) {
        this.slotFlag = null;
      } else {
        if (res.id > 0) {
          // Empty dropdown
          this.select_model = "";
        } else {
          // Value dropdown
          this.slotFlag = true;
        }
      }
      this.appVersion = this.globalserviceService.appVersion();
      this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.homeTitle;
      this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientLogoURL;
      this.internetFlag = false;
      this.loadFlag = false;
      this.getDocumentUploadSlots();
    });
  }
  getDocumentUploadSlots() {
    this.loadingService.present();
    this.appresourceService.getDocumentUploadSlots(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log('getDocumentUploadSlots: ', result);
      let response = result['data'];
      if (result.status) {
        this.selectSlotList = response;
        // this.globalserviceService.addKiosklogging("Going to Document Scan page", "Calling inside getDocumentUploadSlots API", "getDocumentUploadSlots", response, "Doc Scan");
        if (_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId) {
          this.getDocumentListGroupBySlots();
        } else {
          this.getCustomerDocumentListGroupBySlots();
        }
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(error.error.errors.message);
      }
    });
  }
  getDocumentListGroupBySlots() {
    let APIToken = this.globalserviceService.createCCSessionId("getDocumentListGroupBySlots");
    this.appresourceService.getDocumentListGroupBySlots(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.transId).subscribe(result => {
      console.log('getDocumentListGroupBySlots: ', result);
      let response = result['data'];
      if (result.status) {
        this.loadingService.dismiss();
        this.documentSlotList = response;
        // this.globalserviceService.addKiosklogging("Going to Document Scan page", "Calling inside getDocumentListGroupBySlots API, If scheduleId exists", "getDocumentListGroupBySlots", response, "Doc Scan");
        this.loadFlag = true;
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(error.error.errors.message);
      }
    });
  }
  getCustomerDocumentListGroupBySlots() {
    let APIToken = this.globalserviceService.createCCSessionId("getCustomerDocumentListGroupBySlots");
    this.appresourceService.getCustomerDocumentListGroupBySlots(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.customerId, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.transId).subscribe(result => {
      console.log('getCustomerDocumentListGroupBySlots: ', result);
      let response = result['data'];
      if (result.status) {
        this.loadingService.dismiss();
        this.documentSlotList = response;
        // this.globalserviceService.addKiosklogging("Going to Document Scan page", "Calling inside getCustomerDocumentListGroupBySlots API, if customerId exists", "getCustomerDocumentListGroupBySlots", response, "Doc Scan");
        this.loadFlag = true;
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(error.error.errors.message);
      }
    });
  }
  selectChanged(event) {
    this.slotFlag = true;
    this.internetFlag = false;
    let eventVal = event.detail.value.split('@');
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.slotId = eventVal[0];
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.slotName = eventVal[1];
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
  scanClicked() {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.device.platform !== 'Android') {
        // Non-Android platforms → proceed directly
        _this.proceedWithScan();
        return;
      }
      const androidVersion = parseFloat(_this.device.version) || 0;
      const permissions = [_this.androidPermissions.PERMISSION.CAMERA];
      // Conditional permissions based on Android version
      if (androidVersion >= 13) {
        permissions.push(_this.androidPermissions.PERMISSION.READ_MEDIA_IMAGES);
      } else {
        permissions.push(_this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE, _this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE);
      }
      // Check and request permissions one by one
      for (const perm of permissions) {
        const result = yield _this.androidPermissions.checkPermission(perm);
        if (!result.hasPermission) {
          const requestResult = yield _this.androidPermissions.requestPermission(perm);
          if (!requestResult.hasPermission) {
            // Permission denied → show error and stop
            _this.cameraErrorAlert();
            return;
          }
        }
      }
      // All permissions granted → proceed
      _this.proceedWithScan();
    })();
  }
  proceedWithScan() {
    if (this.device.platform === "iOS") {
      this.scanpresentModal();
    } else {
      this.continueClicked();
    }
  }
  scanpresentModal() {
    var _this2 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _this2.modalController.create({
        component: _docscanmodule_instructions_instructions_page__WEBPACK_IMPORTED_MODULE_17__.InstructionsPage,
        cssClass: 'scan-custom-class',
        backdropDismiss: false
      });
      modal.onDidDismiss().then(data => {
        let res = data['data'];
        _this2.slotFlag = null;
        console.log("res :: ", res);
        if (res == undefined || res == null) {
          _this2.slotFlag = null;
        } else {
          if (res > 0) {
            // Empty dropdown
            _this2.select_model = "";
          } else {
            // Value dropdown
            _this2.slotFlag = true;
          }
        }
      });
      return yield modal.present();
    })();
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
    const opts = {
      sourceType: 1,
      fileName: 'docscan',
      quality: 2.0,
      returnBase64: true
    };
    this.documentScanner.scanDoc(opts).then(scanres => {
      console.log("Scan result ::", scanres);
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scanResult = scanres;
      this.uploaddocService.aprroveClicked();
      this.loadingService.dismiss();
    }).catch(error => {
      console.log("Scan error ::", error);
      this.loadingService.dismiss();
      this.errorAlert(JSON.stringify(error));
    });
  }
  deleteClicked(fileName, fileId) {
    let APIToken = this.globalserviceService.createCCSessionId("deleteDocument");
    this.appresourceService.deleteDocument(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, fileId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, fileName, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.transId).subscribe(result => {
      console.log('deleteDocument: ', JSON.stringify(result));
      let response = result['data'];
      if (result.status) {
        // this.globalserviceService.addKiosklogging("delete button click", "Calling inside deleteDocument API", "isDocumentFileExists, deleteDocument", response, "Doc Scan");
        this.storage.get('kioskMobilePageStates').then(pageValue => {
          let pageId = 0;
          pageValue.forEach(item => {
            if (item.pageName === "Scan Docs - Delete Image") {
              pageId = item.id;
            }
          });
          this.globalserviceService.updateTransaction(pageId);
        });
        this.slotFlag = null;
        this.getDocumentListGroupBySlots();
        let filePath;
        if (this.device.platform == "iOS") {
          filePath = this.file.documentsDirectory;
        } else {
          filePath = this.file.externalRootDirectory + "/Download";
        }
        this.file.removeFile(filePath, fileName).then(() => console.log('File is removed')).catch(e => console.log('Error removing file', e));
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(error.error.errors.message);
      }
    });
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
    } else {
      this.router.navigate(['/apphome']);
    }
  }
  cameraErrorAlert() {
    var _this3 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this3.alertController.create({
        header: 'Warning',
        subHeader: '',
        message: "You have not granted camera access. Please go to Settings --> Privacy & Security and enable the camera access for ITFD Kiosk app.",
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {}
        }]
      });
      yield alert.present();
    })();
  }
  logoutWarningAlert() {
    var _this4 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this4.alertController.create({
        header: _this4.missingReqdWarning.titleLabel,
        subHeader: '',
        message: _this4.missingReqdWarning.titleDesc,
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: _this4.missingReqdWarning.btnleft,
          role: 'cancel',
          cssClass: 'alertButton',
          handler: blah => {}
        }, {
          text: _this4.missingReqdWarning.btnright,
          cssClass: 'alertButton',
          handler: () => {
            _this4.router.navigate(['/apphome']);
          }
        }]
      });
      yield alert.present();
    })();
  }
  warningAlert(message) {
    var _this5 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this5.alertController.create({
        header: 'Warning',
        subHeader: '',
        message: message,
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {}
        }]
      });
      yield alert.present();
    })();
  }
  errorAlert(message) {
    var _this6 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this6.alertController.create({
        header: 'Error',
        subHeader: '',
        message: message,
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {
            _this6.router.navigate(['/apphome']);
          }
        }]
      });
      yield alert.present();
    })();
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
  }, {
    type: _awesome_cordova_plugins_device_ngx__WEBPACK_IMPORTED_MODULE_7__.Device
  }, {
    type: _awesome_cordova_plugins_diagnostic_ngx__WEBPACK_IMPORTED_MODULE_18__.Diagnostic
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__.Storage
  }, {
    type: _awesome_cordova_plugins_android_permissions_ngx__WEBPACK_IMPORTED_MODULE_9__.AndroidPermissions
  }, {
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_12__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_11__.GlobalserviceService
  }, {
    type: _common_uploaddoc_service__WEBPACK_IMPORTED_MODULE_14__.UploaddocService
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_13__.LoadingService
  }, {
    type: _awesome_cordova_plugins_document_scanner_ngx__WEBPACK_IMPORTED_MODULE_15__.DocumentScanner
  }, {
    type: _awesome_cordova_plugins_file_ngx__WEBPACK_IMPORTED_MODULE_16__.File
  }], this);
}, _staticBlock());
ScandocumentPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-scandocument',
  template: _scandocument_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_scandocument_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], ScandocumentPage);


/***/ }),

/***/ 68158:
/*!******************************************************************************!*\
  !*** ./src/app/docscanmodule/scandocument/scandocument.page.html?ngResource ***!
  \******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  <div class=\"wrapper\">\r\n    <div class=\"main_header\"><h1>{{docScanPageData.titleLabel}}</h1></div>\r\n    <div class=\"page_container\">\r\n      <div class=\"highlight\">\r\n        <div class=\"login_box\">\r\n          \r\n          <div class=\"padBottom15 align_left\">\r\n            <ion-label class=\"fontXLarge \">*{{docScanPageData.titleDesc}}</ion-label>\r\n          </div>\r\n          \r\n          <ion-row>\r\n            <ion-col>\r\n              <div class=\"fontXLarge align_left\">{{docScanPageData.slotLabel}}: </div>\r\n            </ion-col>\r\n          </ion-row>\r\n\r\n          <ion-row>\r\n            <ion-col>\r\n              <ion-select id=\"selectoption\" interface=\"popover\" [interfaceOptions]=\"{'cssClass': 'wider-popover'}\" [(ngModel)]=\"select_model\" (ionChange)=\"selectChanged($event)\" aria-required=\"required\" placeholder=\"Please select\">\r\n                <ng-container *ngFor=\"let selval of selectSlotList\">\r\n                  <ion-select-option value=\"{{selval.slotId + '@' + selval.slotMessage}}\">\r\n                    {{selval.slotName}}\r\n                  </ion-select-option>\r\n                </ng-container>\r\n              </ion-select>\r\n            </ion-col>\r\n          </ion-row>\r\n          \r\n          <p *ngIf=\"slotFlag == false\" class=\"p_home_err\">{{docScanPageData.selectLabel}}</p>\r\n          \r\n          <div class=\"marTop10\">\r\n            <ion-button type=\"submit\" class=\"okButtonCenter\" (click)=\"scanClicked()\" [disabled]=\"internetFlag\">{{docScanPageData.btncenter}}</ion-button>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n  \r\n  \r\n  <div class=\"wrapper marBot10P\">\r\n    <div class=\"page_container\">\r\n      <ion-label class=\"docLabel\">{{docScanPageData.slotRequiredLabel}}</ion-label>\r\n      \r\n      <div class=\"highlight marTop20 margintop15\" *ngFor=\"let itemslot of documentSlotList\">\r\n        <div class=\"login_box\">\r\n          <div *ngIf=\"itemslot.documentRequired == 'Y'\">\r\n            <div class=\"slotlist_header\" style=\"color: red;\">{{itemslot.docSlotName}}</div>\r\n          </div>\r\n          <div *ngIf=\"itemslot.documentRequired == 'N'\">\r\n            <div class=\"slotlist_header\">{{itemslot.docSlotName}}</div>\r\n          </div>\r\n          \r\n          <ion-row *ngFor=\"let item of itemslot.scripts\" class=\"padLeft20\">\r\n            <ion-col size=\"9\" class=\"height60\">\r\n              <div style=\"font-size: 2.5vw;\"> {{item.fileName}} </div>\r\n            </ion-col>\r\n            <ion-col size=\"3\" class=\"height60 textright\">\r\n              <!-- iOS -->\r\n              <!-- <img src=\"assets/img/delete1.png\" (click)=\"deleteClicked(item.fileName, item.id)\" height=\"32\" width=\"32\">  -->\r\n              \r\n              <!-- Android -->\r\n              <img src=\"assets/img/delete1.png\" (click)=\"deleteClicked(item.fileName, item.id)\" height=\"24\" width=\"24\"> \r\n            </ion-col>\r\n          </ion-row>\r\n        </div>\r\n      </div>\r\n      \r\n    </div>\r\n  </div>\r\n  \r\n</ion-content>\r\n\r\n<ion-footer *ngIf=\"loadFlag\" style=\"text-align: center;\">\r\n  <ion-button type=\"submit\" class=\"okButtonCenter\" (click)=\"backClicked()\">{{docScanPageData.btnfooter}}</ion-button>\r\n</ion-footer>\r\n";

/***/ }),

/***/ 87590:
/*!******************************************************************************!*\
  !*** ./src/app/docscanmodule/scandocument/scandocument.page.scss?ngResource ***!
  \******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@media (max-width: 576px) {
  .slotlist_header {
    font-size: 20px;
  }
  .docLabel, .fontXLarge, ion-select {
    font-size: 22px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/docscanmodule/scandocument/scandocument.page.scss"],"names":[],"mappings":"AAAA;EACI;IACI,eAAA;EACN;EACE;IACI,eAAA;EACN;AACF","sourcesContent":["@media (max-width: 576px) {\r\n    .slotlist_header {\r\n        font-size: 20px;\r\n    }\r\n    .docLabel, .fontXLarge , ion-select {\r\n        font-size: 22px;\r\n    }\r\n    \r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 88924:
/*!***************************************************************************!*\
  !*** ./src/app/docscanmodule/scandocument/scandocument-routing.module.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ScandocumentPageRoutingModule: () => (/* binding */ ScandocumentPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _scandocument_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./scandocument.page */ 67206);




const routes = [{
  path: '',
  component: _scandocument_page__WEBPACK_IMPORTED_MODULE_3__.ScandocumentPage
}];
let ScandocumentPageRoutingModule = class ScandocumentPageRoutingModule {};
ScandocumentPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], ScandocumentPageRoutingModule);


/***/ })

}]);
//# sourceMappingURL=src_app_docscanmodule_scandocument_scandocument_module_ts.js.map