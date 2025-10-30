(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_walkinmodule_walk-in-landing_walk-in-landing_module_ts"],{

/***/ 32155:
/*!***********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-landing/walk-in-landing.page.html?ngResource ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content>\r\n  <div class=\"landing_style\">\r\n    <p [innerHTML]=\"pageContent\"></p>\r\n    <br>\r\n  </div>\r\n</ion-content>\r\n<ion-footer>\r\n    <ion-button fill=\"clear\" class=\"noButton\" (click)=\"backClicked()\">Cancel</ion-button>\r\n    <ion-button fill=\"clear\" class=\"okButton\" (click)=\"landingNext()\">Next</ion-button>\r\n</ion-footer>";

/***/ }),

/***/ 49229:
/*!**********************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-landing/walk-in-landing.page.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInLandingPage: () => (/* binding */ WalkInLandingPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _walk_in_landing_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./walk-in-landing.page.html?ngResource */ 32155);
/* harmony import */ var _walk_in_landing_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-landing.page.scss?ngResource */ 76105);
/* harmony import */ var _walk_in_landing_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_walk_in_landing_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 63855);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/platform-browser */ 80436);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../common/loading.service */ 11971);

var _staticBlock;













let WalkInLandingPage = (class WalkInLandingPage {
  constructor(httpClient, alertController, modalController, router, storage, appresourceService, globalserviceService, loadingService, sanitizer) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.modalController = modalController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.sanitizer = sanitizer;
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
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientLogoURL;
  }
  ngOnInit() {
    this.getOnlineLandingPage();
  }
  backClicked() {
    this.router.navigate(['/apphome']);
  }
  getOnlineLandingPage() {
    this.loadingService.present();
    this.appresourceService.getOnlineLandingPage(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.schdevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.isMobile, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("getOnlineLandingPage :: ", response);
      this.loadingService.dismiss();
      if (response.status) {
        this.pageContent = "";
        this.globalserviceService.addKiosklogging("Going to WalkIn Landing page", "Calling inside getOnlineLandingPage", "getOnlineLandingPage", "", "WalkIn Landing");
        if (response.data.landingPageText) {
          this.pageContent = this.sanitizer.bypassSecurityTrustHtml(response.data.landingPageText);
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
  landingNext() {
    this.appresourceService.getOnlineSteps(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.isMobile, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("getOnlineSteps :: ", response);
      if (response.status) {
        this.globalserviceService.addKiosklogging("WalkIn Landing page Next button click", "Calling inside getOnlineSteps", "getOnlineSteps", "", "WalkIn Landing");
        this.storage.set('onlineStepsData', response.data.steps);
        this.router.navigate(['/walk-in-service']);
      } else {
        this.errorAlert(response.errorMessage);
      }
    }, error => {
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.errorMessage);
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
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController
  }, {
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__.Storage
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_12__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_11__.GlobalserviceService
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_13__.LoadingService
  }, {
    type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_9__.DomSanitizer
  }], this);
}, _staticBlock());
WalkInLandingPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-walk-in-landing',
  template: _walk_in_landing_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_walk_in_landing_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], WalkInLandingPage);


/***/ }),

/***/ 69435:
/*!********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-landing/walk-in-landing-routing.module.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInLandingPageRoutingModule: () => (/* binding */ WalkInLandingPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _walk_in_landing_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-landing.page */ 49229);




const routes = [{
  path: '',
  component: _walk_in_landing_page__WEBPACK_IMPORTED_MODULE_3__.WalkInLandingPage
}];
let WalkInLandingPageRoutingModule = class WalkInLandingPageRoutingModule {};
WalkInLandingPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], WalkInLandingPageRoutingModule);


/***/ }),

/***/ 76105:
/*!***********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-landing/walk-in-landing.page.scss?ngResource ***!
  \***********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ``, "",{"version":3,"sources":[],"names":[],"mappings":"","sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 90362:
/*!************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-landing/walk-in-landing.module.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInLandingPageModule: () => (/* binding */ WalkInLandingPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _walk_in_landing_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./walk-in-landing-routing.module */ 69435);
/* harmony import */ var _walk_in_landing_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./walk-in-landing.page */ 49229);







let WalkInLandingPageModule = class WalkInLandingPageModule {};
WalkInLandingPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _walk_in_landing_routing_module__WEBPACK_IMPORTED_MODULE_5__.WalkInLandingPageRoutingModule],
  declarations: [_walk_in_landing_page__WEBPACK_IMPORTED_MODULE_6__.WalkInLandingPage]
})], WalkInLandingPageModule);


/***/ })

}]);
//# sourceMappingURL=src_app_walkinmodule_walk-in-landing_walk-in-landing_module_ts.js.map