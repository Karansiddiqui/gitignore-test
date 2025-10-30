(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_home_home_module_ts"],{

/***/ 11300:
/*!************************************************!*\
  !*** ./src/app/home/home.page.html?ngResource ***!
  \************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-title style=\"text-align: center;\">ITFrontDesk Kiosk App</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content>\r\n\r\n<!-- <div class=\"bar bar-header navbar_class\" id=\"branding\">\r\n  <div class=\"brand_header\">ITFrontDesk Kiosk App</div>\r\n</div> -->\r\n\r\n<section class=\"wrapper\">\r\n\r\n  <div style=\"text-align: center; display: flex; justify-content: center; align-items: center;\">\r\n    <div class=\"loginimg_div\">\r\n      <ion-label style=\"font-size: 16px;\">Powered By</ion-label><br>\r\n      <img src=\"../assets/img/ITFrontDesk-logo.png\" style=\"padding-top: 10px;\">\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"main_header\" style=\"margin-top: 60px;\"></div>\r\n\r\n  <div class=\"page_container\">\r\n    <div class=\"login_box\">\r\n\r\n      <h1 class=\"align_center\">Login Now!</h1>\r\n\r\n      <div class=\"marTop35\">\r\n\r\n        <ion-grid>\r\n          <ion-row>\r\n            <ion-col size=\"12\" size-sm=\"6\">\r\n              <ion-label class=\"label_user_pwd align_left\">User Name</ion-label>\r\n            </ion-col>\r\n            <ion-col  size=\"12\" class=\"align_left\" size-sm=\"6\">\r\n              <ion-input type=\"text\" [(ngModel)]=\"username_model\" id=\"inputmodel\" (ionFocus)=\"userFocus()\"></ion-input>\r\n            </ion-col>\r\n          </ion-row>\r\n          <p class=\"p_home_err\" *ngIf=\"usernameFlag\"> Please enter User Name. </p>\r\n\r\n          <ion-row>\r\n            <ion-col size=\"12\" size-sm=\"6\">\r\n              <ion-label class=\"label_user_pwd align_left\">Password</ion-label>\r\n            </ion-col>\r\n            <ion-col size=\"12\" class=\"align_left\" size-sm=\"6\">\r\n              <ion-input type=\"password\" [(ngModel)]=\"password_model\" id=\"inputmodel\" (ionFocus)=\"userFocus()\"></ion-input>\r\n            </ion-col>\r\n          </ion-row>\r\n          <p class=\"p_home_err\" *ngIf=\"passwordFlag\"> Please enter Password. </p>\r\n\r\n        </ion-grid>\r\n\r\n      </div>\r\n    </div>\r\n    \r\n    <div class=\"align_center marTop35\">\r\n      <ion-button fill=\"clear\" class=\"okButtonCenter\" (click)=\"loginButtonClicked()\">Login</ion-button>\r\n    </div>\r\n  </div>\r\n\r\n</section>\r\n\r\n<!-- <img src=\"scan_image\"> -->\r\n</ion-content>\r\n\r\n";

/***/ }),

/***/ 40630:
/*!*********************************************!*\
  !*** ./src/app/home/home-routing.module.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HomePageRoutingModule: () => (/* binding */ HomePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _home_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./home.page */ 51624);




const routes = [{
  path: '',
  component: _home_page__WEBPACK_IMPORTED_MODULE_3__.HomePage
}];
let HomePageRoutingModule = class HomePageRoutingModule {};
HomePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], HomePageRoutingModule);


/***/ }),

/***/ 45055:
/*!*************************************!*\
  !*** ./src/app/home/home.module.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HomePageModule: () => (/* binding */ HomePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _home_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./home.page */ 51624);
/* harmony import */ var _home_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./home-routing.module */ 40630);







let HomePageModule = class HomePageModule {};
HomePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _home_routing_module__WEBPACK_IMPORTED_MODULE_6__.HomePageRoutingModule],
  declarations: [_home_page__WEBPACK_IMPORTED_MODULE_5__.HomePage]
})], HomePageModule);


/***/ }),

/***/ 51624:
/*!***********************************!*\
  !*** ./src/app/home/home.page.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HomePage: () => (/* binding */ HomePage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _home_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./home.page.html?ngResource */ 11300);
/* harmony import */ var _home_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./home.page.scss?ngResource */ 95640);
/* harmony import */ var _home_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_home_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../common/loading.service */ 11971);
/* harmony import */ var _dashboard_otpauthentication_otpauthentication_page__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../dashboard/otpauthentication/otpauthentication.page */ 98881);

var _staticBlock;












let HomePage = (class HomePage {
  constructor(modalController, alertController, router, storage, routerOutlet, appresourceService, globalserviceService, loadingService) {
    this.modalController = modalController;
    this.alertController = alertController;
    this.router = router;
    this.storage = storage;
    this.routerOutlet = routerOutlet;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.usernameFlag = false;
    this.passwordFlag = false;
    this.username_model = "";
    this.password_model = "";
  }
  ionViewWillEnter() {
    this.storage.create();
    this.routerOutlet.swipeGesture = false;
    this.globalserviceService.createSessionId();
    this.storage.set('deviceCallHelpFlag', false);
    this.storage.get('clientcode').then(clientcodeval => {
      if (clientcodeval) {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode = clientcodeval;
        this.storage.get('username').then(usernameval => {
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.userName = usernameval;
          if (usernameval) {
            this.username_model = usernameval;
          }
          this.storage.get('password').then(password => {
            if (usernameval) {
              this.password_model = password;
            }
          });
        });
      }
    });
  }
  loginButtonClicked() {
    this.usernameFlag = false;
    this.passwordFlag = false;
    if (!this.username_model) {
      this.usernameFlag = true;
    }
    if (!this.password_model) {
      this.passwordFlag = true;
    }
    if (!this.usernameFlag && !this.passwordFlag) {
      this.loadingService.present();
      let preToken = this.globalserviceService.createSessionId();
      let form = {
        ipAddress: "",
        username: this.username_model,
        password: this.password_model,
        device: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.device
      };
      this.appresourceService.clientAuthenticateForKiosk(form, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.langCode, preToken, preToken).subscribe(result => {
        console.log("clientAuthenticateForKiosk :: ", result);
        let response = result.data;
        if (response.authStatus) {
          this.loadingService.dismiss();
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode = response.clientCode;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientName = response.clientName;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientLogoURL = response.clientLogo;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.locationId = response.locationIds;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.headerLocationName = "";
          if (response.locations.length > 0) {
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.headerLocationName = response.locations[0].locationName;
          }
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.loginUserId = response.loginUserId;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.userName = response.userName;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.password = this.password_model;
          this.getTransactionId();
          this.globalserviceService.addKiosklogging("login button click", "Calling inside clientAuthenticateForKiosk API", "clientAuthenticateForKiosk", response, "Login");
          this.storage.get('username').then(usernameVal => {
            this.storage.get('password').then(passwordVal => {
              if (usernameVal !== this.username_model || passwordVal !== this.password_model) {
                this.storage.remove('selectedAppsList');
                this.authRadioValues(response.email, response.phone);
              } else {
                this.storage.set('username', response.userName);
                this.storage.set('password', this.password_model);
                this.storage.set('clientcode', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode);
                this.storage.set('clientlogo', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientLogoURL);
                this.storage.set('clientlocationid', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.locationId);
                this.storage.set('loginuserid', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.loginUserId);
                this.router.navigate(['/appselection']);
              }
            });
          });
        } else {
          this.loadingService.dismiss();
          this.errorAlert(result.errorMessage);
        }
      }, error => {
        this.loadingService.dismiss();
        if (error.status == 0) {
          this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.internetErrorMessage);
        } else {
          this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.errorMessage);
        }
      });
    }
  }
  getTransactionId() {
    this.appresourceService.getTransactionId(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.uuid, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.userName).subscribe(result => {
      console.log("getTransactionId :: ", result);
      if (result.status) {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.transId = result.data.transId;
        this.globalserviceService.addKiosklogging("login button click", "Calling inside getTransactionId API", "getTransactionId", result, "Login");
      } else {
        this.errorAlert(result.errorMessage);
      }
    }, error => {
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_8__.GlobalconstService.errorMessage);
      }
    });
  }
  authRadioValues(email, phone) {
    this.authRadioValList = new Array();
    let radioval = {
      text: email,
      value: 1
    };
    let radioval1 = {
      text: phone,
      value: 2
    };
    this.authRadioValList.push(radioval);
    this.authRadioValList.push(radioval1);
    this.presentModal();
  }
  userFocus() {
    this.usernameFlag = false;
    this.passwordFlag = false;
  }
  presentModal() {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _this.modalController.create({
        component: _dashboard_otpauthentication_otpauthentication_page__WEBPACK_IMPORTED_MODULE_12__.OtpauthenticationPage,
        cssClass: 'my-custom-class',
        backdropDismiss: false,
        componentProps: {
          value: _this.authRadioValList
        }
      });
      return yield modal.present();
    })();
  }
  errorAlert(message) {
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
          handler: blah => {}
        }]
      });
      yield alert.present();
    })();
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
  }, {
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_7__.Storage
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonRouterOutlet
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_10__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_9__.GlobalserviceService
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_11__.LoadingService
  }], this);
}, _staticBlock());
HomePage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-home',
  template: _home_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_home_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], HomePage);


/***/ }),

/***/ 95640:
/*!************************************************!*\
  !*** ./src/app/home/home.page.scss?ngResource ***!
  \************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
#container {
  text-align: center;
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;
  color: #8c8c8c;
  margin: 0;
}

#container a {
  text-decoration: none;
}

.navbar_class ion-title {
  font-size: 2rem;
}

/* ===== Responsive (≤576px) ===== */
@media (max-width: 576px) {
  .navbar_class ion-title {
    font-size: 1.5rem;
  }
  ion-col {
    text-align: start;
  }
  .okButtonCenter {
    width: 150px;
    height: 60px;
    font-size: 20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/home/home.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACE,kBAAA;EAEA,kBAAA;EACA,OAAA;EACA,QAAA;EACA,QAAA;EACA,2BAAA;AACF;;AAEA;EACE,eAAA;EACA,iBAAA;AACF;;AAEA;EACE,eAAA;EACA,iBAAA;EAEA,cAAA;EAEA,SAAA;AADF;;AAIA;EACE,qBAAA;AADF;;AAOE;EACE,eAAA;AAJJ;;AAWA,oCAAA;AACA;EAEE;IACE,iBAAA;EATF;EAaA;IACE,iBAAA;EAXF;EAcA;IACE,YAAA;IACA,YAAA;IACA,eAAA;EAZF;AACF","sourcesContent":["#container {\r\n  text-align: center;\r\n\r\n  position: absolute;\r\n  left: 0;\r\n  right: 0;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n}\r\n\r\n#container strong {\r\n  font-size: 20px;\r\n  line-height: 26px;\r\n}\r\n\r\n#container p {\r\n  font-size: 16px;\r\n  line-height: 22px;\r\n\r\n  color: #8c8c8c;\r\n\r\n  margin: 0;\r\n}\r\n\r\n#container a {\r\n  text-decoration: none;\r\n}\r\n\r\n\r\n.navbar_class {\r\n\r\n  ion-title {\r\n    font-size: 2rem;\r\n  }\r\n}\r\n\r\n\r\n\r\n\r\n/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n\r\n  .navbar_class ion-title {\r\n    font-size: 1.5rem;\r\n  }\r\n\r\n\r\n  ion-col {\r\n    text-align: start;\r\n  }\r\n\r\n  .okButtonCenter {\r\n    width: 150px;\r\n    height: 60px;\r\n    font-size: 20px;\r\n  }\r\n\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ })

}]);
//# sourceMappingURL=src_app_home_home_module_ts.js.map