(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_dashboard_appselection_appselection_module_ts"],{

/***/ 6463:
/*!**************************************************************************!*\
  !*** ./src/app/dashboard/appselection/appselection.page.scss?ngResource ***!
  \**************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
.appselpage_divbox {
  padding: 20px;
  padding-bottom: 60px;
  position: relative;
}
.appselpage_divbox .ion-text-wrap {
  font-size: 22px;
}
.appselpage_divbox .layout {
  position: absolute;
  bottom: 20px;
  right: 20px;
}

/* ===== Responsive (≤768px) ===== */
@media (max-width: 768px) {
  .navbar_class {
    display: flex;
    flex-direction: column !important;
  }
}
/* ===== Responsive (≤576px) ===== */
@media (max-width: 576px) {
  .appselpage_divbox h1 {
    font-size: 20px;
  }
  .appselpage_divbox .ion-text-wrap {
    font-size: 18px;
  }
}
/* ===== Responsive (≤480px) ===== */
@media (max-width: 480px) {
  .appselpage_divbox {
    padding-bottom: 70px;
  }
  .appselpage_divbox .layout {
    position: absolute;
    right: 10px;
  }
  .buttonDivPad {
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
  }
  .buttonDivPad .okButton,
  .buttonDivPad .noButton {
    width: 140px;
    height: 50px;
    font-size: 20px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/dashboard/appselection/appselection.page.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAEhB;EACI,aAAA;EACA,oBAAA;EAEA,kBAAA;AADJ;AAGI;EACI,eAAA;AADR;AAII;EACI,kBAAA;EACA,YAAA;EACA,WAAA;AAFR;;AAMA,oCAAA;AACA;EACE;IACE,aAAA;IACA,iCAAA;EAHF;AACF;AAMA,oCAAA;AACA;EAGQ;IACI,eAAA;EANV;EASM;IACI,eAAA;EAPV;AACF;AAYA,oCAAA;AACA;EAEI;IACI,oBAAA;EAXN;EAaM;IACI,kBAAA;IACA,WAAA;EAXV;EAeE;IACI,eAAA;IACA,SAAA;IACA,uBAAA;EAbN;EAeM;;IAEI,YAAA;IACA,YAAA;IACA,eAAA;EAbV;AACF","sourcesContent":["\r\n\r\n.appselpage_divbox {\r\n    padding: 20px;\r\n    padding-bottom: 60px;\r\n\r\n    position: relative;\r\n\r\n    .ion-text-wrap {\r\n        font-size: 22px;\r\n    }\r\n\r\n    .layout {\r\n        position: absolute;\r\n        bottom: 20px;\r\n        right: 20px;\r\n    }\r\n}\r\n\r\n/* ===== Responsive (≤768px) ===== */\r\n@media (max-width: 768px) {\r\n  .navbar_class {\r\n    display: flex;\r\n    flex-direction: column !important;\r\n  }\r\n}\r\n\r\n/* ===== Responsive (≤576px) ===== */\r\n@media (max-width: 576px) {\r\n\r\n    .appselpage_divbox {\r\n        h1 {\r\n            font-size: 20px;\r\n        }\r\n\r\n        .ion-text-wrap {\r\n            font-size: 18px;\r\n        }\r\n    }\r\n\r\n}\r\n\r\n/* ===== Responsive (≤480px) ===== */\r\n@media (max-width: 480px) {\r\n\r\n    .appselpage_divbox {\r\n        padding-bottom: 70px;\r\n\r\n        .layout {\r\n            position: absolute;\r\n            right: 10px;\r\n        }\r\n    }\r\n\r\n    .buttonDivPad {\r\n        flex-wrap: wrap;\r\n        gap: 10px;\r\n        justify-content: center;\r\n\r\n        .okButton,\r\n        .noButton {\r\n            width: 140px;\r\n            height: 50px;\r\n            font-size: 20px;\r\n        }\r\n    }\r\n\r\n\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 10371:
/*!***********************************************************************!*\
  !*** ./src/app/dashboard/appselection/appselection-routing.module.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppselectionPageRoutingModule: () => (/* binding */ AppselectionPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _appselection_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./appselection.page */ 21701);




const routes = [{
  path: '',
  component: _appselection_page__WEBPACK_IMPORTED_MODULE_3__.AppselectionPage
}];
let AppselectionPageRoutingModule = class AppselectionPageRoutingModule {};
AppselectionPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], AppselectionPageRoutingModule);


/***/ }),

/***/ 21701:
/*!*************************************************************!*\
  !*** ./src/app/dashboard/appselection/appselection.page.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppselectionPage: () => (/* binding */ AppselectionPage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _appselection_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./appselection.page.html?ngResource */ 97055);
/* harmony import */ var _appselection_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./appselection.page.scss?ngResource */ 6463);
/* harmony import */ var _appselection_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_appselection_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 63855);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/loading.service */ 11971);
/* harmony import */ var _awesome_cordova_plugins_screen_orientation_ngx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @awesome-cordova-plugins/screen-orientation/ngx */ 51242);
/* harmony import */ var _dashboard_advsettings_advsettings_page__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../dashboard/advsettings/advsettings.page */ 545);

var _staticBlock;














let AppselectionPage = (class AppselectionPage {
  constructor(httpClient, alertController, modalController, router, storage, appresourceService, globalserviceService, loadingService, screenOrientation) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.modalController = modalController;
    this.router = router;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.screenOrientation = screenOrientation;
    this.checkBoxList = new Array();
    this.checkboxArray = new Array();
    this.homeScreenArray = new Array();
    this.checkboxValid = false;
    this.loadFlag = false;
    this.radioBtnsList = new Array();
    this.globalserviceService.radioList();
    this.orientationCheck(1);
    // detect orientation changes
    this.screenOrientation.onChange().subscribe(() => {
      if (this.router.url == "/appselection") {
        console.log("appselection screenOrientation :: ", this.screenOrientation.type);
        this.orientationCheck(2);
      }
    });
  }
  orientationCheck(id) {
    this.radioBtnsList = this.globalserviceService.orientationCheck(this.screenOrientation.type);
    this.defButtonSelection(id);
  }
  ionViewWillEnter() {
    this.startTime();
    this.loadFlag = false;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientLogoURL;
    this.getKioskAppPagesNew();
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
  ngOnInit() {}
  getKioskAppPagesNew() {
    this.appresourceService.getKioskAppPagesNew(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device).subscribe(result => {
      console.log("getKioskAppPagesNew :: ", result);
      if (result.status) {
        this.loadingService.dismiss();
        let response = result.data;
        this.storage.set('kioskAppPagesNew', response);
        let contentKeyArray = response.appselection[0].contentKey.split('~');
        let contentValueArray = response.appselection[0].contentValue.split('~');
        let contentKeyArrayForHome = response.homescreen[0].contentKey.split('~');
        console.log(contentKeyArrayForHome, "contentKeyArrayForHome");
        let contentValueArrayForHome = response.homescreen[0].contentValue.split('~');
        console.log("JJJJJJJJJJJJJJJJJJJJJJJ", contentKeyArray, contentValueArray);
        let dataText = {};
        for (var i in contentKeyArray) {
          dataText[contentKeyArray[i]] = contentValueArray[i];
        }
        this.appSelectionPageData = dataText;
        // (DISABLED) means --> you show checkbox unchecked and greyed out (not selectible)
        // (GREYOUT) means checkbox selected and greyed out (cannot uncheck it)
        // missing item (~~) means do not display that item.
        this.storage.get('selectedAppsListLabels').then(selectedAppsList => {
          // if(selectedAppsList) {
          //   GlobalconstService.homePageSelectedAppLabels = selectedAppsList;
          //   this.homeScreenArray = selectedAppsList;
          // }
          // else {
          console.log(contentValueArrayForHome, "contentValueArrayForHome", selectedAppsList);
          let itemId = 0;
          for (let i = 1; i < contentKeyArrayForHome.length; i++) {
            let checkValue = 'on';
            let contentValue = contentValueArrayForHome[i];
            // let contentValueForHome = contentValueArrayForHome[i];
            let checktestLabelsForHome = {
              id: itemId++,
              selValue: checkValue,
              contentValue: contentValue,
              contentKey: contentKeyArrayForHome[i]
            };
            if (contentValue) {
              this.homeScreenArray.push(checktestLabelsForHome);
            }
            // }
            console.log("this.homeScreenArray :: ", this.homeScreenArray);
            this.homeScreenArray.sort((a, b) => a.id - b.id);
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.homePageSelectedAppLabels = this.homeScreenArray;
          }
        });
        this.storage.get('selectedAppsList').then(selectedAppsList => {
          if (selectedAppsList) {
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.selectedAppsList = selectedAppsList;
            this.checkboxArray = selectedAppsList;
          } else {
            let itemId = 0;
            for (let i = 2; i < contentKeyArray.length; i++) {
              let disabled = false;
              let checkBoolVal = true;
              let checkValue = 'on';
              let contentValue = contentValueArray[i];
              let contentValueForHome = contentValueArrayForHome[i];
              if (contentValueArray[i].includes('DISABLED')) {
                // uncheck & greyout
                disabled = true;
                checkBoolVal = false;
                checkValue = 'off';
                contentValue = contentValueArray[i].split('*')[0];
              }
              if (contentValueArray[i].includes('GREYOUT')) {
                // check & greyout
                disabled = true;
                checkBoolVal = true;
                checkValue = 'on';
                contentValue = contentValueArray[i].split('*')[0];
              }
              let checktest = {
                id: itemId++,
                disabledVal: disabled,
                boolVal: checkBoolVal,
                selValue: checkValue,
                contentValue: contentValue,
                contentKey: contentKeyArray[i]
              };
              if (contentValue) {
                this.checkboxArray.push(checktest);
              }
            }
            console.log("this.checkboxArray :: ", this.checkboxArray);
            this.checkboxArray.sort((a, b) => a.id - b.id);
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.selectedAppsList = this.checkboxArray;
          }
          this.defButtonSelection(1);
          this.getSchedulerKioskPage();
          this.loadFlag = true;
        });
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
  getSchedulerKioskPage() {
    this.appresourceService.getSchedulerKioskPage(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("getSchedulerKioskPage :: ", response);
      if (response.status) {
        this.storage.set('kioskMobilePageStates', response.data);
        this.loadFlag = true;
      } else {
        this.errorAlert(response.errorMessage);
      }
    }, error => {
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(error.error.errors.message);
      }
    });
  }
  checkboxChanged(event, fieldid, textval, contentkey, disabled) {
    let bool = event.detail.checked;
    let val = event.detail.value;
    let checktest = {
      id: fieldid,
      disabledVal: disabled,
      boolVal: event.detail.checked,
      selValue: event.detail.value,
      contentValue: textval,
      contentKey: contentkey
    };
    // let checktest = {
    //   boolval: event.detail.checked,
    //   value: event.detail.value,
    //   id: fieldid,
    //   textvalue: textval,
    //   contentkey: contentkey
    // };
    let boolval = false;
    if (this.checkboxArray.length > 0) {
      for (let i = 0; i < this.checkboxArray.length; i++) {
        if (this.checkboxArray[i].id == fieldid) {
          if (this.checkboxArray[i].selValue == val) {
            this.checkboxArray.splice(i, 1);
            boolval = true;
            // } 
            // else if (this.checkboxArray[i].value == "") {
            //   this.checkboxArray.splice(i,1);
            //   boolval = false;
          }
        }
      }
      if (boolval == true) {
        this.checkboxArray.push(checktest);
      }
    } else {
      this.checkboxArray.push(checktest);
    }
    this.checkboxArray.sort((a, b) => a.id - b.id);
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.selectedAppsList = this.checkboxArray;
    console.log("GlobalconstService.selectedAppsList :: ", _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.selectedAppsList);
    // console.log("checkboxChanged checkboxArray :: ", this.checkboxArray);
    this.defButtonSelection(3);
  }
  proceedClicked() {
    console.log(this.storage.get('selectedAppsListLabels'), this.storage.get('selectedAppsList'), "this.storage.get('homePageSelectedAppLabels'), this.storage.get");
    this.checkboxValid = false;
    if (this.checkboxArray.length == 0) {
      this.checkboxValid = true;
    } else {
      this.globalserviceService.addKiosklogging("Proceed button click", "Calling inside Proceed button", "getKioskAppPagesNew, getSchedulerKioskPage", "", "App Selection");
      this.storage.set('selectedAppsList', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.selectedAppsList);
      this.storage.set('selectedAppsListLabels', _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.homePageSelectedAppLabels);
      console.log(this.storage.get('selectedAppsList'), this.storage.get('selectedAppsListLabels'), "GlobalconstService.homePageSelectedAppLabels, GlobalconstService.selectedAppsList");
      this.router.navigate(['/apphome']);
    }
  }
  cancelClicked() {
    this.router.navigate(['/home']);
  }
  defButtonSelection(id) {
    this.buttonsCount = 0;
    let selCheckCountArray;
    selCheckCountArray = this.checkboxArray.filter(x => x.boolVal);
    this.buttonsCount = selCheckCountArray.length;
    selCheckCountArray.forEach(item => {
      if (item.contentValue.indexOf("Help") !== -1) {
        // Contains Help
        this.buttonsCount--;
      }
    });
    let radioArray;
    if (id == 1) {
      // First time selection 
      this.storage.get('selectedStyle').then(style => {
        if (style) {
          this.radioBtnsList.forEach(radioItem => {
            if (radioItem.id == style.styleId) {
              radioArray = {
                styleValue: radioItem.value,
                styleId: radioItem.id
              };
              this.storage.set('selectedStyle', radioArray);
            }
          });
        } else {
          this.radioBtnsList.forEach(radioItem => {
            if (radioItem.count == this.buttonsCount && radioItem.def == true) {
              radioArray = {
                styleValue: radioItem.value,
                styleId: radioItem.id
              };
            }
          });
          this.storage.set('selectedStyle', radioArray);
        }
      });
    } else if (id == 2) {
      // Orientation change selection 
      this.globalserviceService.orientationChange(this.screenOrientation.type);
    } else {
      this.radioBtnsList.forEach(radioItem => {
        if (radioItem.count == this.buttonsCount && radioItem.def == true) {
          radioArray = {
            styleValue: radioItem.value,
            styleId: radioItem.id
          };
        }
      });
      this.storage.set('selectedStyle', radioArray);
    }
  }
  advSettingsClicked() {
    this.presentModal();
  }
  presentModal() {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.radioBtnsList = _this.globalserviceService.orientationCheck(_this.screenOrientation.type);
      console.log("presentModal this.radioBtnsList :: ", _this.radioBtnsList);
      const modal = yield _this.modalController.create({
        component: _dashboard_advsettings_advsettings_page__WEBPACK_IMPORTED_MODULE_14__.AdvsettingsPage,
        cssClass: 'my-custom-class',
        backdropDismiss: false,
        componentProps: {
          count: _this.buttonsCount,
          radioBtnList: _this.radioBtnsList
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
          handler: blah => {
            _this2.router.navigate(['/home']);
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
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController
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
  }, {
    type: _awesome_cordova_plugins_screen_orientation_ngx__WEBPACK_IMPORTED_MODULE_13__.ScreenOrientation
  }], this);
}, _staticBlock());
AppselectionPage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-appselection',
  template: _appselection_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_appselection_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], AppselectionPage);


/***/ }),

/***/ 50754:
/*!***************************************************************!*\
  !*** ./src/app/dashboard/appselection/appselection.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppselectionPageModule: () => (/* binding */ AppselectionPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _appselection_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./appselection-routing.module */ 10371);
/* harmony import */ var _appselection_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./appselection.page */ 21701);







let AppselectionPageModule = class AppselectionPageModule {};
AppselectionPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _appselection_routing_module__WEBPACK_IMPORTED_MODULE_5__.AppselectionPageRoutingModule],
  declarations: [_appselection_page__WEBPACK_IMPORTED_MODULE_6__.AppselectionPage]
})], AppselectionPageModule);


/***/ }),

/***/ 97055:
/*!**************************************************************************!*\
  !*** ./src/app/dashboard/appselection/appselection.page.html?ngResource ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n  <section class=\"wrapper marTop20\">\r\n    <div class=\"appselpage_divbox\">\r\n\r\n      <h1 class=\"align_left\">{{appSelectionPageData.desc ?? appSelectionPageData.header}}</h1>\r\n\r\n      <div class=\"marTop25\">\r\n        <ng-container *ngFor=\"let check of checkboxArray\">\r\n          <ion-item lines=\"none\">\r\n              <ion-checkbox mode=\"md\" slot=\"start\" [disabled]=\"check.disabledVal\" [checked]=\"check.boolVal\" (ionChange)=\"checkboxChanged($event, check.id, check.contentValue, check.contentKey, check.disabledVal)\"></ion-checkbox>\r\n              <ion-label style=\"margin-left: 15px;\" class=\"ion-text-wrap\"> {{check.contentValue}} </ion-label>\r\n          </ion-item>\r\n        </ng-container>\r\n      </div>\r\n\r\n      <p class=\"p_home_err\" *ngIf=\"checkboxValid\"> Please select one or more Apps. </p>\r\n\r\n      <div class=\"float_right layout\">\r\n        <ion-button fill=\"clear\" size=\"small\" style=\"font-size: small;\" (click)=\"advSettingsClicked()\"><u>Layout Settings</u></ion-button>\r\n      </div>\r\n    </div>\r\n  </section>\r\n\r\n  <div class=\"buttonDivPad\">\r\n    <ion-button fill=\"clear\" class=\"noButton\" (click)=\"cancelClicked()\">Cancel</ion-button>\r\n    <ion-button fill=\"clear\" class=\"okButton\" (click)=\"proceedClicked()\">Proceed</ion-button>\r\n  </div>\r\n\r\n</ion-content>\r\n\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_dashboard_appselection_appselection_module_ts.js.map