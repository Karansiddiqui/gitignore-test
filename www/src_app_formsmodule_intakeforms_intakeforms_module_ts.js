(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_formsmodule_intakeforms_intakeforms_module_ts"],{

/***/ 15564:
/*!*************************************************************!*\
  !*** ./src/app/formsmodule/intakeforms/intakeforms.page.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IntakeformsPage: () => (/* binding */ IntakeformsPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _intakeforms_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./intakeforms.page.html?ngResource */ 16544);
/* harmony import */ var _intakeforms_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./intakeforms.page.scss?ngResource */ 75340);
/* harmony import */ var _intakeforms_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_intakeforms_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ 63855);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var signature_pad__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! signature_pad */ 21679);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../common/loading.service */ 11971);

var _staticBlock;













let IntakeformsPage = (class IntakeformsPage {
  constructor(router, alertController, loadingService, httpClient, storage, appresourceService, globalserviceService) {
    this.router = router;
    this.alertController = alertController;
    this.loadingService = loadingService;
    this.httpClient = httpClient;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    // signaturePadOptions: any = {
    //   'minWidth': 1,
    //   'canvasWidth': 340,
    //   'canvasHeight': 160
    // };
    this.signaturePadOptions = {
      backgroundColor: '#ffffff',
      penColor: '#000000'
    };
    this.signatureImgFlag = false;
    this.signatureClearFlag = false;
    this.Object = Object;
    this.intakeDocumentsList = new Array();
    this.intakeFormData = new Array();
    this.intakeDocuments = new Array();
    this.intakeRadioValList = new Array();
    this.intakeRadioColValList = new Array();
    this.intakeCheckBoxList = new Array();
    this.intakeCheckBoxColList = new Array();
    this.intakeSelectList = new Array();
    this.intakeTwocolCheckBoxList = new Array();
    this.intakeSlider = new Array();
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
    this.selmodel = [];
    this.phoneModelArray = [];
    this.dobModelArray = [];
    this.ssnModelArray = [];
    this.intakeDetailsArray = new Array();
    this.intakeTextAreaArray = new Array();
    this.intakePhoneArray = new Array();
    this.intakeDobArray = new Array();
    this.intakeRadioArray = new Array();
    this.intakeRadioColArray = new Array();
    this.intakeCheckArray = new Array();
    this.intakeCheckTwocolArray = new Array();
    this.intakeSelectArray = new Array();
    this.intakeCheckColArray = new Array();
    this.intakeValuesArray = new Array();
    this.sliderStepArray = new Array();
    this.multiSliderArray = new Array();
    this.signatureDetailsArray = new Array();
    this.intaketextboxValid = false;
    this.intaketextboxValidate = false;
    this.intaketextareaValid = false;
    this.intakephoneValid = false;
    this.intakedobValid = false;
    this.intakedobValidate = false;
    this.intakeradioValid = false;
    this.intakeradiocolValid = false;
    this.intakecheckboxValid = false;
    this.intakeselectValid = false;
    this.intakecheckboxtwocolValid = false;
    this.intakecheckboxcolValid = false;
    this.intakesignatureValid = false;
    this.intaketextbox_array = new Array();
    this.intaketextarea_array = new Array();
    this.intakephone_array = new Array();
    this.intakedob_array = new Array();
    this.intakeradio_array = new Array();
    this.intakeradiocol_array = new Array();
    this.intakecheckbox_array = new Array();
    this.intakeselect_array = new Array();
    this.intakecheckboxcol_array = new Array();
    this.intakecheckboxtwocol_array = new Array();
    this.intakesignature_array = new Array();
    this.tabBarLabels = new Array();
    this.storage.get('clientcode').then(clientcode => {
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.clientCode = clientcode;
    });
  }
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
        if (item.pageName === "Forms - Intake Form") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ngOnInit() {}
  ngAfterViewInit() {}
  set canvasRef(canvasRef) {
    // Only initialize if the canvas element is available
    if (canvasRef) {
      this._canvasRef = canvasRef;
      // 🔹 Resize the canvas resolution to match container
      this.resizeCanvas(this._canvasRef.nativeElement);
      this.signaturePad = new signature_pad__WEBPACK_IMPORTED_MODULE_10__["default"](this._canvasRef.nativeElement, this.signaturePadOptions);
      const canvasId = this.canvasRef.nativeElement.id;
      const paramColumn = this.canvasRef.nativeElement.getAttribute('data-param-column');
      this.signaturePad.addEventListener("beginStroke", () => this.drawBegin());
      // For savePad, you'll need a way to get the item's ID and paramColumn
      // Perhaps store the current item's data in a component property
      this.signaturePad.addEventListener("endStroke", () => this.savePad(canvasId, paramColumn));
    }
  }
  get canvasRef() {
    return this._canvasRef;
  }
  resizeCanvas(canvas) {
    const parentWidth = canvas.parentElement?.offsetWidth || 300;
    // ⚡ Resize the drawing surface
    canvas.width = parentWidth;
    canvas.height = Math.round(parentWidth * 0.5); // keep 2:1 ratio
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
  clearPad() {
    if (this.signaturePad) {
      this.signaturePad.clear();
      this.signatureDetailsArray = [];
      this.signatureClearFlag = false;
    } else {
      console.warn("Signature pad is not initialized.");
    }
  }
  savePad(fieldId, paramColumn) {
    if (this.signaturePad && !this.signaturePad.isEmpty()) {
      this.signatureImg = this.signaturePad.toDataURL();
      this.signatureDetailsArray = [];
      let favtest = {
        value: this.signatureImg,
        id: fieldId,
        paramcolumn: paramColumn
      };
      this.signatureDetailsArray.push(favtest);
    } else {
      console.warn("Signature is empty, not saving.");
    }
  }
  editSignPad() {
    this.signatureDetailsArray = [];
    this.signatureImgFlag = true;
  }
  drawBegin() {
    this.signatureClearFlag = true;
  }
  ionViewWillEnter() {
    this.appVersion = this.globalserviceService.appVersion();
    this.startTime();
    this.loadFlag = false;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.clientLogoURL;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.homeTitle;
    this.signatureImgFlag = false;
    this.signatureClearFlag = false;
    this.getCustomerDocuments();
  }
  getCustomerDocuments() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("getCustomerDocuments");
    this.appresourceService.getCustomerDocuments(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.transId, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.ccSessionId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.isMobile).subscribe(result => {
      console.log("getCustomerDocuments :: ", result);
      let response = result['data'];
      if (result.status) {
        this.loadingService.dismiss();
        this.intakeDocumentsList = response;
        this.selectedIndex = 0;
        this.getCustomerRegistration(this.intakeDocumentsList[0]);
      } else {
        this.loadingService.dismiss();
        this.globalserviceService.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.errorMessage);
      }
    });
  }
  getCustomerRegistration(documentId) {
    this.intakeDocuments = [];
    this.intakeFormData = [];
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("getCustomerRegistration");
    this.appresourceService.getCustomerRegistration(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.transId, APIToken, documentId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.customerId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.scheduleId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getCustomerRegistration :: ", result);
      let response = result['data'];
      if (result.status) {
        for (let i in response) {
          let label = response[i];
          this.intakeDocuments.push(label);
          for (let j in label.forms) {
            let label1 = label.forms[j];
            let formval = {
              documentid: label.documentId,
              documentname: label.documentName,
              formid: label1.formId,
              formname: label1.formName,
              fields: label1.fields
            };
            this.intakeFormData.push(formval);
          }
        }
        console.log("this.intakeDocuments :: ", this.intakeDocuments);
        console.log("this.intakeFormData :: ", this.intakeFormData);
        this.getCustomerFormData(documentId);
      } else {
        this.loadingService.dismiss();
        this.globalserviceService.errorAlert(response.erroMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.errorMessage);
      }
    });
  }
  getCustomerFormData(documentId) {
    this.updateApptPrepopulateData = [];
    let APIToken = this.globalserviceService.createCCSessionId("getCustomerFormData");
    this.appresourceService.getCustomerFormData(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.customerId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.transId, APIToken, documentId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.scheduleId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getCustomerFormData :: ", result);
      let response = result['data'];
      if (result.status) {
        this.loadingService.dismiss();
        this.updateApptPrepopulateData = response;
        let radiolist;
        let radiocollist;
        let checklist;
        let checkcollist;
        let selectlist;
        this.intakeRadioValList = [];
        this.intakeRadioColValList = [];
        this.intakeCheckBoxList = [];
        this.intakeCheckBoxColList = [];
        this.intakeSelectList = [];
        this.intakeTwocolCheckBoxList = [];
        this.intakeSlider = [];
        this.surRangeArray = [];
        this.surLabelsArray = [];
        this.checkTwocolValueArray = [];
        this.radioTextboxArray = [];
        this.checkTextboxArray = [];
        this.intakeDetailsArray = [];
        this.intakeTextAreaArray = [];
        this.intakePhoneArray = [];
        this.intakeDobArray = [];
        this.intakeRadioArray = [];
        this.intakeRadioColArray = [];
        this.intakeCheckArray = [];
        this.intakeCheckTwocolArray = [];
        this.intakeSelectArray = [];
        this.intakeCheckColArray = [];
        this.signatureDetailsArray = [];
        this.phoneModelArray = [];
        this.dobModelArray = [];
        let testarray;
        let itemval;
        let itemboolval;
        for (let i in this.intakeFormData) {
          let value = this.intakeFormData[i];
          for (let j in value.fields) {
            let label = value.fields[j];
            if (label.displayType == "radiobutton") {
              let radiolabel = label.listLabels.split('~');
              let radioval = label.listValues.split('~');
              for (let j = 0; j < radiolabel.length; j++) {
                radiolist = {
                  text: radiolabel[j],
                  value: radioval[j],
                  name: label.paramColumn,
                  formid: value.formid,
                  documentid: value.documentid
                };
                this.intakeRadioValList.push(radiolist);
              }
            }
            if (label.displayType == "radiobutton-multicolumn") {
              let radiolabel = label.listLabels.split('~');
              let radioval = label.listValues.split('~');
              for (let j = 0; j < radiolabel.length; j++) {
                radiocollist = {
                  text: radiolabel[j],
                  value: radioval[j],
                  name: label.paramColumn,
                  formid: value.formid,
                  documentid: value.documentid,
                  fieldid: label.id
                };
                this.intakeRadioColValList.push(radiocollist);
              }
            }
            if (label.displayType == "checkbox") {
              let checklabel = label.listLabels.split('~');
              let checkval = label.listValues.split('~');
              for (let j = 0; j < checklabel.length; j++) {
                checklist = {
                  text: checklabel[j],
                  value: checkval[j],
                  name: label.paramColumn,
                  formid: value.formid,
                  documentid: value.documentid,
                  fieldid: label.id,
                  isChecked: false
                };
                this.intakeCheckBoxList.push(checklist);
              }
            }
            if (label.displayType == "checkbox-onecolumn") {
              let checklabel = label.listLabels.split('~');
              let checkval = label.listValues.split('~');
              for (let j = 0; j < checklabel.length; j++) {
                checklist = {
                  text: checklabel[j],
                  value: checkval[j],
                  name: label.paramColumn,
                  formid: value.formid,
                  documentid: value.documentid,
                  fieldid: label.id
                };
                this.intakeCheckBoxColList.push(checklist);
              }
            }
            if (label.displayType == "checkbox-twocolumn") {
              let checklabel = label.listLabels.split('~');
              let checkval = label.listValues.split('~');
              for (let j = 0; j < checklabel.length; j++) {
                checkcollist = {
                  text: checklabel[j],
                  value: checkval[j],
                  name: label.paramColumn,
                  formid: value.formid,
                  documentid: value.documentid,
                  fieldid: label.id,
                  isChecked: false
                };
                this.intakeTwocolCheckBoxList.push(checkcollist);
              }
            }
            if (label.displayType == "dropdownbox") {
              let selectlabel = label.listLabels.split('~');
              let selectval = label.listValues.split('~');
              for (let j = 0; j < selectlabel.length; j++) {
                selectlist = {
                  text: selectlabel[j],
                  value: selectval[j],
                  name: label.paramColumn,
                  formid: value.formid,
                  documentid: value.documentid
                };
                this.intakeSelectList.push(selectlist);
              }
            }
            for (const [itemkey, item] of Object.entries(this.updateApptPrepopulateData)) {
              if (item == null || item == undefined) {
                itemval = "";
                itemboolval = false;
              } else {
                itemval = item;
                itemboolval = true;
              }
              if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.id == itemkey) {
                testarray = {
                  value: itemval,
                  id: label.id,
                  paramcolumn: label.paramColumn,
                  documentid: value.documentid
                };
                this.intakeDetailsArray.push(testarray);
              }
              if ((label.displayType == "textbox-3-3-4" || label.displayType == "textbox-3-2-4") && label.id == itemkey) {
                let testFlag = itemval.includes("-");
                let finalphoneval;
                if (testFlag == true) {
                  var phoneval = itemval.split('-');
                  finalphoneval = phoneval[0] + phoneval[1] + phoneval[2];
                } else {
                  finalphoneval = itemval;
                }
                testarray = {
                  value: finalphoneval,
                  id: label.id,
                  paramcolumn: label.paramColumn,
                  documentid: value.documentid
                };
                this.intakePhoneArray.push(testarray);
                let data = {
                  paramcolumn: label.paramColumn,
                  phone1: finalphoneval.slice(0, 3),
                  phone2: finalphoneval.slice(3, 6),
                  phone3: finalphoneval.slice(6, 10)
                };
                this.phoneModelArray.push(data);
              }
              if (label.displayType == "textbox-2-2-4" && label.id == itemkey) {
                if (item == null || item == undefined) {
                  itemval = "";
                  testarray = {
                    value: itemval,
                    id: label.id,
                    paramcolumn: label.paramColumn,
                    documentid: value.documentid
                  };
                  let data = {
                    paramcolumn: label.paramColumn,
                    phone1: itemval.slice(0, 2),
                    phone2: itemval.slice(3, 5),
                    phone3: itemval.slice(6, 10)
                  };
                  this.dobModelArray.push(data);
                } else {
                  itemval = item;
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
                      id: label.id,
                      paramcolumn: label.paramColumn,
                      documentid: value.documentid
                    };
                    let data = {
                      paramcolumn: label.paramColumn,
                      phone1: dobsplitarray[1],
                      phone2: dobsplitarray[2],
                      phone3: dobsplitarray[0]
                    };
                    this.dobModelArray.push(data);
                  } else {
                    // Not contains '-'
                    testarray = {
                      value: itemval,
                      id: label.id,
                      paramcolumn: label.paramColumn,
                      documentid: value.documentid
                    };
                    let data = {
                      paramcolumn: label.paramColumn,
                      phone1: itemval.slice(0, 2),
                      phone2: itemval.slice(3, 5),
                      phone3: itemval.slice(6, 10)
                    };
                    this.dobModelArray.push(data);
                  }
                }
                this.intakeDobArray.push(testarray);
                console.log("this.dobModelArray :: ", this.dobModelArray);
                console.log("this.intakeDobArray :: ", this.intakeDobArray);
              }
              if (label.displayType == "dropdownbox" && label.id == itemkey) {
                let testarray = {
                  value: itemval,
                  id: label.id,
                  paramcolumn: label.paramColumn,
                  documentid: value.documentid
                };
                this.intakeSelectArray.push(testarray);
              }
              if (label.displayType == "signature" && label.id == itemkey) {
                testarray = {
                  value: itemval,
                  id: label.id,
                  paramcolumn: label.paramColumn,
                  documentid: value.documentid
                };
                this.signatureDetailsArray.push(testarray);
              }
              if (label.displayType == "radiobutton" && label.id == itemkey) {
                testarray = {
                  value: itemval,
                  id: label.id,
                  paramcolumn: label.paramColumn,
                  documentid: value.documentid
                };
                this.intakeRadioArray.push(testarray);
              }
              if (label.displayType == "radiobutton-multicolumn" && label.id == itemkey) {
                testarray = {
                  value: itemval,
                  id: label.id,
                  paramcolumn: label.paramColumn,
                  documentid: value.documentid
                };
                this.intakeRadioColArray.push(testarray);
              }
              if (label.displayType == "checkbox-twocolumn" && label.id == itemkey) {
                if (itemval) {
                  let checkboxtwoval = itemval.split('~');
                  for (let i in checkboxtwoval) {
                    this.intakeTwocolCheckBoxList.find(function (v) {
                      return v.value === checkboxtwoval[i];
                    }).isChecked = true;
                  }
                  let checktwotest;
                  this.intakeTwocolCheckBoxList.forEach(item => {
                    // if (item.isChecked) {
                    checktwotest = {
                      boolval: item.isChecked,
                      value: item.value,
                      id: item.fieldid,
                      paramcolumn: item.name,
                      documentid: item.documentid
                    };
                    this.intakeCheckTwocolArray.push(checktwotest);
                    // }
                  });
                }
              }
              if (label.displayType == "checkbox" && label.id == itemkey) {
                if (itemval) {
                  this.intakeCheckBoxList.find(function (v) {
                    return v.value === itemval;
                  }).isChecked = true;
                  let checktest;
                  this.intakeCheckBoxList.forEach(item => {
                    if (item.isChecked) {
                      checktest = {
                        boolval: item.isChecked,
                        value: item.value,
                        id: item.fieldid,
                        paramcolumn: item.name,
                        documentid: item.documentid
                      };
                      this.checkTextboxArray.push(checktest);
                    }
                  });
                }
              }
            }
          }
        }
        console.log("this.intakeTwocolCheckBoxList :: ", this.intakeTwocolCheckBoxList);
        console.log("this.intakeCheckTwocolArray :: ", this.intakeCheckTwocolArray);
        console.log("this.checkTextboxArray :: ", this.checkTextboxArray);
        this.loadFlag = true;
      } else {
        this.loadingService.dismiss();
        this.globalserviceService.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.errorMessage);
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
  intakeDetailsBlur(val, fieldid, paramcolumn, documentId) {
    console.log("intakeDetailsBlur :: ", val);
    if (val == undefined || val == null) {
      if (this.intakeDetailsArray.length > 0) {
        for (let i = 0; i < this.intakeDetailsArray.length; i++) {
          if (this.intakeDetailsArray[i].id == fieldid) {
            this.intakeDetailsArray.splice(i, 1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };
      if (this.intakeDetailsArray.length > 0) {
        for (let i = 0; i < this.intakeDetailsArray.length; i++) {
          if (this.intakeDetailsArray[i].id == fieldid) {
            this.intakeDetailsArray.splice(i, 1);
          }
        }
        this.intakeDetailsArray.push(favtest);
      } else {
        this.intakeDetailsArray.push(favtest);
      }
    }
    if (this.intakeDetailsArray.length > 0) {
      for (let i = 0; i < this.intakeDetailsArray.length; i++) {
        let labelval = this.intakeDetailsArray[i];
        if (this.intakeRadioColArray.length > 0) {
          this.intakeRadioColArray.forEach(item => {
            if (item.id == labelval.id) {
              this.intakeRadioColArray.find(function (v) {
                return v.id == labelval.id;
              }).value = labelval.value;
              this.intakeDetailsArray.splice(i, 1);
            }
          });
        }
        if (this.intakeCheckArray.length > 0) {
          this.intakeCheckArray.forEach(checkitem => {
            if (checkitem.id == labelval.id) {
              this.intakeCheckArray.find(function (v) {
                if (v.oldvalue.indexOf('%TEXTBOX%') !== -1) {
                  // contains other
                  return v.id == labelval.id;
                }
              }).value = labelval.value;
              this.intakeDetailsArray.splice(i, 1);
            }
          });
        }
      }
    }
  }
  intakeTextAreaBlur(val, fieldid, paramcolumn, documentId) {
    if (val == undefined || val == null) {
      if (this.intakeTextAreaArray.length > 0) {
        for (let i = 0; i < this.intakeTextAreaArray.length; i++) {
          if (this.intakeTextAreaArray[i].id == fieldid) {
            this.intakeTextAreaArray.splice(i, 1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };
      if (this.intakeTextAreaArray.length > 0) {
        for (let i = 0; i < this.intakeTextAreaArray.length; i++) {
          if (this.intakeTextAreaArray[i].id == fieldid) {
            this.intakeTextAreaArray.splice(i, 1);
          }
        }
        this.intakeTextAreaArray.push(favtest);
      } else {
        this.intakeTextAreaArray.push(favtest);
      }
    }
  }
  intakeContactPhoneBlur(phone1, phone2, phone3, fieldid, paramcolumn, documentId) {
    if (phone1 == undefined || phone1 == null || phone2 == undefined || phone2 == null || phone3 == undefined || phone3 == null) {
      if (this.intakePhoneArray.length > 0) {
        for (let i = 0; i < this.intakePhoneArray.length; i++) {
          if (this.intakePhoneArray[i].id == fieldid) {
            this.intakePhoneArray.splice(i, 1);
          }
        }
      }
    } else {
      let phonetest;
      if (phone1 == "" || phone2 == "" || phone3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
      }
      if (this.intakePhoneArray.length > 0) {
        for (let i = 0; i < this.intakePhoneArray.length; i++) {
          if (this.intakePhoneArray[i].id == fieldid) {
            this.intakePhoneArray.splice(i, 1);
          }
        }
        this.intakePhoneArray.push(phonetest);
      } else {
        this.intakePhoneArray.push(phonetest);
      }
    }
    console.log("intakeContactPhoneBlur intakePhoneArray :: ", this.intakePhoneArray);
  }
  intakeDobBlur(dob1, dob2, dob3, fieldid, paramcolumn, documentId) {
    console.log("intakeDobBlur intakeDobArray  dob1 :: ", dob1);
    if (dob1 == undefined || dob1 == null || dob2 == undefined || dob2 == null || dob3 == undefined || dob3 == null) {
      if (this.intakeDobArray.length > 0) {
        for (let i = 0; i < this.intakeDobArray.length; i++) {
          if (this.intakeDobArray[i].id == fieldid) {
            this.intakeDobArray.splice(i, 1);
          }
        }
      }
    } else {
      let phonetest;
      if (dob1 == "" || dob2 == "" || dob3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
      } else {
        phonetest = {
          value: dob1 + '/' + dob2 + '/' + dob3,
          id: fieldid,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
      }
      if (this.intakeDobArray.length > 0) {
        for (let i = 0; i < this.intakeDobArray.length; i++) {
          if (this.intakeDobArray[i].id == fieldid) {
            this.intakeDobArray.splice(i, 1);
          }
        }
        this.intakeDobArray.push(phonetest);
      } else {
        this.intakeDobArray.push(phonetest);
      }
    }
    console.log("intakeDobBlur intakeDobArray :: ", this.intakeDobArray);
  }
  intakeRadioButtonChanged(event, fieldid, value, paramcolumn, documentId) {
    let val = event.detail.value;
    let radiotest = {
      value: value,
      id: fieldid,
      paramcolumn: paramcolumn,
      documentid: documentId
    };
    if (this.intakeRadioArray.length > 0) {
      for (let i = 0; i < this.intakeRadioArray.length; i++) {
        if (this.intakeRadioArray[i].id == fieldid) {
          this.intakeRadioArray.splice(i, 1);
        }
      }
      this.intakeRadioArray.push(radiotest);
    } else {
      this.intakeRadioArray.push(radiotest);
    }
    console.log("radioButtonChanged intakeRadioArray :: ", this.intakeRadioArray);
  }
  intakeRadioColButtonChanged(event, fieldid, value, text, paramcolumn, documentId) {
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
        oldvalue: text,
        paramcolumn: paramcolumn,
        documentid: documentId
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
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };
      let boolval2 = false;
      if (this.intakeRadioColArray.length > 0) {
        for (let i = 0; i < this.intakeRadioColArray.length; i++) {
          if (this.intakeRadioColArray[i].id == fieldid) {
            if (this.intakeRadioColArray[i].value.indexOf(' : ') !== -1) {
              // contains other
              boolval2 = true;
            } else {
              this.intakeRadioColArray.splice(i, 1);
              boolval2 = false;
            }
          }
        }
        if (boolval2 == false) {
          this.intakeRadioColArray.push(radiotest);
        }
      } else {
        this.intakeRadioColArray.push(radiotest);
      }
    } else {
      let radioselval;
      Object.keys(this.intakeRadioColValList).forEach(key => {
        if (this.intakeRadioColValList[key].fieldid == fieldid) {
          radioselval = this.intakeRadioColValList[key].text;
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
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };
      if (this.intakeRadioColArray.length > 0) {
        for (let i = 0; i < this.intakeRadioColArray.length; i++) {
          if (this.intakeRadioColArray[i].id == fieldid) {
            this.intakeRadioColArray.splice(i, 1);
          }
        }
        this.intakeRadioColArray.push(radiotest);
      } else {
        this.intakeRadioColArray.push(radiotest);
      }
      if (this.radioTextboxArray.length > 0) {
        for (let i = 0; i < this.radioTextboxArray.length; i++) {
          if (this.radioTextboxArray[i].id == fieldid) {
            this.radioTextboxArray.splice(i, 1);
          }
        }
      }
      if (this.intakeDetailsArray.length > 0) {
        for (let i = 0; i < this.intakeDetailsArray.length; i++) {
          if (this.intakeDetailsArray[i].id == fieldid) {
            this.intakeDetailsArray.splice(i, 1);
          }
        }
      }
    }
    // console.log("radioButtonChanged this.radioTextboxArray ::", this.radioTextboxArray);
    // console.log("radioButtonChanged this.intakeRadioColArray ::", this.intakeRadioColArray);
    // console.log("radioButtonChanged this.intakeDetailsArray ::", this.intakeDetailsArray);
  }
  intakeCheckboxChanged(event, fieldid, value, paramcolumn, documentId) {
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
          oldvalue: value,
          paramcolumn: paramcolumn,
          documentid: documentId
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
          oldvalue: value,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
        if (this.intakeCheckArray.length > 0) {
          for (let i = 0; i < this.intakeCheckArray.length; i++) {
            if (this.intakeCheckArray[i].id == fieldid && this.intakeCheckArray[i].oldvalue == value) {
              this.intakeCheckArray.splice(i, 1);
            }
          }
          this.intakeCheckArray.push(radiotest);
        } else {
          this.intakeCheckArray.push(radiotest);
        }
      } else {
        let radioselval;
        Object.keys(this.intakeCheckBoxList).forEach(key => {
          if (this.intakeCheckBoxList[key].fieldid == fieldid) {
            radioselval = this.intakeCheckBoxList[key].value;
            if (this.checkTextboxArray.length > 0) {
              for (let i = 0; i < this.checkTextboxArray.length; i++) {
                if (this.checkTextboxArray[i].id == fieldid) {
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
        if (this.intakeCheckArray.length > 0) {
          for (let i = 0; i < this.intakeCheckArray.length; i++) {
            if (this.intakeCheckArray[i].id == fieldid && this.intakeCheckArray[i].oldvalue == value) {
              this.intakeCheckArray.splice(i, 1);
            }
          }
        }
      }
    } else {
      let checktest = {
        boolval: bool,
        value: value,
        id: fieldid,
        oldvalue: value,
        paramcolumn: paramcolumn,
        documentid: documentId
      };
      let boolval = false;
      if (this.intakeCheckArray.length > 0) {
        for (let i = 0; i < this.intakeCheckArray.length; i++) {
          if (this.intakeCheckArray[i].id == fieldid) {
            if (this.intakeCheckArray[i].value == "") {
              this.intakeCheckArray.splice(i, 1);
              boolval = false;
            } else if (this.intakeCheckArray[i].value == value && (bool == false || bool == undefined)) {
              this.intakeCheckArray.splice(i, 1);
              boolval = true;
            } else if (this.intakeCheckArray[i].value == value && bool == true) {
              this.intakeCheckArray.splice(i, 1);
              boolval = false;
            }
          }
        }
        if (boolval == false) {
          this.intakeCheckArray.push(checktest);
        }
      } else {
        this.intakeCheckArray.push(checktest);
      }
    }
  }
  intakeCheckboxColChanged(event, fieldid, value, paramcolumn, documentId) {
    let bool = event.detail.checked;
    let val;
    let string = value;
    let checktest = {
      boolval: bool,
      value: value,
      id: fieldid,
      paramcolumn: paramcolumn,
      documentid: documentId
    };
    console.log("checktest :: ", checktest);
    let boolval = false;
    if (this.intakeCheckColArray.length > 0) {
      for (let i = 0; i < this.intakeCheckColArray.length; i++) {
        if (this.intakeCheckColArray[i].id == fieldid) {
          if (this.intakeCheckColArray[i].value == value && (bool == false || bool == undefined)) {
            this.intakeCheckColArray.splice(i, 1);
            boolval = true;
          } else if (this.intakeCheckColArray[i].value == "") {
            this.intakeCheckColArray.splice(i, 1);
            boolval = false;
          }
        }
      }
      if (boolval == false) {
        this.intakeCheckColArray.push(checktest);
      }
    } else {
      this.intakeCheckColArray.push(checktest);
    }
  }
  intakeCheckTwoColChanged(event, fieldid, value, paramcolumn, documentId) {
    let bool = event.detail.checked;
    let val = event.detail.value;
    let checktest = {
      boolval: bool,
      value: value,
      id: fieldid,
      paramcolumn: paramcolumn,
      documentid: documentId
    };
    let boolval = false;
    if (this.intakeCheckTwocolArray.length > 0) {
      for (let i = 0; i < this.intakeCheckTwocolArray.length; i++) {
        if (this.intakeCheckTwocolArray[i].id == fieldid) {
          if (this.intakeCheckTwocolArray[i].value == "") {
            this.intakeCheckTwocolArray.splice(i, 1);
            boolval = false;
          } else if (this.intakeCheckTwocolArray[i].value === value && (bool == false || bool == undefined)) {
            this.intakeCheckTwocolArray.splice(i, 1);
            boolval = true;
          } else if (this.intakeCheckTwocolArray[i].value === value && bool == true) {
            this.intakeCheckTwocolArray.splice(i, 1);
            boolval = false;
          }
        }
      }
      if (boolval == false) {
        this.intakeCheckTwocolArray.push(checktest);
      }
    } else {
      this.intakeCheckTwocolArray.push(checktest);
    }
    console.log("checkTwoColChanged intakeCheckTwocolArray :: ", this.intakeCheckTwocolArray);
  }
  intakeSelectChanged(event, fieldid, paramcolumn, documentId) {
    let val = event.detail.value;
    if (val == undefined || val == null) {
      if (this.intakeSelectArray.length > 0) {
        for (let i = 0; i < this.intakeSelectArray.length; i++) {
          if (this.intakeSelectArray[i].id == fieldid) {
            this.intakeSelectArray.splice(i, 1);
          }
        }
      }
    } else {
      let seltest = {
        value: val,
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };
      if (this.intakeSelectArray.length > 0) {
        for (let i = 0; i < this.intakeSelectArray.length; i++) {
          if (this.intakeSelectArray[i].id == fieldid) {
            this.intakeSelectArray.splice(i, 1);
          }
        }
        this.intakeSelectArray.push(seltest);
      } else {
        this.intakeSelectArray.push(seltest);
      }
      console.log("selectChanged intakeSelectArray :: ", this.intakeSelectArray);
    }
  }
  segmentChanged(event, sliderid, paramcolumn, documentId) {
    let val = event.detail.value;
    let favtest = {
      answer: val,
      questionId: sliderid,
      paramcolumn: paramcolumn,
      documentid: documentId
    };
    if (this.intakeValuesArray.length > 0) {
      for (let i = 0; i < this.intakeValuesArray.length; i++) {
        if (this.intakeValuesArray[i].questionId == sliderid) {
          this.intakeValuesArray.splice(i, 1);
        }
      }
      this.intakeValuesArray.push(favtest);
    } else {
      this.intakeValuesArray.push(favtest);
    }
    console.log("segmentChanged intakeValuesArray :: ", this.intakeValuesArray);
  }
  // nextClicked(documentId) {
  //   if (this.intakeDocumentsList.length > 1) {
  //     for (let i=0; i<this.intakeDocumentsList.length; i++) {
  //       if (this.intakeDocumentsList[i] == documentId) {
  //         this.selectedIndex = this.selectedIndex + 1;
  //         this.getCustomerRegistration(this.intakeDocumentsList[i+1]);
  //       }
  //     }
  //   }
  //   else {
  //     this.updateSuccessAlert();
  //   }
  //   console.log(" next this.documentId : ", documentId);
  //   console.log(" next this.selectedIndex : ", this.selectedIndex);
  //   console.log(" next this.intakeDocumentsList.length : ", this.intakeDocumentsList.length);
  // }
  nextClicked(documentId) {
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
    let signatureValid = false;
    this.intaketextboxValid = false;
    this.intaketextboxValidate = false;
    this.intaketextareaValid = false;
    this.intakephoneValid = false;
    this.intakedobValid = false;
    this.intakedobValidate = false;
    this.intakeradioValid = false;
    this.intakecheckboxValid = false;
    this.intakeselectValid = false;
    this.intakecheckboxtwocolValid = false;
    this.intakecheckboxcolValid = false;
    this.intakeradiocolValid = false;
    this.intakesignatureValid = false;
    this.intaketextbox_array = [];
    this.intaketextarea_array = [];
    this.intakephone_array = [];
    this.intakedob_array = [];
    this.intakeradio_array = [];
    this.intakeradiocol_array = [];
    this.intakecheckbox_array = [];
    this.intakeselect_array = [];
    this.intakecheckboxcol_array = [];
    this.intakecheckboxtwocol_array = [];
    this.intakesignature_array = [];
    let selval;
    for (let i in this.intakeFormData) {
      let item = this.intakeFormData[i];
      for (let i in item.fields) {
        let label = item.fields[i];
        if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.validateRequired == "Y") {
          textboxValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRulesList,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intaketextbox_array.push(selval);
        }
        if ((label.displayType == "textbox-3-3-4" || label.displayType == "textbox-3-2-4") && label.validateRequired == "Y") {
          phoneValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRulesList,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakephone_array.push(selval);
        }
        if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y") {
          dobValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRulesList,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakedob_array.push(selval);
        }
        if (label.displayType == "textarea" && label.required == "Y") {
          textareaValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intaketextarea_array.push(selval);
        }
        if (label.displayType == "radiobutton" && label.required == "Y") {
          radioValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakeradio_array.push(selval);
        }
        if (label.displayType == "radiobutton-multicolumn" && label.required == "Y") {
          radiocolValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakeradiocol_array.push(selval);
        }
        if (label.displayType == "checkbox" && label.required == "Y") {
          checkValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakecheckbox_array.push(selval);
        }
        if (label.displayType == "dropdownbox" && label.required == "Y") {
          selectValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakeselect_array.push(selval);
        }
        if (label.displayType == "checkbox-onecolumn" && label.required == "Y") {
          checkcolValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakecheckboxcol_array.push(selval);
        }
        if (label.displayType == "checkbox-twocolumn" && label.required == "Y") {
          checktwocolValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakecheckboxtwocol_array.push(selval);
        }
        if (label.displayType == "signature" && label.required == "Y") {
          signatureValid = true;
          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          };
          this.intakesignature_array.push(selval);
        }
      }
      ;
    }
    // console.log("intaketextbox_array :: ", this.intaketextbox_array);
    // console.log("intaketextarea_array :: ", this.intaketextarea_array);
    // console.log("intakephone_array :: ", this.intakephone_array);
    // console.log("intakedob_array :: ", this.intakedob_array);
    // console.log("intakeradio_array :: ", this.intakeradio_array);
    // console.log("intakeradiocol_array :: ", this.intakeradiocol_array);
    // console.log("intakeselect_array :: ", this.intakeselect_array);
    // console.log("intakecheckbox_array :: ", this.intakecheckbox_array);
    // console.log("intakecheckboxcol_array :: ", this.intakecheckboxcol_array);
    // console.log("intakeCheckColArray :: ", this.intakeCheckColArray);
    // console.log("intakecheckboxtwocol_array :: ", this.intakecheckboxtwocol_array);
    if (this.intakeDetailsArray.length > 0) {
      for (let w in this.intakeDetailsArray) {
        let labelval = this.intakeDetailsArray[w];
        for (let i = 0; i < this.intaketextbox_array.length; i++) {
          if (parseInt(this.intaketextbox_array[i].id) === parseInt(labelval.id)) {
            this.intaketextbox_array.find(function (v) {
              return v.id == labelval.id;
            }).fieldval = labelval.value;
            if (!this.intaketextbox_array[i].fieldval && this.intaketextbox_array[i].required == "N") {
              this.intaketextbox_array.splice(i, 1);
            } else if (this.intaketextbox_array[i].fieldval) {
              let regexResult = this.globalserviceService.regexValidation(this.intaketextbox_array[i].validationrules, labelval.value);
              if (regexResult) {
                this.intaketextbox_array.splice(i, 1);
              }
            }
          } else {
            this.intaketextbox_array.splice(i, 1);
          }
        }
      }
      ;
    } else {
      this.intaketextbox_array = [];
    }
    if (textareaValid && this.intakeTextAreaArray.length == 0) {
      this.intaketextareaValid = true;
    } else if (this.intakeTextAreaArray.length > 0) {
      for (let w in this.intakeTextAreaArray) {
        let label1 = this.intakeTextAreaArray[w];
        for (let i = 0; i < this.intaketextarea_array.length; i++) {
          if (label1.id == this.intaketextarea_array[i].id && label1.value !== "") {
            this.intaketextarea_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.intaketextarea_array[i].fieldval == "") {
              this.intaketextareaValid = true;
            } else {
              this.intaketextarea_array.splice(i, 1);
              if (this.intaketextarea_array.length == 0) {
                this.intaketextareaValid = false;
              } else {
                this.intaketextareaValid = true;
              }
            }
          } else {
            this.intaketextareaValid = true;
          }
        }
      }
      ;
    }
    if (phoneValid && this.intakePhoneArray.length == 0) {
      this.intakephoneValid = true;
    } else if (this.intakePhoneArray.length > 0) {
      for (let w in this.intakePhoneArray) {
        let label1 = this.intakePhoneArray[w];
        for (let i = 0; i < this.intakephone_array.length; i++) {
          if (label1.id == this.intakephone_array[i].id && label1.value !== "") {
            this.intakephone_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.intakephone_array[i].fieldval == "") {
              this.intakephoneValid = true;
            } else {
              if (this.intakephone_array[i].fieldval) {
                let regexResult = this.globalserviceService.regexValidation(this.intakephone_array[i].validationrules, label1.value);
                if (regexResult) {
                  this.intakephone_array.splice(i, 1);
                  if (this.intakephone_array.length == 0) {
                    this.intakephoneValid = false;
                  } else {
                    this.intakephoneValid = true;
                  }
                } else {
                  this.intakephoneValid = true;
                }
              }
            }
          } else {
            this.intakephoneValid = true;
          }
        }
      }
      ;
    }
    if (dobValid && this.intakeDobArray.length == 0) {
      this.intakedobValid = true;
    } else if (this.intakeDobArray.length > 0) {
      for (let w in this.intakeDobArray) {
        let labelval = this.intakeDobArray[w];
        for (let i = 0; i < this.intakedob_array.length; i++) {
          if (this.intakedob_array[i].validateRequired == "Y") {
            if (this.intakedob_array[i].id == labelval.id) {
              this.intakedob_array.find(function (v) {
                return v.id == labelval.id;
              }).fieldval = labelval.value;
              if (this.intakedob_array[i].fieldval == "") {
                this.intakedobValid = true;
              } else {
                this.intakedobValid = true;
                var validflag = false;
                validflag = this.globalserviceService.dateValidations(this.intakedob_array[i].validationrules, this.intakedob_array[i].fieldval);
                console.log("intake date validflag :: ", validflag);
                if (validflag) {
                  this.intakedob_array.splice(i, 1);
                }
                // if (validflag == false) {
                //   this.intakedobValidate = true;
                //   this.intakedobValid = false;
                // } else {
                //   this.intakedobValidate = false;
                //   this.intakedob_array.splice(i,1);
                //   if (this.intakedob_array.length == 0) {
                //     this.intakedobValid = false;
                //   } else {
                //     this.intakedobValid = true;
                //   }
                // }
              }
            }
          } else {
            this.intakedobValid = true;
            this.intakedobValidate = false;
            this.intakedob_array.splice(i, 1);
          }
        }
      }
      ;
    }
    if (radioValid && this.intakeRadioArray.length == 0) {
      this.intakeradioValid = true;
    } else if (this.intakeRadioArray.length > 0) {
      for (let w in this.intakeRadioArray) {
        let label1 = this.intakeRadioArray[w];
        for (let i = 0; i < this.intakeradio_array.length; i++) {
          if (label1.id == this.intakeradio_array[i].id && label1.value !== "") {
            this.intakeradio_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.intakeradio_array[i].fieldval == "") {
              this.intakeradioValid = true;
            } else {
              this.intakeradio_array.splice(i, 1);
              if (this.intakeradio_array.length == 0) {
                this.intakeradioValid = false;
              } else {
                this.intakeradioValid = true;
              }
            }
          } else {
            this.intakeradioValid = true;
          }
        }
      }
      ;
    }
    if (radiocolValid && this.intakeRadioColArray.length == 0) {
      this.intakeradiocolValid = true;
    } else if (this.intakeRadioColArray.length > 0) {
      for (let w in this.intakeRadioColArray) {
        let label1 = this.intakeRadioColArray[w];
        for (let i = 0; i < this.intakeradiocol_array.length; i++) {
          if (label1.id == this.intakeradiocol_array[i].id && label1.value !== "") {
            this.intakeradiocol_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.intakeradiocol_array[i].fieldval == "") {
              this.intakeradiocolValid = true;
            } else {
              this.intakeradiocol_array.splice(i, 1);
              if (this.intakeradiocol_array.length == 0) {
                this.intakeradiocolValid = false;
              } else {
                this.intakeradiocolValid = true;
              }
            }
          } else {
            this.intakeradiocolValid = true;
          }
        }
      }
      ;
    }
    if (checkValid && this.intakeCheckArray.length == 0) {
      this.intakecheckboxValid = true;
    } else if (this.intakeCheckArray.length > 0) {
      for (let w in this.intakeCheckArray) {
        let label1 = this.intakeCheckArray[w];
        for (let i = 0; i < this.intakecheckbox_array.length; i++) {
          if (label1.id == this.intakecheckbox_array[i].id && label1.value !== "") {
            this.intakecheckbox_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.intakecheckbox_array[i].fieldval == "") {
              this.intakecheckboxValid = true;
            } else {
              this.intakecheckbox_array.splice(i, 1);
              if (this.intakecheckbox_array.length == 0) {
                this.intakecheckboxValid = false;
              } else {
                this.intakecheckboxValid = true;
              }
            }
          } else {
            this.intakecheckboxValid = true;
          }
        }
      }
      ;
    }
    if (selectValid && this.intakeSelectArray.length == 0) {
      this.intakeselectValid = true;
    } else if (this.intakeSelectArray.length > 0) {
      for (let w in this.intakeSelectArray) {
        let label1 = this.intakeSelectArray[w];
        for (let i = 0; i < this.intakeselect_array.length; i++) {
          if (label1.id == this.intakeselect_array[i].id && label1.value !== "") {
            this.intakeselect_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.intakeselect_array[i].fieldval == "") {
              this.intakeselectValid = true;
            } else {
              this.intakeselect_array.splice(i, 1);
              if (this.intakeselect_array.length == 0) {
                this.intakeselectValid = false;
              } else {
                this.intakeselectValid = true;
              }
            }
          } else {
            this.intakeselectValid = true;
          }
        }
      }
      ;
    }
    if (checkcolValid && this.intakeCheckColArray.length == 0) {
      this.intakecheckboxcolValid = true;
    } else if (this.intakeCheckColArray.length > 0) {
      if (this.intakeCheckColArray[0].boolval == true) {
        this.intakecheckboxcolValid = false;
        this.intakecheckboxcol_array.splice(0, 1);
      } else {
        this.intakecheckboxcolValid = true;
      }
    }
    if (checktwocolValid && this.intakeCheckTwocolArray.length == 0) {
      this.intakecheckboxtwocolValid = true;
    } else if (this.intakeCheckTwocolArray.length > 0) {
      for (let w in this.intakeCheckTwocolArray) {
        let label1 = this.intakeCheckTwocolArray[w];
        for (let i = 0; i < this.intakecheckboxtwocol_array.length; i++) {
          if (label1.id == this.intakecheckboxtwocol_array[i].id && label1.value !== "") {
            this.intakecheckboxtwocol_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            if (this.intakecheckboxtwocol_array[i].fieldval == "") {
              this.intakecheckboxtwocolValid = true;
            } else {
              this.intakecheckboxtwocol_array.splice(i, 1);
              if (this.intakecheckboxtwocol_array.length == 0) {
                this.intakecheckboxtwocolValid = false;
              } else {
                this.intakecheckboxtwocolValid = true;
              }
            }
          } else {
            this.intakecheckboxtwocolValid = true;
          }
        }
        // console.log("inside intakecheckboxtwocol_array :: ", this.intakecheckboxtwocol_array);
      }
      ;
    }
    if (signatureValid && this.signatureDetailsArray.length == 0) {
      this.intakesignatureValid = true;
    } else {
      this.intakesignatureValid = false;
      this.intakesignature_array.splice(0, 1);
    }
    console.log("inside intaketextbox_array :: ", this.intaketextbox_array.length);
    console.log("inside intaketextarea_array :: ", this.intaketextarea_array.length);
    console.log("inside intakephone_array :: ", this.intakephone_array.length);
    console.log("inside intakedob_array :: ", this.intakedob_array.length);
    console.log("inside intakeradio_array :: ", this.intakeradio_array.length);
    console.log("inside intakeradiocol_array :: ", this.intakeradiocol_array.length);
    console.log("inside intakecheckbox_array :: ", this.intakecheckbox_array.length);
    console.log("inside intakeselect_array :: ", this.intakeselect_array.length);
    console.log("inside intakecheckboxcol_array :: ", this.intakecheckboxcol_array.length);
    console.log("inside intakecheckboxtwocol_array :: ", this.intakecheckboxtwocol_array.length);
    console.log("inside intakesignature_array :: ", this.intakesignature_array.length);
    // console.log("intakeDetailsArray :: ", this.intakeDetailsArray);
    //    console.log("intakePhoneArray :: ", this.intakePhoneArray);
    //    console.log("intakeRadioArray :: ", this.intakeRadioArray);
    //    console.log("intakeRadioColArray :: ", this.intakeRadioColArray);
    //    console.log("intakeradio_array :: ", this.intakeradio_array);
    //    console.log("intakeradiocol_array :: ", this.intakeradiocol_array);
    //    console.log("intakeCheckArray :: ", this.intakeCheckArray);
    //    console.log("intakeSelectArray :: ", this.intakeSelectArray);
    //    console.log("intakeTextAreaArray :: ", this.intakeTextAreaArray);
    //    // console.log("intakeCheckColArray :: ", this.intakeCheckColArray);
    //    console.log("intakeDobArray :: ", this.intakeDobArray);
    // console.log("intakeCheckTwocolArray :: ", this.intakeCheckTwocolArray);
    //    console.log("intakeValuesArray :: ", this.intakeValuesArray);
    if (this.intaketextbox_array.length == 0 && this.intaketextarea_array.length == 0 && this.intakephone_array.length == 0 && this.intakedob_array.length == 0 && this.intakeradio_array.length == 0 && this.intakeradiocol_array.length == 0 && this.intakecheckbox_array.length == 0 && this.intakeselect_array.length == 0 && this.intakecheckboxcol_array.length == 0 && this.intakecheckboxtwocol_array.length == 0 && this.intakesignature_array.length == 0) {
      for (let j in this.intakeDetailsArray) {
        let label = this.intakeDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.intakePhoneArray) {
        let label = this.intakePhoneArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.intakeRadioArray) {
        let label = this.intakeRadioArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.intakeRadioColArray) {
        let label = this.intakeRadioColArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.intakeSelectArray) {
        let label = this.intakeSelectArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.intakeTextAreaArray) {
        let label = this.intakeTextAreaArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      for (let j in this.intakeCheckColArray) {
        let label = this.intakeCheckColArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.boolval;
      }
      for (let j in this.intakeDobArray) {
        let label = this.intakeDobArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      let checkvalue;
      checkvalue = "";
      for (let i in this.intakeCheckArray) {
        let label = this.intakeCheckArray[i];
        checkvalue = checkvalue + '~' + label.value;
        if (checkvalue.charAt(0) == '~') {
          checkvalue = checkvalue.substr(1);
        }
        finalparams = finalparams + "|" + label.id + "~" + checkvalue;
      }
      ;
      let checktwocolvalue;
      let checktwocolid;
      checktwocolvalue = "";
      checktwocolid = "";
      let duplicateArray = new Array();
      let finalTwoColArray = new Array();
      duplicateArray = this.intakeCheckTwocolArray.filter((obj, pos, arr) => {
        return arr.map(mapObj => mapObj.id).indexOf(obj.id) == pos;
      });
      // console.log(duplicateArray);
      duplicateArray.forEach(item => {
        var targetID = [item.id];
        let result = this.intakeCheckTwocolArray.filter(e => {
          return targetID.includes(e.id);
        }).map(person => ({
          id: person.id,
          value: person.value,
          boolval: person.boolval
        }));
        finalTwoColArray.push(result);
      });
      // console.log("finalTwoColArray :: ", finalTwoColArray);
      finalTwoColArray.forEach(item => {
        checktwocolvalue = "";
        checktwocolid = "";
        for (let j = 0; j < item.length; j++) {
          let label = item[j];
          checktwocolid = label.id;
          if (label.boolval) {
            checktwocolvalue = checktwocolvalue + '~' + label.value;
            if (checktwocolvalue.charAt(0) == '~') {
              checktwocolvalue = checktwocolvalue.substr(1);
            }
          }
        }
        finalparams = finalparams + "|" + checktwocolid + "~" + checktwocolvalue;
      });
      for (let j in this.signatureDetailsArray) {
        let label = this.signatureDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }
      finalparams = finalparams.substring(1);
      console.log("finalparams :: ", finalparams);
      this.intakeSubmitCode(finalparams, documentId);
    }
  }
  intakeSubmitCode(inputdata, documentId) {
    this.loadingService.present();
    let form;
    if (this.intakeDocumentsList.length == parseInt(documentId)) {
      form = {
        clientCode: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.clientCode,
        customerId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.customerId,
        scheduleId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.scheduleId,
        inputParamValues: inputdata,
        documentId: parseInt(documentId),
        formId: null,
        device: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.onlinedevice,
        serviceId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.serviceId,
        token: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.token,
        transId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.transId,
        finalSubmission: "Y"
      };
    } else {
      form = {
        clientCode: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.clientCode,
        customerId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.customerId,
        scheduleId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.scheduleId,
        inputParamValues: inputdata,
        documentId: parseInt(documentId),
        formId: null,
        device: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.onlinedevice,
        serviceId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.serviceId,
        token: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.token,
        transId: _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.transId
      };
    }
    let APIToken = this.globalserviceService.createCCSessionId("updateCustomerMetaInfo");
    this.appresourceService.updateCustomerMetaInfo(form, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.transId, APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log('updateCustomerMetaInfo: ', result);
      let response = result['data'];
      if (result.status) {
        this.loadingService.dismiss();
        if (this.intakeDocumentsList.length > 1 && this.selectedIndex + 1 < this.intakeDocumentsList.length) {
          for (let i = 0; i < this.intakeDocumentsList.length; i++) {
            if (this.intakeDocumentsList[i] == documentId) {
              this.selectedIndex = this.selectedIndex + 1;
              this.getCustomerRegistration(this.intakeDocumentsList[i + 1]);
            }
          }
        } else {
          this.storage.get('kioskMobilePageStates').then(pageValue => {
            let pageId = 0;
            pageValue.forEach(item => {
              if (item.pageName === "Forms - Intake Form Submission") {
                pageId = item.id;
              }
            });
            this.globalserviceService.updateTransaction(pageId);
          });
          this.updateSuccessAlert();
        }
        console.log(" next this.documentId : ", documentId);
        console.log(" next this.selectedIndex : ", this.selectedIndex);
        console.log(" next this.intakeDocumentsList.length : ", this.intakeDocumentsList.length);
      } else {
        this.loadingService.dismiss();
        this.globalserviceService.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.internetErrorMessage);
      } else {
        this.globalserviceService.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_12__.GlobalconstService.errorMessage);
      }
    });
  }
  backClicked(documentId) {
    if (this.intakeDocumentsList.length > 1) {
      for (let i = 0; i < this.intakeDocumentsList.length; i++) {
        if (this.intakeDocumentsList[i] == documentId) {
          this.selectedIndex = this.selectedIndex - 1;
          this.intakeDocuments = [];
          this.intakeFormData = [];
          this.getCustomerRegistration(this.intakeDocumentsList[i - 1]);
        }
      }
    }
    console.log(" back this.documentId : ", documentId);
    console.log(" back this.selectedIndex : ", this.selectedIndex);
    console.log(" back this.intakeDocumentsList.length : ", this.intakeDocumentsList.length);
  }
  logoutClicked() {
    this.router.navigate(['/apphome']);
  }
  exitClicked() {
    if (this.selectedIndex == 0) {
      this.exitFirstDocsAlert();
    } else if (this.selectedIndex > 0) {
      this.exitOtherDocsAlert();
    } else {
      this.router.navigate(['/apphome']);
    }
  }
  updateSuccessAlert() {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this.alertController.create({
        header: 'Update Success',
        subHeader: '',
        message: "Your details successfully updated.",
        cssClass: 'alertcss',
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: () => {
            _this.router.navigate(['/apphome']);
          }
        }]
      });
      yield alert.present();
    })();
  }
  exitFirstDocsAlert() {
    var _this2 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this2.alertController.create({
        header: 'Warning',
        subHeader: '',
        message: "Your intake form is not completed and not saved.",
        cssClass: 'alertcss',
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: () => {
            _this2.router.navigate(['/apphome']);
          }
        }]
      });
      yield alert.present();
    })();
  }
  exitOtherDocsAlert() {
    var _this3 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this3.alertController.create({
        header: 'Warning',
        subHeader: '',
        message: "Your Intake Form is not completed. However your data is saved up to previous page and you can resume later.",
        cssClass: 'alertcss',
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: () => {
            _this3.router.navigate(['/apphome']);
          }
        }]
      });
      yield alert.present();
    })();
  }
  alertPopup(message) {
    var _this4 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this4.alertController.create({
        header: 'Alert',
        subHeader: '',
        message: message,
        cssClass: 'alertcss',
        buttons: [{
          text: 'Ok',
          cssClass: 'alertButton',
          handler: blah => {
            _this4.router.navigate(['/apphome']);
          }
        }]
      });
      yield alert.present();
    })();
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.AlertController
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_14__.LoadingService
  }, {
    type: _angular_common_http__WEBPACK_IMPORTED_MODULE_8__.HttpClient
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_9__.Storage
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_13__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_11__.GlobalserviceService
  }], this.propDecorators = {
    canvasRef: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_4__.ViewChild,
      args: ['signaturePadCanvas']
    }]
  }, this);
}, _staticBlock());
IntakeformsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
  selector: 'app-intakeforms',
  template: _intakeforms_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_intakeforms_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], IntakeformsPage);


/***/ }),

/***/ 16544:
/*!**************************************************************************!*\
  !*** ./src/app/formsmodule/intakeforms/intakeforms.page.html?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n        <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n\r\n  <ion-row class=\"marTop30\">\r\n    <ion-col size-sm=\"10\" sm=\"0\"></ion-col>\r\n    <ion-col size-sm=\"2\" sm=\"12\"s>\r\n      <ion-button fill=\"clear\" class=\"noButton\" (click)=\"logoutClicked()\">Logout</ion-button>\r\n    </ion-col>\r\n  </ion-row>\r\n\r\n  <section class=\"wrapper\" *ngFor=\"let itemdocs of intakeDocuments\">\r\n    <div class=\"main_header\"><h1>{{itemdocs.documentName}}</h1></div>\r\n\r\n    <div class=\"prpage_container\">\r\n      <div class=\"highlight\">\r\n        <div class=\"surform_style\" *ngFor=\"let formkey of Object.keys(itemdocs.forms)\">\r\n          <div class=\"fontXLarge align_left marTop10 marBot10\"><b>{{itemdocs.forms[formkey].formName}}</b></div>\r\n\r\n          <div class=\"prloginbox marTop10\" *ngFor=\"let item of itemdocs.forms[formkey].fields; let i=index\">\r\n\r\n\r\n            <!-- ***** textbox & textbox-4 ***** -->\r\n              <div *ngIf=\"item.displayType == 'textbox' || item.displayType == 'textbox-4' || item.displayType == 'password'\">\r\n                <ion-row>\r\n                  <ion-col size=\"12\" size-sm=\"6\">\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                <!-- </ion-row>\r\n                <ion-row> -->\r\n                  <ion-col *ngIf=\"item.displayType == 'password'\" size=\"12\" size-sm=\"6\">\r\n                    <ion-input type=\"password\" inputmode=\"numeric\" name=\"textboxval[{{i}}]\" id=\"surveyinputmodel\" (change)=\"intakeDetailsBlur($any($event.target).value, item.id, item.paramColumn, itemdocs.documentId)\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                  </ion-col>\r\n                  <ion-col size=\"12\" size-sm=\"6\" *ngIf=\"item.displayType == 'textbox' || item.displayType == 'textbox-4'\">\r\n                    <ng-container *ngFor=\"let key of Object.keys(updateApptPrepopulateData)\">\r\n                      <ng-container *ngIf=\"item.id == key\">\r\n                        <ng-container *ngIf=\"item.validationRulesList == 'numeric' || item.validationRulesList == 'digits'\">\r\n                          <ion-input type=\"tel\" name=\"textboxval[{{i}}]\" id=\"surveyinputmodel\" (change)=\"intakeDetailsBlur($any($event.target).value, item.id, item.paramColumn, itemdocs.documentId)\" value=\"{{updateApptPrepopulateData[key]}}\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                        </ng-container>\r\n                        <ng-container *ngIf=\"item.validationRulesList !== 'numeric' && item.validationRulesList !== 'digits'\">\r\n                          <ion-input type=\"text\" autocapitalize=\"words\" name=\"textboxval[{{i}}]\" id=\"surveyinputmodel\" (change)=\"intakeDetailsBlur($any($event.target).value, item.id, item.paramColumn, itemdocs.documentId)\" value=\"{{updateApptPrepopulateData[key]}}\" maxlength=\"{{item.validateMaxChars}}\"></ion-input>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intaketextbox_array\">\r\n                  <ng-container *ngIf=\"errval.id == item.id && errval.documentid == itemdocs.documentId\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </div>\r\n\r\n\r\n            <!-- ***** textarea ***** -->\r\n              <div *ngIf=\"item.displayType == 'textarea'\">\r\n                <ion-row>\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                <!-- </ion-row>\r\n                <ion-row> -->\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <ion-textarea rows=\"5\" cols=\"30\" [(ngModel)]=\"textareaval[k]\" name=\"textareaval[{{k}}]\" id=\"textarea\" (change)=\"intakeTextAreaBlur(textareaval[k], item.id, item.paramColumn, itemdocs.documentId)\"></ion-textarea>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intaketextarea_array\">\r\n                  <p *ngIf=\"intaketextareaValid == true && errval.id == item.id && errval.fieldval == ''\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                </div>\r\n              </div>\r\n\r\n\r\n            <!-- ***** textbox-3-3-4 ***** -->\r\n              <div *ngIf=\"item.displayType == 'textbox-3-3-4'\">\r\n                <ion-row>\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                <!-- </ion-row>\r\n                <ion-row> -->\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <ng-container *ngFor=\"let phoneinput of phoneModelArray;let i=index\">\r\n                      <div>\r\n                        <ng-container *ngFor=\"let key of Object.keys(updateApptPrepopulateData)\">\r\n                          <ng-container *ngIf=\"item.id == key && item.paramColumn == phoneinput.paramcolumn\">\r\n                            <div style=\"display: inline-flex;\">\r\n                              <ion-input type=\"tel\"#myInput1 [(ngModel)]=\"phoneModelArray[i].phone1\" id=\"surveycontphone1\" name=\"contphone1[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, phoneModelArray[i].phone1, 3)\" (change)=\"intakeContactPhoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                              <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"phoneModelArray[i].phone2\" id=\"surveycontphone2\" name=\"contphone2[{{i}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput3, phoneModelArray[i].phone2, 3)\" (change)=\"intakeContactPhoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                              <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"phoneModelArray[i].phone3\" id=\"surveycontphone3\" name=\"contphone3[{{i}}]\" maxlength=\"4\" (change)=\"intakeContactPhoneBlur(phoneModelArray[i].phone1, phoneModelArray[i].phone2, phoneModelArray[i].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                          </div>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </div>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intakephone_array\">\r\n                  <ng-container *ngIf=\"errval.id == item.id && errval.documentid == itemdocs.documentId\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </div>\r\n\r\n\r\n            <!-- ***** textbox-3-2-4 ***** -->\r\n              <div *ngIf=\"item.displayType == 'textbox-3-2-4'\">\r\n                <ion-row>\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                <!-- </ion-row>\r\n                <ion-row> -->\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <ng-container *ngFor=\"let ssninput of ssnModelArray;let j=index\">\r\n                      <div>\r\n                        <ng-container *ngFor=\"let key of Object.keys(updateApptPrepopulateData)\">\r\n                          <ng-container *ngIf=\"item.id == key && item.paramColumn == ssninput.paramcolumn\">\r\n                            <div style=\"display: inline-flex;\">\r\n                              <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"ssnModelArray[j].phone1\" id=\"surveyssn1\" name=\"ssn1[{{j}}]\" maxlength=\"3\" (keyup)=\"moveFocus(myInput2, ssnModelArray[j].phone1, 3)\" (change)=\"intakeContactPhoneBlur(ssnModelArray[j].phone1, ssnModelArray[j].phone2, ssnModelArray[j].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                              <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"ssnModelArray[j].phone2\" id=\"surveyssn2\" name=\"ssn2[{{j}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, ssnModelArray[j].phone2, 2)\" (change)=\"intakeContactPhoneBlur(ssnModelArray[j].phone1, ssnModelArray[j].phone2, ssnModelArray[j].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                              <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"ssnModelArray[j].phone3\" id=\"surveyssn3\" name=\"ssn3[{{j}}]\" maxlength=\"4\" (change)=\"intakeContactPhoneBlur(ssnModelArray[j].phone1, ssnModelArray[j].phone2, ssnModelArray[j].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                            </div>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </div>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intakessn_array\">\r\n                  <ng-container *ngIf=\"errval.id == item.id && errval.documentid == itemdocs.documentId\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </div>\r\n\r\n\r\n            <!-- ***** textbox-2-2-4 ***** -->\r\n              <div *ngIf=\"item.displayType == 'textbox-2-2-4'\">\r\n                <ion-row>\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                <!-- </ion-row>\r\n                <ion-row> -->\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <ng-container *ngFor=\"let dobinput of dobModelArray;let k=index\">\r\n                      <div>\r\n                        <ng-container *ngFor=\"let key of Object.keys(updateApptPrepopulateData)\">\r\n                          <ng-container *ngIf=\"item.id == key && item.paramColumn == dobinput.paramcolumn\">\r\n                            <div style=\"display: inline-flex;\">\r\n                              <ion-input type=\"tel\" #myInput1 [(ngModel)]=\"dobModelArray[k].phone1\" id=\"surveydob1\" name=\"dob1[{{k}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput2, dobModelArray[k].phone1, 2)\" (change)=\"intakeDobBlur(dobModelArray[k].phone1, dobModelArray[k].phone2, dobModelArray[k].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                              <ion-input type=\"tel\" #myInput2 [(ngModel)]=\"dobModelArray[k].phone2\" id=\"surveydob2\" name=\"dob2[{{k}}]\" maxlength=\"2\" (keyup)=\"moveFocus(myInput3, dobModelArray[k].phone2, 2)\" (change)=\"intakeDobBlur(dobModelArray[k].phone1, dobModelArray[k].phone2, dobModelArray[k].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                              <ion-input type=\"tel\" #myInput3 [(ngModel)]=\"dobModelArray[k].phone3\" id=\"surveydob3\" name=\"dob3[{{k}}]\" maxlength=\"4\" (change)=\"intakeDobBlur(dobModelArray[k].phone1, dobModelArray[k].phone2, dobModelArray[k].phone3, item.id, item.paramColumn, itemdocs.documentId)\" restrict-to=\"[0-9]\"></ion-input>\r\n                            </div>\r\n                            </ng-container>\r\n                        </ng-container>\r\n                      </div>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intakedob_array\">\r\n                  <ng-container *ngIf=\"errval.id == item.id && errval.documentid == itemdocs.documentId\">\r\n                    <p *ngIf=\"!errval.fieldval && errval.required == 'Y'\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                    <p *ngIf=\"errval.fieldval\" class=\"p_home_err\">{{errval.invaliderrmsg}}</p>\r\n                  </ng-container>\r\n                </div>\r\n              </div>\r\n\r\n\r\n            <!-- ***** dropdownbox ***** -->\r\n              <div *ngIf=\"item.displayType == 'dropdownbox'\">\r\n                <ion-row>\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                <!-- </ion-row>\r\n                <ion-row> -->\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <ng-container *ngFor=\"let key of Object.keys(updateApptPrepopulateData)\">\r\n                      <ng-container *ngIf=\"item.id == key\">\r\n                        <ion-select id=\"selectoption\" (ionChange)=\"intakeSelectChanged($event, item.id, item.paramColumn, itemdocs.documentId)\" aria-required=\"required\" value=\"{{updateApptPrepopulateData[key]}}\">\r\n                          <ng-container *ngFor=\"let selval of intakeSelectList\">\r\n                            <ng-container *ngIf=\"selval.name === item.paramColumn && selval.formid == itemdocs.forms[formkey].formId\">\r\n                              <ion-select-option value=\"{{selval.value}}\">\r\n                                {{selval.text}}\r\n                              </ion-select-option>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                        </ion-select>\r\n                      </ng-container>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intakeselect_array\">\r\n                  <div *ngIf=\"intakeselectValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</div>\r\n                </div>\r\n              </div>\r\n\r\n\r\n            <!-- ***** label ***** -->\r\n              <ion-row *ngIf=\"item.displayType == 'label'\">\r\n                <ion-col size=\"12\">\r\n                  <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><h3><ion-label [innerHTML]=\"item.displayTitle\"></ion-label></h3>\r\n                </ion-col>\r\n              </ion-row>\r\n\r\n\r\n            <!-- ***** label-onecolumn ***** -->\r\n              <ion-row *ngIf=\"item.displayType == 'linespace'\">\r\n                <ion-col size=\"12\" >\r\n                  <hr />\r\n                </ion-col>\r\n              </ion-row>\r\n\r\n              <div *ngIf=\"item.displayType == 'label-onecolumn'\">\r\n                <ion-row>\r\n                  <ion-col size=\"12\" >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><h3><ion-label [innerHTML]=\"item.displayTitle\"></ion-label></h3>\r\n                  </ion-col>\r\n                </ion-row>\r\n              </div>\r\n\r\n\r\n            <!-- ***** Slider ***** -->\r\n              <div *ngIf=\"item.displayType == 'slider-intake'\">\r\n                <ion-row style=\"margin-top: 20px;\">\r\n                  <ion-col size=\"12\" size-sm=\"6\" >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <ion-row *ngFor=\"let slider of multiSliderArray\">\r\n                  <ion-col size=\"12\" size-sm=\"6\"  *ngIf=\"slider.name === item.paramColumn && slider.formid == itemdocs.forms[formkey].formId\">\r\n                    <ion-segment value=\"{{slider.min}}\" (ionChange)=\"segmentChanged($event, item.id, item.paramColumn, itemdocs.documentId)\">\r\n                      <ion-segment-button *ngFor=\"let val of slider.stepsArray\" value=\"{{val.value}}\">\r\n                        <ion-label style=\"word-break: break-word;\" class=\"ion-text-wrap\">{{val.legend}}</ion-label>\r\n                      </ion-segment-button>\r\n                    </ion-segment>\r\n                  </ion-col>\r\n                </ion-row>\r\n              </div>\r\n\r\n\r\n            <!-- ***** radiobutton - one column ***** -->\r\n              <div *ngIf=\"item.displayType == 'radiobutton'\">\r\n                <ion-row>\r\n                  <ion-col size=\"12\">\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                </ion-row>\r\n\r\n                <ion-row>\r\n                  <ion-col>\r\n                    <ng-container *ngFor=\"let key of Object.keys(updateApptPrepopulateData)\">\r\n                      <ng-container *ngIf=\"item.id == key\">\r\n                        <ion-radio-group value=\"{{updateApptPrepopulateData[key]}}\">\r\n                          <ng-container *ngFor=\"let rad of intakeRadioValList\">\r\n                            <ng-container *ngIf=\"rad.name === item.paramColumn && rad.formid == itemdocs.forms[formkey].formId\">\r\n                              <ion-item lines=\"none\">\r\n                                <ion-radio mode=\"md\" slot=\"start\" [value]=\"rad.value\" (click)=\"intakeRadioButtonChanged($event, item.id, rad.value, item.paramColumn, itemdocs.documentId)\"></ion-radio>\r\n                                <ion-label style=\"font-size: large;\" class=\"ion-text-wrap\">{{rad.text}}</ion-label>\r\n                              </ion-item>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                        </ion-radio-group>\r\n                      </ng-container>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intakeradio_array\">\r\n                  <p *ngIf=\"intakeradioValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                </div>\r\n              </div>\r\n\r\n            \r\n            <!-- ***** radiobutton - multi column ***** -->\r\n              <div *ngIf=\"item.displayType == 'radiobutton-multicolumn'\">\r\n                <ion-row >\r\n                  <ion-col>\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <ion-row>\r\n                  <ion-col >\r\n                    <ng-container *ngFor=\"let key of Object.keys(updateApptPrepopulateData)\">\r\n                      <ng-container *ngIf=\"item.id == key\">\r\n                        <ion-radio-group value=\"{{updateApptPrepopulateData[key]}}\">\r\n                          <ng-container *ngFor=\"let rad of intakeRadioColValList; let m=index\">\r\n                            <ng-container *ngIf=\"rad.name === item.paramColumn && rad.formid == itemdocs.forms[formkey].formId\">\r\n                                <ion-item lines=\"none\">\r\n                                  <ion-radio mode=\"md\" slot=\"start\" [value]=\"rad.value\" (click)=\"intakeRadioColButtonChanged($event, item.id, rad.value, rad.text, item.paramColumn, itemdocs.documentId)\"></ion-radio>\r\n                                  <ion-label style=\"font-size: large;\" class=\"ion-text-wrap\">{{rad.text}}</ion-label>\r\n                                </ion-item>\r\n\r\n                                <ng-container *ngIf=\"radioTextboxArray\" style=\"padding-left: 10%;\">\r\n                                  <ng-container *ngFor=\"let value of radioTextboxArray\" >\r\n                                    <ng-container *ngIf=\"value.oldvalue === rad.text\">\r\n                                      <ng-container *ngIf=\"value.flag && value.id == item.id\">\r\n                                        <ion-item lines=\"none\">\r\n                                          <ion-input type=\"text\" [(ngModel)]=\"radiotextboxval[m]\" name=\"radiotextboxval[{{m}}]\" id=\"inputmodel\" (change)=\"intakeDetailsBlur(value.val + ' : ' + radiotextboxval[m], item.id, item.paramColumn, itemdocs.documentId)\"></ion-input>\r\n                                        </ion-item>\r\n                                      </ng-container>\r\n                                    </ng-container>\r\n                                  </ng-container>\r\n                                </ng-container>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                        </ion-radio-group>\r\n                      </ng-container>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intakeradiocol_array\">\r\n                  <p *ngIf=\"intakeradiocolValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                </div>\r\n              </div>\r\n\r\n\r\n            <!-- ***** checkbox ***** -->\r\n              <div *ngIf=\"item.displayType == 'checkbox'\">\r\n                <ion-row>\r\n                  <ion-col>\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <ion-row>\r\n                  <ion-col>\r\n                    <ng-container *ngFor=\"let check of intakeCheckBoxList; let n=index\">\r\n                      <ng-container *ngIf=\"check.name === item.paramColumn && check.formid == itemdocs.forms[formkey].formId\">\r\n                        <ion-item lines=\"none\">\r\n                          <ion-checkbox mode=\"md\" slot=\"start\" [checked]=\"check.isChecked\" (ionChange)=\"intakeCheckboxChanged($event, item.id, check.value, item.paramColumn, itemdocs.documentId)\"></ion-checkbox>\r\n                          <ion-label style=\"font-size: large; padding-left: 15px;\" class=\"ion-text-wrap\"> {{check.text}} </ion-label>\r\n                        </ion-item>\r\n\r\n                        <ng-container *ngIf=\"checkTextboxArray\" style=\"padding-left: 10%;\">\r\n                          <ng-container *ngFor=\"let value of checkTextboxArray\" >\r\n                            <ng-container *ngIf=\"value.oldvalue === check.value\">\r\n                              <ng-container *ngIf=\"value.flag && value.id == item.id\">\r\n                                <ion-item lines=\"none\">\r\n                                  <ion-input type=\"text\" [(ngModel)]=\"checktextboxval[n]\" name=\"checktextboxval[{{n}}]\" id=\"inputmodel\" (change)=\"intakeDetailsBlur(value.val + ' : ' + checktextboxval[n], item.id, item.paramColumn, itemdocs.documentId)\"></ion-input>\r\n                                </ion-item>\r\n                              </ng-container>\r\n                            </ng-container>\r\n                          </ng-container>\r\n                        </ng-container>\r\n                      </ng-container>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intakecheckbox_array\">\r\n                  <p *ngIf=\"intakecheckboxValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                </div>\r\n              </div>\r\n\r\n            <!-- ***** checkbox-onecolumn ***** -->\r\n              <div *ngIf=\"item.displayType == 'checkbox-onecolumn'\">\r\n                <ion-row>\r\n                  <ion-col >\r\n                    <ion-item lines=\"none\">\r\n                      <ion-checkbox mode=\"md\" slot=\"start\" (ionChange)=\"intakeCheckboxColChanged($event, item.id, item.listValues, item.paramColumn, itemdocs.documentId)\"></ion-checkbox>\r\n                      <span style=\"padding-left: 10px\"></span><ion-label class=\"question-head\" class=\"ion-text-wrap\"> {{item.listLabels}} </ion-label>\r\n                    </ion-item>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <div *ngFor=\"let errval of intakecheckboxcol_array\">\r\n                  <p *ngIf=\"intakecheckboxcolValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                </div>\r\n              </div>\r\n\r\n            <!-- ***** checkbox-twocolumn ***** -->\r\n              <div *ngIf=\"item.displayType == 'checkbox-twocolumn'\">\r\n                <ion-row>\r\n                  <ion-col >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <ion-row>\r\n                  <ion-col >\r\n                    <ng-container *ngFor=\"let checktwo of intakeTwocolCheckBoxList\">\r\n                      <ion-row *ngIf=\"checktwo.name === item.paramColumn && checktwo.formid == itemdocs.forms[formkey].formId\">\r\n                        <ion-col>\r\n                          <ion-item lines=\"none\">\r\n                            <ion-checkbox mode=\"md\" slot=\"start\" [checked]=\"checktwo.isChecked\" (ionChange)=\"intakeCheckTwoColChanged($event, item.id, checktwo.value, item.paramColumn, itemdocs.documentId)\"></ion-checkbox>\r\n                            <ion-label style=\"font-size: large; padding-left: 15px;\" class=\"ion-text-wrap\">{{checktwo.text}}</ion-label>\r\n                          </ion-item>\r\n                        </ion-col>\r\n\r\n                        <!-- <ion-col size=\"6\" *ngIf=\"j%2 == 0\">\r\n                          <ng-container *ngIf=\"intakeTwocolCheckBoxList[j+1]\">\r\n                            <ion-item lines=\"none\">\r\n                              <ion-checkbox mode=\"md\" slot=\"start\" value=\"{{intakeTwocolCheckBoxList[j+1].value}}\" (ionChange)=\"intakeCheckTwoColChanged($event, item.id, intakeTwocolCheckBoxList[j+1].value, item.paramColumn, itemdocs.documentId)\"></ion-checkbox>\r\n                              <ion-label style=\"margin-left: 5px;\"  class=\"ion-text-wrap\">{{intakeTwocolCheckBoxList[j+1].text}}</ion-label>\r\n                            </ion-item>\r\n                          </ng-container>\r\n                          \r\n                        </ion-col> -->\r\n                      </ion-row>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>  \r\n                <div *ngFor=\"let errval of intakecheckboxtwocol_array\">\r\n                  <p *ngIf=\"intakecheckboxtwocolValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                </div>\r\n              </div>\r\n\r\n            \r\n            <!-- ***** Signature ***** -->\r\n              <div *ngIf=\"item.displayType == 'signature'\">\r\n                <ion-row>\r\n                  <ion-col >\r\n                    <span *ngIf=\"item.required == 'Y'\" style=\"color: red;\">*</span><ion-label class=\"question-head\" [innerHTML]=\"item.displayTitle\"></ion-label>\r\n                  </ion-col>\r\n                </ion-row>\r\n                <ion-row>\r\n                  <ion-col>\r\n                    <ng-container *ngFor=\"let key of Object.keys(updateApptPrepopulateData)\">\r\n                      <ng-container *ngIf=\"item.id == key\">\r\n                        \r\n                        <ng-container *ngIf=\"updateApptPrepopulateData[key]\">\r\n                          <ng-container *ngIf=\"!signatureImgFlag\">\r\n                            <ng-container style=\"margin-bottom: 15px;\">\r\n                              <ion-button id=\"surveysavebtn\" (click)=\"editSignPad()\">Edit</ion-button>\r\n                            </ng-container>\r\n                            <img src=\"{{updateApptPrepopulateData[key]}}\">\r\n                          </ng-container>\r\n                              <!-- Show saved signature -->\r\n                          <ng-container *ngIf=\"signatureImgFlag\">\r\n                            <ng-container style=\"margin-bottom: 15px;\" *ngIf=\"signatureClearFlag\">\r\n                              <ion-button id=\"surveynextbtn\" (click)=\"clearPad()\">Clear</ion-button>\r\n                            </ng-container>\r\n                            <div class=\"canvas-container\" id=\"canvas\">\r\n                              <canvas #signaturePadCanvas [id]=\"item.id\" [attr.data-param-column]=\"item.paramColumn\"></canvas>\r\n                            </div>\r\n                          </ng-container>\r\n                        </ng-container>\r\n\r\n                          <!-- If no signature exists -->\r\n                        <ng-container *ngIf=\"!updateApptPrepopulateData[key]\">\r\n                          <ng-container style=\"margin-bottom: 15px;\" *ngIf=\"signatureClearFlag\">\r\n                            <ion-button id=\"surveynextbtn\" (click)=\"clearPad()\">Clear</ion-button>\r\n                          </ng-container>\r\n                          <div class=\"canvas-container\" id=\"canvas\">\r\n                              <canvas #signaturePadCanvas [id]=\"item.id\" [attr.data-param-column]=\"item.paramColumn\"></canvas>\r\n                          </div>\r\n                           \r\n                          <!-- <signature-pad [options]=\"signaturePadOptions\" (onBeginEvent)=\"drawBegin()\" (onEndEvent)=\"savePad(item.id, item.paramColumn)\"></signature-pad> -->\r\n                        </ng-container>\r\n\r\n                      </ng-container>\r\n                    </ng-container>\r\n                  </ion-col>\r\n                </ion-row>\r\n                  <!-- Error messages -->\r\n                <div *ngFor=\"let errval of intakesignature_array\">\r\n                  <p *ngIf=\"intakesignatureValid == true && errval.id == item.id\" class=\"p_home_err\">{{errval.errmsg}}</p>\r\n                </div>\r\n              </div>\r\n\r\n          </div>          \r\n        </div>\r\n\r\n        <div class=\"align_center marTop20\">\r\n          <ion-button fill=\"clear\" class=\"button_link\" (click)=\"exitClicked()\">Exit</ion-button>\r\n          <ion-button fill=\"clear\" class=\"button_link\" *ngIf=\"this.selectedIndex > 0\" (click)=\"backClicked(itemdocs.documentId)\">Back</ion-button>\r\n          <ion-button fill=\"clear\" class=\"button_link\" *ngIf=\"intakeDocumentsList.length > 1 && itemdocs.documentId < intakeDocumentsList.length\" (click)=\"nextClicked(itemdocs.documentId)\">Next</ion-button>\r\n          <ion-button fill=\"clear\" class=\"button_link\" *ngIf=\"intakeDocumentsList.length == itemdocs.documentId || intakeDocumentsList.length == 1\" (click)=\"nextClicked(itemdocs.documentId)\">Submit</ion-button>\r\n        </div>\r\n\r\n      </div>\r\n    </div>\r\n  </section>\r\n</ion-content>\r\n";

/***/ }),

/***/ 21679:
/*!**********************************************************!*\
  !*** ./node_modules/signature_pad/dist/signature_pad.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SignaturePad)
/* harmony export */ });
/*!
 * Signature Pad v5.1.1 | https://github.com/szimek/signature_pad
 * (c) 2025 Szymon Nowak | Released under the MIT license
 */

// src/point.ts
var Point = class {
  x;
  y;
  pressure;
  time;
  constructor(x, y, pressure, time) {
    if (isNaN(x) || isNaN(y)) {
      throw new Error(`Point is invalid: (${x}, ${y})`);
    }
    this.x = +x;
    this.y = +y;
    this.pressure = pressure || 0;
    this.time = time || Date.now();
  }
  distanceTo(start) {
    return Math.sqrt(Math.pow(this.x - start.x, 2) + Math.pow(this.y - start.y, 2));
  }
  equals(other) {
    return this.x === other.x && this.y === other.y && this.pressure === other.pressure && this.time === other.time;
  }
  velocityFrom(start) {
    return this.time !== start.time ? this.distanceTo(start) / (this.time - start.time) : 0;
  }
};

// src/bezier.ts
var Bezier = class _Bezier {
  constructor(startPoint, control2, control1, endPoint, startWidth, endWidth) {
    this.startPoint = startPoint;
    this.control2 = control2;
    this.control1 = control1;
    this.endPoint = endPoint;
    this.startWidth = startWidth;
    this.endWidth = endWidth;
  }
  static fromPoints(points, widths) {
    const c2 = this.calculateControlPoints(points[0], points[1], points[2]).c2;
    const c3 = this.calculateControlPoints(points[1], points[2], points[3]).c1;
    return new _Bezier(points[1], c2, c3, points[2], widths.start, widths.end);
  }
  static calculateControlPoints(s1, s2, s3) {
    const dx1 = s1.x - s2.x;
    const dy1 = s1.y - s2.y;
    const dx2 = s2.x - s3.x;
    const dy2 = s2.y - s3.y;
    const m1 = {
      x: (s1.x + s2.x) / 2,
      y: (s1.y + s2.y) / 2
    };
    const m2 = {
      x: (s2.x + s3.x) / 2,
      y: (s2.y + s3.y) / 2
    };
    const l1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);
    const l2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
    const dxm = m1.x - m2.x;
    const dym = m1.y - m2.y;
    const k = l1 + l2 == 0 ? 0 : l2 / (l1 + l2);
    const cm = {
      x: m2.x + dxm * k,
      y: m2.y + dym * k
    };
    const tx = s2.x - cm.x;
    const ty = s2.y - cm.y;
    return {
      c1: new Point(m1.x + tx, m1.y + ty),
      c2: new Point(m2.x + tx, m2.y + ty)
    };
  }
  // Returns approximated length. Code taken from https://www.lemoda.net/maths/bezier-length/index.html.
  length() {
    const steps = 10;
    let length = 0;
    let px;
    let py;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const cx = this.point(t, this.startPoint.x, this.control1.x, this.control2.x, this.endPoint.x);
      const cy = this.point(t, this.startPoint.y, this.control1.y, this.control2.y, this.endPoint.y);
      if (i > 0) {
        const xdiff = cx - px;
        const ydiff = cy - py;
        length += Math.sqrt(xdiff * xdiff + ydiff * ydiff);
      }
      px = cx;
      py = cy;
    }
    return length;
  }
  // Calculate parametric value of x or y given t and the four point coordinates of a cubic bezier curve.
  point(t, start, c1, c2, end) {
    return start * (1 - t) * (1 - t) * (1 - t) + 3 * c1 * (1 - t) * (1 - t) * t + 3 * c2 * (1 - t) * t * t + end * t * t * t;
  }
};

// src/signature_event_target.ts
var SignatureEventTarget = class {
  /* tslint:disable: variable-name */
  _et;
  /* tslint:enable: variable-name */
  constructor() {
    try {
      this._et = new EventTarget();
    } catch {
      this._et = document;
    }
  }
  addEventListener(type, listener, options) {
    this._et.addEventListener(type, listener, options);
  }
  dispatchEvent(event) {
    return this._et.dispatchEvent(event);
  }
  removeEventListener(type, callback, options) {
    this._et.removeEventListener(type, callback, options);
  }
};

// src/throttle.ts
function throttle(fn, wait = 250) {
  let previous = 0;
  let timeout = null;
  let result;
  let storedContext;
  let storedArgs;
  const later = () => {
    previous = Date.now();
    timeout = null;
    result = fn.apply(storedContext, storedArgs);
    if (!timeout) {
      storedContext = null;
      storedArgs = [];
    }
  };
  return function wrapper(...args) {
    const now = Date.now();
    const remaining = wait - (now - previous);
    storedContext = this;
    storedArgs = args;
    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = now;
      result = fn.apply(storedContext, storedArgs);
      if (!timeout) {
        storedContext = null;
        storedArgs = [];
      }
    } else if (!timeout) {
      timeout = window.setTimeout(later, remaining);
    }
    return result;
  };
}

// src/signature_pad.ts
var SignaturePad = class _SignaturePad extends SignatureEventTarget {
  /* tslint:enable: variable-name */
  constructor(canvas, options = {}) {
    super();
    this.canvas = canvas;
    this.velocityFilterWeight = options.velocityFilterWeight || 0.7;
    this.minWidth = options.minWidth || 0.5;
    this.maxWidth = options.maxWidth || 2.5;
    this.throttle = options.throttle ?? 16;
    this.minDistance = options.minDistance ?? 5;
    this.dotSize = options.dotSize || 0;
    this.penColor = options.penColor || "black";
    this.backgroundColor = options.backgroundColor || "rgba(0,0,0,0)";
    this.compositeOperation = options.compositeOperation || "source-over";
    this.canvasContextOptions = options.canvasContextOptions ?? {};
    this._strokeMoveUpdate = this.throttle ? throttle(_SignaturePad.prototype._strokeUpdate, this.throttle) : _SignaturePad.prototype._strokeUpdate;
    this._handleMouseDown = this._handleMouseDown.bind(this);
    this._handleMouseMove = this._handleMouseMove.bind(this);
    this._handleMouseUp = this._handleMouseUp.bind(this);
    this._handleTouchStart = this._handleTouchStart.bind(this);
    this._handleTouchMove = this._handleTouchMove.bind(this);
    this._handleTouchEnd = this._handleTouchEnd.bind(this);
    this._handlePointerDown = this._handlePointerDown.bind(this);
    this._handlePointerMove = this._handlePointerMove.bind(this);
    this._handlePointerUp = this._handlePointerUp.bind(this);
    this._ctx = canvas.getContext("2d", this.canvasContextOptions);
    this.clear();
    this.on();
  }
  // Public stuff
  dotSize;
  minWidth;
  maxWidth;
  penColor;
  minDistance;
  velocityFilterWeight;
  compositeOperation;
  backgroundColor;
  throttle;
  canvasContextOptions;
  // Private stuff
  /* tslint:disable: variable-name */
  _ctx;
  _drawingStroke = false;
  _isEmpty = true;
  _dataUrl;
  _dataUrlOptions;
  _lastPoints = [];
  // Stores up to 4 most recent points; used to generate a new curve
  _data = [];
  // Stores all points in groups (one group per line or dot)
  _lastVelocity = 0;
  _lastWidth = 0;
  _strokeMoveUpdate;
  _strokePointerId;
  clear() {
    const {
      _ctx: ctx,
      canvas
    } = this;
    ctx.fillStyle = this.backgroundColor;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    this._data = [];
    this._reset(this._getPointGroupOptions());
    this._isEmpty = true;
    this._dataUrl = void 0;
    this._dataUrlOptions = void 0;
    this._strokePointerId = void 0;
  }
  redraw() {
    const data = this._data;
    const dataUrl = this._dataUrl;
    const dataUrlOptions = this._dataUrlOptions;
    this.clear();
    if (dataUrl) {
      this.fromDataURL(dataUrl, dataUrlOptions);
    }
    this.fromData(data, {
      clear: false
    });
  }
  fromDataURL(dataUrl, options = {}) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      const ratio = options.ratio || window.devicePixelRatio || 1;
      const width = options.width || this.canvas.width / ratio;
      const height = options.height || this.canvas.height / ratio;
      const xOffset = options.xOffset || 0;
      const yOffset = options.yOffset || 0;
      this._reset(this._getPointGroupOptions());
      image.onload = () => {
        this._ctx.drawImage(image, xOffset, yOffset, width, height);
        resolve();
      };
      image.onerror = error => {
        reject(error);
      };
      image.crossOrigin = "anonymous";
      image.src = dataUrl;
      this._isEmpty = false;
      this._dataUrl = dataUrl;
      this._dataUrlOptions = {
        ...options
      };
    });
  }
  toDataURL(type = "image/png", encoderOptions) {
    switch (type) {
      case "image/svg+xml":
        if (typeof encoderOptions !== "object") {
          encoderOptions = void 0;
        }
        return `data:image/svg+xml;base64,${btoa(this.toSVG(encoderOptions))}`;
      default:
        if (typeof encoderOptions !== "number") {
          encoderOptions = void 0;
        }
        return this.canvas.toDataURL(type, encoderOptions);
    }
  }
  on() {
    this.canvas.style.touchAction = "none";
    this.canvas.style.msTouchAction = "none";
    this.canvas.style.userSelect = "none";
    const isIOS = /Macintosh/.test(navigator.userAgent) && "ontouchstart" in document;
    if (window.PointerEvent && !isIOS) {
      this._handlePointerEvents();
    } else {
      this._handleMouseEvents();
      if ("ontouchstart" in window) {
        this._handleTouchEvents();
      }
    }
  }
  off() {
    this.canvas.style.touchAction = "auto";
    this.canvas.style.msTouchAction = "auto";
    this.canvas.style.userSelect = "auto";
    this.canvas.removeEventListener("pointerdown", this._handlePointerDown);
    this.canvas.removeEventListener("mousedown", this._handleMouseDown);
    this.canvas.removeEventListener("touchstart", this._handleTouchStart);
    this._removeMoveUpEventListeners();
  }
  _getListenerFunctions() {
    const canvasWindow = window.document === this.canvas.ownerDocument ? window : this.canvas.ownerDocument.defaultView ?? this.canvas.ownerDocument;
    return {
      addEventListener: canvasWindow.addEventListener.bind(canvasWindow),
      removeEventListener: canvasWindow.removeEventListener.bind(canvasWindow)
    };
  }
  _removeMoveUpEventListeners() {
    const {
      removeEventListener
    } = this._getListenerFunctions();
    removeEventListener("pointermove", this._handlePointerMove);
    removeEventListener("pointerup", this._handlePointerUp);
    removeEventListener("mousemove", this._handleMouseMove);
    removeEventListener("mouseup", this._handleMouseUp);
    removeEventListener("touchmove", this._handleTouchMove);
    removeEventListener("touchend", this._handleTouchEnd);
  }
  isEmpty() {
    return this._isEmpty;
  }
  fromData(pointGroups, {
    clear = true
  } = {}) {
    if (clear) {
      this.clear();
    }
    this._fromData(pointGroups, this._drawCurve.bind(this), this._drawDot.bind(this));
    this._data = this._data.concat(pointGroups);
  }
  toData() {
    return this._data;
  }
  _isLeftButtonPressed(event, only) {
    if (only) {
      return event.buttons === 1;
    }
    return (event.buttons & 1) === 1;
  }
  _pointerEventToSignatureEvent(event) {
    return {
      event,
      type: event.type,
      x: event.clientX,
      y: event.clientY,
      pressure: "pressure" in event ? event.pressure : 0
    };
  }
  _touchEventToSignatureEvent(event) {
    const touch = event.changedTouches[0];
    return {
      event,
      type: event.type,
      x: touch.clientX,
      y: touch.clientY,
      pressure: touch.force
    };
  }
  // Event handlers
  _handleMouseDown(event) {
    if (!this._isLeftButtonPressed(event, true) || this._drawingStroke) {
      return;
    }
    this._strokeBegin(this._pointerEventToSignatureEvent(event));
  }
  _handleMouseMove(event) {
    if (!this._isLeftButtonPressed(event, true) || !this._drawingStroke) {
      this._strokeEnd(this._pointerEventToSignatureEvent(event), false);
      return;
    }
    this._strokeMoveUpdate(this._pointerEventToSignatureEvent(event));
  }
  _handleMouseUp(event) {
    if (this._isLeftButtonPressed(event)) {
      return;
    }
    this._strokeEnd(this._pointerEventToSignatureEvent(event));
  }
  _handleTouchStart(event) {
    if (event.targetTouches.length !== 1 || this._drawingStroke) {
      return;
    }
    if (event.cancelable) {
      event.preventDefault();
    }
    this._strokeBegin(this._touchEventToSignatureEvent(event));
  }
  _handleTouchMove(event) {
    if (event.targetTouches.length !== 1) {
      return;
    }
    if (event.cancelable) {
      event.preventDefault();
    }
    if (!this._drawingStroke) {
      this._strokeEnd(this._touchEventToSignatureEvent(event), false);
      return;
    }
    this._strokeMoveUpdate(this._touchEventToSignatureEvent(event));
  }
  _handleTouchEnd(event) {
    if (event.targetTouches.length !== 0) {
      return;
    }
    if (event.cancelable) {
      event.preventDefault();
    }
    this._strokeEnd(this._touchEventToSignatureEvent(event));
  }
  _getPointerId(event) {
    return event.persistentDeviceId || event.pointerId;
  }
  _allowPointerId(event, allowUndefined = false) {
    if (typeof this._strokePointerId === "undefined") {
      return allowUndefined;
    }
    return this._getPointerId(event) === this._strokePointerId;
  }
  _handlePointerDown(event) {
    if (this._drawingStroke || !this._isLeftButtonPressed(event) || !this._allowPointerId(event, true)) {
      return;
    }
    this._strokePointerId = this._getPointerId(event);
    event.preventDefault();
    this._strokeBegin(this._pointerEventToSignatureEvent(event));
  }
  _handlePointerMove(event) {
    if (!this._allowPointerId(event)) {
      return;
    }
    if (!this._isLeftButtonPressed(event, true) || !this._drawingStroke) {
      this._strokeEnd(this._pointerEventToSignatureEvent(event), false);
      return;
    }
    event.preventDefault();
    this._strokeMoveUpdate(this._pointerEventToSignatureEvent(event));
  }
  _handlePointerUp(event) {
    if (this._isLeftButtonPressed(event) || !this._allowPointerId(event)) {
      return;
    }
    event.preventDefault();
    this._strokeEnd(this._pointerEventToSignatureEvent(event));
  }
  _getPointGroupOptions(group) {
    return {
      penColor: group && "penColor" in group ? group.penColor : this.penColor,
      dotSize: group && "dotSize" in group ? group.dotSize : this.dotSize,
      minWidth: group && "minWidth" in group ? group.minWidth : this.minWidth,
      maxWidth: group && "maxWidth" in group ? group.maxWidth : this.maxWidth,
      velocityFilterWeight: group && "velocityFilterWeight" in group ? group.velocityFilterWeight : this.velocityFilterWeight,
      compositeOperation: group && "compositeOperation" in group ? group.compositeOperation : this.compositeOperation
    };
  }
  // Private methods
  _strokeBegin(event) {
    const cancelled = !this.dispatchEvent(new CustomEvent("beginStroke", {
      detail: event,
      cancelable: true
    }));
    if (cancelled) {
      return;
    }
    const {
      addEventListener
    } = this._getListenerFunctions();
    switch (event.event.type) {
      case "mousedown":
        addEventListener("mousemove", this._handleMouseMove, {
          passive: false
        });
        addEventListener("mouseup", this._handleMouseUp, {
          passive: false
        });
        break;
      case "touchstart":
        addEventListener("touchmove", this._handleTouchMove, {
          passive: false
        });
        addEventListener("touchend", this._handleTouchEnd, {
          passive: false
        });
        break;
      case "pointerdown":
        addEventListener("pointermove", this._handlePointerMove, {
          passive: false
        });
        addEventListener("pointerup", this._handlePointerUp, {
          passive: false
        });
        break;
      default:
    }
    this._drawingStroke = true;
    const pointGroupOptions = this._getPointGroupOptions();
    const newPointGroup = {
      ...pointGroupOptions,
      points: []
    };
    this._data.push(newPointGroup);
    this._reset(pointGroupOptions);
    this._strokeUpdate(event);
  }
  _strokeUpdate(event) {
    if (!this._drawingStroke) {
      return;
    }
    if (this._data.length === 0) {
      this._strokeBegin(event);
      return;
    }
    this.dispatchEvent(new CustomEvent("beforeUpdateStroke", {
      detail: event
    }));
    const point = this._createPoint(event.x, event.y, event.pressure);
    const lastPointGroup = this._data[this._data.length - 1];
    const lastPoints = lastPointGroup.points;
    const lastPoint = lastPoints.length > 0 && lastPoints[lastPoints.length - 1];
    const isLastPointTooClose = lastPoint ? point.distanceTo(lastPoint) <= this.minDistance : false;
    const pointGroupOptions = this._getPointGroupOptions(lastPointGroup);
    if (!lastPoint || !(lastPoint && isLastPointTooClose)) {
      const curve = this._addPoint(point, pointGroupOptions);
      if (!lastPoint) {
        this._drawDot(point, pointGroupOptions);
      } else if (curve) {
        this._drawCurve(curve, pointGroupOptions);
      }
      lastPoints.push({
        time: point.time,
        x: point.x,
        y: point.y,
        pressure: point.pressure
      });
    }
    this.dispatchEvent(new CustomEvent("afterUpdateStroke", {
      detail: event
    }));
  }
  _strokeEnd(event, shouldUpdate = true) {
    this._removeMoveUpEventListeners();
    if (!this._drawingStroke) {
      return;
    }
    if (shouldUpdate) {
      this._strokeUpdate(event);
    }
    this._drawingStroke = false;
    this._strokePointerId = void 0;
    this.dispatchEvent(new CustomEvent("endStroke", {
      detail: event
    }));
  }
  _handlePointerEvents() {
    this._drawingStroke = false;
    this.canvas.addEventListener("pointerdown", this._handlePointerDown, {
      passive: false
    });
  }
  _handleMouseEvents() {
    this._drawingStroke = false;
    this.canvas.addEventListener("mousedown", this._handleMouseDown, {
      passive: false
    });
  }
  _handleTouchEvents() {
    this.canvas.addEventListener("touchstart", this._handleTouchStart, {
      passive: false
    });
  }
  // Called when a new line is started
  _reset(options) {
    this._lastPoints = [];
    this._lastVelocity = 0;
    this._lastWidth = (options.minWidth + options.maxWidth) / 2;
    this._ctx.fillStyle = options.penColor;
    this._ctx.globalCompositeOperation = options.compositeOperation;
  }
  _createPoint(x, y, pressure) {
    const rect = this.canvas.getBoundingClientRect();
    return new Point(x - rect.left, y - rect.top, pressure, (/* @__PURE__ */new Date()).getTime());
  }
  // Add point to _lastPoints array and generate a new curve if there are enough points (i.e. 3)
  _addPoint(point, options) {
    const {
      _lastPoints
    } = this;
    _lastPoints.push(point);
    if (_lastPoints.length > 2) {
      if (_lastPoints.length === 3) {
        _lastPoints.unshift(_lastPoints[0]);
      }
      const widths = this._calculateCurveWidths(_lastPoints[1], _lastPoints[2], options);
      const curve = Bezier.fromPoints(_lastPoints, widths);
      _lastPoints.shift();
      return curve;
    }
    return null;
  }
  _calculateCurveWidths(startPoint, endPoint, options) {
    const velocity = options.velocityFilterWeight * endPoint.velocityFrom(startPoint) + (1 - options.velocityFilterWeight) * this._lastVelocity;
    const newWidth = this._strokeWidth(velocity, options);
    const widths = {
      end: newWidth,
      start: this._lastWidth
    };
    this._lastVelocity = velocity;
    this._lastWidth = newWidth;
    return widths;
  }
  _strokeWidth(velocity, options) {
    return Math.max(options.maxWidth / (velocity + 1), options.minWidth);
  }
  _drawCurveSegment(x, y, width) {
    const ctx = this._ctx;
    ctx.moveTo(x, y);
    ctx.arc(x, y, width, 0, 2 * Math.PI, false);
    this._isEmpty = false;
  }
  _drawCurve(curve, options) {
    const ctx = this._ctx;
    const widthDelta = curve.endWidth - curve.startWidth;
    const drawSteps = Math.ceil(curve.length()) * 2;
    ctx.beginPath();
    ctx.fillStyle = options.penColor;
    for (let i = 0; i < drawSteps; i += 1) {
      const t = i / drawSteps;
      const tt = t * t;
      const ttt = tt * t;
      const u = 1 - t;
      const uu = u * u;
      const uuu = uu * u;
      let x = uuu * curve.startPoint.x;
      x += 3 * uu * t * curve.control1.x;
      x += 3 * u * tt * curve.control2.x;
      x += ttt * curve.endPoint.x;
      let y = uuu * curve.startPoint.y;
      y += 3 * uu * t * curve.control1.y;
      y += 3 * u * tt * curve.control2.y;
      y += ttt * curve.endPoint.y;
      const width = Math.min(curve.startWidth + ttt * widthDelta, options.maxWidth);
      this._drawCurveSegment(x, y, width);
    }
    ctx.closePath();
    ctx.fill();
  }
  _drawDot(point, options) {
    const ctx = this._ctx;
    const width = options.dotSize > 0 ? options.dotSize : (options.minWidth + options.maxWidth) / 2;
    ctx.beginPath();
    this._drawCurveSegment(point.x, point.y, width);
    ctx.closePath();
    ctx.fillStyle = options.penColor;
    ctx.fill();
  }
  _fromData(pointGroups, drawCurve, drawDot) {
    for (const group of pointGroups) {
      const {
        points
      } = group;
      const pointGroupOptions = this._getPointGroupOptions(group);
      if (points.length > 1) {
        for (let j = 0; j < points.length; j += 1) {
          const basicPoint = points[j];
          const point = new Point(basicPoint.x, basicPoint.y, basicPoint.pressure, basicPoint.time);
          if (j === 0) {
            this._reset(pointGroupOptions);
          }
          const curve = this._addPoint(point, pointGroupOptions);
          if (curve) {
            drawCurve(curve, pointGroupOptions);
          }
        }
      } else {
        this._reset(pointGroupOptions);
        drawDot(points[0], pointGroupOptions);
      }
    }
  }
  toSVG({
    includeBackgroundColor = false,
    includeDataUrl = false
  } = {}) {
    const pointGroups = this._data;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const minX = 0;
    const minY = 0;
    const maxX = this.canvas.width / ratio;
    const maxY = this.canvas.height / ratio;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
    svg.setAttribute("viewBox", `${minX} ${minY} ${maxX} ${maxY}`);
    svg.setAttribute("width", maxX.toString());
    svg.setAttribute("height", maxY.toString());
    if (includeBackgroundColor && this.backgroundColor) {
      const rect = document.createElement("rect");
      rect.setAttribute("width", "100%");
      rect.setAttribute("height", "100%");
      rect.setAttribute("fill", this.backgroundColor);
      svg.appendChild(rect);
    }
    if (includeDataUrl && this._dataUrl) {
      const ratio2 = this._dataUrlOptions?.ratio || window.devicePixelRatio || 1;
      const width = this._dataUrlOptions?.width || this.canvas.width / ratio2;
      const height = this._dataUrlOptions?.height || this.canvas.height / ratio2;
      const xOffset = this._dataUrlOptions?.xOffset || 0;
      const yOffset = this._dataUrlOptions?.yOffset || 0;
      const image = document.createElement("image");
      image.setAttribute("x", xOffset.toString());
      image.setAttribute("y", yOffset.toString());
      image.setAttribute("width", width.toString());
      image.setAttribute("height", height.toString());
      image.setAttribute("preserveAspectRatio", "none");
      image.setAttribute("href", this._dataUrl);
      svg.appendChild(image);
    }
    this._fromData(pointGroups, (curve, {
      penColor
    }) => {
      const path = document.createElement("path");
      if (!isNaN(curve.control1.x) && !isNaN(curve.control1.y) && !isNaN(curve.control2.x) && !isNaN(curve.control2.y)) {
        const attr = `M ${curve.startPoint.x.toFixed(3)},${curve.startPoint.y.toFixed(3)} C ${curve.control1.x.toFixed(3)},${curve.control1.y.toFixed(3)} ${curve.control2.x.toFixed(3)},${curve.control2.y.toFixed(3)} ${curve.endPoint.x.toFixed(3)},${curve.endPoint.y.toFixed(3)}`;
        path.setAttribute("d", attr);
        path.setAttribute("stroke-width", (curve.endWidth * 2.25).toFixed(3));
        path.setAttribute("stroke", penColor);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke-linecap", "round");
        svg.appendChild(path);
      }
    }, (point, {
      penColor,
      dotSize,
      minWidth,
      maxWidth
    }) => {
      const circle = document.createElement("circle");
      const size = dotSize > 0 ? dotSize : (minWidth + maxWidth) / 2;
      circle.setAttribute("r", size.toString());
      circle.setAttribute("cx", point.x.toString());
      circle.setAttribute("cy", point.y.toString());
      circle.setAttribute("fill", penColor);
      svg.appendChild(circle);
    });
    return svg.outerHTML;
  }
};


/***/ }),

/***/ 54531:
/*!***************************************************************!*\
  !*** ./src/app/formsmodule/intakeforms/intakeforms.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IntakeformsPageModule: () => (/* binding */ IntakeformsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _intakeforms_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./intakeforms-routing.module */ 64730);
/* harmony import */ var _intakeforms_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./intakeforms.page */ 15564);







let IntakeformsPageModule = class IntakeformsPageModule {};
IntakeformsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _intakeforms_routing_module__WEBPACK_IMPORTED_MODULE_5__.IntakeformsPageRoutingModule],
  declarations: [_intakeforms_page__WEBPACK_IMPORTED_MODULE_6__.IntakeformsPage]
})], IntakeformsPageModule);


/***/ }),

/***/ 64730:
/*!***********************************************************************!*\
  !*** ./src/app/formsmodule/intakeforms/intakeforms-routing.module.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IntakeformsPageRoutingModule: () => (/* binding */ IntakeformsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _intakeforms_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./intakeforms.page */ 15564);




const routes = [{
  path: '',
  component: _intakeforms_page__WEBPACK_IMPORTED_MODULE_3__.IntakeformsPage
}];
let IntakeformsPageRoutingModule = class IntakeformsPageRoutingModule {};
IntakeformsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], IntakeformsPageRoutingModule);


/***/ }),

/***/ 75340:
/*!**************************************************************************!*\
  !*** ./src/app/formsmodule/intakeforms/intakeforms.page.scss?ngResource ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
ion-row {
  width: 100%;
}

ion-col {
  width: 100%;
  text-align: left;
}

hr {
  height: 1px;
  background: #004888;
  margin: 20px 0;
  padding: 0;
  border: none;
}

#canvas {
  border: 3px dashed gray;
  width: 100%;
}

.canvas-container {
  width: 100%;
  max-width: 600px;
  height: auto;
  display: block;
}

.canvas-container canvas {
  width: 100% !important;
  height: auto !important;
}

ion-button.noButton {
  margin-right: 25px;
  float: right;
}

/* ===== Responsive (≤576px) ===== */
@media (max-width: 576px) {
  ion-button.noButton {
    float: center;
  }
  ion-label {
    font-size: larger;
  }
  .question-head {
    font-size: 20px;
  }
  #selectoption {
    font-size: 20px;
  }
}
/* ===== Responsive (≤481px) ===== */
@media (max-width: 481px) {
  .native-input.sc-ion-input-md {
    font-size: 18px;
  }
  .fontXLarge {
    font-size: larger;
  }
  .question-head {
    font-size: 18px;
  }
}
/* ===== Responsive (≤320px) ===== */
@media (max-width: 320px) {
  ion-label {
    font-size: medium;
  }
  .select-text {
    font-size: 20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/formsmodule/intakeforms/intakeforms.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACE,WAAA;AAEF;;AACA;EACE,WAAA;EACA,gBAAA;AAEF;;AAEA;EACE,WAAA;EACA,mBAAA;EACA,cAAA;EACA,UAAA;EACA,YAAA;AACF;;AAEA;EACE,uBAAA;EACA,WAAA;AACF;;AAGA;EACE,WAAA;EACA,gBAAA;EACA,YAAA;EACA,cAAA;AAAF;;AAGA;EACE,sBAAA;EACA,uBAAA;AAAF;;AAGA;EACE,kBAAA;EACA,YAAA;AAAF;;AAGA,oCAAA;AACA;EAEE;IACE,aAAA;EADF;EAIA;IACE,iBAAA;EAFF;EAKA;IACE,eAAA;EAHF;EAMF;IACE,eAAA;EAJA;AACF;AAOA,oCAAA;AACA;EAEE;IACE,eAAA;EANF;EASA;IACE,iBAAA;EAPF;EAUA;IACE,eAAA;EARF;AACF;AAWA,oCAAA;AACA;EAEE;IACE,iBAAA;EAVF;EAaA;IACE,eAAA;EAXF;AACF","sourcesContent":["ion-row {\r\n  width: 100%;\r\n}\r\n\r\nion-col {\r\n  width: 100%;\r\n  text-align: left;\r\n}\r\n\r\n\r\nhr {\r\n  height: 1px;\r\n  background: #004888;\r\n  margin: 20px 0;\r\n  padding: 0;\r\n  border: none;\r\n}\r\n\r\n#canvas {\r\n  border: 3px dashed gray;\r\n  width: 100%;\r\n  // height: 200px;\r\n}\r\n\r\n.canvas-container {\r\n  width: 100%; // take full width of parent\r\n  max-width: 600px;\r\n  height: auto;\r\n  display: block;\r\n}\r\n\r\n.canvas-container canvas {\r\n  width: 100% !important; // responsive width\r\n  height: auto !important; // auto height\r\n}\r\n\r\nion-button.noButton {\r\n  margin-right: 25px;\r\n  float: right;\r\n}\r\n\r\n/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n\r\n  ion-button.noButton {\r\n    float: center;\r\n  }\r\n\r\n  ion-label {\r\n    font-size: larger;\r\n  }\r\n\r\n  .question-head {\r\n    font-size: 20px;\r\n  }\r\n\r\n#selectoption {\r\n  font-size: 20px;\r\n}\r\n}\r\n\r\n/* ===== Responsive (≤481px) ===== */\r\n@media (max-width: 481px) {\r\n\r\n  .native-input.sc-ion-input-md {\r\n    font-size: 18px;\r\n  }\r\n\r\n  .fontXLarge {\r\n    font-size: larger;\r\n  }\r\n\r\n  .question-head {\r\n    font-size: 18px;\r\n  }\r\n}\r\n\r\n/* ===== Responsive (≤320px) ===== */\r\n@media (max-width: 320px) {\r\n\r\n  ion-label {\r\n    font-size: medium;\r\n  }\r\n\r\n  .select-text {\r\n    font-size: 20px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ })

}]);
//# sourceMappingURL=src_app_formsmodule_intakeforms_intakeforms_module_ts.js.map