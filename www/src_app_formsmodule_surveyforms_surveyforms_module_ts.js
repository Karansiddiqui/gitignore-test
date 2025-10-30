(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_formsmodule_surveyforms_surveyforms_module_ts"],{

/***/ 20471:
/*!***************************************************************!*\
  !*** ./src/app/formsmodule/surveyforms/surveyforms.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SurveyformsPageModule: () => (/* binding */ SurveyformsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _surveyforms_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./surveyforms-routing.module */ 76526);
/* harmony import */ var _surveyforms_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./surveyforms.page */ 85744);







let SurveyformsPageModule = class SurveyformsPageModule {};
SurveyformsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _surveyforms_routing_module__WEBPACK_IMPORTED_MODULE_5__.SurveyformsPageRoutingModule],
  declarations: [_surveyforms_page__WEBPACK_IMPORTED_MODULE_6__.SurveyformsPage]
})], SurveyformsPageModule);


/***/ }),

/***/ 29436:
/*!**************************************************************************!*\
  !*** ./src/app/formsmodule/surveyforms/surveyforms.page.html?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n      <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  \r\n  <section class=\"wrapper\">\r\n    \r\n    <div style=\"padding: 0px 15px 0px 15px;\">\r\n      <div class=\"page-title\" ><h1>{{surveyPageData.titleLabel}}</h1></div>\r\n      <!-- <div class=\"float_right\">\r\n        <ion-button fill=\"clear\" class=\"noButton\" (click)=\"surveyCancelClicked()\">{{surveyPageData.btntop}}</ion-button>\r\n      </div> -->\r\n    </div>\r\n\r\n    <div class=\"prpage_container marTop20\">\r\n      \r\n      <div class=\"highlight marTop20\" *ngFor=\"let regs of surveyFormData\">\r\n        <div class=\"surform_style\">\r\n          <div class=\"prloginbox\" *ngFor=\"let item of regs.fields; let i=index\">\r\n            \r\n            <!-- ***** textbox & textbox-4 ***** -->\r\n            <div *ngIf=\"item.displayType == 'textbox' || item.displayType == 'textbox-4'\">\r\n              <ion-row>\r\n                <ion-col size-sm=\"4\" size=\"12\" class=\"align_left\">\r\n                  <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label  [innerHTML]=\"item.displayTitle + ':'\"></ion-label>\r\n                </ion-col>\r\n                <!-- </ion-row> -->\r\n                <!-- <ion-row> -->\r\n                  <ion-col size-sm=\"8\" size=\"12\">\r\n                    <ion-input type=\"text\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"surveyinputmodel\" (change)=\"surveyDetailsBlur(textboxval[i], item.id)\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of surveytextbox_array\">\r\n                  <ng-container *ngIf=\"errval.id == item.id\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </div>\r\n              \r\n              \r\n          <!-- ***** textarea ***** -->\r\n          <div *ngIf=\"item.displayType == 'textarea'\">\r\n            <ion-row>\r\n              <ion-col class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n              </ion-col>\r\n            </ion-row>\r\n            <ion-row>\r\n              <ion-col>\r\n                <ion-textarea rows=\"5\" cols=\"30\" [(ngModel)]=\"textareaval[i]\" name=\"textareaval[{{i}}]\" id=\"textarea\" (change)=\"surveyTextAreaBlur(textareaval[i], item.id)\"></ion-textarea>\r\n              </ion-col>\r\n            </ion-row>\r\n            <div *ngFor=\"let errval of surveytextarea_array\">\r\n              <p *ngIf=\"surveytextareaValid == true && errval.id == item.id && errval.fieldval == ''\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n            </div>\r\n          </div>\r\n          \r\n          \r\n          <!-- ***** textbox-3-3-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-3-3-4'\">\r\n            <ion-row>\r\n              <ion-col size=\"4\" class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label  [innerHTML]=\"item.displayTitle + ':'\"></ion-label>\r\n              </ion-col>\r\n              <!-- </ion-row> -->\r\n              <!-- <ion-row> -->\r\n                <ion-col size=\"8\">\r\n                  <div style=\"display: inline-flex;\">\r\n                    <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"contphone1[i]\" id=\"surveycontphone1\" name=\"contphone1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, contphone1[i], 3)\" (change)=\"surveyContactPhoneBlur(contphone1[i], contphone2[i], contphone3[i], item.id)\" restrict-to=\"[0-9]\"></ion-input>\r\n                    \r\n                    <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"contphone2[i]\" id=\"surveycontphone2\" name=\"contphone2[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput3, contphone2[i], 3)\" (change)=\"surveyContactPhoneBlur(contphone1[i], contphone2[i], contphone3[i], item.id)\" restrict-to=\"[0-9]\"></ion-input>\r\n                    \r\n                    <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"contphone3[i]\" id=\"surveycontphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"surveyContactPhoneBlur(contphone1[i], contphone2[i], contphone3[i], item.id)\" restrict-to=\"[0-9]\"></ion-input>\r\n                  </div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div *ngFor=\"let errval of surveyphone_array\">\r\n                <ng-container *ngIf=\"errval.id == item.id\">\r\n                  <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                  <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                </ng-container>\r\n              </div>\r\n          </div>\r\n            \r\n            \r\n          <!-- ***** textbox-3-2-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-3-2-4'\">\r\n            <ion-row>\r\n              <ion-col size=\"4\" class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label  [innerHTML]=\"item.displayTitle + ':'\"></ion-label>\r\n              </ion-col>\r\n              <!-- </ion-row> -->\r\n              <!-- <ion-row> -->\r\n                <ion-col size=\"8\">\r\n                  <div style=\"display: inline-flex;\">\r\n                    <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"ssn1[i]\" id=\"surveyssn1\" name=\"ssn1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, ssn1[i], 3)\" (change)=\"surveyContactPhoneBlur(ssn1[i], ssn2[i], ssn3[i], item.id)\" restrict-to=\"[0-9]\"></ion-input>\r\n                    \r\n                    <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"ssn2[i]\" id=\"surveyssn2\" name=\"ssn2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, ssn2[i], 2)\" (change)=\"surveyContactPhoneBlur(ssn1[i], ssn2[i], ssn3[i], item.id)\" restrict-to=\"[0-9]\"></ion-input>\r\n                    \r\n                    <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"ssn3[i]\" id=\"surveyssn3\" name=\"ssn3[{{i}}]\" maxlength=\"4\" (change)=\"surveyContactPhoneBlur(ssn1[i], ssn2[i], ssn3[i], item.id)\" restrict-to=\"[0-9]\"></ion-input>\r\n                  </div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div *ngFor=\"let errval of surveyphone_array\">\r\n                <ng-container *ngIf=\"errval.id == item.id\">\r\n                  <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                  <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                </ng-container>\r\n              </div>\r\n          </div>\r\n                  \r\n                  \r\n          <!-- ***** textbox-2-2-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-2-2-4'\">\r\n            <ion-row>\r\n              <ion-col size=\"4\" class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label  [innerHTML]=\"item.displayTitle + ':'\"></ion-label>\r\n              </ion-col>\r\n              <!-- </ion-row> -->\r\n              <!-- <ion-row> -->\r\n                <ion-col size=\"8\">\r\n                  <div style=\"display: inline-flex;\">\r\n                    <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"dob1[i]\" id=\"surveydob1\" name=\"dob1[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput2, dob1[i], 2)\" (change)=\"surveyDobBlur(dob1[i], dob2[i], dob3[i], item.id)\" restrict-to=\"[0-9]\" placeholder=\"MM\"></ion-input>\r\n                    \r\n                    <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"dob2[i]\" id=\"surveydob2\" name=\"dob2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, dob2[i], 2)\" (change)=\"surveyDobBlur(dob1[i], dob2[i], dob3[i], item.id)\" restrict-to=\"[0-9]\" placeholder=\"DD\"></ion-input>\r\n                    \r\n                    <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"dob3[i]\" id=\"surveydob3\" name=\"dob3[{{i}}]\" maxlength=\"4\" (change)=\"surveyDobBlur(dob1[i], dob2[i], dob3[i], item.id)\" restrict-to=\"[0-9]\"  placeholder=\"YYYY\"></ion-input>\r\n                  </div>\r\n                </ion-col>\r\n              </ion-row>\r\n              <div *ngFor=\"let errval of surveydob_array\">\r\n                <ng-container *ngIf=\"errval.id == item.id\">\r\n                  <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                  <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                </ng-container>\r\n              </div>\r\n          </div>\r\n                    \r\n                    \r\n          <!-- ***** dropdownbox ***** -->\r\n          <div *ngIf=\"item.displayType == 'dropdownbox'\">\r\n            <ion-row>\r\n              <ion-col size=\"4\" class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label  [innerHTML]=\"item.displayTitle + ':'\"></ion-label>\r\n              </ion-col>\r\n              <!-- </ion-row>\r\n                <ion-row> -->\r\n                  <ion-col size=\"8\">\r\n                    <ion-select id=\"selectoption\" (ionChange)=\"surveySelectChanged($event, item.id)\" aria-required=\"required\">\r\n                      <ng-container *ngFor=\"let selval of surveySelectList\">\r\n                        <ng-container *ngIf=\"selval.name === item.columnKey && selval.formid == regs.formid\">\r\n                          <ion-select-option value=\"{{selval.value}}\">\r\n                            {{selval.text}}\r\n                          </ion-select-option>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                    </ion-select>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of surveyselect_array\">\r\n                  <div *ngIf=\"surveyselectValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</div>\r\n                </div>\r\n          </div>\r\n                        \r\n                        \r\n          <!-- ***** label ***** -->\r\n          <ion-row *ngIf=\"item.displayType == 'label'\">\r\n            <ion-col class=\"align_left\">\r\n              <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><h3><ion-label [innerHTML]=\"item.displayTitle\"></ion-label></h3>\r\n            </ion-col>\r\n          </ion-row>\r\n                        \r\n                        \r\n          <!-- ***** label-onecolumn ***** -->\r\n          <ion-row *ngIf=\"item.displayType == 'label-onecolumn' && item.columnKey == 'horizontalline'\">\r\n            <ion-col>\r\n              <hr />\r\n            </ion-col>\r\n          </ion-row>\r\n                        \r\n          <ion-row *ngIf=\"item.displayType == 'label-onecolumn' && item.columnKey != 'horizontalline'\">\r\n            <ion-col class=\"align_left\">\r\n              <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><h3><ion-label [innerHTML]=\"item.displayTitle\"></ion-label></h3>\r\n            </ion-col>\r\n          </ion-row>\r\n                        \r\n                        \r\n          <!-- ***** Slider ***** -->\r\n          <div *ngIf=\"item.displayType == 'slider-survey'\">\r\n            <ion-row class=\"marTop20\">\r\n              <ion-col class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n              </ion-col>\r\n            </ion-row>\r\n            <ion-row *ngFor=\"let slider of multiSliderArray\">\r\n              <ion-col *ngIf=\"slider.name === item.columnKey && slider.formid == regs.formid\">\r\n                <ion-segment mode=\"ios\" value=\"{{slider.min}}\" (ionChange)=\"segmentChanged($event, item.id)\">\r\n                  <ion-segment-button *ngFor=\"let val of slider.stepsArray\" value=\"{{val.value}}\">\r\n                    <ion-label class=\"ion-text-wrap\">{{val.legend}}</ion-label>\r\n                  </ion-segment-button>\r\n                </ion-segment>\r\n              </ion-col> \r\n            </ion-row>\r\n          </div>\r\n                        \r\n                        \r\n          <!-- ***** radiobutton - one column ***** -->\r\n          <div *ngIf=\"item.displayType == 'radiobutton'\">\r\n            <ion-row>\r\n              <ion-col class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n              </ion-col>\r\n            </ion-row>\r\n            <ion-row>\r\n              <ion-col>\r\n                <ion-radio-group>\r\n                  <ng-container *ngFor=\"let rad of surveyRadioValList\">\r\n                    <ion-row *ngIf=\"rad.name === item.columnKey && rad.formid == regs.formid\">\r\n                      <ion-col>\r\n                        <ion-item lines=\"none\">\r\n                          <ion-radio mode=\"md\" slot=\"start\" (click)=\"surveyRadioButtonChanged($event, item.id, rad.value)\"></ion-radio>\r\n                          <ion-label class=\"ion-text-wrap\">{{rad.text}}</ion-label>\r\n                        </ion-item>\r\n                      </ion-col>\r\n                    </ion-row>\r\n                  </ng-container>\r\n                </ion-radio-group>\r\n              </ion-col>\r\n            </ion-row>\r\n            <div *ngFor=\"let errval of surveyradio_array\">\r\n              <p *ngIf=\"surveyradioValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n            </div>\r\n          </div>\r\n                        \r\n                        \r\n          <!-- ***** radiobutton - multi column ***** -->\r\n          <div *ngIf=\"item.displayType == 'radiobutton-multicolumn'\">\r\n            <ion-row >\r\n              <ion-col class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n              </ion-col>\r\n            </ion-row>\r\n            <ion-row>\r\n              <ion-col>\r\n                <ion-radio-group>\r\n                  <ng-container *ngFor=\"let rad of surveyRadioColValList; let m=index\">\r\n                    <ng-container *ngIf=\"rad.name === item.columnKey && rad.docid == regs.documentid && rad.formid == regs.formid\">\r\n                      <ion-item lines=\"none\">\r\n                        <ion-radio mode=\"md\" slot=\"start\" (click)=\"surveyRadioColButtonChanged($event, item.id, rad.value, rad.text)\"></ion-radio>\r\n                        <ion-label class=\"ion-text-wrap\">{{rad.text}}</ion-label>\r\n                      </ion-item>\r\n                      \r\n                      <ng-container *ngIf=\"radioTextboxArray\" class=\"padLeft10p\">\r\n                        <ng-container *ngFor=\"let value of radioTextboxArray\" >\r\n                          <ng-container *ngIf=\"value.oldvalue === rad.text\">\r\n                            <ng-container *ngIf=\"value.flag && value.id == item.id\">\r\n                              <ion-item lines=\"none\">\r\n                                <ion-input type=\"text\" [(ngModel)]=\"radiotextboxval[m]\" name=\"radiotextboxval[{{m}}]\" id=\"inputmodel\" (change)=\"surveyDetailsBlur(value.val + ' : ' + radiotextboxval[m], item.id)\"></ion-input>\r\n                              </ion-item>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                    </ng-container>\r\n                  </ng-container>\r\n                </ion-radio-group>\r\n              </ion-col>\r\n            </ion-row>\r\n            <div *ngFor=\"let errval of surveyradiocol_array\">\r\n              <p *ngIf=\"surveyradiocolValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n            </div>\r\n          </div>\r\n                        \r\n                        \r\n          <!-- ***** checkbox ***** -->\r\n          <div *ngIf=\"item.displayType == 'checkbox'\">\r\n            <ion-row>\r\n              <ion-col class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n              </ion-col>\r\n            </ion-row>\r\n            <ion-row>\r\n              <ion-col>\r\n                <ng-container *ngFor=\"let check of surveyCheckBoxList\">\r\n                  <ng-container *ngIf=\"check.name === item.columnKey && check.formid == regs.formid\">\r\n                    <ion-item lines=\"none\">\r\n                      <ion-checkbox mode=\"md\" slot=\"start\" (ionChange)=\"surveyCheckboxChanged($event, item.id, check.value)\"></ion-checkbox>\r\n                      <ion-label  class=\"ion-text-wrap\"> {{check.text}} </ion-label>\r\n                    </ion-item>\r\n                    \r\n                    <ng-container *ngIf=\"checkTextboxArray\" class=\"padLeft10p\">\r\n                      <ng-container *ngFor=\"let value of checkTextboxArray; let n=index\" >\r\n                        <ng-container *ngIf=\"value.oldvalue === check.value\">\r\n                          <ng-container *ngIf=\"value.flag && value.id == item.id\">\r\n                            <ion-item lines=\"none\">\r\n                              <ion-input type=\"text\" [(ngModel)]=\"checktextboxval[n]\" name=\"checktextboxval[{{n}}]\" id=\"inputmodel\" (change)=\"surveyDetailsBlur(value.val + ' : ' + checktextboxval[n], item.id)\"></ion-input>\r\n                            </ion-item>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                    </ng-container>\r\n                  </ng-container>\r\n                </ng-container>\r\n              </ion-col>\r\n            </ion-row>\r\n            <div *ngFor=\"let errval of surveycheckbox_array\">\r\n              <p *ngIf=\"surveycheckboxValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n            </div>\r\n          </div>\r\n                        \r\n                        \r\n          <!-- ***** checkbox-twocolumn ***** -->\r\n          <div *ngIf=\"item.displayType == 'checkbox-twocolumn'\">\r\n            <ion-row>\r\n              <ion-col class=\"align_left\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n              </ion-col>\r\n            </ion-row>\r\n            <ion-row>\r\n              <ion-col>\r\n                <ng-container *ngFor=\"let checktwo of surveyTwocolCheckBoxList\">\r\n                  <ion-row *ngIf=\"checktwo.name === item.columnKey && checktwo.formid == regs.formid\">\r\n                    <ion-col>\r\n                      <ion-item lines=\"none\" >\r\n                        <ion-checkbox mode=\"md\" slot=\"start\" value=\"{{checktwo.value}}\" (ionChange)=\"surveyCheckTwoColChanged($event, item.id)\"></ion-checkbox>\r\n                        <ion-label class=\"ion-text-wrap\">{{checktwo.text}}</ion-label>\r\n                      </ion-item>\r\n                    </ion-col>\r\n                  </ion-row>\r\n                </ng-container>\r\n              </ion-col>\r\n            </ion-row>  \r\n            <div *ngFor=\"let errval of surveycheckboxtwocol_array\">\r\n              <p *ngIf=\"surveycheckboxtwocolValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    \r\n  </div>\r\n  </section>\r\n</ion-content>\r\n\r\n<ion-footer *ngIf=\"loadFlag\">\r\n  <ion-button fill=\"clear\" class=\"noButton\" (click)=\"surveyCancelClicked()\">{{surveyPageData.btnleft}}</ion-button>\r\n  <ion-button fill=\"clear\" class=\"okButton\" (click)=\"surveySubmitClicked()\">{{surveyPageData.btnright}}</ion-button>\r\n</ion-footer>\r\n\r\n  <!-- <div class=\"bar bar-footer footercolor1\" *ngIf=\"callHelpFlag == true\">\r\n    <div class=\"landing_button2 callhelpbutton1_link buttonblink\" (click)=\"stopCallHelpClicked()\"><img src=\"../assets/img/helpbutton.png\" height=\"64\"> Stop Call Help\r\n    </div>\r\n  </div> -->";

/***/ }),

/***/ 44904:
/*!**************************************************************************!*\
  !*** ./src/app/formsmodule/surveyforms/surveyforms.page.scss?ngResource ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
hr {
  height: 1px;
  background: #004888;
  margin: 20px 0;
  padding: 0;
  border: none;
}

.surform_style ion-label {
  font-size: large;
}
.surform_style ion-checkbox ~ ion-label {
  padding-left: 15px !important;
}

/* ===== Responsive (≤768px) ===== */
@media (max-width: 768px) {
  ion-segment {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
  }
}
/* ===== Responsive (≤480px) ===== */
@media (max-width: 480px) {
  ion-segment-button ion-label {
    font-size: smaller !important;
  }
  .surform_style ion-checkbox ~ ion-label {
    padding-left: 0 !important;
  }
  .textarea-wrapper {
    font-size: 20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/formsmodule/surveyforms/surveyforms.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACE,WAAA;EACA,mBAAA;EACA,cAAA;EACA,UAAA;EACA,YAAA;AAEF;;AAEE;EACE,gBAAA;AACJ;AAEE;EACE,6BAAA;AAAJ;;AAIA,oCAAA;AACA;EACE;IACE,aAAA;IACA,eAAA;IACA,2BAAA;EADF;AACF;AAIA,oCAAA;AACA;EAEI;IACE,6BAAA;EAHJ;EAQE;IACE,0BAAA;EANJ;EAUA;IACE,eAAA;EARF;AACF","sourcesContent":["hr {\r\n  height: 1px;\r\n  background: #004888;\r\n  margin: 20px 0;\r\n  padding: 0;\r\n  border: none;\r\n}\r\n\r\n.surform_style {\r\n  ion-label {\r\n    font-size: large;\r\n  }\r\n\r\n  ion-checkbox~ion-label {\r\n    padding-left: 15px !important;\r\n  }\r\n}\r\n\r\n/* ===== Responsive (≤768px) ===== */\r\n@media (max-width: 768px) {\r\n  ion-segment {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    justify-content: flex-start;\r\n  }\r\n}\r\n\r\n/* ===== Responsive (≤480px) ===== */\r\n@media (max-width: 480px) {\r\n  ion-segment-button {\r\n    ion-label {\r\n      font-size: smaller !important;\r\n    }\r\n  }\r\n\r\n  .surform_style {\r\n    ion-checkbox~ion-label {\r\n      padding-left: 0 !important;\r\n    }\r\n  }\r\n\r\n  .textarea-wrapper {\r\n    font-size: 20px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 76526:
/*!***********************************************************************!*\
  !*** ./src/app/formsmodule/surveyforms/surveyforms-routing.module.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SurveyformsPageRoutingModule: () => (/* binding */ SurveyformsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _surveyforms_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./surveyforms.page */ 85744);




const routes = [{
  path: '',
  component: _surveyforms_page__WEBPACK_IMPORTED_MODULE_3__.SurveyformsPage
}];
let SurveyformsPageRoutingModule = class SurveyformsPageRoutingModule {};
SurveyformsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], SurveyformsPageRoutingModule);


/***/ }),

/***/ 85744:
/*!*************************************************************!*\
  !*** ./src/app/formsmodule/surveyforms/surveyforms.page.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SurveyformsPage: () => (/* binding */ SurveyformsPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _surveyforms_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./surveyforms.page.html?ngResource */ 29436);
/* harmony import */ var _surveyforms_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./surveyforms.page.scss?ngResource */ 44904);
/* harmony import */ var _surveyforms_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_surveyforms_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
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








// import { NativeAudio } from '@awesome-cordova-plugins/native-audio/ngx';




let SurveyformsPage = (class SurveyformsPage {
  constructor(httpClient, alertController, router, activatedRoute, storage,
  // private nativeAudio: NativeAudio,
  appresourceService, globalserviceService, loadingService) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.router = router;
    this.activatedRoute = activatedRoute;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.surveyFormData = new Array();
    this.surveyRadioValList = new Array();
    this.surveyRadioColValList = new Array();
    this.surveyCheckBoxList = new Array();
    this.surveySelectList = new Array();
    this.surveyTwocolCheckBoxList = new Array();
    this.surveySlider = new Array();
    this.surRangeArray = new Array();
    this.surLabelsArray = new Array();
    this.checkTwocolValueArray = new Array();
    this.radioTextboxArray = new Array();
    this.checkTextboxArray = new Array();
    this.loadFlag = false;
    this.textboxval = [];
    this.radiotextboxval = [];
    this.checktextboxval = [];
    this.authradiocol = [];
    this.authradio = [];
    this.textareaval = [];
    this.contphone1 = [];
    this.contphone2 = [];
    this.contphone3 = [];
    this.ssn1 = [];
    this.ssn2 = [];
    this.ssn3 = [];
    this.dob1 = [];
    this.dob2 = [];
    this.dob3 = [];
    this.surveyDetailsArray = new Array();
    this.surveyTextAreaArray = new Array();
    this.surveyPhoneArray = new Array();
    this.surveyDobArray = new Array();
    this.surveyRadioArray = new Array();
    this.surveyRadioColArray = new Array();
    this.surveyCheckArray = new Array();
    this.surveyCheckTwocolArray = new Array();
    this.surveySelectArray = new Array();
    this.surveyCheckColArray = new Array();
    this.surveyValuesArray = new Array();
    this.sliderStepArray = new Array();
    this.multiSliderArray = new Array();
    this.surveytextboxValid = false;
    this.surveytextboxValidate = false;
    this.surveytextareaValid = false;
    this.surveyphoneValid = false;
    this.surveydobValid = false;
    this.surveydobValidate = false;
    this.surveyradioValid = false;
    this.surveyradiocolValid = false;
    this.surveycheckboxValid = false;
    this.surveyselectValid = false;
    this.surveycheckboxtwocolValid = false;
    this.surveycheckboxcolValid = false;
    this.surveytextbox_array = new Array();
    this.surveytextarea_array = new Array();
    this.surveyphone_array = new Array();
    this.surveydob_array = new Array();
    this.surveyradio_array = new Array();
    this.surveyradiocol_array = new Array();
    this.surveycheckbox_array = new Array();
    this.surveyselect_array = new Array();
    this.surveycheckboxcol_array = new Array();
    this.surveycheckboxtwocol_array = new Array();
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      let contentKeyArray = kioskAppPagesNew.surveyform[0].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.surveyform[0].contentValue.split('~');
      let dataText = {};
      for (var i in contentKeyArray) {
        dataText[contentKeyArray[i]] = contentValueArray[i];
      }
      this.surveyPageData = dataText;
      console.log("this.surveyPageData :: ", this.surveyPageData);
      this.storage.get('clientcode').then(clientcode => {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode = clientcode;
      });
    });
  }
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
        if (item.pageName === "Forms - Survey Form") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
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
  ngOnInit() {
    this.radiotextboxval = [];
  }
  moveFocus(nextElement, value, maxlength) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }
  ionViewWillEnter() {
    this.appVersion = this.globalserviceService.appVersion();
    this.startTime();
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientLogoURL;
    this.tokennum = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.checkoutTokenNumber;
    this.activatedRoute.queryParams.subscribe(res => {
      this.screenId = res.screenId;
    });
    this.globalserviceService.getObservable().subscribe(response => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag = response;
    });
    this.loadFlag = false;
    let folderId = 0;
    let surveyId = 0;
    this.loadingService.present();
    let APItoken = this.globalserviceService.createCCSessionId("getSurveyReportForms");
    this.appresourceService.getSurveyReportForms(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, APItoken, folderId, surveyId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getSurveyReportForms :: ", result);
      let response = result['data'];
      if (result.status) {
        this.loadingService.dismiss();
        for (let i in response.documents) {
          let label = response.documents[i];
          for (let j in label.forms) {
            let label1 = label.forms[j];
            let formval = {
              documentid: label.documentId,
              documentname: label.documentName,
              formid: label1.formId,
              formname: label1.formName,
              fields: label1.fields
            };
            this.surveyFormData.push(formval);
          }
        }
        console.log("this.surveyFormData :: ", this.surveyFormData);
        let radiolist;
        let radiocollist;
        let checklist;
        let checkcollist;
        let selectlist;
        for (let i in this.surveyFormData) {
          let value = this.surveyFormData[i];
          for (let j in value.fields) {
            let label = value.fields[j];
            if (label.displayType == "radiobutton") {
              let radiolabel = label.listLabels.split('~');
              let radioval = label.listValues.split('~');
              for (let j = 0; j < radiolabel.length; j++) {
                radiolist = {
                  text: radiolabel[j],
                  value: radioval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid
                };
                this.surveyRadioValList.push(radiolist);
              }
            }
            if (label.displayType == "radiobutton-multicolumn") {
              let radiolabel = label.listLabels.split('~');
              let radioval = label.listValues.split('~');
              for (let j = 0; j < radiolabel.length; j++) {
                radiocollist = {
                  text: radiolabel[j],
                  value: radioval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid,
                  fieldid: label.id
                };
                this.surveyRadioColValList.push(radiocollist);
              }
            }
            if (label.displayType == "checkbox") {
              let checklabel = label.listLabels.split('~');
              let checkval = label.listValues.split('~');
              for (let j = 0; j < checklabel.length; j++) {
                checklist = {
                  text: checklabel[j],
                  value: checkval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid,
                  fieldid: label.id
                };
                this.surveyCheckBoxList.push(checklist);
              }
            }
            if (label.displayType == "checkbox-twocolumn") {
              let checklabel = label.listLabels.split('~');
              let checkval = label.listValues.split('~');
              for (let j = 0; j < checklabel.length; j++) {
                checkcollist = {
                  text: checklabel[j],
                  value: checkval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid,
                  fieldid: label.id
                };
                this.surveyTwocolCheckBoxList.push(checkcollist);
              }
            }
            if (label.displayType == "dropdownbox") {
              let selectlabel = label.listLabels.split('~');
              let selectval = label.listValues.split('~');
              for (let j = 0; j < selectlabel.length; j++) {
                selectlist = {
                  text: selectlabel[j],
                  value: selectval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid
                };
                this.surveySelectList.push(selectlist);
              }
            }
            if (label.displayType == "slider-survey") {
              // this.surveySlider.push(label);
              this.surRangeArray = label.listValues.split('~');
              this.surLabelsArray = label.listLabels.split('~');
              this.sliderStepArray = [];
              this.multiSliderArray = [];
              let favtest;
              if (label.listLabels.length == 0) {
                for (let i = 0; i < this.surRangeArray.length; i++) {
                  favtest = {
                    value: this.surRangeArray[i],
                    legend: ""
                  };
                  this.sliderStepArray.push(favtest);
                }
              } else {
                for (let i = 0; i < this.surLabelsArray.length; i++) {
                  favtest = {
                    value: this.surRangeArray[i],
                    legend: this.surLabelsArray[i]
                  };
                  this.sliderStepArray.push(favtest);
                }
              }
              let selval = {
                data: label,
                formid: value.formid,
                surRangeArray: this.surRangeArray,
                surLabelsArray: this.sliderStepArray
              };
              this.surveySlider.push(selval);
              for (let i in this.surveySlider) {
                let labelval = this.surveySlider[i].data;
                let slider = {
                  min: this.surRangeArray[0],
                  name: labelval.columnKey,
                  id: labelval.id,
                  stepsArray: this.surveySlider[i].surLabelsArray,
                  formid: this.surveySlider[i].formid,
                  docid: value.documentid
                };
                this.multiSliderArray.push(slider);
              }
            }
          }
        }
        this.multiSliderArray.forEach(item => {
          let slideval = {
            answer: item.min,
            questionId: item.id
          };
          this.surveyValuesArray.push(slideval);
        });
        console.log("this.multiSliderArray  favtest: ", this.multiSliderArray);
        console.log("this.surveyRadioValList  favtest: ", this.surveyRadioValList);
        console.log("this.this.surveyRadioColValList :: ", this.surveyRadioColValList);
        // console.log("this.this.surveyCheckBoxList :: ", this.surveyCheckBoxList);
        this.loadFlag = true;
      } else {
        this.loadingService.dismiss();
        if (response.message == "Invalid token") {
          this.globalserviceService.tokenErrorAlert();
        } else {
          this.globalserviceService.errorAlert(response.message);
        }
      }
    }, error => {
      this.loadingService.dismiss();
      console.log(error);
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.errorMessage);
      }
    });
  }
  surveyBack() {
    this.router.navigate(['/apphome']);
  }
  segmentChanged(event, sliderid) {
    let val = event.detail.value;
    let favtest = {
      answer: val,
      questionId: sliderid
    };
    if (this.surveyValuesArray.length > 0) {
      for (let i = 0; i < this.surveyValuesArray.length; i++) {
        if (this.surveyValuesArray[i].questionId == sliderid) {
          this.surveyValuesArray.splice(i, 1);
        }
      }
      this.surveyValuesArray.push(favtest);
    } else {
      this.surveyValuesArray.push(favtest);
    }
  }
  surveyDetailsBlur(val, fieldid) {
    if (val == undefined || val == null) {
      if (this.surveyDetailsArray.length > 0) {
        for (let i = 0; i < this.surveyDetailsArray.length; i++) {
          if (this.surveyDetailsArray[i].id == fieldid) {
            this.surveyDetailsArray.splice(i, 1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid
      };
      if (this.surveyDetailsArray.length > 0) {
        for (let i = 0; i < this.surveyDetailsArray.length; i++) {
          if (this.surveyDetailsArray[i].id == fieldid) {
            this.surveyDetailsArray.splice(i, 1);
          }
        }
        this.surveyDetailsArray.push(favtest);
      } else {
        this.surveyDetailsArray.push(favtest);
      }
    }
    if (this.surveyDetailsArray.length > 0) {
      for (let i = 0; i < this.surveyDetailsArray.length; i++) {
        let labelval = this.surveyDetailsArray[i];
        if (this.surveyRadioColArray.length > 0) {
          this.surveyRadioColArray.forEach(item => {
            if (item.id == labelval.id) {
              this.surveyRadioColArray.find(function (v) {
                return v.id == labelval.id;
              }).value = labelval.value;
              this.surveyDetailsArray.splice(i, 1);
            }
          });
        }
        if (this.surveyCheckArray.length > 0) {
          this.surveyCheckArray.forEach(checkitem => {
            if (checkitem.id == labelval.id) {
              this.surveyCheckArray.find(function (v) {
                if (v.oldvalue.indexOf('%TEXTBOX%') !== -1) {
                  // contains other
                  return v.id == labelval.id;
                }
              }).value = labelval.value;
              this.surveyDetailsArray.splice(i, 1);
            }
          });
        }
      }
    }
  }
  surveyTextAreaBlur(val, fieldid) {
    if (val == undefined || val == null) {
      if (this.surveyTextAreaArray.length > 0) {
        for (let i = 0; i < this.surveyTextAreaArray.length; i++) {
          if (this.surveyTextAreaArray[i].id == fieldid) {
            this.surveyTextAreaArray.splice(i, 1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid
      };
      if (this.surveyTextAreaArray.length > 0) {
        for (let i = 0; i < this.surveyTextAreaArray.length; i++) {
          if (this.surveyTextAreaArray[i].id == fieldid) {
            this.surveyTextAreaArray.splice(i, 1);
          }
        }
        this.surveyTextAreaArray.push(favtest);
      } else {
        this.surveyTextAreaArray.push(favtest);
      }
    }
  }
  surveyContactPhoneBlur(phone1, phone2, phone3, fieldid) {
    if (phone1 == undefined || phone1 == null || phone2 == undefined || phone2 == null || phone3 == undefined || phone3 == null) {
      if (this.surveyPhoneArray.length > 0) {
        for (let i = 0; i < this.surveyPhoneArray.length; i++) {
          if (this.surveyPhoneArray[i].id == fieldid) {
            this.surveyPhoneArray.splice(i, 1);
          }
        }
      }
    } else {
      let phonetest;
      if (phone1 == "" || phone2 == "" || phone3 == "") {
        phonetest = {
          value: "",
          id: fieldid
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid
        };
      }
      if (this.surveyPhoneArray.length > 0) {
        for (let i = 0; i < this.surveyPhoneArray.length; i++) {
          if (this.surveyPhoneArray[i].id == fieldid) {
            this.surveyPhoneArray.splice(i, 1);
          }
        }
        this.surveyPhoneArray.push(phonetest);
      } else {
        this.surveyPhoneArray.push(phonetest);
      }
    }
    console.log("this.surveyPhoneArray :: ", this.surveyPhoneArray);
  }
  surveyDobBlur(dob1, dob2, dob3, fieldid) {
    if (dob1 == undefined || dob1 == null || dob2 == undefined || dob2 == null || dob3 == undefined || dob3 == null) {
      if (this.surveyDobArray.length > 0) {
        for (let i = 0; i < this.surveyDobArray.length; i++) {
          if (this.surveyDobArray[i].id == fieldid) {
            this.surveyDobArray.splice(i, 1);
          }
        }
      }
    } else {
      let phonetest;
      if (dob1 == "" || dob2 == "" || dob3 == "") {
        phonetest = {
          value: "",
          id: fieldid
        };
      } else {
        phonetest = {
          value: dob1 + '/' + dob2 + '/' + dob3,
          id: fieldid
        };
      }
      if (this.surveyDobArray.length > 0) {
        for (let i = 0; i < this.surveyDobArray.length; i++) {
          if (this.surveyDobArray[i].id == fieldid) {
            this.surveyDobArray.splice(i, 1);
          }
        }
        this.surveyDobArray.push(phonetest);
      } else {
        this.surveyDobArray.push(phonetest);
      }
    }
  }
  surveyRadioButtonChanged(event, fieldid, value) {
    console.log("surveyRadioButtonChanged :: ", event);
    console.log("surveyRadioButtonChanged value :: ", value);
    let val = event.detail.value;
    let radiotest = {
      value: value,
      id: fieldid
    };
    if (this.surveyRadioArray.length > 0) {
      for (let i = 0; i < this.surveyRadioArray.length; i++) {
        if (this.surveyRadioArray[i].id == fieldid) {
          this.surveyRadioArray.splice(i, 1);
        }
      }
      this.surveyRadioArray.push(radiotest);
    } else {
      this.surveyRadioArray.push(radiotest);
    }
    console.log("radioButtonChanged surveyRadioArray :: ", this.surveyRadioArray);
  }
  surveyRadioColButtonChanged(event, fieldid, value, text) {
    let val;
    let string = value;
    let substring = " %TEXTBOX%";
    if (string.indexOf(substring) !== -1) {
      // Contains %TEXTBOX%
      let splitArray = string.split(' %TEXTBOX%');
      val = splitArray[0];
      let boolval = false;
      let selval = {
        id: fieldid,
        flag: true,
        val: val,
        oldvalue: text
      };
      if (this.radioTextboxArray.length > 0) {
        for (let i = 0; i < this.radioTextboxArray.length; i++) {
          if (this.radioTextboxArray[i].id == fieldid) {
            this.radioTextboxArray.splice(i, 1);
          }
        }
      }
      this.radioTextboxArray.push(selval);
      let radiotest = {
        value: val,
        id: fieldid
      };
      let boolval2 = false;
      if (this.surveyRadioColArray.length > 0) {
        for (let i = 0; i < this.surveyRadioColArray.length; i++) {
          if (this.surveyRadioColArray[i].id == fieldid) {
            if (this.surveyRadioColArray[i].value.indexOf(' : ') !== -1) {
              // contains other
              boolval2 = true;
            } else {
              this.surveyRadioColArray.splice(i, 1);
              boolval2 = false;
            }
          }
        }
        if (boolval2 == false) {
          this.surveyRadioColArray.push(radiotest);
        }
      } else {
        this.surveyRadioColArray.push(radiotest);
      }
    } else {
      let radioselval;
      Object.keys(this.surveyRadioColValList).forEach(key => {
        if (this.surveyRadioColValList[key].fieldid == fieldid) {
          radioselval = this.surveyRadioColValList[key].text;
          if (this.radioTextboxArray.length > 0) {
            for (let i = 0; i < this.radioTextboxArray.length; i++) {
              if (this.radioTextboxArray[i].id == fieldid) {
                // console.log("radioselval :: ", radioselval);
                // console.log("this.radioTextboxArray :: ", this.radioTextboxArray[i].oldvalue);
                if (this.radioTextboxArray[i].oldvalue === radioselval) {
                  this.radiotextboxval[key] = [];
                }
              }
            }
          }
        }
      });
      let radiotest = {
        value: value,
        id: fieldid
      };
      if (this.surveyRadioColArray.length > 0) {
        for (let i = 0; i < this.surveyRadioColArray.length; i++) {
          if (this.surveyRadioColArray[i].id == fieldid) {
            this.surveyRadioColArray.splice(i, 1);
          }
        }
        this.surveyRadioColArray.push(radiotest);
      } else {
        this.surveyRadioColArray.push(radiotest);
      }
      if (this.radioTextboxArray.length > 0) {
        for (let i = 0; i < this.radioTextboxArray.length; i++) {
          if (this.radioTextboxArray[i].id == fieldid) {
            this.radioTextboxArray.splice(i, 1);
          }
        }
      }
      if (this.surveyDetailsArray.length > 0) {
        for (let i = 0; i < this.surveyDetailsArray.length; i++) {
          if (this.surveyDetailsArray[i].id == fieldid) {
            this.surveyDetailsArray.splice(i, 1);
          }
        }
      }
    }
    console.log("radioButtonChanged this.radioTextboxArray ::", this.radioTextboxArray);
    console.log("radioButtonChanged this.surveyRadioColArray ::", this.surveyRadioColArray);
    console.log("radioButtonChanged this.surveyDetailsArray ::", this.surveyDetailsArray);
  }
  surveyCheckboxChanged(event, fieldid, value) {
    let bool = event.detail.checked;
    let val;
    let string = value;
    let substring = " %TEXTBOX%";
    if (string.indexOf(substring) !== -1) {
      // Contains %TEXTBOX%
      if (bool) {
        let splitArray = string.split(' %TEXTBOX%');
        val = splitArray[0];
        let selval = {
          id: fieldid,
          flag: true,
          val: val,
          oldvalue: value
        };
        if (this.checkTextboxArray.length > 0) {
          for (let i = 0; i < this.checkTextboxArray.length; i++) {
            if (this.checkTextboxArray[i].id == fieldid) {
              this.checkTextboxArray.splice(i, 1);
            }
          }
        }
        this.checkTextboxArray.push(selval);
        let radiotest = {
          boolval: bool,
          value: val,
          id: fieldid,
          oldvalue: value
        };
        if (this.surveyCheckArray.length > 0) {
          for (let i = 0; i < this.surveyCheckArray.length; i++) {
            if (this.surveyCheckArray[i].id == fieldid && this.surveyCheckArray[i].oldvalue == value) {
              this.surveyCheckArray.splice(i, 1);
            }
          }
          this.surveyCheckArray.push(radiotest);
        } else {
          this.surveyCheckArray.push(radiotest);
        }
      } else {
        let radioselval;
        Object.keys(this.surveyCheckBoxList).forEach(key => {
          if (this.surveyCheckBoxList[key].fieldid == fieldid) {
            radioselval = this.surveyCheckBoxList[key].value;
            if (this.checkTextboxArray.length > 0) {
              for (let i = 0; i < this.checkTextboxArray.length; i++) {
                if (this.checkTextboxArray[i].id == fieldid) {
                  // console.log("radioselval :: ", radioselval);
                  // console.log("this.checkTextboxArray :: ", this.checkTextboxArray[i].oldvalue);
                  if (this.checkTextboxArray[i].oldvalue === radioselval) {
                    this.checktextboxval[key] = [];
                  }
                }
              }
            }
          }
        });
        if (this.checkTextboxArray.length > 0) {
          for (let i = 0; i < this.checkTextboxArray.length; i++) {
            if (this.checkTextboxArray[i].id == fieldid) {
              this.checkTextboxArray.splice(i, 1);
            }
          }
        }
        if (this.surveyCheckArray.length > 0) {
          for (let i = 0; i < this.surveyCheckArray.length; i++) {
            if (this.surveyCheckArray[i].id == fieldid && this.surveyCheckArray[i].oldvalue == value) {
              this.surveyCheckArray.splice(i, 1);
            }
          }
        }
      }
    } else {
      let checktest = {
        boolval: bool,
        value: value,
        id: fieldid,
        oldvalue: value
      };
      console.log("checktest :: ", checktest);
      let boolval = false;
      if (this.surveyCheckArray.length > 0) {
        for (let i = 0; i < this.surveyCheckArray.length; i++) {
          if (this.surveyCheckArray[i].id == fieldid) {
            if (this.surveyCheckArray[i].value == value && (bool == false || bool == undefined)) {
              this.surveyCheckArray.splice(i, 1);
              boolval = true;
            } else if (this.surveyCheckArray[i].value == "") {
              this.surveyCheckArray.splice(i, 1);
              boolval = false;
            }
          }
        }
        if (boolval == false) {
          this.surveyCheckArray.push(checktest);
        }
      } else {
        this.surveyCheckArray.push(checktest);
      }
      // if (this.checkTextboxArray.length > 0) {
      //  for (let i=0; i<this.checkTextboxArray.length; i++) {
      //    if (this.checkTextboxArray[i].id == fieldid) {
      //      this.checkTextboxArray.splice(i,1);
      //    }
      //  }
      // }
      // if (this.surveyDetailsArray.length > 0) {
      //  for (let i=0; i<this.surveyDetailsArray.length; i++) {
      //    if (this.surveyDetailsArray[i].id == fieldid) {
      //      this.surveyDetailsArray.splice(i,1);
      //    }
      //  }
      // }
    }
    console.log("checkboxChanged surveyCheckArray :: ", this.surveyCheckArray);
    console.log("checkboxChanged checkTextboxArray :: ", this.checkTextboxArray);
    console.log("checkboxChanged surveyDetailsArray :: ", this.surveyDetailsArray);
  }
  surveyCheckTwoColChanged(event, fieldid) {
    let bool = event.detail.checked;
    let val = event.detail.value;
    let checktest = {
      boolval: bool,
      value: val,
      id: fieldid
    };
    let boolval = false;
    if (this.surveyCheckTwocolArray.length > 0) {
      for (let i = 0; i < this.surveyCheckTwocolArray.length; i++) {
        if (this.surveyCheckTwocolArray[i].id == fieldid) {
          if (this.surveyCheckTwocolArray[i].value == val && (bool == false || bool == undefined)) {
            this.surveyCheckTwocolArray.splice(i, 1);
            boolval = true;
          } else if (this.surveyCheckTwocolArray[i].value == "") {
            this.surveyCheckTwocolArray.splice(i, 1);
            boolval = false;
          }
        }
      }
      if (boolval == false) {
        this.surveyCheckTwocolArray.push(checktest);
      }
    } else {
      this.surveyCheckTwocolArray.push(checktest);
    }
    console.log("checkTwoColChanged surveyCheckTwocolArray :: ", this.surveyCheckTwocolArray);
  }
  surveySelectChanged(event, fieldid) {
    let val = event.detail.value;
    let seltest = {
      value: val,
      id: fieldid
    };
    if (this.surveySelectArray.length > 0) {
      for (let i = 0; i < this.surveySelectArray.length; i++) {
        if (this.surveySelectArray[i].id == fieldid) {
          this.surveySelectArray.splice(i, 1);
        }
      }
      this.surveySelectArray.push(seltest);
    } else {
      this.surveySelectArray.push(seltest);
    }
    console.log("selectChanged surveySelectArray :: ", this.surveySelectArray);
  }
  surveySubmitClicked() {
    let finalparams = "";
    let textboxValid = false;
    let textareaValid = false;
    let phoneValid = false;
    let dobValid = false;
    let radioValid = false;
    let radiocolValid = false;
    let selectValid = false;
    let checkValid = false;
    let checkcolValid = false;
    let checktwocolValid = false;
    this.surveytextboxValid = false;
    this.surveytextboxValidate = false;
    this.surveytextareaValid = false;
    this.surveyphoneValid = false;
    this.surveydobValid = false;
    this.surveydobValidate = false;
    this.surveyradioValid = false;
    this.surveycheckboxValid = false;
    this.surveyselectValid = false;
    this.surveycheckboxtwocolValid = false;
    this.surveycheckboxcolValid = false;
    this.surveyradiocolValid = false;
    this.surveytextbox_array = [];
    this.surveytextarea_array = [];
    this.surveyphone_array = [];
    this.surveydob_array = [];
    this.surveyradio_array = [];
    this.surveyradiocol_array = [];
    this.surveycheckbox_array = [];
    this.surveyselect_array = [];
    this.surveycheckboxcol_array = [];
    this.surveycheckboxtwocol_array = [];
    let selval;
    for (let i in this.surveyFormData) {
      let item = this.surveyFormData[i];
      for (let i in item.fields) {
        let label = item.fields[i];
        if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.validateRequired == "Y") {
          textboxValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.id,
            fieldval: ""
          };
          this.surveytextbox_array.push(selval);
        }
        if ((label.displayType == "textbox-3-3-4" || label.displayType == "textbox-3-2-4") && label.validateRequired == "Y") {
          phoneValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.id,
            fieldval: ""
          };
          this.surveyphone_array.push(selval);
        }
        if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y") {
          dobValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.id,
            fieldval: ""
          };
          this.surveydob_array.push(selval);
        }
        if (label.displayType == "textarea" && label.required == "Y") {
          textareaValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            fieldval: ""
          };
          this.surveytextarea_array.push(selval);
        }
        if (label.displayType == "radiobutton" && label.required == "Y") {
          radioValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            fieldval: ""
          };
          this.surveyradio_array.push(selval);
        }
        if (label.displayType == "radiobutton-multicolumn" && label.required == "Y") {
          radiocolValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            fieldval: ""
          };
          this.surveyradiocol_array.push(selval);
        }
        if (label.displayType == "checkbox" && label.required == "Y") {
          checkValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            fieldval: ""
          };
          this.surveycheckbox_array.push(selval);
        }
        if (label.displayType == "dropdownbox" && label.required == "Y") {
          selectValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            fieldval: ""
          };
          this.surveyselect_array.push(selval);
        }
        if (label.displayType == "checkbox-onecolumn" && label.required == "Y") {
          checkcolValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            id: label.id,
            fieldval: ""
          };
          this.surveycheckboxcol_array.push(selval);
        }
        if (label.displayType == "checkbox-twocolumn" && label.required == "Y") {
          checktwocolValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            fieldval: ""
          };
          this.surveycheckboxtwocol_array.push(selval);
        }
      }
      ;
    }
    ;
    console.log("surveytextbox_array :: ", this.surveytextbox_array);
    console.log("surveytextarea_array :: ", this.surveytextarea_array);
    console.log("surveyphone_array :: ", this.surveyphone_array);
    console.log("surveydob_array :: ", this.surveydob_array);
    console.log("surveyradio_array :: ", this.surveyradio_array);
    console.log("surveyradiocol_array :: ", this.surveyradiocol_array);
    console.log("surveyselect_array :: ", this.surveyselect_array);
    console.log("surveycheckbox_array :: ", this.surveycheckbox_array);
    console.log("surveycheckboxcol_array :: ", this.surveycheckboxcol_array);
    console.log("surveyCheckColArray :: ", this.surveyCheckColArray);
    console.log("surveycheckboxtwocol_array :: ", this.surveycheckboxtwocol_array);
    if (this.surveyDetailsArray.length > 0) {
      for (let w in this.surveyDetailsArray) {
        let labelval = this.surveyDetailsArray[w];
        for (let i = 0; i < this.surveytextbox_array.length; i++) {
          if (this.surveytextbox_array[i].id == labelval.id) {
            this.surveytextbox_array.find(function (v) {
              return v.id == labelval.id;
            }).fieldval = labelval.value;
            if (!this.surveytextbox_array[i].fieldval && this.surveytextbox_array[i].required == "N") {
              this.surveytextbox_array.splice(i, 1);
            } else if (this.surveytextbox_array[i].fieldval) {
              let regexResult = this.globalserviceService.regexValidation(this.surveytextbox_array[i].validationrules, labelval.value);
              if (regexResult) {
                this.surveytextbox_array.splice(i, 1);
              }
            }
          } else {
            this.surveytextbox_array.splice(i, 1);
          }
        }
      }
      ;
    } else {
      this.surveytextbox_array = [];
    }
    if (textareaValid && this.surveyTextAreaArray.length == 0) {
      this.surveytextareaValid = true;
    } else if (this.surveyTextAreaArray.length > 0) {
      for (let w in this.surveyTextAreaArray) {
        let label1 = this.surveyTextAreaArray[w];
        for (let i = 0; i < this.surveytextarea_array.length; i++) {
          if (label1.id == this.surveytextarea_array[i].id && label1.value !== "") {
            this.surveytextarea_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.surveytextarea_array[i].fieldval == "") {
              this.surveytextareaValid = true;
            } else {
              this.surveytextarea_array.splice(i, 1);
              if (this.surveytextarea_array.length == 0) {
                this.surveytextareaValid = false;
              } else {
                this.surveytextareaValid = true;
              }
            }
          } else {
            this.surveytextareaValid = true;
          }
        }
      }
      ;
    }
    if (phoneValid && this.surveyPhoneArray.length == 0) {
      this.surveyphoneValid = true;
    } else if (this.surveyPhoneArray.length > 0) {
      for (let w in this.surveyPhoneArray) {
        let label1 = this.surveyPhoneArray[w];
        for (let i = 0; i < this.surveyphone_array.length; i++) {
          if (label1.id == this.surveyphone_array[i].id && label1.value !== "") {
            this.surveyphone_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.surveyphone_array[i].fieldval == "") {
              this.surveyphoneValid = true;
            } else {
              if (this.surveyphone_array[i].fieldval) {
                let regexResult = this.globalserviceService.regexValidation(this.surveyphone_array[i].validationrules, label1.value);
                if (regexResult) {
                  this.surveyphone_array.splice(i, 1);
                  if (this.surveyphone_array.length == 0) {
                    this.surveyphoneValid = false;
                  } else {
                    this.surveyphoneValid = true;
                  }
                } else {
                  this.surveyphoneValid = true;
                }
              }
              // this.surveyphone_array.splice(i,1);
              // if (this.surveyphone_array.length == 0) {
              //   this.surveyphoneValid = false;
              // } else {
              //   this.surveyphoneValid = true;
              // }
            }
          } else {
            this.surveyphoneValid = true;
          }
        }
      }
      ;
    }
    if (dobValid && this.surveyDobArray.length == 0) {
      this.surveydobValid = true;
    } else if (this.surveyDobArray.length > 0) {
      for (let w in this.surveyDobArray) {
        let labelval = this.surveyDobArray[w];
        for (let i = 0; i < this.surveydob_array.length; i++) {
          if (this.surveydob_array[i].validateRequired == "Y") {
            if (this.surveydob_array[i].id == labelval.id) {
              this.surveydob_array.find(function (v) {
                return v.id == labelval.id;
              }).fieldval = labelval.value;
              if (this.surveydob_array[i].fieldval == "") {
                this.surveydobValid = true;
              } else {
                this.surveydobValid = true;
                var validflag = false;
                validflag = this.globalserviceService.dateValidations(this.surveydob_array[i].validationrules, this.surveydob_array[i].fieldval);
                console.log("survey date validflag :: ", validflag);
                if (validflag) {
                  this.surveydob_array.splice(i, 1);
                }
                // if (validflag == false) {
                //   this.surveydobValidate = true;
                //   this.surveydobValid = false;
                // } 
                // else {
                //   this.surveydobValidate = false;
                //   this.surveydob_array.splice(i,1);
                //   if (this.surveydob_array.length == 0) {
                //     this.surveydobValid = false;
                //   } else {
                //     this.surveydobValid = true;
                //   }
                // }
              }
            }
          } else {
            this.surveydobValid = true;
            this.surveydobValidate = false;
            this.surveydob_array.splice(i, 1);
          }
        }
      }
      ;
    }
    if (radioValid && this.surveyRadioArray.length == 0) {
      this.surveyradioValid = true;
    } else if (this.surveyRadioArray.length > 0) {
      for (let w in this.surveyRadioArray) {
        let label1 = this.surveyRadioArray[w];
        for (let i = 0; i < this.surveyradio_array.length; i++) {
          if (label1.id == this.surveyradio_array[i].id && label1.value !== "") {
            this.surveyradio_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.surveyradio_array[i].fieldval == "") {
              this.surveyradioValid = true;
            } else {
              this.surveyradio_array.splice(i, 1);
              if (this.surveyradio_array.length == 0) {
                this.surveyradioValid = false;
              } else {
                this.surveyradioValid = true;
              }
            }
          } else {
            this.surveyradioValid = true;
          }
        }
      }
      ;
    }
    if (radiocolValid && this.surveyRadioColArray.length == 0) {
      this.surveyradiocolValid = true;
    } else if (this.surveyRadioColArray.length > 0) {
      for (let w in this.surveyRadioColArray) {
        let label1 = this.surveyRadioColArray[w];
        for (let i = 0; i < this.surveyradiocol_array.length; i++) {
          if (label1.id == this.surveyradiocol_array[i].id && label1.value !== "") {
            this.surveyradiocol_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.surveyradiocol_array[i].fieldval == "") {
              this.surveyradiocolValid = true;
            } else {
              this.surveyradiocol_array.splice(i, 1);
              if (this.surveyradiocol_array.length == 0) {
                this.surveyradiocolValid = false;
              } else {
                this.surveyradiocolValid = true;
              }
            }
          } else {
            this.surveyradiocolValid = true;
          }
        }
      }
      ;
    }
    if (checkValid && this.surveyCheckArray.length == 0) {
      this.surveycheckboxValid = true;
    } else if (this.surveyCheckArray.length > 0) {
      for (let w in this.surveyCheckArray) {
        let label1 = this.surveyCheckArray[w];
        for (let i = 0; i < this.surveycheckbox_array.length; i++) {
          if (label1.id == this.surveycheckbox_array[i].id && label1.value !== "") {
            this.surveycheckbox_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.surveycheckbox_array[i].fieldval == "") {
              this.surveycheckboxValid = true;
            } else {
              this.surveycheckbox_array.splice(i, 1);
              if (this.surveycheckbox_array.length == 0) {
                this.surveycheckboxValid = false;
              } else {
                this.surveycheckboxValid = true;
              }
            }
          } else {
            this.surveycheckboxValid = true;
          }
        }
      }
      ;
    }
    if (selectValid && this.surveySelectArray.length == 0) {
      this.surveyselectValid = true;
    } else if (this.surveySelectArray.length > 0) {
      for (let w in this.surveySelectArray) {
        let label1 = this.surveySelectArray[w];
        console.log("label1 :: ", label1);
        for (let i = 0; i < this.surveyselect_array.length; i++) {
          if (label1.id == this.surveyselect_array[i].id && label1.value !== "") {
            this.surveyselect_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.surveyselect_array[i].fieldval == "") {
              this.surveyselectValid = true;
            } else {
              this.surveyselect_array.splice(i, 1);
              if (this.surveyselect_array.length == 0) {
                this.surveyselectValid = false;
              } else {
                this.surveyselectValid = true;
              }
            }
          } else {
            this.surveyselectValid = true;
          }
        }
      }
      ;
    }
    if (checkcolValid && this.surveyCheckColArray.length == 0) {
      this.surveycheckboxcolValid = true;
    } else if (this.surveyCheckColArray.length > 0) {
      if (this.surveyCheckColArray[0].boolval == true) {
        this.surveycheckboxcolValid = false;
        this.surveycheckboxcol_array.splice(0, 1);
      } else {
        this.surveycheckboxcolValid = true;
      }
    }
    if (checktwocolValid && this.surveyCheckTwocolArray.length == 0) {
      this.surveycheckboxtwocolValid = true;
    } else if (this.surveyCheckTwocolArray.length > 0) {
      for (let w in this.surveyCheckTwocolArray) {
        let label1 = this.surveyCheckTwocolArray[w];
        for (let i = 0; i < this.surveycheckboxtwocol_array.length; i++) {
          if (label1.id == this.surveycheckboxtwocol_array[i].id && label1.value !== "") {
            this.surveycheckboxtwocol_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.surveycheckboxtwocol_array[i].fieldval == "") {
              this.surveycheckboxtwocolValid = true;
            } else {
              this.surveycheckboxtwocol_array.splice(i, 1);
              if (this.surveycheckboxtwocol_array.length == 0) {
                this.surveycheckboxtwocolValid = false;
              } else {
                this.surveycheckboxtwocolValid = true;
              }
            }
          } else {
            this.surveycheckboxtwocolValid = true;
          }
        }
      }
      ;
    }
    // console.log("inside surveytextbox_array :: ", this.surveytextbox_array.length);
    // console.log("inside surveytextarea_array :: ", this.surveytextarea_array.length);
    // console.log("inside surveyphone_array :: ", this.surveyphone_array.length);
    // console.log("inside surveydob_array :: ", this.surveydob_array.length);
    // console.log("inside surveyradio_array :: ", this.surveyradio_array.length);
    // console.log("inside surveyradiocol_array :: ", this.surveyradiocol_array.length);
    // console.log("inside surveycheckbox_array :: ", this.surveycheckbox_array.length);
    // console.log("inside surveyselect_array :: ", this.surveyselect_array.length);
    // console.log("inside surveycheckboxcol_array :: ", this.surveycheckboxcol_array.length);
    // console.log("inside surveycheckboxtwocol_array :: ", this.surveycheckboxtwocol_array.length);
    // console.log("surveyDetailsArray :: ", this.surveyDetailsArray);
    // console.log("surveyPhoneArray :: ", this.surveyPhoneArray);
    // console.log("surveyRadioArray :: ", this.surveyRadioArray);
    // console.log("surveyRadioColArray :: ", this.surveyRadioColArray);
    // console.log("surveyradio_array :: ", this.surveyradio_array);
    // console.log("surveyradiocol_array :: ", this.surveyradiocol_array);
    // console.log("surveyCheckArray :: ", this.surveyCheckArray);
    // console.log("surveySelectArray :: ", this.surveySelectArray);
    // console.log("surveyTextAreaArray :: ", this.surveyTextAreaArray);
    // console.log("surveyCheckColArray :: ", this.surveyCheckColArray);
    // console.log("surveyDobArray :: ", this.surveyDobArray);
    // console.log("surveyCheckTwocolArray :: ", this.surveyCheckTwocolArray);
    // console.log("surveyValuesArray :: ", this.surveyValuesArray);
    if (this.surveytextbox_array.length == 0 && this.surveytextarea_array.length == 0 && this.surveyphone_array.length == 0 && this.surveydob_array.length == 0 && this.surveyradio_array.length == 0 && this.surveyradiocol_array.length == 0 && this.surveycheckbox_array.length == 0 && this.surveyselect_array.length == 0 && this.surveycheckboxcol_array.length == 0 && this.surveycheckboxtwocol_array.length == 0) {
      for (let j in this.surveyDetailsArray) {
        let label = this.surveyDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.surveyPhoneArray) {
        let label = this.surveyPhoneArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.surveyRadioArray) {
        let label = this.surveyRadioArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.surveyRadioColArray) {
        let label = this.surveyRadioColArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.surveyTextAreaArray) {
        let label = this.surveyTextAreaArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.surveySelectArray) {
        let label = this.surveySelectArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.surveyCheckColArray) {
        let label = this.surveyCheckColArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.surveyDobArray) {
        let label = this.surveyDobArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      let checkvalue;
      let checkid;
      checkvalue = "";
      checkid = "";
      for (let i in this.surveyCheckArray) {
        let label = this.surveyCheckArray[i];
        checkvalue = checkvalue + '~' + label.value;
        checkid = label.id;
        if (checkvalue.charAt(0) == '~') {
          checkvalue = checkvalue.substr(1);
        }
        finalparams = finalparams + "|" + checkid + "~" + checkvalue;
      }
      ;
      // ****************************************************************************
      let checktwocolvalue;
      let checktwocolid;
      checktwocolvalue = "";
      checktwocolid = "";
      let duplicateArray = new Array();
      let finalTwoColArray = new Array();
      duplicateArray = this.surveyCheckTwocolArray.filter((obj, pos, arr) => {
        return arr.map(mapObj => mapObj.id).indexOf(obj.id) == pos;
      });
      duplicateArray.forEach(item => {
        var targetID = [item.id];
        let result = this.surveyCheckTwocolArray.filter(e => {
          return targetID.includes(e.id);
        }).map(person => ({
          id: person.id,
          value: person.value
        }));
        finalTwoColArray.push(result);
      });
      finalTwoColArray.forEach(item => {
        checktwocolvalue = "";
        checktwocolid = "";
        for (let j = 0; j < item.length; j++) {
          let label = item[j];
          checktwocolvalue = checktwocolvalue + '~' + label.value;
          checktwocolid = label.id;
          if (checktwocolvalue.charAt(0) == '~') {
            checktwocolvalue = checktwocolvalue.substr(1);
          }
        }
        finalparams = finalparams + "|" + checktwocolid + "~" + checktwocolvalue;
      });
      let countval = 0;
      for (let i in this.surveyValuesArray) {
        let labelval = this.surveyValuesArray[i];
        if (labelval.answer == 1) {
          countval = countval + 1;
        }
      }
      ;
      if (this.surveyValuesArray.length && countval == this.surveyValuesArray.length) {
        finalparams = finalparams.substring(1);
        console.log("if finalparams :: ", finalparams);
        this.segmentAlert(finalparams);
      } else {
        for (let i in this.surveyValuesArray) {
          let label = this.surveyValuesArray[i];
          finalparams = finalparams + "|" + label.questionId + "~" + label.answer;
        }
        ;
        finalparams = finalparams.substring(1);
        console.log("else survey form finalparams 1:: ", finalparams);
        this.surveySubmitCode(finalparams);
      }
    }
  }
  segmentAlert(finalparams) {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this.alertController.create({
        message: 'Are you sure you want to leave your answer -' + _this.sliderStepArray[0].legend + ' for all your survey questions?',
        cssClass: 'alertcss',
        buttons: [{
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'alertButton',
          handler: () => {
            console.log('Cancel clicked');
          }
        }, {
          text: 'Ok',
          cssClass: 'alertButton',
          handler: () => {
            for (let i in _this.surveyValuesArray) {
              let label = _this.surveyValuesArray[i];
              finalparams[label.questionId] = label.answer;
            }
            ;
            console.log("survey form finalparams:: ", finalparams);
            _this.surveySubmitCode(finalparams);
          }
        }]
      });
      yield alert.present();
    })();
  }
  surveySubmitCode(inputdata) {
    this.loadingService.present();
    let customerId;
    let scheduleId;
    if (this.screenId == 1) {
      // From Survey Login
      scheduleId = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId;
      customerId = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.customerId;
    } else {
      // From Home Page
      scheduleId = "";
      customerId = "";
    }
    let form = {
      clientCode: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode,
      scheduleId: scheduleId,
      customerId: customerId,
      inputParamValues: inputdata,
      device: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device,
      langCode: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode,
      transId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId
    };
    let APItoken = this.globalserviceService.createCCSessionId("updateCustomerSurveyReport");
    this.appresourceService.updateCustomerSurveyReport(form, APItoken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("updateCustomerSurveyReport :: ", response);
      if (response.status) {
        this.loadingService.dismiss();
        this.storage.get('kioskMobilePageStates').then(pageValue => {
          let pageId = 0;
          pageValue.forEach(item => {
            if (item.pageName === "Forms - Survey Form Submission") {
              pageId = item.id;
            }
          });
          this.globalserviceService.updateTransaction(pageId);
        });
        this.alertPopup(response.errorMessage);
        // setTimeout(() => {
        //  this.alertController.dismiss();
        //  this.router.navigate(['/apphome']);
        // }, 30000);
      } else {
        this.loadingService.dismiss();
        this.globalserviceService.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.errorMessage);
      }
    });
  }
  surveyCancelClicked() {
    this.router.navigate(['/apphome']);
  }
  stopCallHelpClicked() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
    this.appresourceService.stopCallHelp(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.userName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("stopCallHelp :: ", result);
      let response = result['data'];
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
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag = false;
        this.callHelpFlag = false;
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.canBeep = 'Y';
      } else {
        this.loadingService.dismiss();
        if (response.message == "Invalid token") {
          this.globalserviceService.tokenErrorAlert();
        } else {
          this.globalserviceService.errorAlert(response.message);
        }
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.errorMessage);
      }
    });
  }
  alertPopup(message) {
    var _this2 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this2.alertController.create({
        header: 'Alert',
        subHeader: '',
        message: message,
        cssClass: 'alertcss',
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {
            _this2.router.navigate(['/apphome']);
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
    type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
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
SurveyformsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-surveyforms',
  template: _surveyforms_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_surveyforms_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], SurveyformsPage);


/***/ })

}]);
//# sourceMappingURL=src_app_formsmodule_surveyforms_surveyforms_module_ts.js.map