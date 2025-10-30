(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_walkinmodule_walk-in-verification_walk-in-verification_module_ts"],{

/***/ 18181:
/*!********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-verification/walk-in-verification.page.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInVerificationPage: () => (/* binding */ WalkInVerificationPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _walk_in_verification_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./walk-in-verification.page.html?ngResource */ 81907);
/* harmony import */ var _walk_in_verification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-verification.page.scss?ngResource */ 31001);
/* harmony import */ var _walk_in_verification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_walk_in_verification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 63855);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/loading.service */ 11971);

var _staticBlock;












let WalkInVerificationPage = (class WalkInVerificationPage {
  constructor(router, httpClient, alertController, loadingService, appresourceService, globalserviceService, storage) {
    this.router = router;
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.loadingService = loadingService;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.storage = storage;
    this.verifyPageDataArray = new Array();
    this.stars = "**********";
    this.Object = Object;
    this.loadFlag = false;
    this.loadFlag = false;
    this.storage.get('onlineStepsData').then(stepsData => {
      console.log("stepsData :: ", stepsData);
      stepsData.forEach(item => {
        if (item.type === "walkin" && item.folderName === "verify-appt-details") {
          this.verifyData = item;
        }
      });
      this.storage.get('clientcode').then(clientcode => {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode = clientcode;
      });
    });
  }
  startTime() {
    let intervalVar = setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });
    }.bind(this), 500);
  }
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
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
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientLogoURL;
    this.serviceInfo = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.getLocResSerInfoServiceInfo;
    this.getVerifyPageData();
  }
  getVerifyPageData() {
    let APItoken = this.globalserviceService.createCCSessionId("getAppointmentVerify");
    this.appresourceService.getAppointmentVerify(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, APItoken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("getVerifyPageData :: ", response);
      if (response.status) {
        this.globalserviceService.addKiosklogging("Going to WalkIn Verify Page", "Calling on page load", "getAppointmentVerify", "", "WalkIn Verification");
        this.loadingService.dismiss();
        this.verifyPageDataArray = [];
        let displayKeysArray = response.data.displayKeys.split("|");
        let displayItems = response.data.displayItems.split("|");
        let displayLabels = response.data.displayLabels.split("|");
        let displayValues = response.data.displayValues.split("|");
        let valData;
        for (let i in displayKeysArray) {
          displayItems.forEach(displayitem => {
            if (displayKeysArray[i] == displayitem) {
              if (displayKeysArray[i] == "apptDateTime") {
                let apptDateTimeLabelArray = displayLabels[i].split('&');
                let apptDateTimeValueArray = displayValues[i].split(' ');
                let data1;
                let data2;
                data1 = {
                  key: displayKeysArray[i],
                  label: apptDateTimeLabelArray[0],
                  value: apptDateTimeValueArray[0] + ' ' + apptDateTimeValueArray[1] + ' ' + apptDateTimeValueArray[2] + ' ' + apptDateTimeValueArray[3]
                };
                this.verifyPageDataArray.push(data1);
                data2 = {
                  key: displayKeysArray[i],
                  label: apptDateTimeLabelArray[1],
                  value: apptDateTimeValueArray[4] + ' ' + apptDateTimeValueArray[5]
                };
                this.verifyPageDataArray.push(data2);
              } else {
                valData = {
                  key: displayKeysArray[i],
                  label: displayLabels[i],
                  value: displayValues[i]
                };
                this.verifyPageDataArray.push(valData);
              }
            }
          });
        }
        console.log("verifyPageDataArray :: ", this.verifyPageDataArray);
        this.loadFlag = true;
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(error.error.errors.message);
      }
    });
  }
  bookAppmnt() {
    this.loadingService.present();
    let APItoken = this.globalserviceService.createCCSessionId("bookAppointment");
    this.appresourceService.bookAppointment(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.onlinedevice, APItoken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.customerId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("bookAppointment :: ", response);
      if (response.status) {
        this.globalserviceService.addKiosklogging("Book Appt button click in WalkIn Verify Page", "Calling on book appt click", "bookAppointment", "", "WalkIn Verification");
        this.loadingService.dismiss();
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.bookAppointmentPageData = response;
        this.router.navigate(['/walk-in-confirmation']);
      } else {
        this.loadingService.dismiss();
        this.globalserviceService.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(error.error.errors.message);
      }
    });
  }
  verifyBack() {
    this.router.navigate(['/walk-in-personal-info']);
  }
  errorAlert(message) {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this.alertController.create({
        header: 'Error',
        subHeader: '',
        message: message,
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {
            _this.router.navigate(['/apphome']);
          }
        }]
      });
      yield alert.present();
    })();
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
  }, {
    type: _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_12__.LoadingService
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_11__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_10__.GlobalserviceService
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__.Storage
  }], this);
}, _staticBlock());
WalkInVerificationPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-walk-in-verification',
  template: _walk_in_verification_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_walk_in_verification_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], WalkInVerificationPage);


/***/ }),

/***/ 31001:
/*!*********************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-verification/walk-in-verification.page.scss?ngResource ***!
  \*********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
/* ===== Responsive (≤576px) ===== */
@media (max-width: 576px) {
  .titleDesc h1 {
    font-size: 22px;
  }
  .page_divbox ion-row ion-col:first-child {
    text-align: start;
    font-size: 24px;
  }
  .page_divbox ion-row ion-col:first-child ion-label {
    font-size: 24px;
    float: left;
  }
  .page_divbox ion-row .apptlabel_style {
    margin-top: -18px;
    font-size: 20px;
    text-align: start;
  }
}
/* ===== Responsive (≤481px) ===== */
@media (max-width: 481px) {
  .titleDesc h1 {
    font-size: 22px;
  }
  .page_divbox ion-row ion-col:first-child {
    font-size: 22px;
  }
  .page_divbox ion-row ion-col:first-child ion-label {
    font-size: 22px;
  }
  .page_divbox ion-row .apptlabel_style {
    margin-top: -20px;
    font-size: 19px;
  }
  .input-wrapper {
    font-size: 20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/walkinmodule/walk-in-verification/walk-in-verification.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB,oCAAA;AACA;EACE;IACE,eAAA;EAEF;EAGI;IACE,iBAAA;IACA,eAAA;EADN;EAGM;IACE,eAAA;IACA,WAAA;EADR;EAKI;IACE,iBAAA;IACA,eAAA;IACA,iBAAA;EAHN;AACF;AASA,oCAAA;AACA;EACE;IACE,eAAA;EAPF;EAYI;IACE,eAAA;EAVN;EAYM;IACE,eAAA;EAVR;EAcI;IACE,iBAAA;IACA,eAAA;EAZN;EAiBA;IACE,eAAA;EAfF;AACF","sourcesContent":["/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n  .titleDesc h1 {\r\n    font-size: 22px;\r\n  }\r\n\r\n  .page_divbox {\r\n    ion-row {\r\n      ion-col:first-child {\r\n        text-align: start;\r\n        font-size: 24px;\r\n\r\n        ion-label {\r\n          font-size: 24px;\r\n          float: left;\r\n        }\r\n      }\r\n\r\n      .apptlabel_style {\r\n        margin-top: -18px;\r\n        font-size: 20px;\r\n        text-align: start;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n\r\n/* ===== Responsive (≤481px) ===== */\r\n@media (max-width: 481px) {\r\n  .titleDesc h1 {\r\n    font-size: 22px;\r\n  }\r\n\r\n  .page_divbox {\r\n    ion-row {\r\n      ion-col:first-child {\r\n        font-size: 22px;\r\n\r\n        ion-label {\r\n          font-size: 22px;\r\n        }\r\n      }\r\n\r\n      .apptlabel_style {\r\n        margin-top: -20px;\r\n        font-size: 19px;\r\n      }\r\n    }\r\n  }\r\n\r\n  .input-wrapper {\r\n    font-size: 20px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 54946:
/*!**********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-verification/walk-in-verification.module.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInVerificationPageModule: () => (/* binding */ WalkInVerificationPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _walk_in_verification_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./walk-in-verification-routing.module */ 96035);
/* harmony import */ var _walk_in_verification_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./walk-in-verification.page */ 18181);







let WalkInVerificationPageModule = class WalkInVerificationPageModule {};
WalkInVerificationPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _walk_in_verification_routing_module__WEBPACK_IMPORTED_MODULE_5__.WalkInVerificationPageRoutingModule],
  declarations: [_walk_in_verification_page__WEBPACK_IMPORTED_MODULE_6__.WalkInVerificationPage]
})], WalkInVerificationPageModule);


/***/ }),

/***/ 81907:
/*!*********************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-verification/walk-in-verification.page.html?ngResource ***!
  \*********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n      <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  <section class=\"wrapper\">\r\n    <div class=\"main_header\"><h1>{{\"3. \" + verifyData.label}}</h1></div>\r\n    \r\n    <div class=\"page_divbox\">\r\n      <div class=\"titleDesc\">   \r\n        {{verifyData.headerMessage}}\r\n      </div>\r\n\r\n      <ng-container *ngFor=\"let item of verifyPageDataArray\">\r\n        <ion-row>\r\n          <ion-col size-sm=\"5\" size=\"12\"> \r\n            <ion-label class=\"loginlabel_style\">{{item.label}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"7\" size=\"12\">\r\n            <ng-container *ngIf=\"item.value; else noValue\">\r\n              <ion-label class=\"apptlabel_style align_left\">{{item.value}}</ion-label>\r\n            </ng-container>\r\n            <ng-template #noValue>\r\n              <ion-label class=\"apptlabel_style align_left\"></ion-label>\r\n            </ng-template>\r\n          </ion-col>\r\n        </ion-row>\r\n      </ng-container>\r\n    </div>\r\n  </section>\r\n\r\n</ion-content>\r\n\r\n<ion-footer>\r\n    <ion-button type=\"submit\" fill=\"clear\" class=\"noButton\" (click)=\"verifyBack()\">Back</ion-button>\r\n    <ion-button type=\"submit\" fill=\"clear\" class=\"okButton\" (click)=\"bookAppmnt()\">Next</ion-button>\r\n</ion-footer>";

/***/ }),

/***/ 96035:
/*!******************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-verification/walk-in-verification-routing.module.ts ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInVerificationPageRoutingModule: () => (/* binding */ WalkInVerificationPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _walk_in_verification_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-verification.page */ 18181);




const routes = [{
  path: '',
  component: _walk_in_verification_page__WEBPACK_IMPORTED_MODULE_3__.WalkInVerificationPage
}];
let WalkInVerificationPageRoutingModule = class WalkInVerificationPageRoutingModule {};
WalkInVerificationPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], WalkInVerificationPageRoutingModule);


/***/ })

}]);
//# sourceMappingURL=src_app_walkinmodule_walk-in-verification_walk-in-verification_module_ts.js.map