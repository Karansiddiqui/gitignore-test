(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_checkinmodule_searchlogin_searchlogin_module_ts"],{

/***/ 8908:
/*!***************************************************************!*\
  !*** ./src/app/checkinmodule/searchlogin/searchlogin.page.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SearchloginPage: () => (/* binding */ SearchloginPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _searchlogin_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./searchlogin.page.html?ngResource */ 92480);
/* harmony import */ var _searchlogin_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./searchlogin.page.scss?ngResource */ 10292);
/* harmony import */ var _searchlogin_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_searchlogin_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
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













let SearchloginPage = (class SearchloginPage {
  constructor(httpClient, alertController, router, storage, appresourceService, globalserviceService, loadingService, barcodeScanner) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.barcodeScanner = barcodeScanner;
    this.searchLoginData = new Array();
    this.searchList = new Array();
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
    this.loadFlag = false;
    this.searchConfirmValid = false;
    this.searchConfirmValidate = false;
    this.searchtextboxValid = false;
    this.searchtextboxValidate = false;
    this.searchphoneValid = false;
    this.searchssnValid = false;
    this.searchdobValid = false;
    this.searchdobValidate = false;
    this.callHelpFlag = false;
    this.textboxDetailsArray = new Array();
    this.phoneDetailsArray = new Array();
    this.dobDetailsArray = new Array();
    this.textbox_array = new Array();
    this.phone_array = new Array();
    this.dob_array = new Array();
    this.loadFlag = false;
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      let contentKeyArray = kioskAppPagesNew.checkin[0].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.checkin[0].contentValue.split('~');
      let dataText = {};
      for (var i in contentKeyArray) {
        dataText[contentKeyArray[i]] = contentValueArray[i];
      }
      this.loginPageData = dataText;
      console.log("this.loginPageData :: ", this.loginPageData);
      this.storage.get('clientcode').then(clientcode => {
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode = clientcode;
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
        if (item.pageName === "Checkin - Login") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ionViewWillEnter() {
    this.appVersion = this.globalserviceService.appVersion();
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientLogoURL;
    this.searchLoginData = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.getMobilePageFieldsData;
    this.startTime();
    this.clearData();
    this.globalserviceService.getObservable().subscribe(response => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag = response;
    });
    this.homeCallHelpLoop();
    this.loadFlag = true;
  }
  clearData() {
    this.confirm_model = null;
    this.searchConfirmValid = false;
    this.searchtextboxValid = false;
    this.searchtextboxValidate = false;
    this.searchphoneValid = false;
    this.searchdobValid = false;
    this.searchdobValidate = false;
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
  ngOnInit() {}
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
      this.globalserviceService.addKiosklogging("QR scan button click", "Calling on QR Scan button click", "QR Scan", barcodeData, "Check-In Login");
      let scanData = barcodeData.text.split("|");
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode = scanData[0];
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId = scanData[1];
      this.getCheckinApptDetails(3);
    }).catch(error => {
      // alert("Scanning failed: " + error);
      this.errorAlert(error);
    });
  }
  moveFocus(nextElement, value, maxlength) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }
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
  textboxBlur(val, fieldid, paramcolumn) {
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
    // console.log("prContactPhoneBlur phoneDetailsArray :: ", this.phoneDetailsArray);
  }
  dobBlur(dob1, dob2, dob3, fieldid, paramcolumn) {
    if (dob1 == undefined || dob1 == null || dob2 == undefined || dob2 == null || dob3 == undefined || dob3 == null) {
      if (this.dobDetailsArray.length > 0) {
        for (let i = 0; i < this.dobDetailsArray.length; i++) {
          if (this.dobDetailsArray[i].id == fieldid) {
            this.dobDetailsArray.splice(i, 1);
          }
        }
      }
    } else {
      let phonetest;
      if (dob1 == "" || dob2 == "" || dob3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          paramcolumn: paramcolumn
        };
      } else {
        phonetest = {
          value: dob1 + '/' + dob2 + '/' + dob3,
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
    // console.log("bookDobBlur dobDetailsArray :: ", this.dobDetailsArray);
  }
  userFocus() {
    this.searchConfirmValid = false;
    this.searchConfirmValidate = false;
    this.searchtextboxValid = false;
    this.searchtextboxValidate = false;
    this.searchphoneValid = false;
    this.searchdobValid = false;
    this.searchdobValidate = false;
  }
  loginCancelClicked() {
    this.router.navigate(['/apphome']);
  }
  loginSearchClicked() {
    let loginParameters = "";
    let bookselval;
    let checkintextvalid = false;
    let checkinphonevalid = false;
    let checkindobvalid = false;
    this.textbox_array = [];
    this.phone_array = [];
    this.dob_array = [];
    this.searchtextboxValid = false;
    this.searchConfirmValidate = false;
    this.searchtextboxValidate = false;
    this.searchphoneValid = false;
    this.searchdobValid = false;
    this.searchdobValidate = false;
    this.searchConfirmValid = false;
    if (this.confirm_model) {
      let validaFlag = this.globalserviceService.regexValidation("numeric", this.confirm_model);
      if (validaFlag) {
        this.getCheckinApptDetails(1);
      } else {
        this.searchConfirmValidate = true;
      }
    } else {
      this.confirm_model = "";
      if (this.textboxDetailsArray.length == 0 && this.phoneDetailsArray.length == 0 && this.dobDetailsArray.length == 0) {
        this.searchConfirmValid = true;
      } else {
        this.searchConfirmValid = false;
      }
      for (let x in this.searchLoginData) {
        let label = this.searchLoginData[x];
        if (label.loginType == 'authenticate') {
          if ((label.displayType == "textbox" || label.displayType == "textbox-4" || label.displayType == "password") && label.validateRequired == "Y") {
            checkintextvalid = true;
            bookselval = {
              errmsg: label.emptyErrorMsg,
              invaliderrmsg: label.invalidErrorMsg,
              required: label.required,
              validateRequired: label.validateRequired,
              validationrules: label.validationRules,
              id: label.fieldId,
              fieldval: ""
            };
            this.textbox_array.push(bookselval);
          }
          if ((label.displayType == "textbox-3-2-4" || label.displayType == "textbox-3-3-4") && label.validateRequired == "Y") {
            checkinphonevalid = true;
            bookselval = {
              errmsg: label.emptyErrorMsg,
              invaliderrmsg: label.invalidErrorMsg,
              required: label.required,
              validateRequired: label.validateRequired,
              validationrules: label.validationRules,
              id: label.fieldId,
              fieldval: ""
            };
            this.phone_array.push(bookselval);
          }
          if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y") {
            checkindobvalid = true;
            bookselval = {
              errmsg: label.emptyErrorMsg,
              invaliderrmsg: label.invalidErrorMsg,
              required: label.required,
              validateRequired: label.validateRequired,
              validationrules: label.validationRules,
              id: label.fieldId,
              fieldval: ""
            };
            this.dob_array.push(bookselval);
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
      } else {
        // this.textbox_array = [];
      }
      if (checkinphonevalid && this.phoneDetailsArray.length == 0) {
        this.searchphoneValid = true;
      } else if (this.phoneDetailsArray.length > 0) {
        for (let z in this.phoneDetailsArray) {
          let label1 = this.phoneDetailsArray[z];
          for (let i = 0; i < this.phone_array.length; i++) {
            if (label1.id == this.phone_array[i].id && label1.value !== "") {
              this.phone_array.find(function (v) {
                return v.id == label1.id;
              }).fieldval = label1.value;
              if (this.phone_array[i].fieldval == "") {
                this.searchphoneValid = true;
              } else {
                let regexResult = this.globalserviceService.regexValidation(this.phone_array[i].validationrules, label1.value);
                if (regexResult) {
                  this.phone_array.splice(i, 1);
                  if (this.phone_array.length == 0) {
                    this.searchphoneValid = false;
                  } else {
                    this.searchphoneValid = true;
                  }
                } else {
                  this.searchphoneValid = true;
                }
              }
            } else {
              this.searchphoneValid = true;
            }
          }
        }
      }
      if (checkindobvalid && this.dobDetailsArray.length == 0) {
        this.searchdobValid = true;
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
                  this.searchdobValid = true;
                } else {
                  this.searchdobValid = true;
                  let validflag = false;
                  validflag = this.globalserviceService.dateValidations(this.dob_array[i].validationrules, this.dob_array[i].fieldval);
                  if (validflag) {
                    this.dob_array.splice(i, 1);
                  }
                  // if (!validflag) {
                  //   this.searchdobValidate = true;
                  //   this.searchdobValid = false;
                  // } 
                  // else {
                  //   this.searchdobValidate = false;
                  //   this.dob_array.splice(i,1);
                  //   if (this.dob_array.length == 0) {
                  //     this.searchdobValid = false;
                  //   } else {
                  //     this.searchdobValid = true;
                  //   }
                  // }
                }
              }
            } else {
              this.searchdobValid = true;
              this.searchdobValidate = false;
              this.dob_array.splice(i, 1);
            }
          }
          // console.log("inside dob_array :: ", this.dob_array);
        }
      }
      if (this.textbox_array.length == 0 && this.phone_array.length == 0 && this.dob_array.length == 0) {
        this.searchConfirmValid = false;
        for (let j in this.textboxDetailsArray) {
          let label = this.textboxDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
        for (let j in this.phoneDetailsArray) {
          let label = this.phoneDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
        for (let j in this.dobDetailsArray) {
          let label = this.dobDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
        this.finalparams = loginParameters.substring(1);
        this.getCheckinApptDetails(2);
      }
    }
  }
  getCheckinApptDetails(id) {
    this.loadingService.present();
    let tokenNumber = "";
    let searchType;
    let checkInType = "checkin";
    let form;
    let scheduleId;
    if (id == 1) {
      // Confirmation Number
      searchType = "confirmNum";
      scheduleId = "";
      form = {};
    } else if (id == 2) {
      // Dynamic Fields
      searchType = "loginAuth";
      scheduleId = "";
      form = {
        inputParamValues: this.finalparams
      };
    } else if (id == 3) {
      // QR Code
      this.confirm_model = "";
      searchType = "scheduleId";
      scheduleId = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId;
      form = {};
    }
    let APIToken = this.globalserviceService.createCCSessionId("getCheckinApptDetails");
    this.appresourceService.getCheckinApptDetails(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.loginUserId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, checkInType, searchType, this.confirm_model, tokenNumber, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.transId, scheduleId, form).subscribe(result => {
      console.log("getCheckinApptDetails :: ", JSON.stringify(result));
      let response = result['data'];
      if (result.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("search button click", "Calling inside getCheckinApptDetails API", "getCheckinApptDetails", result, "Check-In Login");
        if (response == "" || response == null) {
          this.checkedInAlert(result.errorMessage);
        } else {
          if (response.customerFound == "N") {
            this.checkedInAlert(response.customerNotFoundMessage);
          } else {
            if (response.appointmentFound == "N") {
              this.checkedInAlert(response.appointmentNotFoundMessage);
            } else {
              if (response.customerInfo.customerId == "-1") {
                this.checkedInAlert("Unable to fetch appointment details for the login credentials you used. Please try again.");
              } else {
                if (Object.keys(response.apptInfo).length == 0) {
                  this.checkedInAlert("There are no future appointments you have scheduled with us. Please make sure you have entered the correct login credentials.");
                } else {
                  _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.bookedAppmntDetails = response.apptInfo;
                  _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.bookedAppmntCustomerInfo = response.customerInfo;
                  _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.scheduleId = response.apptInfo.scheduleId;
                  _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.customerId = response.customerInfo.customerId;
                  _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.locationName = response.apptInfo.locationName;
                  if (response.alreadyCheckedIn == "Y") {
                    this.checkedInAlert(response.alreadyCheckedInMessage);
                  } else {
                    this.router.navigate(['/checkinapptdetails']);
                  }
                }
              }
            }
          }
        }
      } else {
        this.loadingService.dismiss();
        this.errorAlert(result.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.errorMessage);
      }
    });
  }
  stopCallHelpClicked() {
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
    this.loadingService.present();
    this.appresourceService.stopCallHelp(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.userName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId).subscribe(result => {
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
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag = false;
        this.callHelpFlag = false;
        this.storage.set('deviceCallHelpFlag', false);
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.canBeep = 'Y';
        clearInterval(this.callHelpInterval);
        clearTimeout(this.callHelpTimeout);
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
  homeCallHelpLoop() {
    this.storage.get('selectedAppsList').then(selectedAppsList => {
      if (selectedAppsList) {
        selectedAppsList.forEach(item => {
          if (item.contentkey == 'callhelp') {
            this.storage.get('deviceCallHelpFlag').then(deviceCallHelpFlag => {
              if (deviceCallHelpFlag == true) {
                this.callHelpInterval = setInterval(() => {
                  let APIToken = this.globalserviceService.createCCSessionId("callHelpStatus");
                  this.appresourceService.callHelpStatus(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId).subscribe(result => {
                    console.log("home loop callHelpStatus :: ", result);
                    if (result.status) {
                      // Enable Stop Call Help Button
                      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag = true;
                      this.callHelpFlag = true;
                      if (_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.canBeep == 'Y') {
                        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.canBeep = 'N';
                      }
                    } else {
                      // Enable Call Help Button
                      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag = false;
                      this.callHelpFlag = false;
                      clearInterval(this.callHelpInterval);
                      clearTimeout(this.callHelpTimeout);
                      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.canBeep = 'Y';
                    }
                  });
                }, 30000);
                this.callHelpTimeout = setTimeout(() => {
                  if (_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag == true) {
                    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
                    this.appresourceService.stopCallHelp(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.userName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.langCode, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.ccSessionId).subscribe(result => {
                      console.log("stopCallHelp :: ", result);
                      if (result.status) {
                        this.storage.get('kioskMobilePageStates').then(pageValue => {
                          let pageId = 0;
                          pageValue.forEach(item => {
                            if (item.pageName === "Stop Call Help") {
                              pageId = item.id;
                            }
                          });
                          this.globalserviceService.updateTransaction(pageId);
                        });
                        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag = false;
                        this.callHelpFlag = false;
                        clearInterval(this.callHelpInterval);
                        clearTimeout(this.callHelpTimeout);
                        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.canBeep = 'Y';
                      }
                    });
                  }
                }, 600000);
              } else {
                _common_globalconst_service__WEBPACK_IMPORTED_MODULE_10__.GlobalconstService.callHelpFlag = false;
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
  checkedInAlert(message) {
    var _this2 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this2.alertController.create({
        header: 'Alert',
        subHeader: '',
        message: message,
        cssClass: 'alertcss',
        backdropDismiss: false,
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {
            _this2.clearData();
          }
        }]
      });
      yield alert.present();
    })();
  }
  ionViewWillLeave() {
    clearInterval(this.callHelpInterval);
    clearTimeout(this.callHelpTimeout);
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
SearchloginPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-searchlogin',
  template: _searchlogin_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_searchlogin_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], SearchloginPage);


/***/ }),

/***/ 10292:
/*!****************************************************************************!*\
  !*** ./src/app/checkinmodule/searchlogin/searchlogin.page.scss?ngResource ***!
  \****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
.qrpage_divbox .buttonDivPad {
  justify-content: center;
}

.page_divbox ion-row ion-col:first-child {
  text-align: right;
}

.page_divbox ion-row ion-col:first-child {
  text-align: right;
}

/* ===== Responsive (≤768px) ===== */
@media (max-width: 768px) {
  .page_divbox ion-row ion-col:first-child {
    text-align: center;
  }
  .page_divbox ion-row ion-col:first-child .ionlabel {
    text-align: center;
    float: none;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/checkinmodule/searchlogin/searchlogin.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AACZ;EACI,uBAAA;AACR;;AAII;EACI,iBAAA;AADR;;AAMI;EACI,iBAAA;AAHR;;AAQA,oCAAA;AACA;EAGQ;IACI,kBAAA;EAPV;EASU;IACI,kBAAA;IACA,WAAA;EAPd;AACF","sourcesContent":[".qrpage_divbox {\r\n    .buttonDivPad {\r\n        justify-content: center;\r\n    }\r\n}\r\n\r\n.page_divbox {\r\n    ion-row ion-col:first-child {\r\n        text-align: right;\r\n    }\r\n}\r\n\r\n.page_divbox {\r\n    ion-row ion-col:first-child {\r\n        text-align: right;\r\n    }\r\n}\r\n\r\n\r\n/* ===== Responsive (≤768px) ===== */\r\n@media (max-width: 768px) {\r\n\r\n    .page_divbox {\r\n        ion-row ion-col:first-child {\r\n            text-align: center;\r\n\r\n            .ionlabel {\r\n                text-align: center;\r\n                float: none;\r\n            }\r\n        }\r\n    }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 11162:
/*!*************************************************************************!*\
  !*** ./src/app/checkinmodule/searchlogin/searchlogin-routing.module.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SearchloginPageRoutingModule: () => (/* binding */ SearchloginPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _searchlogin_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./searchlogin.page */ 8908);




const routes = [{
  path: '',
  component: _searchlogin_page__WEBPACK_IMPORTED_MODULE_3__.SearchloginPage
}];
let SearchloginPageRoutingModule = class SearchloginPageRoutingModule {};
SearchloginPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], SearchloginPageRoutingModule);


/***/ }),

/***/ 87875:
/*!*****************************************************************!*\
  !*** ./src/app/checkinmodule/searchlogin/searchlogin.module.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SearchloginPageModule: () => (/* binding */ SearchloginPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _searchlogin_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./searchlogin-routing.module */ 11162);
/* harmony import */ var _searchlogin_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./searchlogin.page */ 8908);







let SearchloginPageModule = class SearchloginPageModule {};
SearchloginPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _searchlogin_routing_module__WEBPACK_IMPORTED_MODULE_5__.SearchloginPageRoutingModule],
  declarations: [_searchlogin_page__WEBPACK_IMPORTED_MODULE_6__.SearchloginPage]
})], SearchloginPageModule);


/***/ }),

/***/ 92480:
/*!****************************************************************************!*\
  !*** ./src/app/checkinmodule/searchlogin/searchlogin.page.html?ngResource ***!
  \****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  \r\n  <section class=\"wrapper\">\r\n    <div class=\"page-title\"><h1>{{loginPageData.header}}</h1></div>\r\n    \r\n    <div class=\"qrpage_divbox\" *ngIf=\"loginPageData.qrcode\">\r\n      <div class=\"buttonDivPad align_center width100p\">\r\n        <ion-button fill=\"clear\" class=\"qrButtonCenter\" (click)=\"barscanClick()\">\r\n          <img src=\"assets/img/qrcode.svg\" height=\"35\" width=\"35\">  \r\n          <span style=\"padding-left: 10px;\">{{loginPageData.qrcode}}</span>\r\n        </ion-button>\r\n      </div>  \r\n      <div class=\"qrloginor_style align_center\">\r\n        <div class=\"align_center\">  {{loginPageData.or}}  </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"page_divbox\">\r\n      <ion-grid *ngIf=\"loginPageData.conf\" style=\"width: 100%;\">\r\n        <ion-row class=\"width100p\"> \r\n          <ion-col size=\"12\" size-md=\"4\">\r\n            <span style=\"color: red;\">*</span><ion-label class=\"ionlabel\">{{loginPageData.conf}}:</ion-label>\r\n          </ion-col>\r\n          <ion-col size=\"12\" size-md=\"8\">\r\n            <ion-input type=\"tel\" [(ngModel)]=\"confirm_model\" id=\"inputmodel\" maxlength=\"10\" (ionFocus)=\"userFocus()\">\r\n            </ion-input>\r\n          </ion-col>\r\n        </ion-row>\r\n      </ion-grid>\r\n      <div class=\"align_center\">\r\n        <p *ngIf=\"searchConfirmValid\" class=\"p_home_err\">Please enter Confirmation Number.</p>\r\n        <p *ngIf=\"searchConfirmValidate\" class=\"p_home_err\">Please enter valid Confirmation Number.</p>\r\n      </div>\r\n      \r\n      <div class=\"loginor_style align_center\" *ngIf=\"searchLoginData.length > 0 && loginPageData.conf\">\r\n        <div class=\"login_line\"></div>\r\n        <div class=\"align_center marBot10\">  {{loginPageData.or}}  </div>\r\n        <div class=\"login_line\"></div>\r\n      </div>\r\n      \r\n      <div *ngFor=\"let item of searchLoginData; let i=index\" class=\"width100p\">\r\n        \r\n        <ng-container *ngIf=\"item.loginType == 'authenticate'\">\r\n        \r\n          <!-- ***** textbox & textbox-4 & password ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox' || item.displayType == 'textbox-4' || item.displayType == 'password'\">\r\n            <ion-row>\r\n              <ion-col size=\"12\" size-md=\"4\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n\r\n              <ion-col *ngIf=\"item.displayType == 'password'\">\r\n                <ion-input type=\"password\" inputmode=\"numeric\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (change)=\"textboxBlur(textboxval[i], item.fieldId, item.paramColumn)\" maxlength=\"{{item.validateMaxChars}}\" (ionFocus)=\"userFocus()\"></ion-input>\r\n              </ion-col>\r\n\r\n              <ion-col size=\"12\" size-md=\"8\" *ngIf=\"item.displayType == 'textbox' || item.displayType == 'textbox-4'\">\r\n                \r\n                <ng-container *ngIf=\"item.validationRules == 'numeric'\">\r\n                  <ng-container *ngIf=\"item.fieldName == 'SSN'; else notSSN\">\r\n                    <ion-input type=\"password\" inputmode=\"numeric\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (change)=\"textboxBlur(textboxval[i], item.fieldId, item.paramColumn)\" maxlength=\"{{item.validateMaxChars}}\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  </ng-container>\r\n\r\n                  <ng-template #notSSN>\r\n                    <ion-input type=\"tel\" inputmode=\"numeric\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (change)=\"textboxBlur(textboxval[i], item.fieldId, item.paramColumn)\" maxlength=\"{{item.validateMaxChars}}\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  </ng-template>\r\n              </ng-container>\r\n                \r\n                <ng-container *ngIf=\"item.validationRules !== 'numeric'\">\r\n                  <ion-input type=\"text\" autocapitalize=\"words\" [(ngModel)]=\"textboxval[i]\" name=\"textboxval[{{i}}]\" id=\"inputmodel\" (change)=\"textboxBlur(textboxval[i], item.fieldId, item.paramColumn)\" maxlength=\"{{item.validateMaxChars}}\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                </ng-container>\r\n              </ion-col>\r\n            </ion-row>\r\n            \r\n            <div *ngFor=\"let errval of textbox_array\">\r\n              <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n              </ng-container>\r\n            </div>\r\n          </div>\r\n          \r\n          <!-- ***** textbox-3-3-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-3-3-4'\">\r\n            <ion-row>\r\n              <ion-col size=\"12\" size-md=\"4\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n              <ion-col size=\"12\" size-md=\"8\">\r\n                <div style=\"display: inline-flex;\">\r\n                  <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"contphone1[i]\" id=\"contphone1\" name=\"contphone1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, contphone1[i], 3)\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"contphone2[i]\" id=\"contphone2\" name=\"contphone2[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput3, contphone2[i], 3)\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"contphone3[i]\" id=\"contphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"phoneBlur(contphone1[i], contphone2[i], contphone3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                </div>\r\n              </ion-col>\r\n            </ion-row>\r\n            \r\n            <div *ngFor=\"let errval of phone_array\" style=\"width: 100%;\">\r\n              <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n              </ng-container>\r\n            </div>\r\n          </div>\r\n          \r\n          <!-- ***** textbox-3-2-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-3-2-4'\">\r\n            <ion-row>\r\n              <ion-col size=\"12\" size-md=\"4\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n              <ion-col size=\"12\" size-md=\"8\">\r\n                <div style=\"display: inline-flex;\">\r\n                  <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"ssn1[i]\" id=\"ssn1\" name=\"ssn1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, ssn1[i], 3)\" (change)=\"phoneBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"ssn2[i]\" id=\"ssn2\" name=\"ssn2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, ssn2[i], 2)\" (change)=\"phoneBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"ssn3[i]\" id=\"ssn3\" name=\"ssn3[{{i}}]\" maxlength=\"4\" (change)=\"phoneBlur(ssn1[i], ssn2[i], ssn3[i], item.fieldId, item.javaRef)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                </div>\r\n              </ion-col>\r\n            </ion-row>\r\n            \r\n            <div *ngFor=\"let errval of phone_array\" style=\"width: 100%;\">\r\n              <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n              </ng-container>\r\n            </div>\r\n          </div>\r\n          \r\n          <!-- ***** textbox-2-2-4 ***** -->\r\n          <div *ngIf=\"item.displayType == 'textbox-2-2-4'\">\r\n            <ion-row>\r\n              <ion-col size=\"12\" size-md=\"4\" class=\"align_right\">\r\n                <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"ionlabel\" [innerHTML]=\"item.fieldName + ':'\"></ion-label>\r\n              </ion-col>\r\n              <ion-col size=\"12\" size-md=\"8\">\r\n                <div style=\"display: inline-flex;\">\r\n                  <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"dob1[i]\" id=\"dob1\" name=\"dob1[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput2, dob1[i], 2)\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.paramColumn)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"dob2[i]\" id=\"dob2\" name=\"dob2[{{i}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, dob2[i], 2)\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.paramColumn)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                  <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"dob3[i]\" id=\"dob3\" name=\"dob3[{{i}}]\" maxlength=\"4\" (change)=\"dobBlur(dob1[i], dob2[i], dob3[i], item.fieldId, item.paramColumn)\" restrict-to=\"[0-9]\" (ionFocus)=\"userFocus()\"></ion-input>\r\n                </div>\r\n              </ion-col>\r\n            </ion-row>\r\n            \r\n            <div *ngFor=\"let errval of dob_array\" style=\"width: 100%;\">\r\n              <ng-container *ngIf=\"errval.id == item.fieldId\">\r\n                <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n              </ng-container>\r\n            </div>\r\n          </div>\r\n\r\n        </ng-container>\r\n      </div>\r\n    </div>\r\n  </section>\r\n\r\n</ion-content>\r\n\r\n<ion-footer *ngIf=\"loadFlag\">\r\n  <ion-button fill=\"clear\" class=\"noButton\" (click)=\"loginCancelClicked()\">{{loginPageData.btnleft}}</ion-button>\r\n  <ion-button fill=\"clear\" class=\"okButton\" (click)=\"loginSearchClicked()\">{{loginPageData.btnright}}</ion-button>\r\n</ion-footer>\r\n\r\n<!-- <div class=\"bar bar-footer footercolor1\" *ngIf=\"callHelpFlag == true\">\r\n  <div class=\"landing_button2 callhelpbutton1_link buttonblink\" (click)=\"stopCallHelpClicked()\"><img src=\"../assets/img/helpbutton.png\" height=\"64\"> Stop Call Help\r\n  </div>\r\n</div> -->\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_checkinmodule_searchlogin_searchlogin_module_ts.js.map