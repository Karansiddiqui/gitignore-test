(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_walkinmodule_walk-in-confirmation_walk-in-confirmation_module_ts"],{

/***/ 4939:
/*!******************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-confirmation/walk-in-confirmation-routing.module.ts ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInConfirmationPageRoutingModule: () => (/* binding */ WalkInConfirmationPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _walk_in_confirmation_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-confirmation.page */ 56477);




const routes = [{
  path: '',
  component: _walk_in_confirmation_page__WEBPACK_IMPORTED_MODULE_3__.WalkInConfirmationPage
}];
let WalkInConfirmationPageRoutingModule = class WalkInConfirmationPageRoutingModule {};
WalkInConfirmationPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], WalkInConfirmationPageRoutingModule);


/***/ }),

/***/ 5805:
/*!*********************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-confirmation/walk-in-confirmation.page.scss?ngResource ***!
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
    font-size: 22px;
  }
  .page_divbox ion-row ion-col:first-child ion-label {
    font-size: 22px;
    float: left;
  }
  .page_divbox ion-row .apptlabel_style {
    margin-top: -20px;
    font-size: 20px;
    text-align: start;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/walkinmodule/walk-in-confirmation/walk-in-confirmation.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB,oCAAA;AACA;EACE;IACE,eAAA;EAEF;EAGI;IACE,iBAAA;IACA,eAAA;EADN;EAGM;IACE,eAAA;IACA,WAAA;EADR;EAKI;IACI,iBAAA;IACA,eAAA;IACA,iBAAA;EAHR;AACF","sourcesContent":["/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n  .titleDesc h1 {\r\n    font-size: 22px;\r\n  }\r\n\r\n  .page_divbox {\r\n    ion-row {\r\n      ion-col:first-child {\r\n        text-align: start;\r\n        font-size: 22px;\r\n\r\n        ion-label {\r\n          font-size: 22px;\r\n          float: left;\r\n        }\r\n      }\r\n\r\n      .apptlabel_style {\r\n          margin-top: -20px;\r\n          font-size: 20px;\r\n          text-align: start;\r\n      }\r\n    }\r\n  }\r\n}\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 44475:
/*!*********************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-confirmation/walk-in-confirmation.page.html?ngResource ***!
  \*********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  \r\n  <section class=\"wrapper\">\r\n    <div class=\"main_header\"><h1>{{\"4. \" + confirmPageLabels.label}}</h1></div>\r\n    <div class=\"page_divbox\">\r\n\r\n      <div class=\"titleDesc\">   \r\n        {{confirmPageLabels.headerMessage}}\r\n      </div>\r\n\r\n      <ng-container *ngFor=\"let item of confirmPageDataArray\">\r\n\r\n        <ion-row *ngIf=\"item.docFlag == true\">\r\n          <ion-col> \r\n            <p [innerHTML]=\"item.value\"></p>\r\n          </ion-col>\r\n        </ion-row>\r\n\r\n        <ion-row *ngIf=\"item.docFlag == false\">\r\n          <ion-col size-sm=\"5\" size=\"12\"> \r\n            <ion-label class=\"loginlabel_style\">{{item.label}}:</ion-label>\r\n          </ion-col>\r\n          <ion-col size-sm=\"7\" size=\"12\">\r\n            <ng-container *ngIf=\"item.value; else noValue\">\r\n              <ion-label class=\"apptlabel_style align_left\">{{item.value}}</ion-label>\r\n            </ng-container>\r\n            <ng-template #noValue>\r\n              <ion-label class=\"apptlabel_style align_left\"></ion-label>\r\n            </ng-template>\r\n          </ion-col>\r\n        </ion-row>\r\n      </ng-container>\r\n      </div>\r\n  </section>\r\n</ion-content>\r\n\r\n<ion-footer style=\"text-align: center;\">\r\n    <ion-button type=\"submit\" fill=\"clear\" class=\"okButtonCenter\" (click)=\"doneClicked()\">Done</ion-button>\r\n</ion-footer>\r\n";

/***/ }),

/***/ 56477:
/*!********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-confirmation/walk-in-confirmation.page.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInConfirmationPage: () => (/* binding */ WalkInConfirmationPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _walk_in_confirmation_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./walk-in-confirmation.page.html?ngResource */ 44475);
/* harmony import */ var _walk_in_confirmation_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-confirmation.page.scss?ngResource */ 5805);
/* harmony import */ var _walk_in_confirmation_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_walk_in_confirmation_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/loading.service */ 11971);

var _staticBlock;











let WalkInConfirmationPage = (class WalkInConfirmationPage {
  constructor(router, storage, alertController, loadingService, appresourceService, globalserviceService) {
    this.router = router;
    this.storage = storage;
    this.alertController = alertController;
    this.loadingService = loadingService;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.confirmPageDataArray = new Array();
    this.Object = Object;
    this.stars = "**********";
    this.loadFlag = false;
    this.loadFlag = false;
    this.storage.get('onlineStepsData').then(stepsData => {
      console.log("stepsData :: ", stepsData);
      stepsData.forEach(item => {
        if (item.type === "walkin" && item.folderName === "appt-confirmation") {
          this.confirmPageLabels = item;
        }
      });
      this.storage.get('clientcode').then(clientcode => {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode = clientcode;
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
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientLogoURL;
    this.confirmationPage();
    let timeout = setTimeout(() => {
      this.router.navigate(['/apphome']);
      // this.presentAlert();
    }, 180000);
  }
  confirmationPage() {
    this.confirmPageData = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.bookAppointmentPageData;
    this.confirmPageDataArray = [];
    let displayKeysArray = this.confirmPageData.data.displayKeys.split("|");
    let displayItems = this.confirmPageData.data.displayItems.split("|");
    let displayLabels = this.confirmPageData.data.displayLabels.split("|");
    let displayValues = this.confirmPageData.data.displayValues.split("|");
    let valData;
    let docFlag = false;
    for (let i in displayKeysArray) {
      docFlag = false;
      displayItems.forEach(displayitem => {
        if (displayKeysArray[i] == displayitem) {
          if (displayKeysArray[i] !== "locationGoogleMapLink" && displayKeysArray[i] !== "locationGoogleMap") {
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
              this.confirmPageDataArray.push(data1);
              data2 = {
                key: displayKeysArray[i],
                label: apptDateTimeLabelArray[1],
                value: apptDateTimeValueArray[4] + ' ' + apptDateTimeValueArray[5]
              };
              this.confirmPageDataArray.push(data2);
            } else {
              if (displayKeysArray[i] == "listOfDocs") {
                docFlag = true;
              }
              valData = {
                label: displayLabels[i],
                value: displayValues[i],
                docFlag: docFlag
              };
              this.confirmPageDataArray.push(valData);
            }
          }
        }
      });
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
  sessionpresentAlert() {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this.alertController.create({
        header: 'Alert',
        subHeader: 'Session Expired',
        message: 'In order to protect your privacy, we have closed your session.',
        cssClass: 'alertcss',
        buttons: [{
          text: 'OK',
          cssClass: 'alertButton',
          handler: data => {
            _this.router.navigate(['/apphome']);
          }
        }]
      });
      yield alert.present();
      let result = yield alert.onDidDismiss();
    })();
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_7__.Storage
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_11__.LoadingService
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_10__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_9__.GlobalserviceService
  }], this);
}, _staticBlock());
WalkInConfirmationPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-walk-in-confirmation',
  template: _walk_in_confirmation_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_walk_in_confirmation_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], WalkInConfirmationPage);


/***/ }),

/***/ 66602:
/*!**********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-confirmation/walk-in-confirmation.module.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInConfirmationPageModule: () => (/* binding */ WalkInConfirmationPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _walk_in_confirmation_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./walk-in-confirmation-routing.module */ 4939);
/* harmony import */ var _walk_in_confirmation_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./walk-in-confirmation.page */ 56477);







let WalkInConfirmationPageModule = class WalkInConfirmationPageModule {};
WalkInConfirmationPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _walk_in_confirmation_routing_module__WEBPACK_IMPORTED_MODULE_5__.WalkInConfirmationPageRoutingModule],
  declarations: [_walk_in_confirmation_page__WEBPACK_IMPORTED_MODULE_6__.WalkInConfirmationPage]
})], WalkInConfirmationPageModule);


/***/ })

}]);
//# sourceMappingURL=src_app_walkinmodule_walk-in-confirmation_walk-in-confirmation_module_ts.js.map