(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_checkinmodule_checkinapptdetails_checkinapptdetails_module_ts"],{

/***/ 25740:
/*!**********************************************!*\
  !*** ./src/app/common/pipes/maskssn.pipe.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MaskssnPipe: () => (/* binding */ MaskssnPipe)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);


let MaskssnPipe = class MaskssnPipe {
  transform(value) {
    let maskSSN;
    maskSSN = value;
    for (let i = 0; i < maskSSN.length - 4; i++) maskSSN = this.replaceAt(maskSSN, i, '*');
    return maskSSN;
  }
  replaceAt(str, pos, value) {
    // console.log("replaceAt :: ", str, pos, value);
    var arr = str.split('');
    arr[pos] = value;
    return arr.join('');
  }
};
MaskssnPipe = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Pipe)({
  name: 'maskssn',
  standalone: false
})], MaskssnPipe);


/***/ }),

/***/ 48554:
/*!******************************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinapptdetails/checkinapptdetails.page.scss?ngResource ***!
  \******************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
/* ===== Responsive (≤576px) ===== */
@media (max-width: 576px) {
  .page_divbox ion-row ion-col:first-child {
    text-align: center;
  }
  .page_divbox ion-row ion-col:first-child .ionlabel {
    text-align: center;
    float: none;
  }
  .loginlabel_style {
    text-align: left;
    float: left;
    font-size: 22px;
  }
  .apptlabel_style {
    font-size: 20px;
    margin-top: -25px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/checkinmodule/checkinapptdetails/checkinapptdetails.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAEhB,oCAAA;AACA;EAGQ;IACI,kBAAA;EAFV;EAIU;IACI,kBAAA;IACA,WAAA;EAFd;EAOE;IACI,gBAAA;IACA,WAAA;IACA,eAAA;EALN;EAQE;IACI,eAAA;IACA,iBAAA;EANN;AACF","sourcesContent":["\r\n\r\n/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n\r\n    .page_divbox {\r\n        ion-row ion-col:first-child {\r\n            text-align: center;\r\n\r\n            .ionlabel {\r\n                text-align: center;\r\n                float: none;\r\n            }\r\n        }\r\n    }\r\n\r\n    .loginlabel_style {\r\n        text-align: left;\r\n        float: left;\r\n        font-size: 22px;\r\n    }\r\n\r\n    .apptlabel_style {\r\n        font-size: 20px;\r\n        margin-top: -25px;\r\n    }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 54162:
/*!******************************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinapptdetails/checkinapptdetails.page.html?ngResource ***!
  \******************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  \r\n  <section class=\"wrapper\">\r\n    <div class=\"page-title\"><h1>{{checkinApptPageData.header}}</h1></div>\r\n    <div class=\"page_divbox\"> \r\n      <ion-grid>\r\n        <ion-row *ngFor=\"let item of mobilePageFields; let i=index\">\r\n          \r\n          <!-- Label Column -->\r\n          <ion-col *ngIf=\"item.loginType == 'update'\" size-sm=\"5\" size=\"12\">\r\n            <ion-label class=\"loginlabel_style\"><span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span>{{item.fieldName + ':'}}</ion-label>\r\n          </ion-col>\r\n          \r\n          <!-- Textbox Column -->\r\n          <ion-col *ngIf=\"(item.displayType == 'textbox' || item.displayType == 'textbox-4') && item.loginType == 'update'\" size-sm=\"7\" size=\"12\">\r\n            <ng-container *ngFor=\"let key of Object.keys(customerInfoData)\">\r\n              <ng-container *ngIf=\"item.javaRef == key\">\r\n                <ion-input type=\"text\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" value=\"{{customerInfoData[key]}}\"></ion-input>\r\n              </ng-container>\r\n            </ng-container>\r\n          </ion-col>\r\n          <div *ngFor=\"let errval of textbox_array\" style=\"width: 100%;\">\r\n            <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n              <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n              <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n            </ng-container>\r\n          </div>\r\n          \r\n          \r\n          <!-- Dob Column textbox-2-2-4 -->\r\n          <ion-col *ngIf=\"item.displayType == 'textbox-2-2-4' && item.loginType == 'update'\" size-sm=\"7\" size=\"12\">\r\n            <ng-container *ngFor=\"let dobinput of dobModelArray;let i=index\">\r\n                <ng-container *ngFor=\"let key of Object.keys(customerInfoData)\">\r\n                  <ng-container *ngIf=\"item.javaRef == key && item.javaRef == dobinput.javaRef\">\r\n                    <div style=\"display: inline-flex;\">\r\n                      <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"dobModelArray[i].phone1\" id=\"contphone1\" name=\"contphone1[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput2, dobModelArray[i].phone1, 2)\" (change)=\"dobBlur(dobModelArray[i].phone1, dobModelArray[i].phone2, dobModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                      <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"dobModelArray[i].phone2\" id=\"contphone2\" name=\"contphone2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, dobModelArray[i].phone2, 2)\" (change)=\"dobBlur(dobModelArray[i].phone1, dobModelArray[i].phone2, dobModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                      <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"dobModelArray[i].phone3\" id=\"contphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"dobBlur(dobModelArray[i].phone1, dobModelArray[i].phone2, dobModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                    </div>\r\n                    </ng-container>\r\n                </ng-container>\r\n            </ng-container>\r\n          </ion-col>\r\n          <div *ngFor=\"let errval of dob_array\" style=\"width: 100%;\">\r\n            <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n              <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n              <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n            </ng-container>\r\n          </div>\r\n          \r\n          \r\n          <!-- Phone Column textbox-3-3-4-->\r\n          <ion-col *ngIf=\"(item.displayType == 'textbox-3-3-4') && item.loginType == 'update'\" size-sm=\"7\" size=\"12\">\r\n            <ng-container *ngFor=\"let phoneinput of phoneModelArray;let i=index\">\r\n              <ng-container *ngFor=\"let key of Object.keys(customerInfoData)\">\r\n                <ng-container *ngIf=\"item.javaRef == key && item.javaRef == phoneinput.javaRef\">\r\n                  <div style=\"display: inline-flex;\">\r\n                    <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"phoneModelArray[i].phone1\" id=\"contphone1\" name=\"contphone1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, phoneModelArray[i].phone1, 3)\" (change)=\"phoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                    <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"phoneModelArray[i].phone2\" id=\"contphone2\" name=\"contphone2[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput3, phoneModelArray[i].phone2, 3)\" (change)=\"phoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                    <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"phoneModelArray[i].phone3\" id=\"contphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"phoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  </div>\r\n                </ng-container>\r\n              </ng-container>\r\n            </ng-container>\r\n          </ion-col>\r\n          \r\n          <div *ngFor=\"let errval of phone_array\" style=\"width: 100%;\">\r\n            <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n              <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n              <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n            </ng-container>\r\n          </div>\r\n\r\n          <!-- Phone Column textbox-3-2-4-->\r\n          <ion-col *ngIf=\"(item.displayType == 'textbox-3-2-4') && item.loginType == 'update'\" size-sm=\"7\" size=\"12\">\r\n            <ng-container *ngFor=\"let phoneinput of phoneModelArray;let i=index\">\r\n              <ng-container *ngFor=\"let key of Object.keys(customerInfoData)\">\r\n                <ng-container *ngIf=\"item.javaRef == key && item.javaRef == phoneinput.javaRef\">\r\n                  <div style=\"display: inline-flex;\">\r\n                    <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"ssnModelArray[i].ssn1\" id=\"contphone1\" name=\"ssn1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, ssnModelArray[i].ssn1, 3)\" (change)=\"ssnBlur(ssnModelArray[i].ssn1, ssnModelArray[i].ssn2, ssnModelArray[i].ssn3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                    <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"ssnModelArray[i].ssn2\" id=\"contphone2\" name=\"ssn2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, ssnModelArray[i].ssn2, 3)\" (change)=\"ssnBlur(ssnModelArray[i].ssn1, ssnModelArray[i].ssn2, ssnModelArray[i].ssn3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                    <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"ssnModelArray[i].ssn3\" id=\"contphone3\" name=\"ssn3[{{i}}]\" maxlength=\"4\" (change)=\"ssnBlur(ssnModelArray[i].ssn1, ssnModelArray[i].ssn2, ssnModelArray[i].ssn3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  </div>\r\n                </ng-container>\r\n              </ng-container>\r\n            </ng-container>\r\n          </ion-col>\r\n          \r\n          <div *ngFor=\"let errval of phone_array\" style=\"width: 100%;\">\r\n            <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n              <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n              <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n            </ng-container>\r\n          </div>\r\n          \r\n          \r\n          <!-- Select Column -->\r\n          <ion-col *ngIf=\"item.displayType == 'select' && item.loginType == 'update'\" size-sm=\"7\" size=\"12\">\r\n            <ng-container *ngFor=\"let key of Object.keys(customerInfoData)\">\r\n              <ng-container *ngIf=\"item.javaRef == key\">\r\n                <ion-select placeholder=\"Select Title\" id=\"selectoption\" (ionChange)=\"selectChanged($event, item.fieldId, item.javaRef)\" aria-required=\"required\" value=\"{{customerInfoData[key]}}\">\r\n                  <ng-container *ngFor=\"let selval of selectDataList\">\r\n                    <ion-select-option value=\"{{selval.value}}\" *ngIf=\"selval.name == item.javaRef\">\r\n                      {{selval.text}}\r\n                    </ion-select-option>\r\n                  </ng-container>\r\n                </ion-select>\r\n              </ng-container>\r\n            </ng-container>\r\n          </ion-col>\r\n          <div *ngFor=\"let errval of select_array\" style=\"width: 100%;\">\r\n            <p *ngIf=\"selectValid == true && errval.id == item.fieldId\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n          </div>\r\n          \r\n        </ion-row>\r\n        \r\n        <!-- Authenticate Column -->\r\n        <ion-row *ngFor=\"let item of mobilePageFields; let i=index\">\r\n          \r\n          <ion-col *ngIf=\"item.loginType == 'authenticate'\" size-sm=\"5\" size=\"12\">\r\n            <ion-label class=\"loginlabel_style\">{{item.fieldName + ':'}}</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col *ngIf=\"item.loginType == 'authenticate'\" size-sm=\"7\" size=\"12\">\r\n            <ng-container *ngFor=\"let key of Object.keys(customerInfoData)\">\r\n              <ng-container *ngIf=\"item.javaRef == key\">\r\n                <ng-container *ngIf=\"item.javaRef == 'accountNumber'\">\r\n                  <ion-label class=\"apptlabel_style\">{{customerInfoData[key] | maskssn}}</ion-label>\r\n                </ng-container>\r\n                <ng-container *ngIf=\"key != 'accountNumber'\">\r\n                  <ion-label class=\"apptlabel_style align_left\">{{customerInfoData[key]}}</ion-label>\r\n                </ng-container>\r\n              </ng-container>\r\n            </ng-container>\r\n          </ion-col>\r\n        </ion-row>\r\n        \r\n        <ion-row>\r\n          <ion-col size-sm=\"5\" size=\"12\"> \r\n            <ion-label class=\"loginlabel_style\">{{checkinApptPageData.conf}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"7\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.confirmationNumber}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n        \r\n        <ion-row>\r\n          <ion-col size-sm=\"5\" size=\"12\"> \r\n            <ion-label class=\"loginlabel_style\">{{checkinApptPageData.apptdatetime}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"7\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.apptDateTime}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n        \r\n        <ion-row *ngIf=\"displayFlags.displayResource == 'Y'\">\r\n          <ion-col size-sm=\"5\" size=\"12\"> \r\n            <ion-label class=\"loginlabel_style\">{{displayFlags.resourceLabel}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"7\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.resourceName}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n        \r\n        <ion-row *ngIf=\"displayFlags.displayService == 'Y'\">\r\n          <ion-col size-sm=\"5\" size=\"12\"> \r\n            <ion-label class=\"loginlabel_style\">{{displayFlags.serviceLabel}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"7\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{bookedAppmntDetails.serviceName}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n        \r\n        <ion-row *ngIf=\"displayFlags.displayLocation == 'Y'\">\r\n          <ion-col size-sm=\"5\" size=\"12\"> \r\n            <ion-label class=\"loginlabel_style\">{{displayFlags.locationLabel}}:</ion-label>\r\n          </ion-col>\r\n          \r\n          <ion-col size-sm=\"7\" size=\"12\">\r\n            <ion-label class=\"apptlabel_style align_left\">{{locationName}}</ion-label>\r\n          </ion-col>\r\n        </ion-row>\r\n      </ion-grid> \r\n    </div>\r\n  </section>\r\n\r\n</ion-content>\r\n\r\n<ion-footer *ngIf=\"loadFlag\">\r\n  <ion-button fill=\"clear\" class=\"noButton\" (click)=\"cancelClicked()\">{{checkinApptPageData.btnleft}}</ion-button>\r\n  <ion-button fill=\"clear\" class=\"okButton\" (click)=\"saveClicked()\">{{checkinApptPageData.btnright}}</ion-button>\r\n</ion-footer>\r\n\r\n<!-- <div class=\"bar bar-footer footercolor1\" *ngIf=\"callHelpFlag == true\">\r\n  <div class=\"landing_button2 callhelpbutton1_link buttonblink\" (click)=\"stopCallHelpClicked()\"><img src=\"../assets/img/helpbutton.png\" height=\"64\"> Stop Call Help\r\n  </div>\r\n</div> -->\r\n";

/***/ }),

/***/ 65846:
/*!*****************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinapptdetails/checkinapptdetails.page.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckinapptdetailsPage: () => (/* binding */ CheckinapptdetailsPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _checkinapptdetails_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./checkinapptdetails.page.html?ngResource */ 54162);
/* harmony import */ var _checkinapptdetails_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./checkinapptdetails.page.scss?ngResource */ 48554);
/* harmony import */ var _checkinapptdetails_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_checkinapptdetails_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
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












let CheckinapptdetailsPage = (class CheckinapptdetailsPage {
  constructor(httpClient, alertController, router, storage, appresourceService, globalserviceService, loadingService) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.Object = Object;
    this.personalInfoPageFields = new Array();
    this.mobilePageFields = new Array();
    this.customerInfoData = new Array();
    this.textboxval = [];
    this.contphone1 = [];
    this.contphone2 = [];
    this.contphone3 = [];
    this.ssn1 = [];
    this.ssn2 = [];
    this.ssn3 = [];
    this.selmodel = [];
    this.phoneModelArray = [];
    this.ssnModelArray = [];
    this.dobModelArray = [];
    this.textboxDetailsArray = new Array();
    this.phoneDetailsArray = new Array();
    this.ssnDetailsArray = new Array();
    this.dobDetailsArray = new Array();
    this.selectDetailsArray = new Array();
    this.textbox_array = new Array();
    this.phone_array = new Array();
    this.ssn_array = new Array();
    this.dob_array = new Array();
    this.select_array = new Array();
    this.selectDataList = new Array();
    this.radioDataList = new Array();
    this.checkboxDataList = new Array();
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.textareaValid = false;
    this.selectValid = false;
    this.loadFlag = false;
    this.loadFlag = false;
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      let contentKeyArray = kioskAppPagesNew.checkin[1].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.checkin[1].contentValue.split('~');
      let dataText = {};
      for (var i in contentKeyArray) {
        dataText[contentKeyArray[i]] = contentValueArray[i];
      }
      this.checkinApptPageData = dataText;
      console.log("this.checkinApptPageData :: ", this.checkinApptPageData);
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
  reloadData() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.selectValid = false;
    this.textboxval = [];
    this.contphone1 = [];
    this.contphone2 = [];
    this.contphone3 = [];
    this.ssn1 = [];
    this.ssn2 = [];
    this.ssn3 = [];
    this.selmodel = [];
    this.phoneModelArray = [];
    this.ssnModelArray = [];
    this.dobModelArray = [];
  }
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
        if (item.pageName === "Checkin - Appt Details") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ngOnInit() {}
  ionViewWillEnter() {
    this.startTime();
    this.reloadData();
    this.globalserviceService.getObservable().subscribe(response => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag = response;
    });
    this.appVersion = this.globalserviceService.appVersion();
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientLogoURL;
    this.bookedAppmntDetails = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.bookedAppmntDetails;
    this.customerInfoData = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.bookedAppmntCustomerInfo;
    this.displayFlags = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.displayFlags;
    this.locationName = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.headerLocationName;
    this.getOnlinePageFields();
    // console.log("this.bookedAppmntDetails :: ", this.bookedAppmntDetails);
    // console.log("this.mobilePageFields :: ", this.mobilePageFields);
    // console.log("this.customerInfoData :: ", this.customerInfoData);
    // console.log("this.displayFlags :: ", this.displayFlags);
  }
  getOnlinePageFields() {
    this.loadingService.present();
    this.appresourceService.getOnlinePageFields(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, "checkin", _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getOnlinePageFields :: ", result);
      if (result.status) {
        this.mobilePageFields = result.data;
        let testarray;
        this.textboxDetailsArray = new Array();
        this.phoneDetailsArray = new Array();
        this.ssnDetailsArray = new Array();
        this.dobDetailsArray = new Array();
        this.selectDetailsArray = new Array();
        // this.radioDetailsArray = new Array();
        for (let i in this.mobilePageFields) {
          let label = this.mobilePageFields[i];
          if (label.displayType == "radiobutton") {
            let radiolabel = label.listLabels.split(',');
            let radioval = label.listValues.split(',');
            for (let j = 0; j < radiolabel.length; j++) {
              let radiolist = {
                text: radiolabel[j],
                value: radioval[j],
                name: label.javaRef
              };
              this.radioDataList.push(radiolist);
            }
          }
          if (label.displayType == "checkbox") {
            let checklabel = label.listLabels.split(',');
            let checkval = label.listValues.split(',');
            for (let j = 0; j < checklabel.length; j++) {
              let checklist = {
                text: checklabel[j],
                value: checkval[j],
                name: label.javaRef
              };
              this.checkboxDataList.push(checklist);
            }
          }
          if (label.displayType == "select") {
            let selectlabel = label.listLabels.split(',');
            let selectval = label.listValues.split(',');
            for (let j = 0; j < selectlabel.length; j++) {
              let selectlist = {
                text: selectlabel[j],
                value: selectval[j],
                name: label.javaRef
              };
              this.selectDataList.push(selectlist);
            }
          }
          for (const [itemkey, itemval] of Object.entries(this.customerInfoData)) {
            if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.javaRef == itemkey && label.loginType == "update") {
              testarray = {
                value: itemval,
                id: label.fieldId,
                javaRef: label.javaRef
              };
              this.textboxDetailsArray.push(testarray);
            }
            if (label.displayType == "textbox-3-3-4" && label.javaRef == itemkey && label.loginType == "update") {
              testarray = {
                value: itemval,
                id: label.fieldId,
                javaRef: label.javaRef
              };
              this.phoneDetailsArray.push(testarray);
              let data = {
                javaRef: label.javaRef,
                phone1: itemval.slice(0, 3),
                phone2: itemval.slice(3, 6),
                phone3: itemval.slice(6, 10)
              };
              this.phoneModelArray.push(data);
            }
            if (label.displayType == "textbox-3-2-4" && label.javaRef == itemkey && label.loginType == "update") {
              testarray = {
                value: itemval,
                id: label.fieldId,
                javaRef: label.javaRef
              };
              this.ssnDetailsArray.push(testarray);
              let data = {
                javaRef: label.javaRef,
                phone1: itemval.slice(0, 3),
                phone2: itemval.slice(3, 6),
                phone3: itemval.slice(6, 10)
              };
              this.ssnModelArray.push(data);
            }
            if (label.displayType == "textbox-2-2-4" && label.javaRef == itemkey && label.loginType == "update") {
              testarray = {
                value: itemval,
                id: label.fieldId,
                javaRef: label.javaRef
              };
              this.dobDetailsArray.push(testarray);
              let data = {
                javaRef: label.javaRef,
                phone1: itemval.slice(0, 3),
                phone2: itemval.slice(3, 6),
                phone3: itemval.slice(6, 10)
              };
              this.dobModelArray.push(data);
            }
            if (label.displayType == "select" && label.javaRef == itemkey && label.loginType == "update") {
              let testarray = {
                value: itemval,
                id: label.fieldId,
                javaRef: label.javaRef
              };
              this.selectDetailsArray.push(testarray);
            }
          }
        }
        this.loadFlag = true;
        this.loadingService.dismiss();
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage);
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
  moveFocus(nextElement, value, maxlength) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }
  textboxBlur(event, fieldid, javaRef) {
    let val = event.detail.value;
    if (val == undefined || val == null) {
      if (this.textboxDetailsArray.length > 0) {
        for (let i = 0; i < this.textboxDetailsArray.length; i++) {
          if (this.textboxDetailsArray[i].id == fieldid) {
            this.textboxDetailsArray.splice(i, 1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid,
        javaRef: javaRef
      };
      if (this.textboxDetailsArray.length > 0) {
        for (let i = 0; i < this.textboxDetailsArray.length; i++) {
          if (this.textboxDetailsArray[i].id == fieldid) {
            this.textboxDetailsArray.splice(i, 1);
          }
        }
        this.textboxDetailsArray.push(favtest);
      } else {
        this.textboxDetailsArray.push(favtest);
      }
    }
    // console.log("textboxBlur textboxDetailsArray :: ", this.textboxDetailsArray);
  }
  phoneBlur(phone1, phone2, phone3, fieldid, javaRef) {
    if (phone1 == undefined || phone1 == null || phone2 == undefined || phone2 == null || phone3 == undefined || phone3 == null) {
      if (this.phoneDetailsArray.length > 0) {
        for (let i = 0; i < this.phoneDetailsArray.length; i++) {
          if (this.phoneDetailsArray[i].id == fieldid) {
            this.phoneDetailsArray.splice(i, 1);
          }
        }
      }
    } else {
      let phonetest;
      if (phone1 == "" || phone2 == "" || phone3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          javaRef: javaRef
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          javaRef: javaRef
        };
      }
      if (this.phoneDetailsArray.length > 0) {
        for (let i = 0; i < this.phoneDetailsArray.length; i++) {
          if (this.phoneDetailsArray[i].id == fieldid) {
            this.phoneDetailsArray.splice(i, 1);
          }
        }
        this.phoneDetailsArray.push(phonetest);
      } else {
        this.phoneDetailsArray.push(phonetest);
      }
    }
    // console.log("phoneBlur phoneDetailsArray :: ", this.phoneDetailsArray);
  }
  ssnBlur(phone1, phone2, phone3, fieldid, javaRef) {
    if (phone1 == undefined || phone1 == null || phone2 == undefined || phone2 == null || phone3 == undefined || phone3 == null) {
      if (this.ssnDetailsArray.length > 0) {
        for (let i = 0; i < this.ssnDetailsArray.length; i++) {
          if (this.ssnDetailsArray[i].id == fieldid) {
            this.ssnDetailsArray.splice(i, 1);
          }
        }
      }
    } else {
      let phonetest;
      if (phone1 == "" || phone2 == "" || phone3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          javaRef: javaRef
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          javaRef: javaRef
        };
      }
      if (this.ssnDetailsArray.length > 0) {
        for (let i = 0; i < this.ssnDetailsArray.length; i++) {
          if (this.ssnDetailsArray[i].id == fieldid) {
            this.ssnDetailsArray.splice(i, 1);
          }
        }
        this.ssnDetailsArray.push(phonetest);
      } else {
        this.ssnDetailsArray.push(phonetest);
      }
    }
    // console.log("ssnBlur ssnDetailsArray :: ", this.ssnDetailsArray);
  }
  dobBlur(phone1, phone2, phone3, fieldid, javaRef) {
    if (phone1 == undefined || phone1 == null || phone2 == undefined || phone2 == null || phone3 == undefined || phone3 == null) {
      if (this.dobDetailsArray.length > 0) {
        for (let i = 0; i < this.dobDetailsArray.length; i++) {
          if (this.dobDetailsArray[i].id == fieldid) {
            this.dobDetailsArray.splice(i, 1);
          }
        }
      }
    } else {
      let phonetest;
      if (phone1 == "" || phone2 == "" || phone3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          javaRef: javaRef
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          javaRef: javaRef
        };
      }
      if (this.dobDetailsArray.length > 0) {
        for (let i = 0; i < this.dobDetailsArray.length; i++) {
          if (this.dobDetailsArray[i].id == fieldid) {
            this.dobDetailsArray.splice(i, 1);
          }
        }
        this.dobDetailsArray.push(phonetest);
      } else {
        this.dobDetailsArray.push(phonetest);
      }
    }
    // console.log("phoneBlur dobDetailsArray :: ", this.dobDetailsArray);
  }
  selectChanged(event, fieldid, javaRef) {
    let val = event.detail.value;
    let seltest = {
      value: val,
      id: fieldid,
      javaRef: javaRef
    };
    if (this.selectDetailsArray.length > 0) {
      for (let i = 0; i < this.selectDetailsArray.length; i++) {
        if (this.selectDetailsArray[i].id == fieldid) {
          this.selectDetailsArray.splice(i, 1);
        }
      }
      this.selectDetailsArray.push(seltest);
    } else {
      this.selectDetailsArray.push(seltest);
    }
    // console.log("selectChanged selectDetailsArray :: ", this.selectDetailsArray);
  }
  userFocus() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.selectValid = false;
  }
  cancelClicked() {
    this.router.navigate(['/searchlogin']);
  }
  saveClicked() {
    let loginParameters = "";
    this.finalparams = {};
    let textboxValid = false;
    let phoneValid = false;
    let ssnValid = false;
    let dobValid = false;
    let selectValid = false;
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.selectValid = false;
    this.textbox_array = [];
    this.phone_array = [];
    this.ssn_array = [];
    this.dob_array = [];
    this.select_array = [];
    let selval;
    let serviceId = 0;
    for (let y in this.mobilePageFields) {
      let label = this.mobilePageFields[y];
      for (const [itemkey, itemval] of Object.entries(this.customerInfoData)) {
        if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.validateRequired == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          textboxValid = true;
          selval = {
            errmsg: label.emptyErrorMsg,
            invaliderrmsg: label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.fieldId,
            fieldval: itemval
          };
          this.textbox_array.push(selval);
        }
        if (label.displayType == "textbox-3-3-4" && label.validateRequired == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          phoneValid = true;
          selval = {
            errmsg: label.emptyErrorMsg,
            invaliderrmsg: label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.fieldId,
            fieldval: itemval
          };
          this.phone_array.push(selval);
        }
        if (label.displayType == "textbox-3-2-4" && label.validateRequired == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          ssnValid = true;
          selval = {
            errmsg: label.emptyErrorMsg,
            invaliderrmsg: label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.fieldId,
            fieldval: itemval
          };
          this.ssn_array.push(selval);
        }
        if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          dobValid = true;
          selval = {
            errmsg: label.emptyErrorMsg,
            invaliderrmsg: label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.fieldId,
            fieldval: itemval
          };
          this.dob_array.push(selval);
        }
        if (label.displayType == "select" && label.required == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          selectValid = true;
          selval = {
            errmsg: label.emptyErrorMsg,
            invaliderrmsg: label.invalidErrorMsg,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.fieldId,
            fieldval: itemval
          };
          this.select_array.push(selval);
        }
      }
    }
    if (this.textboxDetailsArray.length > 0) {
      for (let y in this.textboxDetailsArray) {
        let labelval = this.textboxDetailsArray[y];
        for (let i = 0; i < this.textbox_array.length; i++) {
          // if (this.textbox_array[i].validateRequired == "Y") {
          if (this.textbox_array[i].id == labelval.id) {
            this.textbox_array.find(function (v) {
              return v.id == labelval.id;
            }).fieldval = labelval.value;
            if (!this.textbox_array[i].fieldval && this.textbox_array[i].required == "N") {
              this.textbox_array.splice(i, 1);
            } else if (this.textbox_array[i].fieldval) {
              let regexResult;
              regexResult = this.globalserviceService.regexValidation(this.textbox_array[i].validationrules, labelval.value);
              if (regexResult) {
                this.textbox_array.splice(i, 1);
              }
            }
          }
          // } else {
          //   this.textbox_array.splice(i,1);
          // }
        }
      }
    }
    if (phoneValid == true && this.phoneDetailsArray.length == 0) {
      this.phoneValid = true;
    } else if (this.phoneDetailsArray.length > 0) {
      for (let z in this.phoneDetailsArray) {
        let label1 = this.phoneDetailsArray[z];
        for (let i = 0; i < this.phone_array.length; i++) {
          if (label1.id == this.phone_array[i].id && label1.value !== "") {
            this.phone_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.phone_array[i].fieldval) {
              let regexResult = this.globalserviceService.regexValidation(this.phone_array[i].validationrules, label1.value);
              if (regexResult) {
                this.phone_array.splice(i, 1);
                if (this.phone_array.length == 0) {
                  this.phoneValid = false;
                } else {
                  this.phoneValid = true;
                }
              } else {
                this.phoneValid = true;
              }
            }
            // if (this.phone_array[i].fieldval == "") {
            //   this.phoneValid = true;
            // } else {
            //   this.phone_array.splice(i,1);
            //   if (this.phone_array.length == 0) {
            //     this.phoneValid = false;
            //   } else {
            //     this.phoneValid = true;
            //   }
            // }
          } else {
            this.phoneValid = true;
          }
        }
      }
    }
    if (ssnValid == true && this.ssnDetailsArray.length == 0) {
      this.ssnValid = true;
    } else if (this.ssnDetailsArray.length > 0) {
      for (let z in this.ssnDetailsArray) {
        let label1 = this.ssnDetailsArray[z];
        for (let i = 0; i < this.ssn_array.length; i++) {
          if (label1.id == this.ssn_array[i].id && label1.value !== "") {
            this.ssn_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.ssn_array[i].fieldval) {
              let regexResult = this.globalserviceService.regexValidation(this.ssn_array[i].validationrules, label1.value);
              if (regexResult) {
                this.ssn_array.splice(i, 1);
                if (this.ssn_array.length == 0) {
                  this.ssnValid = false;
                } else {
                  this.ssnValid = true;
                }
              } else {
                this.ssnValid = true;
              }
            }
          } else {
            this.ssnValid = true;
          }
        }
      }
    }
    if (dobValid == true && this.dobDetailsArray.length == 0) {
      this.dobValid = true;
    } else if (this.dobDetailsArray.length > 0) {
      for (let z in this.dobDetailsArray) {
        let labelval = this.dobDetailsArray[z];
        for (let i = 0; i < this.dob_array.length; i++) {
          if (this.dob_array[i].validateRequired == "Y") {
            if (this.dob_array[i].id == labelval.id) {
              this.dob_array.find(function (v) {
                return v.id == labelval.id;
              }).fieldval = labelval.value;
              if (this.dob_array[i].fieldval == "") {
                this.dobValid = true;
              } else {
                this.dobValid = true;
                let validflag = false;
                validflag = this.globalserviceService.dateValidations(this.dob_array[i].validationrules, this.dob_array[i].fieldval);
                if (validflag) {
                  this.dob_array.splice(i, 1);
                }
                // if (!validflag) {
                //   this.dobValidate = true;
                //   this.dobValid = false;
                // } else {
                //   this.dobValidate = false;
                //   this.dob_array.splice(i,1);
                //   if (this.dob_array.length == 0) {
                //     this.dobValid = false;
                //   } else {
                //     this.dobValid = true;
                //   }
                // }
              }
            }
          } else {
            this.dobValid = true;
            this.dobValidate = false;
            this.dob_array.splice(i, 1);
          }
        }
        // console.log("inside dob_array :: ", this.dob_array);
      }
    }
    if (selectValid == true && this.selectDetailsArray.length == 0) {
      this.selectValid = true;
    } else if (this.selectDetailsArray.length > 0) {
      for (let z in this.selectDetailsArray) {
        let label1 = this.selectDetailsArray[z];
        for (let i = 0; i < this.select_array.length; i++) {
          if (label1.id == this.select_array[i].id && label1.value !== "") {
            this.select_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.select_array[i].fieldval == "") {
              this.selectValid = true;
            } else {
              this.select_array.splice(i, 1);
              if (this.select_array.length == 0) {
                this.selectValid = false;
              } else {
                this.selectValid = true;
              }
            }
          } else {
            this.selectValid = true;
          }
        }
      }
    }
    if (this.textbox_array.length == 0 && this.phone_array.length == 0 && this.ssn_array.length == 0 && this.dob_array.length == 0 && this.select_array.length == 0) {
      for (let j in this.textboxDetailsArray) {
        let label = this.textboxDetailsArray[j];
        loginParameters = loginParameters + '|' + label.id + '~' + label.value;
      }
      for (let j in this.phoneDetailsArray) {
        let label = this.phoneDetailsArray[j];
        loginParameters = loginParameters + '|' + label.id + '~' + label.value;
      }
      for (let j in this.ssnDetailsArray) {
        let label = this.ssnDetailsArray[j];
        loginParameters = loginParameters + '|' + label.id + '~' + label.value;
      }
      for (let j in this.dobDetailsArray) {
        let label = this.dobDetailsArray[j];
        loginParameters = loginParameters + '|' + label.id + '~' + label.value;
      }
      for (let j in this.selectDetailsArray) {
        let label = this.selectDetailsArray[j];
        loginParameters = loginParameters + '|' + label.id + '~' + label.value;
      }
      // this.finalparams = inputparams1 + inputparams2 + inputparams3 + inputparams4;
      if (loginParameters.charAt(0) == '|') {
        this.finalparams = loginParameters.substr(1);
      }
      let form = {
        clientCode: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode,
        customerId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.customerId,
        scheduleId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId,
        inputParamValues: this.finalparams,
        userName: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.userName
      };
      this.loadingService.present();
      let APIToken = this.globalserviceService.createCCSessionId("updateCustomerAndCreateToken");
      this.appresourceService.updateCustomerAndCreateToken(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.onlinedevice, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, form, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.loginUserId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
        console.log("updateCustomerAndCreateToken :: ", response);
        if (response.status) {
          this.loadingService.dismiss();
          this.globalserviceService.addKiosklogging("save button click", "Calling inside updateCustomerAndCreateToken API", "updateCustomerAndCreateToken", response, "Check-In Appt Details");
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.checkinTokenNumber = response.data.transId;
          this.router.navigate(['/checkinconfirmation']);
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
CheckinapptdetailsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-checkinapptdetails',
  template: _checkinapptdetails_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_checkinapptdetails_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], CheckinapptdetailsPage);


/***/ }),

/***/ 85997:
/*!*******************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinapptdetails/checkinapptdetails.module.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckinapptdetailsPageModule: () => (/* binding */ CheckinapptdetailsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _checkinapptdetails_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./checkinapptdetails-routing.module */ 96748);
/* harmony import */ var _checkinapptdetails_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./checkinapptdetails.page */ 65846);
/* harmony import */ var _common_pipes_maskssn_pipe__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../common/pipes/maskssn.pipe */ 25740);








let CheckinapptdetailsPageModule = class CheckinapptdetailsPageModule {};
CheckinapptdetailsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _checkinapptdetails_routing_module__WEBPACK_IMPORTED_MODULE_5__.CheckinapptdetailsPageRoutingModule],
  declarations: [_checkinapptdetails_page__WEBPACK_IMPORTED_MODULE_6__.CheckinapptdetailsPage, _common_pipes_maskssn_pipe__WEBPACK_IMPORTED_MODULE_7__.MaskssnPipe]
})], CheckinapptdetailsPageModule);


/***/ }),

/***/ 96748:
/*!***************************************************************************************!*\
  !*** ./src/app/checkinmodule/checkinapptdetails/checkinapptdetails-routing.module.ts ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckinapptdetailsPageRoutingModule: () => (/* binding */ CheckinapptdetailsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _checkinapptdetails_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./checkinapptdetails.page */ 65846);




const routes = [{
  path: '',
  component: _checkinapptdetails_page__WEBPACK_IMPORTED_MODULE_3__.CheckinapptdetailsPage
}];
let CheckinapptdetailsPageRoutingModule = class CheckinapptdetailsPageRoutingModule {};
CheckinapptdetailsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], CheckinapptdetailsPageRoutingModule);


/***/ })

}]);
//# sourceMappingURL=src_app_checkinmodule_checkinapptdetails_checkinapptdetails_module_ts.js.map