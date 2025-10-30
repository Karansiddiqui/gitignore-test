(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_dashboard_otpauthenticationtext_otpauthenticationtext_module_ts"],{

/***/ 17795:
/*!********************************************************************************************!*\
  !*** ./src/app/dashboard/otpauthenticationtext/otpauthenticationtext.page.html?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-content>\r\n\r\n  <div class=\"bar bar-header navbar_class\" id=\"branding\">\r\n    <div class=\"brand_header\">One Time Passcode</div>\r\n  </div>\r\n          \r\n  <!-- <section class=\"wrapper_regs\"> -->\r\n    <!-- <div class=\"page_container\"> -->\r\n      <div class=\"authpage_divbox\">\r\n         \r\n        <ion-grid>\r\n          <ion-row class=\"align_left\">\r\n            <ion-col>\r\n              <div style=\"font-size: larger;\"><span style=\"color:red\">*</span>Please enter the One Time Passcode:</div>\r\n            </ion-col>\r\n          </ion-row>\r\n          <ion-row>\r\n            <ion-col>\r\n              <ion-input type=\"tel\" [(ngModel)]=\"authtext_model\" id=\"otpinputmodel\" (ionFocus)=\"userFocus()\"></ion-input>\r\n            </ion-col>\r\n          </ion-row>\r\n        </ion-grid>\r\n          \r\n        <p *ngIf=\"otpTextFlag\" class=\"p_home_err\">Please enter OTP</p>\r\n        <p *ngIf=\"otpValidate\" class=\"p_home_err\">Please enter a valid OTP.</p>\r\n\r\n        <div class=\"buttonDivPad\" style=\"height: 70px;\">\r\n          <ion-button type=\"submit\" fill=\"clear\" class=\"noButton\" (click)=\"authTextCancelClicked()\">Cancel</ion-button>\r\n          <ion-button type=\"submit\" fill=\"clear\" class=\"okButton\" (click)=\"authTextSubmitClicked()\">Submit</ion-button>\r\n        </div>\r\n      </div>\r\n    <!-- </div> -->\r\n  <!-- </section> -->\r\n\r\n</ion-content>\r\n";

/***/ }),

/***/ 19519:
/*!*****************************************************************************************!*\
  !*** ./src/app/dashboard/otpauthenticationtext/otpauthenticationtext-routing.module.ts ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OtpauthenticationtextPageRoutingModule: () => (/* binding */ OtpauthenticationtextPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _otpauthenticationtext_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./otpauthenticationtext.page */ 79537);




const routes = [{
  path: '',
  component: _otpauthenticationtext_page__WEBPACK_IMPORTED_MODULE_3__.OtpauthenticationtextPage
}];
let OtpauthenticationtextPageRoutingModule = class OtpauthenticationtextPageRoutingModule {};
OtpauthenticationtextPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], OtpauthenticationtextPageRoutingModule);


/***/ }),

/***/ 48087:
/*!********************************************************************************************!*\
  !*** ./src/app/dashboard/otpauthenticationtext/otpauthenticationtext.page.scss?ngResource ***!
  \********************************************************************************************/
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

/***/ 79537:
/*!*******************************************************************************!*\
  !*** ./src/app/dashboard/otpauthenticationtext/otpauthenticationtext.page.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OtpauthenticationtextPage: () => (/* binding */ OtpauthenticationtextPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _otpauthenticationtext_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./otpauthenticationtext.page.html?ngResource */ 17795);
/* harmony import */ var _otpauthenticationtext_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./otpauthenticationtext.page.scss?ngResource */ 48087);
/* harmony import */ var _otpauthenticationtext_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_otpauthenticationtext_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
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












let OtpauthenticationtextPage = (class OtpauthenticationtextPage {
  constructor(httpClient, modalController, alertController, router, storage, appresourceService, globalserviceService, loadingService) {
    this.httpClient = httpClient;
    this.modalController = modalController;
    this.alertController = alertController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.otpTextFlag = false;
    this.otpValidate = false;
  }
  ngOnInit() {}
  authTextSubmitClicked() {
    this.otpTextFlag = false;
    this.otpValidate = false;
    if (!this.authtext_model) {
      this.otpTextFlag = true;
    } else {
      let APItoken = this.globalserviceService.createCCSessionId("verifyOTP");
      let validFlag = this.globalserviceService.regexValidation("numeric", this.authtext_model);
      if (validFlag) {
        var form = {
          device: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device,
          ipAddress: "",
          otp: this.authtext_model,
          username: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.userName
        };
        this.loadingService.present();
        this.appresourceService.verifyOTP(form, APItoken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, APItoken).subscribe(result => {
          console.log("verifyOTP :: ", result);
          if (result.status) {
            this.loadingService.dismiss();
            this.globalserviceService.addKiosklogging("Verify OTP button click", "Calling inside verifyOTP API", "verifyOTP", result, "One Time Passcode (Verification)");
            this.modalController.dismiss({
              'dismissed': true
            });
            this.storage.set('username', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.userName);
            this.storage.set('password', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.password);
            this.storage.set('clientcode', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode);
            this.storage.set('clientlogo', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientLogoURL);
            this.storage.set('clientlocationid', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId);
            this.storage.set('loginuserid', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.loginUserId);
            this.router.navigate(['/appselection']);
          } else {
            this.loadingService.dismiss();
            this.errorAlert(result.errorMessage, 1);
          }
        }, error => {
          this.loadingService.dismiss();
          if (error.status == 0) {
            this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage, 0);
          } else {
            this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.errorMessage, 0);
          }
        });
      } else {
        this.otpValidate = true;
      }
    }
  }
  authTextCancelClicked() {
    this.otpTextFlag = false;
    this.modalController.dismiss({
      'dismissed': true
    });
  }
  userFocus() {
    this.otpTextFlag = false;
    this.otpValidate = false;
  }
  errorAlert(message, status) {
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
            if (status == 0)
              // API Error
              _this.authTextCancelClicked();else ;
            // Response Error
          }
        }]
      });
      yield alert.present();
    })();
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController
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
OtpauthenticationtextPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-otpauthenticationtext',
  template: _otpauthenticationtext_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_otpauthenticationtext_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], OtpauthenticationtextPage);


/***/ }),

/***/ 93102:
/*!*********************************************************************************!*\
  !*** ./src/app/dashboard/otpauthenticationtext/otpauthenticationtext.module.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OtpauthenticationtextPageModule: () => (/* binding */ OtpauthenticationtextPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _otpauthenticationtext_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./otpauthenticationtext-routing.module */ 19519);
/* harmony import */ var _otpauthenticationtext_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./otpauthenticationtext.page */ 79537);







let OtpauthenticationtextPageModule = class OtpauthenticationtextPageModule {};
OtpauthenticationtextPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _otpauthenticationtext_routing_module__WEBPACK_IMPORTED_MODULE_5__.OtpauthenticationtextPageRoutingModule],
  declarations: [_otpauthenticationtext_page__WEBPACK_IMPORTED_MODULE_6__.OtpauthenticationtextPage]
})], OtpauthenticationtextPageModule);


/***/ })

}]);
//# sourceMappingURL=src_app_dashboard_otpauthenticationtext_otpauthenticationtext_module_ts.js.map