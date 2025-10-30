(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_checkoutmodule_checkoutticketverify_checkoutticketverify_module_ts"],{

/***/ 955:
/*!***********************************************************************************************!*\
  !*** ./src/app/checkoutmodule/checkoutticketverify/checkoutticketverify.page.scss?ngResource ***!
  \***********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
/* ===== Responsive (≤768px) ===== */
@media (max-width: 768px) {
  .loginlabel_style {
    text-align: start;
    float: left;
  }
}
/* ===== Responsive (≤576px) ===== */
@media (max-width: 576px) {
  .loginlabel_style {
    font-size: 22px;
  }
  .apptlabel_style {
    font-size: 19px;
    margin-top: -20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/checkoutmodule/checkoutticketverify/checkoutticketverify.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB,oCAAA;AACA;EAEI;IACI,iBAAA;IACA,WAAA;EACN;AACF;AAEA,oCAAA;AACA;EAEI;IACI,eAAA;EADN;EAIG;IACG,eAAA;IACA,iBAAA;EAFN;AACF","sourcesContent":["/* ===== Responsive (≤768px) ===== */\r\n@media (max-width: 768px) {\r\n\r\n    .loginlabel_style{\r\n        text-align: start;\r\n        float: left;\r\n    }\r\n}\r\n\r\n/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n\r\n    .loginlabel_style{\r\n        font-size: 22px;\r\n    }\r\n\r\n     .apptlabel_style {\r\n        font-size: 19px;\r\n        margin-top: -20px;\r\n    }\r\n}\r\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 12815:
/*!**********************************************************************************!*\
  !*** ./src/app/checkoutmodule/checkoutticketverify/checkoutticketverify.page.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutticketverifyPage: () => (/* binding */ CheckoutticketverifyPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _checkoutticketverify_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./checkoutticketverify.page.html?ngResource */ 66113);
/* harmony import */ var _checkoutticketverify_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./checkoutticketverify.page.scss?ngResource */ 955);
/* harmony import */ var _checkoutticketverify_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_checkoutticketverify_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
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












let CheckoutticketverifyPage = (class CheckoutticketverifyPage {
  constructor(httpClient, alertController, router, storage, appresourceService, globalserviceService, loadingService) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.ticketModelFlag = false;
    this.loadFlag = false;
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      let contentKeyArray = kioskAppPagesNew.checkout[1].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.checkout[1].contentValue.split('~');
      let dataText = {};
      for (var i in contentKeyArray) {
        dataText[contentKeyArray[i]] = contentValueArray[i];
      }
      this.tokenInfoPageData = dataText;
      console.log("this.tokenInfoPageData :: ", this.tokenInfoPageData);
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
        if (item.pageName === "Checkout - Verify") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ngOnInit() {}
  ionViewWillEnter() {
    this.startTime();
    this.globalserviceService.getObservable().subscribe(response => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag = response;
    });
    this.appVersion = this.globalserviceService.appVersion();
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientLogoURL;
    this.displayFlags = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.displayFlags;
    this.tokenNumber = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.checkoutTokenNumber;
    this.bookedAppmntDetails = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.checkoutAppmntDetails;
    this.loadFlag = true;
  }
  cancelClicked() {
    this.router.navigate(['/checkoutticketlogin']);
  }
  verifyClicked() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("checkoutToken");
    this.appresourceService.checkoutToken(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.checkoutTokenNumber, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.loginUserId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("checkoutToken :: ", response);
      if (response.status) {
        this.loadingService.dismiss();
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.checkoutTokenData = response.data;
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId = response.data.scheduleId;
        this.globalserviceService.addKiosklogging("verify button click", "Calling inside checkoutToken API", "checkoutToken", response, "Check-Out Verify");
        this.router.navigate(['/checkoutapptstatus']);
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.errorMessage);
      }
    });
  }
  stopCallHelpClicked() {
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
    this.loadingService.present();
    this.appresourceService.stopCallHelp(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.userName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("stopCallHelp :: ", response);
      if (response.status) {
        this.loadingService.dismiss();
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag = false;
        this.callHelpFlag = false;
        this.storage.set('deviceCallHelpFlag', false);
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.canBeep = 'Y';
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.errorMessage);
      }
    });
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
    type: _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
  }, {
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__.Storage
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_11__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_10__.GlobalserviceService
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_12__.LoadingService
  }], this);
}, _staticBlock());
CheckoutticketverifyPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-checkoutticketverify',
  template: _checkoutticketverify_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_checkoutticketverify_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], CheckoutticketverifyPage);


/***/ }),

/***/ 37924:
/*!************************************************************************************!*\
  !*** ./src/app/checkoutmodule/checkoutticketverify/checkoutticketverify.module.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutticketverifyPageModule: () => (/* binding */ CheckoutticketverifyPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _checkoutticketverify_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./checkoutticketverify-routing.module */ 98301);
/* harmony import */ var _checkoutticketverify_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./checkoutticketverify.page */ 12815);







let CheckoutticketverifyPageModule = class CheckoutticketverifyPageModule {};
CheckoutticketverifyPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _checkoutticketverify_routing_module__WEBPACK_IMPORTED_MODULE_5__.CheckoutticketverifyPageRoutingModule],
  declarations: [_checkoutticketverify_page__WEBPACK_IMPORTED_MODULE_6__.CheckoutticketverifyPage]
})], CheckoutticketverifyPageModule);


/***/ }),

/***/ 66113:
/*!***********************************************************************************************!*\
  !*** ./src/app/checkoutmodule/checkoutticketverify/checkoutticketverify.page.html?ngResource ***!
  \***********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n\r\n  <section class=\"wrapper\">\r\n    <div class=\"page-title\"><h1>{{tokenInfoPageData.header}}</h1></div>\r\n    <div class=\"page_divbox\"> \r\n      <ion-grid>\r\n        <ion-row>\r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"loginlabel_style\">{{tokenInfoPageData.token}}:</ion-label>\r\n          </ion-col>\r\n           \r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{tokenNumber}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n\r\n        <ion-row>\r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"loginlabel_style\">{{tokenInfoPageData.name}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.firstName + ' ' + bookedAppmntDetails.lastName}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n\r\n        <ion-row>\r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"loginlabel_style\">{{tokenInfoPageData.contactphone}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.contactPhone}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n\r\n        <!-- <ion-row>\r\n          <ion-col>\r\n            <ion-label class=\"loginlabel_style\">{{apptStatusPageFields.cellphone}} :</ion-label>\r\n          </ion-col>\r\n          <ion-col>\r\n            <ion-label class=\"apptlabel_style\">{{bookedAppmntDetails.mobilePhone}}</ion-label>\r\n          </ion-col>\r\n        </ion-row> -->\r\n\r\n        <ion-row>\r\n          <ion-col size-sm=\"6\" size=\"12\"> \r\n            <ion-label class=\"loginlabel_style\">{{tokenInfoPageData.apptdatetime}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.apptDateTime}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n\r\n        <ion-row>\r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"loginlabel_style\">{{displayFlags.resourceLabel}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.resourceName}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n\r\n        <ion-row>\r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"loginlabel_style\">{{displayFlags.serviceLabel}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.serviceName}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n\r\n        <ion-row>\r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"loginlabel_style\">{{displayFlags.locationLabel}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"6\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.locationName}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n      </ion-grid>\r\n\r\n    </div>\r\n  </section>\r\n\r\n</ion-content>\r\n\r\n<ion-footer *ngIf=\"loadFlag\">\r\n  <ion-button fill=\"clear\" class=\"noButton\" (click)=\"cancelClicked()\">{{tokenInfoPageData.btnleft}}</ion-button>\r\n  <ion-button fill=\"clear\" class=\"okButton\" (click)=\"verifyClicked()\">{{tokenInfoPageData.btnright}}</ion-button>\r\n</ion-footer>\r\n\r\n<!-- <div class=\"bar bar-footer footercolor1\" *ngIf=\"callHelpFlag == true\">\r\n  <div class=\"landing_button2 callhelpbutton1_link buttonblink\" (click)=\"stopCallHelpClicked()\"><img src=\"../assets/img/helpbutton.png\" height=\"64\"> Stop Call Help\r\n  </div>\r\n</div> -->";

/***/ }),

/***/ 98301:
/*!********************************************************************************************!*\
  !*** ./src/app/checkoutmodule/checkoutticketverify/checkoutticketverify-routing.module.ts ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutticketverifyPageRoutingModule: () => (/* binding */ CheckoutticketverifyPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _checkoutticketverify_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./checkoutticketverify.page */ 12815);




const routes = [{
  path: '',
  component: _checkoutticketverify_page__WEBPACK_IMPORTED_MODULE_3__.CheckoutticketverifyPage
}];
let CheckoutticketverifyPageRoutingModule = class CheckoutticketverifyPageRoutingModule {};
CheckoutticketverifyPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], CheckoutticketverifyPageRoutingModule);


/***/ })

}]);
//# sourceMappingURL=src_app_checkoutmodule_checkoutticketverify_checkoutticketverify_module_ts.js.map