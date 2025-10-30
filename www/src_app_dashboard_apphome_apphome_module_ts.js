(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_dashboard_apphome_apphome_module_ts"],{

/***/ 53359:
/*!*************************************************************!*\
  !*** ./src/app/dashboard/apphome/apphome-routing.module.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ApphomePageRoutingModule: () => (/* binding */ ApphomePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _apphome_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./apphome.page */ 90113);




const routes = [{
  path: '',
  component: _apphome_page__WEBPACK_IMPORTED_MODULE_3__.ApphomePage
}];
let ApphomePageRoutingModule = class ApphomePageRoutingModule {};
ApphomePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], ApphomePageRoutingModule);


/***/ }),

/***/ 69519:
/*!****************************************************************!*\
  !*** ./src/app/dashboard/apphome/apphome.page.scss?ngResource ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
.call-for-help {
  font-size: 30px;
}
.call-for-help ion-label {
  font-size: 30px;
  color: white;
  margin-left: 10px;
}
.call-for-help img {
  width: 50px;
  height: 50px;
}

/* ===== Responsive (≤481px) ===== */
@media (max-width: 481px) {
  .call-for-help {
    font-size: 24px;
  }
  .call-for-help ion-label {
    font-size: 24px;
  }
  .call-for-help img {
    width: 45px;
    height: 45px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/dashboard/apphome/apphome.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACI,eAAA;AAEJ;AAAI;EACI,eAAA;EACA,YAAA;EACA,iBAAA;AAER;AACI;EACI,WAAA;EACA,YAAA;AACR;;AAIA,oCAAA;AACA;EACI;IACI,eAAA;EADN;EAEM;IACI,eAAA;EAAV;EAGM;IACI,WAAA;IACA,YAAA;EADV;AACF","sourcesContent":[".call-for-help {\r\n    font-size: 30px;\r\n\r\n    ion-label {\r\n        font-size: 30px;\r\n        color: white;\r\n        margin-left: 10px;\r\n    }\r\n\r\n    img {\r\n        width: 50px;\r\n        height: 50px;\r\n    }\r\n}\r\n\r\n\r\n/* ===== Responsive (≤481px) ===== */\r\n@media (max-width: 481px) {\r\n    .call-for-help {\r\n        font-size: 24px;\r\n        ion-label {\r\n            font-size: 24px;\r\n        }\r\n\r\n        img {\r\n            width: 45px;\r\n            height: 45px;\r\n        }\r\n    }\r\n\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 71582:
/*!*****************************************************!*\
  !*** ./src/app/dashboard/apphome/apphome.module.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ApphomePageModule: () => (/* binding */ ApphomePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _apphome_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./apphome-routing.module */ 53359);
/* harmony import */ var _apphome_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./apphome.page */ 90113);







let ApphomePageModule = class ApphomePageModule {};
ApphomePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _apphome_routing_module__WEBPACK_IMPORTED_MODULE_5__.ApphomePageRoutingModule],
  declarations: [_apphome_page__WEBPACK_IMPORTED_MODULE_6__.ApphomePage]
})], ApphomePageModule);


/***/ }),

/***/ 78579:
/*!****************************************************************!*\
  !*** ./src/app/dashboard/apphome/apphome.page.html?ngResource ***!
  \****************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n      <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  <section class=\"wrapper\" [ngClass]=\"{'oneCol':selectedAppsCount == 1, 'twoCol': selectedAppsCount == 2, 'threeCol': selectedAppsCount == 3,'fourCol': selectedAppsCount == 4, 'moreCol': selectedAppsCount > 4}\" > \r\n    <div class=\"landing_container\">\r\n      <div [class]=\"classVariable\">\r\n        <!-- Page title section-->\r\n        <div class=\"page-title\">{{appHomePageData.header}}</div>\r\n        \r\n        <!-- button starts here: in a loop-->\r\n        <ng-container *ngFor=\"let selapp of selectedAppsList\">\r\n          \r\n          <div *ngIf=\"selapp.contentKey == 'checkin' && selapp.boolVal\" class=\"landing_content_inline\">\r\n            <div (click)=\"checkInClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\">\r\n                    <img src=\"assets/img/home_checkin.png\">\r\n                  </div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n            </div>\r\n          </div>\r\n\r\n          <div *ngIf=\"selapp.contentKey == 'checkout' && selapp.boolVal\" class=\"landing_content_inline\">\r\n            <div (click)=\"checkOutClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\">\r\n                    <img src=\"assets/img/logout.png\">\r\n                  </div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n            </div>\r\n          </div>\r\n\r\n          <div *ngIf=\"selapp.contentKey == 'checkinout' && selapp.boolVal\" class=\"landing_content_inline\">\r\n            <div (click)=\"checkInClicked()\" class=\"landing_content\">\r\n                <ion-row class=\"landing_button_holder\">\r\n                  <ion-col>\r\n                    <div class=\"img_container\"><img src=\"assets/img/home_checkin.png\"></div>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div class=\"landing_button\">{{selapp.contentValue.split('/')[0]}}</div>\r\n            </div>\r\n            \r\n            <div (click)=\"checkOutClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\"><img src=\"assets/img/logout.png\"></div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue.split('/')[1]}}</div>\r\n            </div>\r\n          </div>\r\n\r\n          <div *ngIf=\"selapp.contentKey == 'scheduler' && selapp.boolVal\" class=\"landing_content_inline\">\r\n            <div (click)=\"schedulerClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\"><img src=\"assets/img/Appt-Cal.png\"></div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n            </div>\r\n          </div>\r\n\r\n          <div *ngIf=\"selapp.contentKey == 'walkin' && selapp.boolVal\" class=\"landing_content_inline\">\r\n            <div (click)=\"walkinClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\"><img src=\"assets/img/Walk-In-Appt.png\"></div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n            </div>\r\n          </div>\r\n\r\n          <!-- <div *ngIf=\"selapp.contentKey == 'tokenchecktoken' && selapp.boolVal\" class=\"landing_content_inline\">\r\n            <div (click)=\"getTokenClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\"><img src=\"assets/img/GetToken.svg\" height=\"64px\"></div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue.split('/')[0]}}</div>\r\n            </div>\r\n\r\n            <div (click)=\"checkTokenStatusClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\"><img src=\"assets/img/GetTokenStatus.svg\" height=\"64px\"></div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue.split('/')[1]}}</div>\r\n            </div>\r\n          </div>\r\n\r\n          <div *ngIf=\"selapp.contentKey == 'checktoken' && selapp.boolVal\" class=\"landing_content_inline\">\r\n            <div (click)=\"checkTokenStatusClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\"><img src=\"assets/img/GetTokenStatus.svg\" height=\"64px\"></div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n            </div>\r\n          </div>\r\n          \r\n          <div *ngIf=\"selapp.contentKey == 'token' && selapp.boolVal\" class=\"landing_content_inline\">\r\n            <div (click)=\"getTokenClicked()\" class=\"landing_content\">\r\n              <ion-row class=\"landing_button_holder\">\r\n                <ion-col>\r\n                  <div class=\"img_container\"><img src=\"assets/img/Walk-In-Appt.png\" height=\"64px\"></div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n            </div>\r\n          </div> -->\r\n\r\n          <div *ngIf=\"selapp.contentKey== 'surveyauthenticate' && selapp.boolVal\" (click)=\"surveyClicked(1)\" class=\"landing_content\">\r\n            <ion-row class=\"landing_button_holder\">\r\n              <ion-col>\r\n                <div class=\"img_container\"><img src=\"assets/img/star_survey.png\"></div> \r\n              </ion-col>\r\n            </ion-row>\r\n            <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n          </div>\r\n\r\n          <div *ngIf=\"selapp.contentKey== 'survey' && selapp.boolVal\" (click)=\"surveyClicked(2)\" class=\"landing_content\">\r\n            <ion-row class=\"landing_button_holder\">\r\n              <ion-col>\r\n                <div class=\"img_container\"><img src=\"assets/img/star_survey.png\"></div> \r\n              </ion-col>\r\n            </ion-row>\r\n            <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n          </div>\r\n          \r\n          <div *ngIf=\"selapp.contentKey == 'intakeform' && selapp.boolVal\" (click)=\"intakeformsClicked()\" class=\"landing_content\">\r\n            <ion-row class=\"landing_button_holder\">\r\n              <ion-col>\r\n                <div class=\"img_container\"><img src=\"assets/img/IntakeForms.png\"></div>\r\n              </ion-col>\r\n            </ion-row>\r\n            <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n          </div>\r\n          \r\n          <div *ngIf=\"selapp.contentKey == 'docscan' && selapp.boolVal\" (click)=\"docScanClicked()\" class=\"landing_content\">\r\n            <ion-row class=\"landing_button_holder\">\r\n              <ion-col>\r\n                <div class=\"img_container\"><img src=\"assets/img/home_scan.png\"></div>\r\n              </ion-col>\r\n            </ion-row>\r\n            <div class=\"landing_button\">{{selapp.contentValue}}</div>\r\n          </div>\r\n          \r\n          <!-- <div *ngIf=\"selapp.contentKey == 'callhelp' && selapp.boolVal && !callHelpFlag\" (click)=\"callHelpClicked()\" class=\"landing_help_container\" \r\n          [ngClass]=\"{'landing_help_container_more':(classVariable == 'btn-1-1-1-1' || classVariable == 'btn-2-2-2-1' \r\n          || classVariable == 'btn-2-2-2' || classVariable == 'btn-2-2-2-2' || classVariable == 'btn-ls-2-2-2-1' || classVariable == 'btn-ls-2-2-2-2' || classVariable == 'btn-ls-2-2-2')}\">\r\n            \r\n            <ion-row class=\"landing_help_content\">\r\n              <ion-col size=\"4\" class=\"align_right\">\r\n                <img src=\"assets/img/helpbutton.png\" > \r\n              </ion-col>\r\n              <ion-col size=\"8\" class=\"align_left help_text\">\r\n                {{selapp.contentValue}}\r\n              </ion-col>\r\n            </ion-row>\r\n          </div> -->\r\n\r\n        </ng-container>\r\n        <!--button ends here-->\r\n        <!--\r\n          btn-1: one button one row\r\n          btn-2: two buttons one row\r\n          btn-1-1: one buttons two rows \r\n          btn-2-2: 4 button-two buttons per rows \r\n          ..\r\n          btn-2-1-2: 5 buttons. 1st row: 2 buttons, 2nd row:1button, 3rd row: 2buttons\r\n          btn-1-2-2: 5 buttons. 1st row: 1 button, 2nd row:2buttons, 3rd row: 2buttons\r\n        -->\r\n\r\n      </div>\r\n    </div>\r\n  </section>\r\n</ion-content>\r\n\r\n<ion-footer *ngIf=\"callHelpEnabled\" style=\"text-align: center; padding-top: 20px; padding-bottom: 20px;\" class=\"call-for-help\">\r\n  <div *ngIf=\"!callHelpFlag\" (click)=\"callHelpClicked()\" style=\"display: inline-flex; justify-content: center; align-items: center;\">\r\n    <img src=\"assets/img/helpbutton.png\" height=\"50\" width=\"50\"> \r\n    <ion-label>Call Help</ion-label>\r\n  </div>\r\n\r\n  <div *ngIf=\"callHelpFlag\">\r\n    <div class=\"landing_button2 callhelpbutton1_link buttonblink\" (click)=\"stopCallHelpClicked()\"><img src=\"../assets/img/helpbutton.png\" height=\"64\">Stop Call Help</div>\r\n  </div>\r\n\r\n</ion-footer>\r\n\r\n<!-- <div class=\"bar bar-footer footercolor1\" *ngIf=\"callHelpFlag\">\r\n  <div class=\"landing_button2 callhelpbutton1_link buttonblink\" (click)=\"stopCallHelpClicked()\"><img src=\"../assets/img/helpbutton.png\" height=\"64\"> Stop Call Help\r\n  </div>\r\n</div> -->\r\n";

/***/ }),

/***/ 90113:
/*!***************************************************!*\
  !*** ./src/app/dashboard/apphome/apphome.page.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ApphomePage: () => (/* binding */ ApphomePage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _apphome_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./apphome.page.html?ngResource */ 78579);
/* harmony import */ var _apphome_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./apphome.page.scss?ngResource */ 69519);
/* harmony import */ var _apphome_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_apphome_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/loading.service */ 11971);
/* harmony import */ var _awesome_cordova_plugins_screen_orientation_ngx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @awesome-cordova-plugins/screen-orientation/ngx */ 51242);

var _staticBlock;












let ApphomePage = (class ApphomePage {
  constructor(alertController, router, storage, appresourceService, globalserviceService, loadingService, screenOrientation) {
    this.alertController = alertController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.screenOrientation = screenOrientation;
    this.callHelpFlag = false;
    this.loadFlag = false;
    this.appVersion = this.globalserviceService.appVersion();
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      let contentKeyArray = kioskAppPagesNew.homescreen[0].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.homescreen[0].contentValue.split('~');
      let dataText = {};
      for (var i in contentKeyArray) {
        dataText[contentKeyArray[i]] = contentValueArray[i];
      }
      this.appHomePageData = dataText;
    });
    this.storage.get('selectedStyle').then(style => {
      this.classVariable = style.styleValue;
      // detect orientation changes
      this.screenOrientation.onChange().subscribe(() => {
        let radioBtnsList = this.globalserviceService.orientationCheck(this.screenOrientation.type);
        let radioArray;
        radioBtnsList.forEach(radioItem => {
          if (radioItem.id == style.styleId) {
            radioArray = {
              styleValue: radioItem.value,
              styleId: radioItem.id
            };
            this.storage.set('selectedStyle', radioArray);
            this.classVariable = radioItem.value;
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
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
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
      this.todaytime = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });
    }.bind(this), 500);
  }
  clearFields() {
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.customerId = "";
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.checkoutTokenNumber = "";
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.searchConfirmNum = "";
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.tokenNumber = "";
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.checkinFlagId = "";
  }
  ionViewWillEnter() {
    this.startTime();
    this.clearFields();
    this.locationName = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.headerLocationName;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientLogoURL;
    this.homePageFields = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.homePageFields;
    this.homeCallHelpLoop();
    this.loadHomeData(1);
  }
  loadHomeData(id) {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (id == 1) {
        const labels = yield _this.storage.get('selectedAppsListLabels');
        _this.storage.get('selectedAppsList').then(selectedAppsList => {
          if (selectedAppsList) {
            const selectedApps = selectedAppsList.map(item => {
              const matchingLabel = labels.find(label => label.contentKey === item.contentKey);
              return matchingLabel ? {
                ...item,
                contentValue: matchingLabel.contentValue
              } : item;
            });
            _this.selectedAppsList = selectedApps;
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.selectedAppsList = selectedAppsList;
            // this.selectedAppsList = selectedAppsList;
            // GlobalconstService.selectedAppsList = selectedAppsList;
            _this.selectedAppsCount = 0;
            selectedAppsList.forEach(item => {
              if (item.boolval == true) {
                console.log("item :: ", item);
                if (item.textvalue.indexOf("/") == -1) {
                  // false -- not contains
                  _this.selectedAppsCount++;
                } else {
                  // true -- contains
                  _this.selectedAppsCount = _this.selectedAppsCount + 2;
                }
                if (item.textvalue.indexOf("Help") !== -1) {
                  // Contains Help
                  _this.selectedAppsCount--;
                }
                console.log("this.selectedAppsCount::", _this.selectedAppsCount);
              }
            });
            _this.loadFlag = true;
          } else {
            _this.homePageFields = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.homePageFields;
            _this.loadFlag = true;
          }
        });
      }
    })();
  }
  getOnlinePageFields() {
    this.loadingService.present();
    this.appresourceService.getOnlinePageFields(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.device, "book", _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getOnlinePageFields :: ", result);
      if (result.status) {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.getMobilePageFieldsData = result.data;
        this.getOnlineDisplayItems();
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage, 1);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.internetErrorMessage, 0);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.errorMessage, 0);
      }
    });
  }
  getOnlineDisplayItems() {
    this.appresourceService.getOnlineDisplayItems(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getOnlineDisplayItems :: ", result);
      if (result.status) {
        this.loadingService.dismiss();
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.displayFlags = result.data;
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage, 1);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.internetErrorMessage, 0);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.errorMessage, 0);
      }
    });
  }
  homeCallHelpLoop() {
    this.storage.get('selectedAppsList').then(selectedAppsList => {
      if (selectedAppsList) {
        selectedAppsList.forEach(item => {
          if (item.contentkey == 'callhelp') {
            this.storage.get('deviceCallHelpFlag').then(deviceCallHelpFlag => {
              console.log("homeCallHelpLoop :: ", deviceCallHelpFlag);
              if (deviceCallHelpFlag == true) {
                this.callHelpInterval = setInterval(() => {
                  let APIToken = this.globalserviceService.createCCSessionId("callHelpStatus");
                  this.appresourceService.callHelpStatus(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.device, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.ccSessionId).subscribe(result => {
                    console.log("home loop callHelpStatus :: ", result);
                    if (result.status) {
                      // Enable Stop Call Help Button
                      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.callHelpFlag = true;
                      this.callHelpFlag = true;
                      if (_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.canBeep == 'Y') {
                        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.canBeep = 'N';
                      }
                    } else {
                      // Enable Call Help Button
                      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.callHelpFlag = false;
                      this.callHelpFlag = false;
                      clearInterval(this.callHelpInterval);
                      clearTimeout(this.callHelpTimeout);
                      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.canBeep = 'Y';
                    }
                  });
                }, 30000);
                this.callHelpTimeout = setTimeout(() => {
                  if (_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.callHelpFlag == true) {
                    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
                    this.appresourceService.stopCallHelp(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.userName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.ccSessionId).subscribe(result => {
                      console.log("stopCallHelp :: ", result);
                      if (result.status) {
                        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.callHelpFlag = false;
                        this.callHelpFlag = false;
                        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.canBeep = 'Y';
                      }
                    });
                  }
                }, 600000);
              } else {
                _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.callHelpFlag = false;
                this.callHelpFlag = false;
                clearInterval(this.callHelpInterval);
                clearTimeout(this.callHelpTimeout);
              }
            });
          }
        });
      }
    });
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
  surveyClicked(id) {
    if (!this.callHelpFlag) {
      if (id == 1) {
        // With Authentication
        this.router.navigate(['/surveylogin'], {
          queryParams: {
            screen: 'survey'
          }
        });
      } else {
        // Without Authentication
        this.router.navigate(['/surveyforms'], {
          queryParams: {
            screenId: '2'
          }
        });
      }
    }
  }
  intakeformsClicked() {
    if (!this.callHelpFlag) {
      this.router.navigate(['/surveylogin'], {
        queryParams: {
          screen: 'intake'
        }
      });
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
    this.appresourceService.callHelp(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.userName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("callHelp :: ", result);
      if (result.status) {
        this.loadingService.dismiss();
        this.storage.get('kioskMobilePageStates').then(pageValue => {
          let pageId = 0;
          pageValue.forEach(item => {
            if (item.pageName === "Call Help") {
              pageId = item.id;
            }
          });
          this.globalserviceService.updateTransaction(pageId);
        });
        this.storage.set('deviceCallHelpFlag', true);
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.callHelpFlag = true;
        this.callHelpFlag = true;
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.canBeep = 'N';
        this.callHelpAlert();
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage, 1);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.internetErrorMessage, 0);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.errorMessage, 0);
      }
    });
  }
  stopCallHelpClicked() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
    this.appresourceService.stopCallHelp(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.userName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("stopCallHelp :: ", result);
      if (result.status) {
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
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.callHelpFlag = false;
        this.callHelpFlag = false;
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.canBeep = 'Y';
        this.storage.set('deviceCallHelpFlag', false);
        clearInterval(this.callHelpInterval);
        clearTimeout(this.callHelpTimeout);
        this.globalserviceService.publishDynamicData({
          callHelpFlag: false
        });
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage, 1);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.internetErrorMessage, 0);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.errorMessage, 0);
      }
    });
  }
  errorAlert(message, status) {
    var _this2 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this2.alertController.create({
        header: 'Error',
        subHeader: '',
        message: message,
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {
            if (status == 0)
              // API Error
              _this2.router.navigate(['/home']);else ;
            // Response Error
          }
        }]
      });
      yield alert.present();
    })();
  }
  callHelpAlert() {
    var _this3 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this3.alertController.create({
        header: 'Alert',
        subHeader: '',
        message: "Alert has been sent to our help staff. Someone will be with you shortly.",
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {
            _this3.homeCallHelpLoop();
          }
        }]
      });
      yield alert.present();
    })();
  }
  get callHelpEnabled() {
    return this.selectedAppsList?.find(item => item.contentKey === 'callhelp')?.boolVal;
  }
  ionViewWillLeave() {
    clearInterval(this.callHelpInterval);
    clearTimeout(this.callHelpTimeout);
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
  }, {
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_7__.Storage
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_10__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_9__.GlobalserviceService
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_11__.LoadingService
  }, {
    type: _awesome_cordova_plugins_screen_orientation_ngx__WEBPACK_IMPORTED_MODULE_12__.ScreenOrientation
  }], this);
}, _staticBlock());
ApphomePage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-apphome',
  template: _apphome_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_apphome_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], ApphomePage);


/***/ })

}]);
//# sourceMappingURL=src_app_dashboard_apphome_apphome_module_ts.js.map