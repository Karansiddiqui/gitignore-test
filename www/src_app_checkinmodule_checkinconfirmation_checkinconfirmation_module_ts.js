(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_checkinmodule_checkinconfirmation_checkinconfirmation_module_ts"],{

/***/ 4544:
/*!********************************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinconfirmation/checkinconfirmation.page.scss?ngResource ***!
  \********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
h2 {
  font-size: 50px;
}

.label1 {
  font-size: 32px;
  margin-bottom: 40px;
}

.label2,
.label3 {
  font-size: 24px;
  margin-bottom: 30px;
}

/* ===== Responsive (≤480px) ===== */
@media (max-width: 480px) {
  h2 {
    font-size: 35px;
  }
  .label1 {
    font-size: 25px;
  }
  .label2,
  .label3 {
    font-size: 20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/checkinmodule/checkinconfirmation/checkinconfirmation.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACI,eAAA;AAEJ;;AACA;EACI,eAAA;EACA,mBAAA;AAEJ;;AACA;;EAEI,eAAA;EACA,mBAAA;AAEJ;;AACA,oCAAA;AACA;EAEI;IACI,eAAA;EACN;EAEE;IACI,eAAA;EAAN;EAGE;;IAEI,eAAA;EADN;AACF","sourcesContent":["h2 {\r\n    font-size: 50px;\r\n}\r\n\r\n.label1 {\r\n    font-size: 32px;\r\n    margin-bottom: 40px;\r\n}\r\n\r\n.label2,\r\n.label3 {\r\n    font-size: 24px;\r\n    margin-bottom: 30px;\r\n}\r\n\r\n/* ===== Responsive (≤480px) ===== */\r\n@media (max-width: 480px) {\r\n\r\n    h2 {\r\n        font-size: 35px;\r\n    }\r\n\r\n    .label1 {\r\n        font-size: 25px;\r\n    }\r\n\r\n    .label2,\r\n    .label3 {\r\n        font-size: 20px;\r\n    }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 11238:
/*!*****************************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinconfirmation/checkinconfirmation-routing.module.ts ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckinconfirmationPageRoutingModule: () => (/* binding */ CheckinconfirmationPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _checkinconfirmation_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./checkinconfirmation.page */ 86584);




const routes = [{
  path: '',
  component: _checkinconfirmation_page__WEBPACK_IMPORTED_MODULE_3__.CheckinconfirmationPage
}];
let CheckinconfirmationPageRoutingModule = class CheckinconfirmationPageRoutingModule {};
CheckinconfirmationPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], CheckinconfirmationPageRoutingModule);


/***/ }),

/***/ 22012:
/*!********************************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinconfirmation/checkinconfirmation.page.html?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span>\r\n      </div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n\r\n  <section class=\"wrapper\">\r\n    <div class=\"page-title\">\r\n      <h1>{{tokenInfoPageData.header}}</h1>\r\n    </div>\r\n\r\n    <div class=\"page_divbox\">\r\n\r\n      <div class=\"align_center\"> <img src=\"../assets/img/check.png\" height=\"70\" width=\"70\"> </div>\r\n\r\n      <div class=\"align_center label1\"><b>{{tokenInfoPageData.label1}}</b></div>\r\n\r\n      <div class=\"align_center label2\">\r\n        {{tokenInfoPageData.label2}}\r\n      </div>\r\n\r\n      <div class=\"align_center label3\">\r\n        {{tokenInfoPageData.label3}}\r\n      </div>\r\n\r\n\r\n      <div class=\"marTop20\">\r\n        <h2 class=\"align_center\" style=\"color: red;\">{{tokenInfoPageData.label4}}: {{tokenNumber}}</h2>\r\n      </div>\r\n    </div>\r\n  </section>\r\n\r\n</ion-content>\r\n\r\n<ion-footer *ngIf=\"loadFlag\" style=\"text-align: center;\">\r\n  <ion-button fill=\"clear\" class=\"okButtonCenter\" (click)=\"logOutClicked()\">{{tokenInfoPageData.btncenter}}</ion-button>\r\n</ion-footer>\r\n\r\n<!-- <div class=\"bar bar-footer footercolor1\" *ngIf=\"callHelpFlag == true\">\r\n    <div class=\"landing_button2 callhelpbutton1_link buttonblink\" (click)=\"stopCallHelpClicked()\"><img src=\"../assets/img/helpbutton.png\" height=\"64\"> Stop Call Help\r\n    </div>\r\n</div> -->";

/***/ }),

/***/ 39279:
/*!*********************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinconfirmation/checkinconfirmation.module.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckinconfirmationPageModule: () => (/* binding */ CheckinconfirmationPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _checkinconfirmation_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./checkinconfirmation-routing.module */ 11238);
/* harmony import */ var _checkinconfirmation_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./checkinconfirmation.page */ 86584);







let CheckinconfirmationPageModule = class CheckinconfirmationPageModule {};
CheckinconfirmationPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _checkinconfirmation_routing_module__WEBPACK_IMPORTED_MODULE_5__.CheckinconfirmationPageRoutingModule],
  declarations: [_checkinconfirmation_page__WEBPACK_IMPORTED_MODULE_6__.CheckinconfirmationPage]
})], CheckinconfirmationPageModule);


/***/ }),

/***/ 86584:
/*!*******************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinconfirmation/checkinconfirmation.page.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckinconfirmationPage: () => (/* binding */ CheckinconfirmationPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _checkinconfirmation_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./checkinconfirmation.page.html?ngResource */ 22012);
/* harmony import */ var _checkinconfirmation_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./checkinconfirmation.page.scss?ngResource */ 4544);
/* harmony import */ var _checkinconfirmation_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_checkinconfirmation_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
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












let CheckinconfirmationPage = (class CheckinconfirmationPage {
  constructor(httpClient, alertController, router, storage, appresourceService, globalserviceService, loadingService) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.loadFlag = false;
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      let contentKeyArray = kioskAppPagesNew.checkin[2].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.checkin[2].contentValue.split('~');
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
        if (item.pageName === "Checkin - Confirmation") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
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
    this.tokenNumber = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.checkinTokenNumber;
    this.loadFlag = true;
  }
  ngOnInit() {}
  logOutClicked() {
    this.router.navigate(['/apphome']);
  }
  stopCallHelpClicked() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
    this.appresourceService.stopCallHelp(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.userName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, APIToken).subscribe(response => {
      console.log("stopCallHelp :: ", response);
      if (response.status) {
        this.loadingService.dismiss();
        this.storage.get('kioskMobilePageStates').then(pageValue => {
          let pageId = 0;
          pageValue.forEach(item => {
            if (item.pageName === "Stop Call Help") {
              pageId = item.id;
            }
          });
          this.globalserviceService.updateTransaction(pageId);
        });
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
CheckinconfirmationPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-checkinconfirmation',
  template: _checkinconfirmation_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_checkinconfirmation_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], CheckinconfirmationPage);


/***/ })

}]);
//# sourceMappingURL=src_app_checkinmodule_checkinconfirmation_checkinconfirmation_module_ts.js.map