(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_walkinmodule_walk-in-personal-info_walk-in-personal-info_module_ts"],{

/***/ 25099:
/*!********************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-personal-info/walk-in-personal-info-routing.module.ts ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInPersonalInfoPageRoutingModule: () => (/* binding */ WalkInPersonalInfoPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _walk_in_personal_info_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-personal-info.page */ 56605);




const routes = [{
  path: '',
  component: _walk_in_personal_info_page__WEBPACK_IMPORTED_MODULE_3__.WalkInPersonalInfoPage
}];
let WalkInPersonalInfoPageRoutingModule = class WalkInPersonalInfoPageRoutingModule {};
WalkInPersonalInfoPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], WalkInPersonalInfoPageRoutingModule);


/***/ }),

/***/ 29898:
/*!************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-personal-info/walk-in-personal-info.module.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInPersonalInfoPageModule: () => (/* binding */ WalkInPersonalInfoPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _walk_in_personal_info_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./walk-in-personal-info-routing.module */ 25099);
/* harmony import */ var _walk_in_personal_info_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./walk-in-personal-info.page */ 56605);







let WalkInPersonalInfoPageModule = class WalkInPersonalInfoPageModule {};
WalkInPersonalInfoPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _walk_in_personal_info_routing_module__WEBPACK_IMPORTED_MODULE_5__.WalkInPersonalInfoPageRoutingModule],
  declarations: [_walk_in_personal_info_page__WEBPACK_IMPORTED_MODULE_6__.WalkInPersonalInfoPage]
})], WalkInPersonalInfoPageModule);


/***/ }),

/***/ 48027:
/*!***********************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-personal-info/walk-in-personal-info.page.html?ngResource ***!
  \***********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n      <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\" [scrollY]=\"true\">\r\n  <div class=\"ion-content-scroll-host\">\r\n    <section class=\"wrapper\">\r\n      <div class=\"main_header\"><h1>{{\"2. \" + pageLabels.label}}</h1></div>\r\n      <div class=\"page_divbox\">\r\n        \r\n        <div class=\"titleDesc fontXLarge\">   \r\n          {{pageLabels.headerMessage}}\r\n        </div>\r\n        \r\n        <div class=\"marTop20\">\r\n          <div *ngFor=\"let item of pageFields; let i=index\">\r\n              \r\n            <!-- Textbox Column -->\r\n            <div *ngIf=\"(item.displayType == 'textbox' || item.displayType == 'textbox-4' || item.displayType == 'password') && item.loginType == 'authenticate'\">\r\n              <ion-row>\r\n                <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                  <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                </ion-col>\r\n                 \r\n                <ion-col size-sm=\"8\" size=\"12\" *ngIf=\"item.displayType == 'password'\">\r\n                  <ion-input type=\"password\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                </ion-col>\r\n\r\n                <ion-col size-sm=\"8\" size=\"12\" *ngIf=\"item.displayType == 'textbox' || item.displayType == 'textbox-4'\">\r\n                  \r\n                  <ng-container *ngIf=\"item.validationRules == 'numeric'\">\r\n                    <ng-container *ngIf=\"item.fieldName == 'SSN'; else notSSN\">\r\n                      <ion-input type=\"password\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                    </ng-container>\r\n\r\n                    <ng-template #notSSN>\r\n                      <ion-input type=\"tel\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                    </ng-template>\r\n                </ng-container>\r\n                  \r\n                  <ng-container *ngIf=\"item.validationRules !== 'numeric'\">\r\n                    <ion-input type=\"text\" autocapitalize=\"words\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                  </ng-container>\r\n                </ion-col>\r\n                \r\n                <div *ngFor=\"let errval of textbox_array\" id=\"width_100P\">\r\n                  <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </ion-row>\r\n            </div>\r\n          \r\n            <!-- Dob Column textbox-2-2-4 -->\r\n            <div *ngIf=\"item.displayType == 'textbox-2-2-4' && item.loginType == 'authenticate'\">\r\n              <ion-row>\r\n                <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                  <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                </ion-col>\r\n                \r\n                <ion-col size-sm=\"8\" size=\"12\">\r\n                  <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"dob1[i]\" id=\"dob1\" name=\"dob1[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput2, dob1[i], 2)\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"dob2[i]\" id=\"dob2\" name=\"dob2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, dob2[i], 2)\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"dob3[i]\" id=\"dob3\" name=\"dob3[{{i}}]\" maxlength=\"4\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                </ion-col>\r\n                \r\n                <div *ngFor=\"let errval of dob_array\" id=\"width_100P\">\r\n                  <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </ion-row>\r\n            </div>\r\n          \r\n            <!-- Phone Column textbox-3-3-4 -->\r\n            <div *ngIf=\"item.displayType == 'textbox-3-3-4' && item.loginType == 'authenticate'\">\r\n              <ion-row>\r\n                <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                  <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                </ion-col>\r\n                \r\n                <ion-col size-sm=\"8\" size=\"12\">\r\n                  <div style=\"display: inline-flex; float: left;\">\r\n                    <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"contphone1[i]\" id=\"contphone1\" name=\"contphone1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, contphone1[i], 3)\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                    <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"contphone2[i]\" id=\"contphone2\" name=\"contphone2[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput3, contphone2[i], 3)\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                    <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"contphone3[i]\" id=\"contphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  </div>\r\n                </ion-col>\r\n                \r\n                <div *ngFor=\"let errval of phone_array\" id=\"width_100P\">\r\n                  <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </ion-row>\r\n            </div>\r\n\r\n            <!-- SSN Column textbox-3-2-4-->\r\n            <div *ngIf=\"item.displayType == 'textbox-3-2-4' && item.loginType == 'authenticate'\">\r\n              <ion-row>\r\n                <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                  <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                </ion-col>\r\n                \r\n                <ion-col size-sm=\"8\" size=\"12\">\r\n                  <div style=\"display: inline-flex; float: left;\">\r\n                    <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"ssn1[i]\" id=\"contphone1\" name=\"ssn1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, ssn1[i], 3)\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\" (ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                    <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"ssn2[i]\" id=\"contphone2\" name=\"ssn2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, ssn2[i], 2)\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\" (ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                    <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"ssn3[i]\" id=\"contphone3\" name=\"ssn3[{{i}}]\" maxlength=\"4\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\" (ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                  </div>\r\n                </ion-col>\r\n                \r\n                <div *ngFor=\"let errval of ssn_array\" id=\"width_100P\">\r\n                  <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </ion-row>\r\n            </div>\r\n\r\n          </div>\r\n\r\n          <!-- ********************* Pre-populate Data Update ************************** -->\r\n\r\n          <div *ngIf=\"verifyFlag\">\r\n            <div *ngFor=\"let item of pageFields; let i=index\">\r\n            \r\n              <!-- Textbox Column -->\r\n              <div *ngIf=\"(item.displayType == 'textbox' || item.displayType == 'textbox-4' || item.displayType == 'password' && item.loginType == 'update')\">\r\n                <ion-row>\r\n                    <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                      <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                    </ion-col>\r\n                    \r\n                    <ion-col size-sm=\"8\" size=\"12\" *ngIf=\"item.displayType == 'password'\">\r\n                      <ng-container *ngIf=\"custData; else noData\">\r\n                        <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                          <ng-container *ngIf=\"item.javaRef == key\">\r\n                            <ion-input type=\"password\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" value=\"{{custData[key]}}\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                        </ng-container>\r\n                        <ng-template #noData>\r\n                          <ion-input type=\"password\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                        </ng-template>\r\n                    </ion-col>\r\n\r\n                    <ion-col size-sm=\"8\" size=\"12\" *ngIf=\"(item.displayType == 'textbox' || item.displayType == 'textbox-4') && item.loginType == 'update'\">\r\n                    \r\n                      <ng-container *ngIf=\"item.validationRules == 'numeric'; else notNumeric\">\r\n                        <ng-container *ngIf=\"item.fieldName == 'SSN'; else notSSN\">\r\n                          <ng-container *ngIf=\"custData; else noData\">\r\n                            <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                              <ng-container *ngIf=\"item.javaRef == key\">\r\n                                <ion-input type=\"password\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" value=\"{{custData[key]}}\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                              </ng-container>\r\n                            </ng-container>\r\n                            </ng-container>\r\n                            <ng-template #noData>\r\n                              <ion-input type=\"password\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                            </ng-template>\r\n                          </ng-container>\r\n\r\n                        <ng-template #notSSN>\r\n                          <ng-container *ngIf=\"custData; else noData\">\r\n                            <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                              <ng-container *ngIf=\"item.javaRef == key\">\r\n                                <ion-input type=\"tel\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" value=\"{{custData[key]}}\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                              </ng-container>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                          <ng-template #noData>\r\n                            <ion-input type=\"tel\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                          </ng-template>\r\n                        </ng-template>\r\n                    </ng-container>\r\n                      \r\n                    <ng-template #notNumeric>\r\n                      <ng-container *ngIf=\"custData; else noData\">\r\n                        <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                          <ng-container *ngIf=\"item.javaRef == key\">\r\n                            <ion-input type=\"text\" autocapitalize=\"words\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" value=\"{{custData[key]}}\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                      <ng-template #noData>\r\n                        <ion-input type=\"text\" autocapitalize=\"words\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (ionChange)=\"textboxBlur($event, item.fieldId, item.javaRef)\" (ionFocus)=\"userFocus()\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                      </ng-template>\r\n                    </ng-template>\r\n                  </ion-col>\r\n                  \r\n                    <div *ngFor=\"let errval of textbox_array\" id=\"width_100P\">\r\n                      <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                        <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                        <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                      </ng-container>\r\n                    </div>\r\n                </ion-row>\r\n              </div>\r\n            \r\n              <!-- Dob Column textbox-2-2-4 -->\r\n              <div *ngIf=\"(item.displayType == 'textbox-2-2-4' && item.loginType == 'update')\">\r\n                <ion-row>\r\n                  <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                  </ion-col>\r\n                  \r\n                  <ion-col size-sm=\"8\" size=\"12\">\r\n                    <ng-container *ngIf=\"custData; else noData\">\r\n                        <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                          <ng-container *ngIf=\"item.javaRef == key\">\r\n                            <ng-container *ngFor=\"let dobinput of dobModelArray;let i=index\">\r\n                              <div style=\"display: inline-flex; float: left;\">\r\n                                <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"dobModelArray[i].phone1\" id=\"dob1\" name=\"dob1[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput2, dobModelArray[i].phone1, 2)\" (change)=\"dobBlur(dobModelArray[i].phone1, dobModelArray[i].phone2, dobModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                                <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"dobModelArray[i].phone2\" id=\"dob2\" name=\"dob2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, dobModelArray[i].phone2, 2)\" (change)=\"dobBlur(dobModelArray[i].phone1, dobModelArray[i].phone2, dobModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                                <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"dobModelArray[i].phone3\" id=\"dob3\" name=\"dob3[{{i}}]\" maxlength=\"4\" (change)=\"dobBlur(dobModelArray[i].phone1, dobModelArray[i].phone2, dobModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                              </div>\r\n                            </ng-container>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                    </ng-container>\r\n                    <ng-template #noData>\r\n                      <div style=\"display: inline-flex; float: left;\">\r\n                        <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"dob1[i]\" id=\"dob1\" name=\"dob1[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput2, dob1[i], 2)\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                        <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"dob2[i]\" id=\"dob2\" name=\"dob2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, dob2[i], 2)\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                        <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"dob3[i]\" id=\"dob3\" name=\"dob3[{{i}}]\" maxlength=\"4\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                      </div>\r\n                      </ng-template>\r\n                  </ion-col>\r\n                  \r\n                  <div *ngFor=\"let errval of dob_array\" id=\"width_100P\">\r\n                    <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                      <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                      <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                    </ng-container>\r\n                  </div>\r\n                </ion-row>\r\n              </div>\r\n            \r\n              <!-- Phone Column textbox-3-3-4 -->\r\n                <div *ngIf=\"item.displayType == 'textbox-3-3-4' && item.loginType == 'update'\">\r\n                  <ion-row>\r\n                    <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                      <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                    </ion-col>\r\n                    \r\n                    <ion-col size-sm=\"8\" size=\"12\">\r\n                      <ng-container *ngIf=\"custData; else noData\">\r\n                        <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                          <ng-container *ngIf=\"item.javaRef == key\">\r\n                            <ng-container *ngFor=\"let phone of phoneModelArray;let i=index\">\r\n                              <div style=\"display: inline-flex; float: left;\">\r\n                                <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"phoneModelArray[i].phone1\" id=\"contphone1\" name=\"contphone1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, phoneModelArray[i].phone1, 3)\" (change)=\"phoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                                <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"phoneModelArray[i].phone2\" id=\"contphone2\" name=\"contphone2[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput3, phoneModelArray[i].phone2, 3)\" (change)=\"phoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                                <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"phoneModelArray[i].phone3\" id=\"contphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"phoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                              </div>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                        </ng-container>    \r\n                      </ng-container>\r\n                      <ng-template #noData>\r\n                        <div style=\"display: inline-flex; float: left;\">\r\n                          <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"contphone1[i]\" id=\"contphone1\" name=\"contphone1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, contphone1[i], 3)\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                          <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"contphone2[i]\" id=\"contphone2\" name=\"contphone2[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput3, contphone2[i], 3)\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                          <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"contphone3[i]\" id=\"contphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                        </div>\r\n                      </ng-template>\r\n                    </ion-col>\r\n                    \r\n                    <div *ngFor=\"let errval of phone_array\" id=\"width_100P\">\r\n                      <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                        <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                        <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                      </ng-container>\r\n                    </div>\r\n                  </ion-row>\r\n                </div>\r\n\r\n              <!-- SSN Column textbox-3-2-4-->\r\n                <div *ngIf=\"item.displayType == 'textbox-3-2-4' && item.loginType == 'update'\">\r\n                  <ion-row>\r\n                    <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                      <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                    </ion-col>\r\n                    \r\n                    <ion-col size-sm=\"8\" size=\"12\">\r\n                      <ng-container *ngIf=\"custData; else noData\">\r\n                        <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                          <ng-container *ngIf=\"item.javaRef == key\">\r\n                            <ng-container *ngFor=\"let phone of ssnModelArray;let j=index\">\r\n                              <div style=\"display: inline-flex; float: left;\">\r\n                                <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"ssnModelArray[j].ssn1\" id=\"contphone1\" name=\"ssn1[{{j}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, ssn1[j], 3)\" (change)=\"ssnBlur(ssn1[j], ssn2[j], ssn3[j], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\" (ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                                <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"ssnModelArray[j].ssn2\" id=\"contphone2\" name=\"ssn2[{{j}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, ssn2[j], 2)\" (change)=\"ssnBlur(ssn1[j], ssn2[j], ssn3[j], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"(ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                                <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"ssnModelArray[j].ssn3\" id=\"contphone3\" name=\"ssn3[{{j}}]\" maxlength=\"4\" (change)=\"ssnBlur(ssn1[j], ssn2[j], ssn3[j], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\" (ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                              </div>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </ng-container>   \r\n                      <ng-template #noData>\r\n                        <div style=\"display: inline-flex; float: left;\">\r\n                          <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"ssn1[i]\" id=\"contphone1\" name=\"ssn1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, ssn1[i], 3)\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\" (ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                          <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"ssn2[i]\" id=\"contphone2\" name=\"ssn2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, ssn2[i], 2)\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\" (ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                          <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"ssn3[i]\" id=\"contphone3\" name=\"ssn3[{{i}}]\" maxlength=\"4\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\" (ionInput)=\"ssnInputFun($event)\"></ion-input>\r\n                        </div>\r\n                      </ng-template>             \r\n                    </ion-col>\r\n                    \r\n                    <div *ngFor=\"let errval of ssn_array\" id=\"width_100P\">\r\n                      <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                        <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                        <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                      </ng-container>\r\n                    </div>\r\n                  </ion-row>\r\n                </div>\r\n\r\n              <!-- Select Column -->\r\n                <div *ngIf=\"(item.displayType == 'select') && item.loginType == 'update'\">\r\n                  <ion-row>\r\n                    <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                      <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                    </ion-col>\r\n                    \r\n                    <ion-col size-sm=\"8\" size=\"12\">\r\n                      <ng-container *ngIf=\"custData; else noData\">\r\n                        <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                          <ng-container *ngIf=\"item.javaRef == key\">\r\n                            <ion-select placeholder=\"Select Title\" id=\"selectoption\" (ionChange)=\"selectChanged($event, item.fieldId, item.javaRef)\" aria-required=\"required\" value=\"{{custData[key]}}\">\r\n                              <ng-container *ngFor=\"let selval of selectDataList\">\r\n                                <ion-select-option value=\"{{selval.value}}\" *ngIf=\"selval.name == item.javaRef\">\r\n                                  {{selval.text}}\r\n                                </ion-select-option>\r\n                              </ng-container>\r\n                            </ion-select>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                      <ng-template #noData>\r\n                        <ion-select placeholder=\"Select Title\" id=\"selectoption\" (ionChange)=\"selectChanged($event, item.fieldId, item.javaRef)\" aria-required=\"required\">\r\n                          <ng-container *ngFor=\"let selval of selectDataList\">\r\n                            <ion-select-option value=\"{{selval.value}}\" *ngIf=\"selval.name == item.javaRef\">\r\n                              {{selval.text}}\r\n                            </ion-select-option>\r\n                          </ng-container>\r\n                        </ion-select>\r\n                      </ng-template>\r\n                    </ion-col>\r\n                  </ion-row>\r\n                  \r\n                  <div *ngFor=\"let errval of select_array\" id=\"width_100P\">\r\n                    <p *ngIf=\"selectValid == true && errval.id == item.fieldId\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                  </div>\r\n                </div>\r\n              \r\n              <!-- Radio Column -->\r\n                <div *ngIf=\"(item.displayType == 'radio' && item.loginType == 'update')\">\r\n                  <ion-row>\r\n                    <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                      <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n                    </ion-col>\r\n                    \r\n                    <ion-col size-sm=\"8\" size=\"12\">\r\n                      <ng-container *ngIf=\"custData; else noData\">\r\n                        <ng-container *ngFor=\"let key of Object.keys(custData)\">\r\n                          <ng-container *ngIf=\"item.javaRef == key\">\r\n                            <ion-radio-group style=\"padding-left: -40px;\" value=\"{{custData[key]}}\">\r\n                              <ng-container *ngFor=\"let rad of radioDataList\">\r\n                                <ng-container *ngIf=\"rad.name === item.javaRef\">\r\n                                  <ion-item lines=\"none\" style=\"height: 36px;padding-left: -40px;\">\r\n                                    <ion-label> {{rad.text}} </ion-label>\r\n                                    <ion-radio mode=\"md\" slot=\"start\" (click)=\"radioChanged(rad.value, item.fieldId, item.javaRef)\"></ion-radio>\r\n                                  </ion-item>\r\n                                </ng-container>\r\n                              </ng-container>\r\n                            </ion-radio-group>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                      <ng-template #noData>\r\n                        <ion-radio-group style=\"padding-left: -40px;\">\r\n                          <ng-container *ngFor=\"let rad of radioDataList\">\r\n                            <ng-container *ngIf=\"rad.name === item.javaRef\">\r\n                              <ion-item lines=\"none\" style=\"height: 36px;padding-left: -40px;\">\r\n                                <ion-label> {{rad.text}} </ion-label>\r\n                                <ion-radio mode=\"md\" slot=\"start\" (click)=\"radioChanged(rad.value, item.fieldId, item.javaRef)\"></ion-radio>\r\n                              </ion-item>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                        </ion-radio-group>\r\n                      </ng-template>\r\n                    </ion-col>\r\n                    \r\n                    <div class=\"width_100P align_center\" *ngFor=\"let errval of radio_array\">\r\n                      <p *ngIf=\"radioValid && errval.id == item.fieldId\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    </div>\r\n                  </ion-row>\r\n                </div>\r\n              </div>\r\n            </div>\r\n          </div>\r\n\r\n        <div class=\"marTop20\">\r\n          <ion-button type=\"submit\" fill=\"clear\" class=\"okButtonCenter\" [disabled]=\"verifyFlag\" (click)=\"userInfoNext(1)\">Fetch Info</ion-button>\r\n        </div>\r\n      </div>\r\n\r\n    </section>\r\n  </div>\r\n</ion-content>\r\n\r\n<ion-footer>\r\n    <ion-button type=\"submit\" fill=\"clear\" class=\"noButton\" (click)=\"userInfoBack()\">Back</ion-button>\r\n    <ion-button type=\"submit\" fill=\"clear\" class=\"okButton\" [disabled]=\"!verifyFlag\" (click)=\"userInfoNext(2)\">Next</ion-button>\r\n</ion-footer>";

/***/ }),

/***/ 56605:
/*!**********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-personal-info/walk-in-personal-info.page.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInPersonalInfoPage: () => (/* binding */ WalkInPersonalInfoPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _walk_in_personal_info_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./walk-in-personal-info.page.html?ngResource */ 48027);
/* harmony import */ var _walk_in_personal_info_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-personal-info.page.scss?ngResource */ 66337);
/* harmony import */ var _walk_in_personal_info_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_walk_in_personal_info_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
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












let WalkInPersonalInfoPage = (class WalkInPersonalInfoPage {
  constructor(router, activatedRoute, httpClient, alertController, loadingService, appresourceService, storage, globalserviceService) {
    this.router = router;
    this.activatedRoute = activatedRoute;
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.loadingService = loadingService;
    this.appresourceService = appresourceService;
    this.storage = storage;
    this.globalserviceService = globalserviceService;
    this.Object = Object;
    this.textboxval = [];
    this.contphone1 = [];
    this.contphone2 = [];
    this.contphone3 = [];
    this.ssn1 = [];
    this.ssn2 = [];
    this.ssn3 = [];
    this.dob1 = [];
    this.dob2 = [];
    this.dob3 = [];
    this.phoneModelArray = [];
    this.dobModelArray = [];
    this.ssnModelArray = [];
    this.textboxDetailsArray = new Array();
    this.phoneDetailsArray = new Array();
    this.ssnDetailsArray = new Array();
    this.selectDetailsArray = new Array();
    this.radioDetailsArray = new Array();
    this.dobDetailsArray = new Array();
    this.selModelArray = new Array();
    this.textbox_array = new Array();
    this.phone_array = new Array();
    this.ssn_array = new Array();
    this.select_array = new Array();
    this.radio_array = new Array();
    this.dob_array = new Array();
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
    this.textareaValidate = false;
    this.selectValid = false;
    this.radioValid = false;
    this.loadFlag = false;
    this.verifyFlag = false;
    this.tabBarLabels = new Array();
    this.fetchInfoList = new Array();
    this.loadFlag = false;
    this.verifyFlag = false;
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      let contentKeyArray = kioskAppPagesNew.gettoken[4].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.gettoken[4].contentValue.split('~');
      let dataText = {};
      for (var i in contentKeyArray) {
        dataText[contentKeyArray[i]] = contentValueArray[i];
      }
      this.duplicateToken = dataText;
      console.log("this.duplicateToken :: ", this.duplicateToken);
      this.storage.get('clientcode').then(clientcode => {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode = clientcode;
      });
    });
    this.storage.get('onlineStepsData').then(stepsData => {
      console.log("stepsData :: ", stepsData);
      stepsData.forEach(item => {
        if (item.type === "walkin" && item.folderName === "personal-info") {
          this.pageLabels = item;
        }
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
        if (item.pageName === "Book - User Info") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ngOnInit() {
    this.storage.get('customerId').then(value => {
      if (value) {
        this.customerId = value;
      } else {
        this.customerId = "";
      }
    });
    this.getOnlinePageFields();
  }
  getOnlinePageFields() {
    this.loadingService.present();
    this.appresourceService.getOnlinePageFields(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.onlinedevice, "book", _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("getOnlinePageFields :: ", response);
      if (response.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("Going to WalkIn Personal Info Page", "Calling inside holdFirstAvailableApptForWalkin", "holdFirstAvailableApptForWalkin", "", "WalkIn Services");
        this.pageFields = response.data;
        let radiolist;
        let checklist;
        let selectlist;
        for (let i in this.pageFields) {
          let label = this.pageFields[i];
          if (label.displayType == "radio") {
            let radiolabel = label.listLabels.split(',');
            let radioval = label.listValues.split(',');
            for (let j = 0; j < radiolabel.length; j++) {
              radiolist = {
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
              checklist = {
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
              selectlist = {
                text: selectlabel[j],
                value: selectval[j],
                name: label.javaRef
              };
              this.selectDataList.push(selectlist);
            }
          }
        }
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
  ionViewWillEnter() {
    this.appVersion = this.globalserviceService.appVersion();
    this.startTime();
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientLogoURL;
  }
  ionViewWillAppear() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.textareaValid = false;
    this.textareaValidate = false;
    this.selectValid = false;
    this.radioValid = false;
    this.textboxval = [];
    this.contphone1 = [];
    this.contphone2 = [];
    this.contphone3 = [];
    this.phoneModelArray = [];
    this.dobModelArray = [];
    this.ssnModelArray = [];
  }
  moveFocus(nextElement, value, maxlength) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }
  textboxBlur(event, fieldid, paramcolumn) {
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
        paramcolumn: paramcolumn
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
  phoneBlur(phone1, phone2, phone3, fieldid, paramcolumn) {
    console.log("phone1 :: ", phone1);
    console.log("phone2 :: ", phone2);
    console.log("phone3 :: ", phone3);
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
          paramcolumn: paramcolumn
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          paramcolumn: paramcolumn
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
    console.log("phoneBlur phoneDetailsArray :: ", this.phoneDetailsArray);
  }
  ssnInputFun(event) {
    this.verifyFlag = false;
    this.textboxDetailsArray = [];
    this.phoneDetailsArray = [];
    this.ssnDetailsArray = [];
    this.dobDetailsArray = [];
    this.selectDetailsArray = [];
    this.radioDetailsArray = [];
    this.phoneModelArray = [];
    this.dobModelArray = [];
    this.ssnModelArray = [];
  }
  ssnBlur(phone1, phone2, phone3, fieldid, paramcolumn) {
    console.log("phone1 :: ", phone1);
    console.log("phone2 :: ", phone2);
    console.log("phone3 :: ", phone3);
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
          paramcolumn: paramcolumn
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          paramcolumn: paramcolumn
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
    console.log("phoneBlur ssnDetailsArray :: ", this.ssnDetailsArray);
  }
  dobBlur(phone1, phone2, phone3, fieldid, paramcolumn) {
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
          paramcolumn: paramcolumn
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          paramcolumn: paramcolumn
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
  selectChanged(event, fieldid, paramcolumn) {
    let val = event.detail.value;
    let seltest = {
      value: val,
      id: fieldid,
      paramcolumn: paramcolumn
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
  radioChanged(val, fieldid, paramcolumn) {
    // let val = event.detail.value;
    let seltest = {
      value: val,
      id: fieldid,
      paramcolumn: paramcolumn
    };
    if (this.radioDetailsArray.length > 0) {
      for (let i = 0; i < this.radioDetailsArray.length; i++) {
        if (this.radioDetailsArray[i].id == fieldid) {
          this.radioDetailsArray.splice(i, 1);
        }
      }
      this.radioDetailsArray.push(seltest);
    } else {
      this.radioDetailsArray.push(seltest);
    }
    console.log("radioChanged radioDetailsArray :: ", this.radioDetailsArray);
  }
  userFocus() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.textareaValid = false;
    this.textareaValidate = false;
    this.selectValid = false;
    this.radioValid = false;
  }
  userInfoNext(id) {
    let finalparams = "";
    let phoneValid = false;
    let ssnValid = false;
    let dobValid = false;
    let selectValid = false;
    let radioValid = false;
    let textboxValid = false;
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.selectValid = false;
    this.radioValid = false;
    this.textbox_array = [];
    this.phone_array = [];
    this.ssn_array = [];
    this.dob_array = [];
    this.select_array = [];
    this.radio_array = [];
    let selval;
    let loginTypeFlag = "";
    if (id == 1) {
      loginTypeFlag = "authenticate";
    } else {
      loginTypeFlag = "update";
    }
    for (let y in this.pageFields) {
      let label = this.pageFields[y];
      if ((label.displayType == "textbox" || label.displayType == "textbox-4" || label.displayType == "password") && label.validateRequired == "Y" && label.loginType == loginTypeFlag) {
        textboxValid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          required: label.required,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id: label.fieldId,
          fieldval: ""
        };
        this.textbox_array.push(selval);
      }
      if (label.displayType == "textbox-3-3-4" && label.validateRequired == "Y" && label.loginType == loginTypeFlag) {
        phoneValid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          required: label.required,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id: label.fieldId,
          fieldval: ""
        };
        this.phone_array.push(selval);
      }
      if (label.displayType == "textbox-3-2-4" && label.validateRequired == "Y" && label.loginType == loginTypeFlag) {
        ssnValid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          required: label.required,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id: label.fieldId,
          fieldval: ""
        };
        this.ssn_array.push(selval);
      }
      if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y" && label.loginType == loginTypeFlag) {
        dobValid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          required: label.required,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id: label.fieldId,
          fieldval: ""
        };
        this.dob_array.push(selval);
      }
      if (label.displayType == "select" && label.required == "Y" && label.loginType == loginTypeFlag) {
        selectValid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id: label.fieldId,
          fieldval: ""
        };
        this.select_array.push(selval);
      }
      if (label.displayType == "radio" && label.required == "Y" && label.loginType == loginTypeFlag) {
        radioValid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id: label.fieldId,
          fieldval: ""
        };
        this.radio_array.push(selval);
      }
    }
    console.log("personal info textbox_array :: ", this.textbox_array);
    console.log("personal info phone_array :: ", this.phone_array);
    console.log("personal info ssn_array :: ", this.ssn_array);
    console.log("personal info radio_array :: ", this.radio_array);
    console.log("personal info select_array :: ", this.select_array);
    console.log("personal info ssnDetailsArray :: ", this.ssnDetailsArray);
    if (this.textboxDetailsArray.length > 0) {
      for (let y in this.textboxDetailsArray) {
        let labelval = this.textboxDetailsArray[y];
        for (let i = 0; i < this.textbox_array.length; i++) {
          if (this.textbox_array[i].id == labelval.id) {
            this.textbox_array.find(function (v) {
              return v.id == labelval.id;
            }).fieldval = labelval.value;
            if (this.textbox_array[i].required == "N" && this.textbox_array[i].fieldval == "") {
              this.textbox_array.splice(i, 1);
            }
            // if (!this.textbox_array[i].fieldval && this.textbox_array[i].required == "N") {
            //   this.textbox_array.splice(i,1);
            // }
            // else 
            if (this.textbox_array[i].fieldval && this.textbox_array[i].required == "Y" && this.textbox_array[i].validateRequired == "Y") {
              let regexResult;
              regexResult = this.globalserviceService.regexValidation(this.textbox_array[i].validationrules, labelval.value);
              if (regexResult) {
                this.textbox_array.splice(i, 1);
              }
            }
          } else {
            if (this.textbox_array[i].required == "N") {
              this.textbox_array.splice(i, 1);
            }
          }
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
            if (this.phone_array[i].fieldval == "") {
              this.phoneValid = true;
            } else {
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
            }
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
            if (this.ssn_array[i].fieldval == "") {
              this.ssnValid = true;
            } else {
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
    if (radioValid == true && this.radioDetailsArray.length == 0) {
      this.radioValid = true;
    } else if (this.radioDetailsArray.length > 0) {
      for (let z in this.radioDetailsArray) {
        let label1 = this.radioDetailsArray[z];
        for (let i = 0; i < this.radio_array.length; i++) {
          if (label1.id == this.radio_array[i].id && label1.value !== "") {
            this.radio_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.radio_array[i].fieldval == "") {
              this.radioValid = true;
            } else {
              this.radio_array.splice(i, 1);
              if (this.radio_array.length == 0) {
                this.radioValid = false;
              } else {
                this.radioValid = true;
              }
            }
          } else {
            this.radioValid = true;
          }
        }
      }
    }
    if (this.textbox_array.length == 0 && this.phone_array.length == 0 && this.ssn_array.length == 0 && this.dob_array.length == 0 && this.select_array.length == 0 && this.radio_array.length == 0) {
      for (let j in this.textboxDetailsArray) {
        let label = this.textboxDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.phoneDetailsArray) {
        let label = this.phoneDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.ssnDetailsArray) {
        let label = this.ssnDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.dobDetailsArray) {
        let label = this.dobDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.selectDetailsArray) {
        let label = this.selectDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.radioDetailsArray) {
        let label = this.radioDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      finalparams = finalparams.substring(1);
      this.finalparams = finalparams;
      let form = {
        inputParamValues: finalparams
      };
      if (id == 1) {
        this.verifyIdentity(form);
      } else {
        this.loginAuthenticateAndUpdate(form);
      }
    }
  }
  loginAuthenticateAndUpdate(form) {
    this.loadingService.present();
    let APItoken = this.globalserviceService.createCCSessionId("loginAuthenticateAndUpdate");
    this.appresourceService.loginAuthenticateAndUpdate(form, APItoken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("loginAuthenticateAndUpdate :: ", response);
      if (response.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("Next button click in WalkIn Personal Info Page", "Calling inside loginAuthenticateAndUpdate", "loginAuthenticateAndUpdate", "", "WalkIn Personal Info");
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.customerId = response.data.customer.customerId;
        if (response.data.duplicateAppt == true) {
          this.errorAlert(response.data.duplicateApptMessage);
        } else {
          this.router.navigate(['/walk-in-verification']);
        }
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
  verifyIdentity(form) {
    this.loadingService.present();
    let APItoken = this.globalserviceService.createCCSessionId("verifyIdentity");
    this.appresourceService.verifyIdentity(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.onlinedevice, APItoken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId, form).subscribe(response => {
      console.log("verifyIdentity :: ", response);
      if (response.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("Fetch Info button click in WalkIn Personal Info Page", "Calling inside verifyIdentity", "verifyIdentity", "", "WalkIn Personal Info");
        this.verifyFlag = true;
        this.custData = "";
        if (response.data.customer.customerId > 0) {
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.customerId = response.data.customer.customerId;
          this.custData = response.data.customer;
          let testarray;
          let itemval;
          this.textboxDetailsArray = [];
          this.phoneDetailsArray = [];
          this.ssnDetailsArray = [];
          this.dobDetailsArray = [];
          this.selectDetailsArray = [];
          this.radioDetailsArray = [];
          for (let i in this.pageFields) {
            let label = this.pageFields[i];
            Object.keys(this.custData).forEach(key => {
              if (label.displayType == "textbox" || label.displayType == "textbox-4" || label.displayType == "password") {
                if (key == label.javaRef) {
                  let dataval;
                  if (this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  } else dataval = this.custData[key];
                  testarray = {
                    value: dataval,
                    id: label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.textboxDetailsArray.push(testarray);
                }
              }
              if (label.displayType == "textbox-3-3-4") {
                let finalphoneval = "";
                let testFlag;
                if (key == label.javaRef) {
                  let dataval;
                  if (this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  } else dataval = this.custData[key];
                  if (dataval) {
                    testFlag = dataval.includes("-");
                    if (testFlag == true) {
                      var phoneval = dataval.split('-');
                      finalphoneval = phoneval[0] + phoneval[1] + phoneval[2];
                    } else {
                      finalphoneval = dataval;
                    }
                  }
                  testarray = {
                    value: finalphoneval,
                    id: label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.phoneDetailsArray.push(testarray);
                  let data = {
                    paramcolumn: label.javaRef,
                    phone1: finalphoneval.slice(0, 3),
                    phone2: finalphoneval.slice(3, 6),
                    phone3: finalphoneval.slice(6, 10)
                  };
                  this.phoneModelArray.push(data);
                }
              }
              if (label.displayType == "textbox-3-2-4") {
                let finalphoneval = "";
                let testFlag;
                if (key == label.javaRef) {
                  let dataval;
                  if (this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  } else dataval = this.custData[key];
                  if (dataval) {
                    testFlag = dataval.includes("-");
                    if (testFlag == true) {
                      var phoneval = dataval.split('-');
                      finalphoneval = phoneval[0] + phoneval[1] + phoneval[2];
                    } else {
                      finalphoneval = dataval;
                    }
                  }
                  testarray = {
                    value: finalphoneval,
                    id: label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.ssnDetailsArray.push(testarray);
                  let data = {
                    paramcolumn: label.javaRef,
                    phone1: finalphoneval.slice(0, 3),
                    phone2: finalphoneval.slice(3, 6),
                    phone3: finalphoneval.slice(6, 10)
                  };
                  this.ssnModelArray.push(data);
                }
              }
              if (label.displayType == "textbox-2-2-4") {
                if (key == label.javaRef) {
                  if (this.custData[key] == null || this.custData[key] == undefined || this.custData[key] == "null") {
                    itemval = "";
                    let data = {
                      paramcolumn: label.javaRef,
                      phone1: itemval.slice(0, 2),
                      phone2: itemval.slice(3, 5),
                      phone3: itemval.slice(6, 10)
                    };
                    this.dobModelArray.push(data);
                  } else {
                    itemval = this.custData[key];
                    let dobflag = false;
                    if (itemval.indexOf("-") == -1) {
                      dobflag = false;
                    } else {
                      dobflag = true;
                    }
                    if (dobflag == true) {
                      // Contains '-'
                      let dobsplitarray = itemval.split('-');
                      testarray = {
                        value: dobsplitarray[1] + '/' + dobsplitarray[2] + '/' + dobsplitarray[0],
                        id: label.fieldId,
                        paramcolumn: label.javaRef
                      };
                      let data = {
                        paramcolumn: label.javaRef,
                        phone1: dobsplitarray[1],
                        phone2: dobsplitarray[2],
                        phone3: dobsplitarray[0]
                      };
                      this.dobModelArray.push(data);
                    } else {
                      // Not contains '-'
                      testarray = {
                        value: itemval,
                        id: label.fieldId,
                        paramcolumn: label.javaRef
                      };
                      let data = {
                        paramcolumn: label.javaRef,
                        phone1: itemval.slice(0, 2),
                        phone2: itemval.slice(3, 5),
                        phone3: itemval.slice(6, 10)
                      };
                      this.dobModelArray.push(data);
                    }
                  }
                  this.dobDetailsArray.push(testarray);
                }
              }
              if (label.displayType == "select") {
                if (key == label.javaRef) {
                  let dataval;
                  if (this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  } else dataval = this.custData[key];
                  let testarray = {
                    value: dataval,
                    id: label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.selectDetailsArray.push(testarray);
                }
              }
              if (label.displayType == "radio") {
                if (key == label.javaRef) {
                  let dataval;
                  if (this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  } else dataval = this.custData[key];
                  let testarray = {
                    value: dataval,
                    id: label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.radioDetailsArray.push(testarray);
                }
              }
            });
          }
          console.log("verify textboxDetailsArray :: ", this.textboxDetailsArray);
          console.log("verify phoneDetailsArray :: ", this.phoneDetailsArray);
          console.log("verify ssnDetailsArray :: ", this.ssnDetailsArray);
          console.log("verify dobDetailsArray :: ", this.dobDetailsArray);
          console.log("verify selectDetailsArray :: ", this.selectDetailsArray);
          console.log("verify radioDetailsArray :: ", this.radioDetailsArray);
        }
        // else {
        // this.verifyErrorAlert("Unable to fetch your personal info. Please enter all of the required fields.");
        // }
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
  userInfoBack() {
    this.loadingService.present();
    this.appresourceService.releaseHoldAppointment(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.token, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("releaseHoldAppointment :: ", response);
      if (response.status) {
        this.globalserviceService.addKiosklogging("User Info Back button click in WalkIn Personal Info Page", "Calling on button click", "releaseHoldAppointment", "", "WalkIn Personal Info");
        this.loadingService.dismiss();
        this.router.navigate(['/walk-in-service']);
      } else {
        this.loadingService.dismiss();
        // this.releaseErrorAlert(response.errorMessage);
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
            _this.userInfoBack();
          }
        }]
      });
      yield alert.present();
    })();
  }
  releaseErrorAlert(message) {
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
            _this2.router.navigate(['/walk-in-service']);
          }
        }]
      });
      yield alert.present();
    })();
  }
  verifyErrorAlert(message) {
    var _this3 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this3.alertController.create({
        header: 'Alert',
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
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
  }, {
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
  }, {
    type: _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_12__.LoadingService
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_11__.AppresourceService
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__.Storage
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_10__.GlobalserviceService
  }], this);
}, _staticBlock());
WalkInPersonalInfoPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-walk-in-personal-info',
  template: _walk_in_personal_info_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_walk_in_personal_info_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], WalkInPersonalInfoPage);


/***/ }),

/***/ 66337:
/*!***********************************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-personal-info/walk-in-personal-info.page.scss?ngResource ***!
  \***********************************************************************************************/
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
    font-size: 20px;
  }
  .page_divbox ion-row ion-col:first-child .ionlabel {
    text-align: start;
    float: none;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/walkinmodule/walk-in-personal-info/walk-in-personal-info.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB,oCAAA;AACA;EACC;IACC,eAAA;EAEA;EACM;IACI,iBAAA;IACT,eAAA;EACD;EACU;IACI,iBAAA;IACA,WAAA;EACd;AACF","sourcesContent":["/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n\t.titleDesc h1{\r\n\t\tfont-size: 22px;\r\n\t}\r\n    .page_divbox {\r\n        ion-row ion-col:first-child {\r\n            text-align: start;\r\n\t\t\tfont-size: 20px;\r\n\r\n            .ionlabel {\r\n                text-align: start;\r\n                float: none;\r\n            }\r\n        }\r\n    }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ })

}]);
//# sourceMappingURL=src_app_walkinmodule_walk-in-personal-info_walk-in-personal-info_module_ts.js.map