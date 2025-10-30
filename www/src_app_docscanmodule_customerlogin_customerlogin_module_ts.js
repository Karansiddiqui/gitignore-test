(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_docscanmodule_customerlogin_customerlogin_module_ts"],{

/***/ 43018:
/*!*****************************************************************************!*\
  !*** ./src/app/docscanmodule/customerlogin/customerlogin-routing.module.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomerloginPageRoutingModule: () => (/* binding */ CustomerloginPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _customerlogin_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./customerlogin.page */ 73532);




const routes = [{
  path: '',
  component: _customerlogin_page__WEBPACK_IMPORTED_MODULE_3__.CustomerloginPage
}];
let CustomerloginPageRoutingModule = class CustomerloginPageRoutingModule {};
CustomerloginPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], CustomerloginPageRoutingModule);


/***/ }),

/***/ 73532:
/*!*******************************************************************!*\
  !*** ./src/app/docscanmodule/customerlogin/customerlogin.page.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomerloginPage: () => (/* binding */ CustomerloginPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _customerlogin_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./customerlogin.page.html?ngResource */ 74748);
/* harmony import */ var _customerlogin_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./customerlogin.page.scss?ngResource */ 91724);
/* harmony import */ var _customerlogin_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_customerlogin_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 63855);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _awesome_cordova_plugins_barcode_scanner_ngx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @awesome-cordova-plugins/barcode-scanner/ngx */ 86948);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../common/loading.service */ 11971);

var _staticBlock;













let CustomerloginPage = (class CustomerloginPage {
  constructor(httpClient, alertController, router, storage, appresourceService, globalserviceService, loadingService, barcodeScanner) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.barcodeScanner = barcodeScanner;
    this.custPageFields = new Array();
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
    this.selmodel = [];
    this.phoneModelArray = [];
    this.ssnModelArray = [];
    this.dobModelArray = [];
    this.custInfoParams = {};
    this.textboxDetailsArray = new Array();
    this.textAreaDetailsArray = new Array();
    this.phoneDetailsArray = new Array();
    this.ssnDetailsArray = new Array();
    this.dobDetailsArray = new Array();
    this.selectDetailsArray = new Array();
    this.radioDetailsArray = new Array();
    this.checkboxDetailsArray = new Array();
    this.textbox_array = new Array();
    this.textarea_array = new Array();
    this.phone_array = new Array();
    this.ssn_array = new Array();
    this.dob_array = new Array();
    this.select_array = new Array();
    this.radio_array = new Array();
    this.checkbox_array = new Array();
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
    this.radioValid = false;
    this.checkboxValid = false;
    this.internetFlag = false;
    this.loadFlag = false;
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      let contentKeyArray = kioskAppPagesNew.docscan[0].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.docscan[0].contentValue.split('~');
      let dataText = {};
      for (var i in contentKeyArray) {
        dataText[contentKeyArray[i]] = contentValueArray[i];
      }
      this.loginPageData = dataText;
      console.log("this.document scan data:: ", this.loginPageData);
      let contentKeyArray1 = kioskAppPagesNew.docscan[3].contentKey.split('~');
      let contentValueArray1 = kioskAppPagesNew.docscan[3].contentValue.split('~');
      let dataText1 = {};
      for (var i in contentKeyArray1) {
        dataText1[contentKeyArray1[i]] = contentValueArray1[i];
      }
      this.noApptsError = dataText1;
      console.log("this.noApptsError :: ", this.noApptsError);
      this.storage.get('clientcode').then(clientcode => {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode = clientcode;
      });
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
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
        if (item.pageName === "Doc Scan - Login") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ngOnInit() {}
  ionViewWillEnter() {
    this.startTime();
    this.loadFlag = false;
    this.appVersion = this.globalserviceService.appVersion();
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientLogoURL;
    this.getOnlinePageFields();
  }
  getOnlinePageFields() {
    this.loadingService.present();
    this.appresourceService.getOnlinePageFields(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, "docscan", _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getOnlinePageFields :: ", result);
      if (result.status) {
        this.custPageFields = result.data;
        let label;
        for (let i in this.custPageFields) {
          label = this.custPageFields[i];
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
        }
        this.loadingService.dismiss();
        this.loadFlag = true;
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.errorMessage);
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
  textboxBlur(val, fieldid, paramcolumn) {
    if (!val) {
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
    console.log("textboxBlur textboxDetailsArray :: ", this.textboxDetailsArray);
  }
  phoneBlur(phone1, phone2, phone3, fieldid, paramcolumn) {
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
  ssnBlur(phone1, phone2, phone3, fieldid, paramcolumn) {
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
    if (!phone1 || phone2 || !phone3) {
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
    console.log("phoneBlur dobDetailsArray :: ", this.dobDetailsArray);
  }
  radioButtonBlur(event, fieldid, paramcolumn) {
    let val = event.detail.value;
    let radiotest = {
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
      this.radioDetailsArray.push(radiotest);
    } else {
      this.radioDetailsArray.push(radiotest);
    }
    console.log("radioButtonBlur radioDetailsArray :: ", this.radioDetailsArray);
  }
  checkboxBlur(event, fieldid, paramcolumn) {
    let bool = event.detail.checked;
    let val = event.detail.value;
    let checktest = {
      boolval: bool,
      value: val,
      id: fieldid,
      paramcolumn: paramcolumn
    };
    let boolval;
    if (this.checkboxDetailsArray.length > 0) {
      for (let i = 0; i < this.checkboxDetailsArray.length; i++) {
        if (this.checkboxDetailsArray[i].id == fieldid) {
          if (this.checkboxDetailsArray[i].value == val && (bool == false || bool == undefined)) {
            this.checkboxDetailsArray.splice(i, 1);
            boolval = true;
          } else if (this.checkboxDetailsArray[i].value == "") {
            this.checkboxDetailsArray.splice(i, 1);
            boolval = false;
          }
        }
      }
      if (boolval == false) {
        this.checkboxDetailsArray.push(checktest);
      }
    } else {
      this.checkboxDetailsArray.push(checktest);
    }
    console.log("checkboxChanged checkboxDetailsArray :: ", this.checkboxDetailsArray);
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
    console.log("selectChanged selectDetailsArray :: ", this.selectDetailsArray);
  }
  sericeSelectChanged(event) {
    // this.serviceId = event.detail.value;
  }
  submitClicked() {
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.customerId = null;
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId = null;
    let loginParameters = "";
    this.finalparams = {};
    this.custInfoParams = {};
    let textboxvalid = false;
    let textareavalid = false;
    let phonevalid = false;
    let ssnvalid = false;
    let dobvalid = false;
    let radiovalid = false;
    let checkvalid = false;
    let selectvalid = false;
    this.textboxValid = false;
    this.textboxValidate = false;
    this.textareaValid = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.radioValid = false;
    this.checkboxValid = false;
    this.selectValid = false;
    this.textbox_array = new Array();
    this.textarea_array = new Array();
    this.phone_array = new Array();
    this.ssn_array = new Array();
    this.dob_array = new Array();
    this.radio_array = new Array();
    this.checkbox_array = new Array();
    this.select_array = new Array();
    let selval;
    for (let i in this.custPageFields) {
      let label = this.custPageFields[i];
      if ((label.displayType == "textbox" || label.displayType == "textbox-4" || label.displayType == "password") && label.validateRequired == "Y") {
        textboxvalid = true;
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
      if (label.displayType == "textbox-3-3-4" && label.validateRequired == "Y") {
        phonevalid = true;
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
      if (label.displayType == "textbox-3-2-4" && label.validateRequired == "Y") {
        ssnvalid = true;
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
      if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y") {
        dobvalid = true;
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
      if (label.displayType == "textarea" && label.required == "Y") {
        textareavalid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          id: label.fieldId,
          fieldval: ""
        };
        this.textarea_array.push(selval);
      }
      if (label.displayType == "radiobutton" && label.required == "Y") {
        radiovalid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          id: label.fieldId,
          fieldval: ""
        };
        this.radio_array.push(selval);
      }
      if (label.displayType == "checkbox" && label.required == "Y") {
        checkvalid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          id: label.fieldId,
          fieldval: ""
        };
        this.checkbox_array.push(selval);
      }
      if (label.displayType == "dropdownbox" && label.required == "Y") {
        selectvalid = true;
        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          id: label.fieldId,
          fieldval: ""
        };
        this.select_array.push(selval);
      }
    }
    console.log("textbox_array :: ", this.textbox_array);
    console.log("textarea_array :: ", this.textarea_array);
    console.log("phone_array :: ", this.phone_array);
    console.log("ssn_array :: ", this.ssn_array);
    console.log("dob_array :: ", this.dob_array);
    console.log("radio_array :: ", this.radio_array);
    console.log("select_array :: ", this.select_array);
    console.log("checkbox_array :: ", this.checkbox_array);
    // console.log("signature_array :: ", this.signature_array);
    // console.log("checkboxcol_array :: ", this.checkboxcol_array);
    // console.log("prCheckColArray :: ", this.CheckColArray);
    // console.log("prCheckTwocolArray :: ", this.CheckTwocolArray);
    console.log("textboxDetailsArray :: ", this.textboxDetailsArray);
    if (this.textboxDetailsArray.length > 0) {
      this.textboxDetailsArray.forEach(labelval => {
        for (let i = 0; i < this.textbox_array.length; i++) {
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
          } else {
            // this.textbox_array.splice(i,1);
          }
        }
      });
    } else {
      // this.textbox_array = [];
    }
    if (textareavalid && this.textAreaDetailsArray.length == 0) {
      this.textareaValid = true;
    } else if (this.textAreaDetailsArray.length > 0) {
      this.textAreaDetailsArray.forEach(label1 => {
        for (let i = 0; i < this.textarea_array.length; i++) {
          if (label1.id == this.textarea_array[i].id && label1.value !== "") {
            this.textarea_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.textarea_array[i].fieldval == "") {
              this.textareaValid = true;
            } else {
              this.textarea_array.splice(i, 1);
              if (this.textarea_array.length == 0) {
                this.textareaValid = false;
              } else {
                this.textareaValid = true;
              }
            }
          } else {
            this.textareaValid = true;
          }
        }
        // console.log("inside textarea_array :: ", this.textarea_array);
      });
    }
    if (phonevalid && this.phoneDetailsArray.length == 0) {
      this.phoneValid = true;
    } else if (this.phoneDetailsArray.length > 0) {
      this.phoneDetailsArray.forEach(label1 => {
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
              // this.phone_array.splice(i,1);
              // if (this.phone_array.length == 0) {
              //   this.phoneValid = false;
              // } else {
              //   this.phoneValid = true;
              // }
            }
          } else {
            this.phoneValid = true;
          }
        }
        // console.log("inside phone_array :: ", this.phone_array);
      });
    }
    if (ssnvalid && this.ssnDetailsArray.length == 0) {
      this.ssnValid = true;
    } else if (this.ssnDetailsArray.length > 0) {
      this.ssnDetailsArray.forEach(label1 => {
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
              // this.phone_array.splice(i,1);
              // if (this.phone_array.length == 0) {
              //   this.phoneValid = false;
              // } else {
              //   this.phoneValid = true;
              // }
            }
          } else {
            this.ssnValid = true;
          }
        }
        // console.log("inside phone_array :: ", this.phone_array);
      });
    }
    if (dobvalid && this.dobDetailsArray.length == 0) {
      this.dobValid = true;
    } else if (this.dobDetailsArray.length > 0) {
      this.dobDetailsArray.forEach(labelval => {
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
      });
    }
    if (radiovalid && this.radioDetailsArray.length == 0) {
      this.radioValid = true;
    } else if (this.radioDetailsArray.length > 0) {
      this.radioDetailsArray.forEach(label1 => {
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
        // console.log("inside radio_array :: ", this.radio_array);
      });
    }
    if (checkvalid && this.checkboxDetailsArray.length == 0) {
      this.checkboxValid = true;
    } else if (this.checkboxDetailsArray.length > 0) {
      this.checkboxDetailsArray.forEach(label1 => {
        for (let i = 0; i < this.checkbox_array.length; i++) {
          if (label1.id == this.checkbox_array[i].id && label1.value !== "") {
            this.checkbox_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.checkbox_array[i].fieldval == "") {
              this.checkboxValid = true;
            } else {
              this.checkbox_array.splice(i, 1);
              if (this.checkbox_array.length == 0) {
                this.checkboxValid = false;
              } else {
                this.checkboxValid = true;
              }
            }
          } else {
            this.checkboxValid = true;
          }
        }
        // console.log("inside checkbox_array :: ", this.checkbox_array);
      });
    }
    if (selectvalid && this.selectDetailsArray.length == 0) {
      this.selectValid = true;
    } else if (this.selectDetailsArray.length > 0) {
      this.selectDetailsArray.forEach(label1 => {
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
        // console.log("inside select_array :: ", this.select_array);
      });
    }
    // console.log("inside textbox_array :: ", this.textbox_array.length);
    // console.log("inside textarea_array :: ", this.textarea_array.length);
    // console.log("inside phone_array :: ", this.phone_array.length);
    // console.log("inside dob_array :: ", this.dob_array.length);
    // console.log("inside radio_array :: ", this.radio_array.length);
    // console.log("inside checkbox_array :: ", this.checkbox_array.length);
    // console.log("inside select_array :: ", this.select_array.length);
    if (this.textbox_array.length == 0 && this.textarea_array.length == 0 && this.phone_array.length == 0 && this.ssn_array.length == 0 && this.dob_array.length == 0 && this.radio_array.length == 0 && this.checkbox_array.length == 0 && this.select_array.length == 0) {
      for (let j in this.textboxDetailsArray) {
        let label = this.textboxDetailsArray[j];
        loginParameters = loginParameters + "|" + label.id + "~" + label.value;
      }
      for (let j in this.phoneDetailsArray) {
        let label = this.phoneDetailsArray[j];
        loginParameters = loginParameters + "|" + label.id + "~" + label.value;
      }
      for (let j in this.ssnDetailsArray) {
        let label = this.ssnDetailsArray[j];
        loginParameters = loginParameters + "|" + label.id + "~" + label.value;
      }
      for (let j in this.dobDetailsArray) {
        let label = this.dobDetailsArray[j];
        loginParameters = loginParameters + "|" + label.id + "~" + label.value;
      }
      for (let j in this.radioDetailsArray) {
        let label = this.radioDetailsArray[j];
        loginParameters = loginParameters + "|" + label.id + "~" + label.value;
      }
      let checkvalue = "";
      this.checkboxDetailsArray.forEach(label => {
        checkvalue = checkvalue + '-' + label.value;
        if (checkvalue.charAt(0) == '-') {
          checkvalue = checkvalue.substr(1);
        }
        loginParameters = loginParameters + "|" + label.id + "~" + checkvalue;
      });
      for (let j in this.selectDetailsArray) {
        let label = this.selectDetailsArray[j];
        loginParameters = loginParameters + "|" + label.id + "~" + label.value;
      }
      for (let j in this.textAreaDetailsArray) {
        let label = this.textAreaDetailsArray[j];
        loginParameters = loginParameters + "|" + label.id + "~" + label.value;
      }
      this.finalparams = loginParameters.substring(1);
      let form = {
        inputParamValues: this.finalparams
      };
      this.loginAuthenticationForFileUpload(form, 1);
    }
  }
  loginAuthenticationForFileUpload(form, id) {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("loginAuthenticationForFileUpload");
    let searchType;
    let scheduleId;
    if (id == 1) {
      searchType = "loginAuth";
      scheduleId = "";
    } else if (id == 2) {
      searchType = "scheduleId";
      scheduleId = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId;
    }
    this.appresourceService.loginAuthenticationForFileUpload(form, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.transId, scheduleId, searchType).subscribe(result => {
      console.log("loginAuthenticationForFileUpload :: ", result);
      console.log("loginAuthenticationForFileUpload :: ", JSON.stringify(result));
      let response = result['data'];
      if (result.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("submit button click", "Calling inside loginAuthenticationForFileUpload API", "loginAuthenticationForFileUpload", response, "Doc Scan Login");
        if (response.apptList.length > 0) {
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.customerId = response.customerId;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId = response.apptList[0].scheduleId;
          this.router.navigate(['/scandocument']);
        } else {
          this.noApptAlert();
        }
      } else {
        this.loadingService.dismiss();
        this.noApptAlert();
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
  barscanClick() {
    const opts = {
      preferFrontCamera: false,
      // iOS and Android
      showFlipCameraButton: true,
      // iOS and Android
      showTorchButton: true,
      // iOS and Android
      torchOn: true,
      // Android, launch with the torch switched on (if available)
      saveHistory: true,
      // Android, save scan history (default false)
      prompt: "Place a barcode inside the scan area",
      // Android
      resultDisplayDuration: 500,
      // Android, display scanned text for X ms. 0 suppresses it entirely, default 1500
      formats: "QR_CODE,PDF_417",
      // default: all but PDF_417 and RSS_EXPANDED
      orientation: "landscape",
      // Android only (portrait|landscape), default unset so it rotates with the device
      disableAnimations: true,
      // iOS
      disableSuccessBeep: false // iOS and Android
    };
    this.barcodeScanner.scan(opts).then(barcodeData => {
      // alert("We got a barcode\n" +
      //   "Result: " + barcodeData.text + "\n" +
      //   "Format: " + barcodeData.format + "\n" +
      //   "Cancelled: " + barcodeData.cancelled);
      this.globalserviceService.addKiosklogging("QR scan button click", "Calling on QR Scan button click", "QR Scan", barcodeData, "Doc Scan login Login");
      console.log("barcodeData :: ", JSON.stringify(barcodeData));
      let scanData = barcodeData.text.split("|");
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode = scanData[0];
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId = scanData[1];
      this.loginAuthenticationForFileUpload({}, 2);
    }).catch(error => {
      // alert("Scanning failed: " + error);
      this.errorAlert(error);
    });
  }
  backClicked() {
    this.router.navigate(['/apphome']);
  }
  cancelClicked() {
    this.router.navigate(['/apphome']);
  }
  clearData() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.dobValid = false;
    this.dobValidate = false;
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
    this.textboxDetailsArray = [];
    this.phoneDetailsArray = [];
    this.dobDetailsArray = [];
    this.textbox_array = [];
    this.phone_array = [];
    this.dob_array = [];
  }
  noApptAlert() {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this.alertController.create({
        header: _this.noApptsError.titleLabel,
        subHeader: '',
        message: _this.noApptsError.titleDesc,
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: "Ok",
          cssClass: 'alertButton',
          handler: blah => {
            // this.router.navigate(['/apphome']);
            _this.clearData();
          }
        }]
      });
      yield alert.present();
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
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__.Storage
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_12__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_11__.GlobalserviceService
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_13__.LoadingService
  }, {
    type: _awesome_cordova_plugins_barcode_scanner_ngx__WEBPACK_IMPORTED_MODULE_9__.BarcodeScanner
  }], this);
}, _staticBlock());
CustomerloginPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-customerlogin',
  template: _customerlogin_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_customerlogin_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], CustomerloginPage);


/***/ }),

/***/ 74748:
/*!********************************************************************************!*\
  !*** ./src/app/docscanmodule/customerlogin/customerlogin.page.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  <section class=\"wrapper\">\r\n    <div class=\"page-title\">{{loginPageData.titleLabel}}</div>\r\n\r\n    <div class=\"qrpage_divbox\" *ngIf=\"loginPageData.qrcode\">\r\n      <div class=\"buttonDivPad align_center width100p\">\r\n        <ion-button fill=\"clear\" class=\"qrButtonCenter\" (click)=\"barscanClick()\">\r\n          <img src=\"assets/img/qrcode.svg\" height=\"35\" width=\"35\">  \r\n          <span style=\"padding-left: 10px;\">{{loginPageData.qrcode}}</span>\r\n        </ion-button>\r\n      </div>  \r\n      <div class=\"qrloginor_style align_center\">\r\n        <div class=\"align_center\">  {{loginPageData.or}}  </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"page_divbox\"> \r\n      <div class=\"titleDesc\"><h1>{{loginPageData.titleDesc}}</h1></div>\r\n\r\n        <div class=\"padTop10\" *ngFor=\"let item of custPageFields; let i=index\">\r\n\r\n          <!-- ***** textbox, password, textbox-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'password' || item.displayType == 'textbox' || item.displayType == 'textbox-4'\">\r\n            <ion-row>\r\n              <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n              \r\n\r\n              <!-- Password -->\r\n              <ion-col size-sm=\"8\" size=\"12\" *ngIf=\"item.displayType == 'password' || (item.displayType == 'textbox' && item.javaRef == 'accountNumber')\">\r\n                <ion-input type=\"password\" inputmode=\"numeric\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (change)=\"textboxBlur(textboxval[i], item.fieldId, item.javaRef)\" maxlength=\"{{item.validateMaxChars}}\" ></ion-input>\r\n              </ion-col>\r\n              \r\n              <!-- text & tel -->\r\n              <ion-col size-sm=\"8\" size=\"12\" *ngIf=\"item.displayType == 'textbox' || item.displayType == 'textbox-4'\">\r\n                <ng-container *ngIf=\"item.validationRules == 'numeric'\">\r\n                  <ng-container *ngIf=\"item.fieldName == 'SSN'; else notSSN\">\r\n                    <ion-input type=\"password\" inputmode=\"numeric\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (change)=\"textboxBlur(textboxval[i], item.fieldId, item.javaRef)\" maxlength=\"{{item.validateMaxChars}}\" ></ion-input>\r\n                  </ng-container>\r\n\r\n                  <ng-template #notSSN>\r\n                    <ion-input type=\"tel\" inputmode=\"numeric\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (change)=\"textboxBlur(textboxval[i], item.fieldId, item.javaRef)\" maxlength=\"{{item.validateMaxChars}}\" ></ion-input>\r\n                  </ng-template>\r\n                </ng-container>\r\n                \r\n                <ng-container *ngIf=\"item.validationRules !== 'numeric'\">\r\n                  <ion-input type=\"text\" autocapitalize=\"words\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (change)=\"textboxBlur(textboxval[i], item.fieldId, item.javaRef)\" maxlength=\"{{item.validateMaxChars}}\" ></ion-input>\r\n                </ng-container>\r\n              </ion-col>\r\n            </ion-row>\r\n            \r\n            <div *ngFor=\"let errval of textbox_array\">\r\n              <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n              </ng-container>\r\n            </div>\r\n          </div>\r\n          \r\n          <!-- ***** textbox-3-3-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-3-3-4'\">\r\n            <ion-row>\r\n              <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n              \r\n              <ion-col size-sm=\"8\" size=\"12\">\r\n                <div style=\"display: inline-flex;\">\r\n                  <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"contphone1[i]\" id=\"contphone1\" name=\"contphone1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, contphone1[i], 3)\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" ></ion-input>\r\n                  <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"contphone2[i]\" id=\"contphone2\" name=\"contphone2[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput3, contphone2[i], 3)\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\"  style=\"margin-left: 2px;\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"contphone3[i]\" id=\"contphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\"  style=\"margin-left: 2px;\"></ion-input>\r\n                </div>\r\n              </ion-col>\r\n              \r\n              <div *ngFor=\"let errval of phone_array\">\r\n                <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                  <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                  <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                </ng-container>\r\n              </div>\r\n            </ion-row>\r\n          </div>\r\n          \r\n          <!-- ***** textbox-3-2-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-3-2-4'\">\r\n            <ion-row>\r\n              <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n              \r\n              <ion-col size-sm=\"8\" size=\"12\">\r\n                <div style=\"display: inline-flex;\">\r\n                  <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"ssn1[i]\" id=\"ssn1\" name=\"ssn1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, ssn1[i], 3)\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" ></ion-input>\r\n                  <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"ssn2[i]\" id=\"ssn2\" name=\"ssn2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, ssn2[i], 2)\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" ></ion-input>\r\n                  <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"ssn3[i]\" id=\"ssn3\" name=\"ssn3[{{i}}]\" maxlength=\"4\" (change)=\"ssnBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" ></ion-input>\r\n                </div>\r\n              </ion-col>\r\n            </ion-row>\r\n            <div *ngFor=\"let errval of ssn_array\">\r\n              <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n              </ng-container>\r\n            </div>\r\n          </div>\r\n          \r\n          <!-- ***** textbox-2-2-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-2-2-4'\">\r\n            <ion-row>\r\n              <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n              \r\n              <ion-col size-sm=\"8\" size=\"12\">\r\n                <div style=\"display: inline-flex;\">\r\n                  <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"dob1[i]\" id=\"dob1\" name=\"dob1[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput2, dob1[i], 2)\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" ></ion-input>\r\n                  <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"dob2[i]\" id=\"dob2\" name=\"dob2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, dob2[i], 2)\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" ></ion-input>\r\n                  <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"dob3[i]\" id=\"dob3\" name=\"dob3[{{i}}]\" maxlength=\"4\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" ></ion-input>\r\n                </div>\r\n              </ion-col>\r\n            </ion-row>\r\n            \r\n            <div *ngFor=\"let errval of dob_array\">\r\n              <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n              </ng-container>\r\n            </div>\r\n          </div>\r\n          \r\n          <!-- ***** Select ***** -->\r\n          <div *ngIf=\"item.displayType == 'select'\">\r\n            <ion-row>\r\n              <ion-col size-sm=\"4\" size=\"12\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n              \r\n              <ion-col size-sm=\"8\" size=\"12\">\r\n                <ion-select id=\"selectoption\" (ionChange)=\"selectChanged($event, item.fieldId, item.javaRef)\" aria-required=\"required\">\r\n                  <ng-container *ngFor=\"let selval of selectDataList\">\r\n                    <ion-select-option value=\"{{selval.value}}\" *ngIf=\"selval.name == item.javaRef\">\r\n                      {{selval.text}}\r\n                    </ion-select-option>\r\n                  </ng-container>\r\n                </ion-select>\r\n              </ion-col>\r\n            </ion-row>\r\n            <div *ngFor=\"let errval of select_array\">\r\n              <p *ngIf=\"selectValid == true && errval.id == item.fieldId\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n  </section>\r\n\r\n</ion-content>\r\n\r\n<!-- ***** Buttons ***** -->\r\n<ion-footer  *ngIf=\"loadFlag\">\r\n <ion-button type=\"submit\" fill=\"clear\" class=\"noButton\" (click)=\"cancelClicked()\" [disabled]=\"internetFlag\" *ngIf=\"custPageFields.length > 0\">{{loginPageData.btnleft}}</ion-button>\r\n <ion-button type=\"submit\" fill=\"clear\" class=\"okButton\" (click)=\"submitClicked()\" [disabled]=\"internetFlag\" *ngIf=\"custPageFields.length > 0\">{{loginPageData.btnright}}</ion-button>\r\n</ion-footer>\r\n";

/***/ }),

/***/ 84083:
/*!*********************************************************************!*\
  !*** ./src/app/docscanmodule/customerlogin/customerlogin.module.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomerloginPageModule: () => (/* binding */ CustomerloginPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _customerlogin_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./customerlogin-routing.module */ 43018);
/* harmony import */ var _customerlogin_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./customerlogin.page */ 73532);







let CustomerloginPageModule = class CustomerloginPageModule {};
CustomerloginPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _customerlogin_routing_module__WEBPACK_IMPORTED_MODULE_5__.CustomerloginPageRoutingModule],
  declarations: [_customerlogin_page__WEBPACK_IMPORTED_MODULE_6__.CustomerloginPage]
})], CustomerloginPageModule);


/***/ }),

/***/ 91724:
/*!********************************************************************************!*\
  !*** ./src/app/docscanmodule/customerlogin/customerlogin.page.scss?ngResource ***!
  \********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
.qrpage_divbox .buttonDivPad {
  justify-content: center;
  margin-bottom: 0;
}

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
  .native-wrapper input {
    font-size: 20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/docscanmodule/customerlogin/customerlogin.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AACZ;EACI,uBAAA;EACN,gBAAA;AACF;;AAKA,oCAAA;AACA;EACC;IACC,eAAA;EAFA;EAKM;IACI,iBAAA;IACT,eAAA;EAHD;EAKU;IACI,iBAAA;IACA,WAAA;EAHd;EAQA;IACC,eAAA;EAND;AACF","sourcesContent":[".qrpage_divbox {\r\n    .buttonDivPad {\r\n        justify-content: center;\r\n\t\tmargin-bottom: 0;\r\n    }\r\n}\r\n\r\n\r\n\r\n/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n\t.titleDesc h1{\r\n\t\tfont-size: 22px;\r\n\t}\r\n    .page_divbox {\r\n        ion-row ion-col:first-child {\r\n            text-align: start;\r\n\t\t\tfont-size: 20px;\r\n\r\n            .ionlabel {\r\n                text-align: start;\r\n                float: none;\r\n            }\r\n        }\r\n    }\r\n\t.native-wrapper {\r\n\t\tinput {\r\n\t\t\tfont-size: 20px;\r\n\t\t}\r\n\t}\r\n\t\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ })

}]);
//# sourceMappingURL=src_app_docscanmodule_customerlogin_customerlogin_module_ts.js.map