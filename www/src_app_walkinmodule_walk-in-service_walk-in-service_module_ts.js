(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_walkinmodule_walk-in-service_walk-in-service_module_ts"],{

/***/ 14207:
/*!***********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-service/walk-in-service.page.html?ngResource ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar class=\"navbar_class\">\r\n    <ion-buttons slot=\"start\" class=\"pad_10\">\r\n      <div class=\"logo\"><img src=\"{{clientLogoURL}}\" height=\"65\"></div>\r\n      <div class=\"brand_header\">{{homeTitle}}</div>\r\n    </ion-buttons>\r\n\r\n    <ion-buttons slot=\"end\">\r\n      <div>{{appVersion}}<br>\r\n      <span class=\"divColor\">{{todaydate | date: 'MM/dd/yy'}} {{todaytime}}</span></div>\r\n    </ion-buttons>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content *ngIf=\"loadFlag\">\r\n\r\n  <section class=\"wrapper\">\r\n    <div class=\"main_header\"><h1>{{\"1. \" + serviceData.label}}</h1></div>\r\n    <div class=\"page_divbox\">\r\n\r\n      <div class=\"titleDesc\">   \r\n        {{serviceData.headerMessage}}\r\n      </div>\r\n\r\n      <div class=\"marTop20\">\r\n        <!-- <div class=\"login_box\"> -->\r\n\r\n          <div *ngIf=\"selectionErrorFlag\" style=\"padding: 15px 15px;width: 100%; text-align: center;\">\r\n            <p class=\"p_home_err\">Please select Location and Service.</p>\r\n          </div>\r\n\r\n          <div class=\"div_style\">\r\n            <div *ngIf=\"serviceInfo.displayCompany == 'Y'\">\r\n              <ion-row>\r\n                <ion-col>\r\n                  <label class=\"serlbl_style\">\r\n                    {{serviceInfo.companyLabel+ \":\"}}\r\n                  </label>\r\n                </ion-col>\r\n              </ion-row>\r\n\r\n              <ion-row>\r\n                <ion-col>\r\n                  <ion-button expand=\"full\" fill=\"clear\" id=\"servbtn\" (click)=\"companyClicked()\"> \r\n                    <span class=\"ion-text-left\">{{compLblDD}}</span>\r\n\r\n                    <span class=\"ion-text-right\">\r\n                      <div *ngIf=\"compIcon == false\">\r\n                        <img src=\"/assets/img/icons/down_circle.png\">\r\n                      </div>\r\n                      <div *ngIf=\"compIcon == true\">\r\n                        <img src=\"/assets/img/icons/tick_ok.png\">\r\n                      </div>\r\n                    </span>\r\n                  </ion-button>\r\n                </ion-col>\r\n              </ion-row>\r\n            </div>\r\n\r\n            <div *ngIf=\"serviceInfo.displayProcedure == 'Y'\">\r\n              <ion-row>\r\n                <ion-col>\r\n                  <label class=\"serlbl_style\">\r\n                    {{serviceInfo.procedureLabel+ \":\"}}\r\n                  </label>\r\n                </ion-col>\r\n              </ion-row>\r\n\r\n              <ion-row>\r\n                <ion-col>\r\n                  <ion-button expand=\"full\" fill=\"clear\" id=\"servbtn\" (click)=\"procedureClicked()\"> \r\n                    <span class=\"ion-text-left\">{{procLblDD}}</span>\r\n\r\n                    <span class=\"ion-text-right\">\r\n                      <div *ngIf=\"procIcon == false\">\r\n                        <img src=\"/assets/img/icons/down_circle.png\">\r\n                      </div>\r\n                      <div *ngIf=\"procIcon == true\">\r\n                        <img src=\"/assets/img/icons/tick_ok.png\">\r\n                      </div>\r\n                    </span>\r\n                  </ion-button>\r\n                </ion-col>\r\n              </ion-row>\r\n            </div>\r\n\r\n            <div *ngIf=\"serviceInfo.displayLocation == 'Y'\">\r\n              <ion-row>\r\n                <ion-col>\r\n                  <label class=\"serlbl_style\">\r\n                    {{serviceInfo.locationLabel+ \":\"}}\r\n                  </label>\r\n                </ion-col>\r\n              </ion-row>\r\n\r\n              <ion-row>\r\n                <ion-col>\r\n                  <ion-button expand=\"full\" fill=\"clear\" id=\"servbtn\"> \r\n                    <span class=\"ion-text-left fontLarge\">{{locationName}}</span>\r\n\r\n                    <span class=\"ion-text-right\">\r\n                      <!-- <div *ngIf=\"loctIcon == false\">\r\n                        <img src=\"/assets/img/icons/down_circle.png\">\r\n                      </div> -->\r\n                      <!-- <div *ngIf=\"loctIcon == true\"> -->\r\n                        <img src=\"/assets/img/icons/tick_ok.png\">\r\n                      <!-- </div> -->\r\n                    </span>\r\n                  </ion-button>\r\n                </ion-col>\r\n              </ion-row>\r\n            </div>\r\n\r\n            <div *ngIf=\"serviceInfo.displayDepartment == 'Y'\">\r\n              <ion-row>\r\n                <ion-col>\r\n                  <label class=\"serlbl_style\">\r\n                    {{serviceInfo.departmentLabel+ \":\"}}\r\n                  </label>\r\n                </ion-col>\r\n              </ion-row>\r\n\r\n              <ion-row>\r\n                <ion-col>\r\n                  <ion-button expand=\"full\" fill=\"clear\" id=\"servbtn\" (click)=\"deaprtmentClicked()\"> \r\n                    <span class=\"ion-text-left\">{{deptLblDD}}</span>\r\n\r\n                    <span class=\"ion-text-right\">\r\n                      <div *ngIf=\"deptIcon == false\">\r\n                        <img src=\"/assets/img/icons/down_circle.png\">\r\n                      </div>\r\n                      <div *ngIf=\"deptIcon == true\">\r\n                        <img src=\"/assets/img/icons/tick_ok.png\">\r\n                      </div>\r\n                    </span>\r\n                  </ion-button>\r\n                </ion-col>\r\n              </ion-row>\r\n            </div>\r\n\r\n            <div *ngIf=\"serviceInfo.displayResource == 'Y'\">\r\n              <ion-row>\r\n                <ion-col>\r\n                  <label class=\"serlbl_style\">\r\n                    {{serviceInfo.resourceLabel+ \":\"}}\r\n                  </label>\r\n                </ion-col>\r\n              </ion-row>\r\n\r\n              <ion-row>\r\n                <ion-col>\r\n                  <ion-button expand=\"full\" fill=\"clear\" id=\"servbtn\" (click)=\"resourceClicked()\"> \r\n                    <span class=\"ion-text-left\">{{rescLblDD}}</span>\r\n\r\n                    <span class=\"ion-text-right\">\r\n                      <div *ngIf=\"rescIcon == false\">\r\n                        <img src=\"/assets/img/icons/down_circle.png\">\r\n                      </div>\r\n                      <div *ngIf=\"rescIcon == true\">\r\n                        <img src=\"/assets/img/icons/tick_ok.png\">\r\n                      </div>\r\n                    </span>\r\n                  </ion-button>\r\n                </ion-col>\r\n              </ion-row>\r\n            </div>\r\n\r\n            <div *ngIf=\"serviceInfo.displayService == 'Y'\">\r\n              <ion-row>\r\n                <ion-col>\r\n                  <label class=\"serlbl_style\">\r\n                    {{serviceInfo.serviceLabel+ \":\"}}\r\n                  </label>\r\n                </ion-col>\r\n              </ion-row>\r\n\r\n              <ion-row>\r\n                <ion-col>\r\n                  <ion-button expand=\"full\" fill=\"clear\" id=\"servbtn\" (click)=\"serviceClicked()\"> \r\n                    <span class=\"ion-text-left fontLarge\">{{servLblDD}}</span>\r\n\r\n                    <span class=\"ion-text-right\">\r\n                      <div *ngIf=\"servIcon == false\">\r\n                        <img src=\"/assets/img/icons/down_circle.png\">\r\n                      </div>\r\n                      <div *ngIf=\"servIcon == true\">\r\n                        <img src=\"/assets/img/icons/tick_ok.png\">\r\n                      </div>\r\n                    </span>\r\n                  </ion-button>\r\n                </ion-col>\r\n              </ion-row>\r\n            </div>\r\n          </div>\r\n\r\n        <!-- </div> -->\r\n        \r\n      </div>\r\n    </div>\r\n  </section>\r\n</ion-content>\r\n<ion-footer>\r\n  <ion-button type=\"submit\" fill=\"clear\" class=\"noButton\" (click)=\"serviceBack()\">Back</ion-button>\r\n  <ion-button type=\"submit\" fill=\"clear\" class=\"okButton\" (click)=\"servicePageNext()\">Next</ion-button>\r\n</ion-footer>";

/***/ }),

/***/ 14893:
/*!***********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-service/walk-in-service.page.scss?ngResource ***!
  \***********************************************************************************/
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

/***/ 23398:
/*!************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-service/walk-in-service.module.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInServicePageModule: () => (/* binding */ WalkInServicePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _walk_in_service_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./walk-in-service-routing.module */ 83063);
/* harmony import */ var _walk_in_service_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./walk-in-service.page */ 30489);







let WalkInServicePageModule = class WalkInServicePageModule {};
WalkInServicePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _walk_in_service_routing_module__WEBPACK_IMPORTED_MODULE_5__.WalkInServicePageRoutingModule],
  declarations: [_walk_in_service_page__WEBPACK_IMPORTED_MODULE_6__.WalkInServicePage]
})], WalkInServicePageModule);


/***/ }),

/***/ 30489:
/*!**********************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-service/walk-in-service.page.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInServicePage: () => (/* binding */ WalkInServicePage)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _walk_in_service_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./walk-in-service.page.html?ngResource */ 14207);
/* harmony import */ var _walk_in_service_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-service.page.scss?ngResource */ 14893);
/* harmony import */ var _walk_in_service_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_walk_in_service_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 63855);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/loading.service */ 11971);
/* harmony import */ var _listscreens_companylist_companylist_page__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../listscreens/companylist/companylist.page */ 28775);
/* harmony import */ var _listscreens_procedurelist_procedurelist_page__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../listscreens/procedurelist/procedurelist.page */ 44547);
/* harmony import */ var _listscreens_locationlist_locationlist_page__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../listscreens/locationlist/locationlist.page */ 66847);
/* harmony import */ var _listscreens_departmentlist_departmentlist_page__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../listscreens/departmentlist/departmentlist.page */ 44897);
/* harmony import */ var _listscreens_resourcelist_resourcelist_page__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../listscreens/resourcelist/resourcelist.page */ 24841);
/* harmony import */ var _listscreens_servicelist_servicelist_page__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../listscreens/servicelist/servicelist.page */ 20999);

var _staticBlock;


















let WalkInServicePage = (class WalkInServicePage {
  constructor(httpClient, alertController, modalController, router, activatedRoute, storage, appresourceService, globalserviceService, loadingService) {
    this.httpClient = httpClient;
    this.alertController = alertController;
    this.modalController = modalController;
    this.router = router;
    this.activatedRoute = activatedRoute;
    this.storage = storage;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.selectionErrorFlag = false;
    this.compIcon = false;
    this.procIcon = false;
    this.loctIcon = false;
    this.deptIcon = false;
    this.servIcon = false;
    this.rescIcon = false;
    this.tabBarLabels = new Array();
    this.compLoadFlag = false;
    this.procLoadFlag = false;
    this.loctLoadFlag = false;
    this.deptLoadFlag = false;
    this.servLoadFlag = false;
    this.rescLoadFlag = false;
    this.loadFlag = false;
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.companyId = '1';
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.procedureId = '1';
    // GlobalconstService.locationId = '1';
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.departmentId = '1';
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.resourceId = '1';
    _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.serviceId = '1';
    this.dropDownInit = "Select";
    this.locationName = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.headerLocationName;
    this.loadFlag = false;
    this.storage.get('onlineStepsData').then(stepsData => {
      console.log("stepsData :: ", stepsData);
      stepsData.forEach(item => {
        if (item.type === "walkin" && item.folderName === "service-selection") {
          this.serviceData = item;
        }
      });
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
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
        if (item.pageName === "Book - Select Service") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ngOnInit() {
    this.compLblDD = this.dropDownInit;
    this.procLblDD = this.dropDownInit;
    this.loctLblDD = this.dropDownInit;
    this.deptLblDD = this.dropDownInit;
    this.rescLblDD = this.dropDownInit;
    this.servLblDD = this.dropDownInit;
    this.getOnlineDisplayItems();
  }
  ionViewWillEnter() {
    this.appVersion = this.globalserviceService.appVersion();
    this.startTime();
    this.callHelpFlag = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.callHelpFlag;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.homeTitle;
    this.clientLogoURL = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientLogoURL;
    this.activatedRoute.queryParams.subscribe(res => {
      this.screenId = res.screenId;
      // screenId == 1 --> From landing
      // screenId == 2 --> From token
    });
  }
  ionViewWillAppear() {
    this.compIcon = false;
    this.procIcon = false;
    // this.loctIcon = false;
    this.deptIcon = false;
    this.servIcon = false;
    this.rescIcon = false;
  }
  getOnlineDisplayItems() {
    this.appresourceService.getOnlineDisplayItems(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.onlinedevice, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("getOnlineDisplayItems :: ", response);
      if (response.status) {
        this.globalserviceService.addKiosklogging("Going to WalkIn Services Page", "Calling inside getOnlineDisplayItems", "getOnlineDisplayItems", "", "WalkIn Services");
        this.serviceInfo = response.data;
        // this.storage.get('onlineStepsData').then((stepsData) => {
        //   console.log("stepsData :: ", stepsData);
        //   stepsData.forEach((item: any) => {
        //     if (item.type === "walkin" && item.folderName === "service-selection") {
        //        this.serviceData = item;
        //     }
        //   })
        // })
        if (this.serviceInfo.displayCompany == 'Y') {
          this.compLoadFlag = true;
          this.getCompanyList(1);
        }
        if (this.serviceInfo.displayProcedure == 'Y') {
          this.procLoadFlag = true;
          this.getProcedureList(1);
        }
        //  if(this.serviceInfo.displayLocation == 'Y') {
        //   this.loctLoadFlag = true;
        //   this.getLocationList(1);
        // }
        if (this.serviceInfo.displayDepartment == 'Y') {
          this.deptLoadFlag = true;
          this.getDepartmentList(1);
        }
        if (this.serviceInfo.displayResource == 'Y') {
          this.rescLoadFlag = true;
          this.getResourceList(1);
        }
        if (this.serviceInfo.displayService == 'Y') {
          this.servLoadFlag = true;
          this.getServiceList(1);
        }
        this.loadFlag = true;
      } else {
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
  // *********************** Button Clicks *************************
  companyClicked() {
    if (this.compListLength > 0) {
      this.presentModal(1);
    } else {
      this.getCompanyList(2);
    }
  }
  procedureClicked() {
    if (this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y") {
      alert("Please select above dropdown");
    } else {
      if (this.procListLength > 0) {
        this.presentModal(2);
      } else {
        this.getProcedureList(2);
      }
    }
  }
  // locationClicked() {
  //   if((this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y") || 
  //   (this.procLblDD === this.dropDownInit) && this.serviceInfo.displayProcedure == "Y")){
  //     alert("Please select above dropdown");
  //   } 
  //   else {
  //     if(this.loctListLength == 1) {
  //       this.presentModal(3);
  //     }
  //     else {
  //       this.getLocationList(2);
  //     }
  //   }
  // }
  deaprtmentClicked() {
    if (this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y" || this.procLblDD === this.dropDownInit && this.serviceInfo.displayProcedure == "Y") {
      // (this.loctLblDD === this.dropDownInit && this.serviceInfo.displayLocation == "Y")){
      alert("Please select above dropdown");
    } else {
      if (this.deptListLength > 0) {
        this.presentModal(4);
      } else {
        this.getDepartmentList(2);
      }
    }
  }
  resourceClicked() {
    if (this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y" || this.procLblDD === this.dropDownInit && this.serviceInfo.displayProcedure == "Y" ||
    // (this.loctLblDD === this.dropDownInit && this.serviceInfo.displayLocation == "Y") ||
    this.deptLblDD === this.dropDownInit && this.serviceInfo.displayDepartment == "Y") {
      alert("Please select above dropdown");
    } else {
      if (this.rescListLength == 1) {
        this.presentModal(5);
      } else {
        this.getResourceList(2);
      }
    }
  }
  serviceClicked() {
    if (this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y" || this.procLblDD === this.dropDownInit && this.serviceInfo.displayProcedure == "Y" ||
    // (this.loctLblDD === this.dropDownInit && this.serviceInfo.displayLocation == "Y") ||
    this.deptLblDD === this.dropDownInit && this.serviceInfo.displayDepartment == "Y" || this.rescLblDD === this.dropDownInit && this.serviceInfo.displayResource == "Y") {
      alert("Please select above dropdown");
    } else {
      if (this.servListLength == 1) {
        this.presentModal(6);
      } else {
        this.getServiceList(2);
      }
    }
  }
  // *********************** API Calls *************************
  getCompanyList(id) {
    if (id == 2) {
      this.loadingService.present();
    }
    this.appresourceService.getCompanyList(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.token, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.isMobile, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getCompanyList :: ", result);
      let response = result['data'];
      if (response.status) {
        if (id == 2) {
          this.loadingService.dismiss();
        }
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.getCompanyListData = response.companyList;
        this.compListLength = response.companyList.length;
        if (response.companyList.length == 1) {
          this.compLblDD = response.companyList[0].companyNameOnline;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.companyId = response.companyList[0].companyId;
          this.compIcon = true;
          // if(this.serviceInfo.displayProcedure == 'Y' && !this.procLoadFlag) {
          //   this.getProcedureList(1);
          // }
          // else if(this.serviceInfo.displayLocation == 'Y' && !this.loctLoadFlag) {
          //   this.getLocationList(1);
          // }
        } else {
          if (id == 2) {
            this.presentModal(1);
          }
        }
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.message);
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
  getProcedureList(id) {
    if (id == 2) {
      this.loadingService.present();
    }
    this.appresourceService.getProcedureList(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.token, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.companyId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.isMobile, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getProcedureList :: ", result);
      // this.loadingService.dismiss();
      let response = result['data'];
      if (response.status) {
        if (id == 2) {
          this.loadingService.dismiss();
        }
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.getProcedureListData = response.procedureList;
        this.procListLength = response.procedureList.length;
        if (response.procedureList.length == 1) {
          this.procLblDD = response.procedureList[0].procedureNameOnline;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.procedureId = response.procedureList[0].procedureId;
          this.procIcon = true;
          // if(this.serviceInfo.displayLocation == 'Y' && !this.loctLoadFlag) {
          //   this.getLocationList(1);
          // }
          // else if(this.serviceInfo.displayDerpartment == 'Y' && !this.deptLoadFlag) {
          //   this.getDepartmentList(1);
          // }
        } else {
          if (id == 2) {
            this.presentModal(2);
          }
        }
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.message);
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
  getLocationList(id) {
    if (id == 2) {
      this.loadingService.present();
    }
    this.appresourceService.getLocationList(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.token, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.procedureId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.isMobile, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getLocationList :: ", result);
      // this.loadingService.dismiss();
      let response = result['data'];
      if (response.status) {
        if (id == 2) {
          this.loadingService.dismiss();
        }
        if (response.locations.length > 0) {
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId = response.locations[0].locationId;
        }
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.getLocationListData = response.locations;
        this.loctListLength = response.locations.length;
        if (response.locations.length == 1) {
          this.loctLblDD = response.locations[0].locationName;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId = response.locations[0].locationId;
          this.loctIcon = true;
          // if(this.serviceInfo.displayDerpartment == 'Y' && !this.deptLoadFlag) {
          //   this.getDepartmentList(1);
          // }
          // else if(this.serviceInfo.displayResource == 'Y' && !this.rescLoadFlag) {
          //   this.getResourceList(1);
          // }
        }
        // else {
        if (id == 2) {
          this.presentModal(3);
          // }
        }
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.message);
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
  getDepartmentList(id) {
    if (id == 2) {
      this.loadingService.present();
    }
    this.appresourceService.getDepartmentList(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.token, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.isMobile, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getDepartmentList :: ", result);
      // this.loadingService.dismiss();
      let response = result['data'];
      if (response.status) {
        if (id == 2) {
          this.loadingService.dismiss();
        }
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.getDepartmentListData = response.departmentList;
        this.deptListLength = response.departmentList.length;
        if (response.departmentList.length == 1) {
          this.deptLblDD = response.departmentList[0].departmentName;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.departmentId = response.departmentList[0].departmentId;
          this.deptIcon = true;
          // if(this.serviceInfo.displayResource == 'Y' && !this.rescLoadFlag) {
          //   this.getResourceList(1);
          // }
          // else if(this.serviceInfo.displayService == 'Y' && !this.servLoadFlag) {
          //   this.getServiceList(1);
          // }
        } else {
          if (id == 2) {
            this.presentModal(4);
          }
        }
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.message);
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
  getResourceList(id) {
    if (id == 2) {
      this.loadingService.present();
    }
    this.appresourceService.getResourceList(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.token, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.departmentId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.isMobile, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(result => {
      console.log("getResourceList :: ", result);
      // this.loadingService.dismiss();
      let response = result['data'];
      if (response.status) {
        if (id == 2) {
          this.loadingService.dismiss();
        }
        if (response.resourceList.length > 0) {
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.resourceId = response.resourceList[0].resourceId;
        }
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.getResourceListData = response.resourceList;
        this.rescListLength = response.resourceList.length;
        if (response.resourceList.length == 1) {
          this.rescLblDD = response.resourceList[0].resourceName;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.resourceId = response.resourceList[0].resourceId;
          this.rescIcon = true;
          // if(this.serviceInfo.displayService == 'Y' && !this.servLoadFlag) {
          //   this.getServiceList(1);
          // }
        } else {
          if (id == 2) {
            this.presentModal(5);
          }
        }
      } else {
        this.loadingService.dismiss();
        this.errorAlert(response.message);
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
  getServiceList(id) {
    if (id == 2) {
      this.loadingService.present();
    }
    this.appresourceService.getServicesForWalkinIntake(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.isMobile, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
      console.log("getServicesForWalkinIntake :: ", response);
      if (response.status) {
        this.globalserviceService.addKiosklogging("WalkIn Service dropdown click", "Calling inside getServicesForWalkinIntake", "getServicesForWalkinIntake", "", "WalkIn Services");
        if (id == 2) {
          this.loadingService.dismiss();
        }
        if (response.data.length > 0) {
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.serviceId = parseInt(response.data[0].serviceId);
        }
        _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.getServiceListData = response.data;
        this.servListLength = response.data.length;
        if (response.data.length == 1) {
          this.servLblDD = response.data[0].serviceNameOnline;
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.serviceId = parseInt(response.services[0].serviceId);
          this.servIcon = true;
        } else {
          if (id == 2) {
            this.presentModal(6);
          }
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
  presentModal(id) {
    var _this = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (id == 1) {
        const modal = yield _this.modalController.create({
          component: _listscreens_companylist_companylist_page__WEBPACK_IMPORTED_MODULE_13__.CompanylistPage,
          cssClass: 'my-custom-class'
        });
        modal.onDidDismiss().then(data => {
          let user = data['data'];
          if (user !== undefined) {
            let modaldata = user.split('?');
            _this.compLblDD = modaldata[0];
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.companyId = modaldata[0];
            _this.compIcon = true;
            _this.selectionErrorFlag = false;
            // Company Reset Values
            _this.procLblDD = _this.dropDownInit;
            // this.loctLblDD = this.dropDownInit;
            _this.deptLblDD = _this.dropDownInit;
            _this.rescLblDD = _this.dropDownInit;
            _this.servLblDD = _this.dropDownInit;
            _this.procIcon = false;
            // this.loctIcon = false;
            _this.deptIcon = false;
            _this.rescIcon = false;
            _this.servIcon = false;
          }
        });
        return yield modal.present();
      } else if (id == 2) {
        const modal = yield _this.modalController.create({
          component: _listscreens_procedurelist_procedurelist_page__WEBPACK_IMPORTED_MODULE_14__.ProcedurelistPage,
          cssClass: 'my-custom-class'
        });
        modal.onDidDismiss().then(data => {
          let user = data['data'];
          if (user !== undefined) {
            let modaldata = user.split('?');
            _this.procLblDD = modaldata[0];
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.procedureId = modaldata[1];
            _this.procIcon = true;
            _this.selectionErrorFlag = false;
            // Procedure Reset Values
            // this.loctLblDD = this.serviceData.locationDropDownInit;
            _this.deptLblDD = _this.dropDownInit;
            _this.rescLblDD = _this.dropDownInit;
            _this.servLblDD = _this.dropDownInit;
            // this.loctIcon = false;
            _this.deptIcon = false;
            _this.rescIcon = false;
            _this.servIcon = false;
          }
        });
        return yield modal.present();
      } else if (id == 3) {
        const modal = yield _this.modalController.create({
          component: _listscreens_locationlist_locationlist_page__WEBPACK_IMPORTED_MODULE_15__.LocationlistPage,
          cssClass: 'my-custom-class'
        });
        modal.onDidDismiss().then(data => {
          let user = data['data'];
          if (user !== undefined) {
            let modaldata = user.split('?');
            _this.loctLblDD = modaldata[0];
            _this.loctIcon = true;
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId = modaldata[1];
            _this.selectionErrorFlag = false;
            // Location Reset Values
            _this.deptLblDD = _this.dropDownInit;
            _this.rescLblDD = _this.dropDownInit;
            _this.servLblDD = _this.dropDownInit;
            _this.deptIcon = false;
            _this.rescIcon = false;
            _this.servIcon = false;
          }
        });
        return yield modal.present();
      } else if (id == 4) {
        const modal = yield _this.modalController.create({
          component: _listscreens_departmentlist_departmentlist_page__WEBPACK_IMPORTED_MODULE_16__.DepartmentlistPage,
          cssClass: 'my-custom-class'
        });
        modal.onDidDismiss().then(data => {
          let user = data['data'];
          if (user !== undefined) {
            let modaldata = user.split('?');
            _this.deptLblDD = modaldata[0];
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.departmentId = modaldata[1];
            _this.deptIcon = true;
            _this.selectionErrorFlag = false;
            // Department Reset Values
            _this.rescLblDD = _this.dropDownInit;
            _this.servLblDD = _this.dropDownInit;
            _this.rescIcon = false;
            _this.servIcon = false;
          }
        });
        return yield modal.present();
      } else if (id == 5) {
        const modal = yield _this.modalController.create({
          component: _listscreens_resourcelist_resourcelist_page__WEBPACK_IMPORTED_MODULE_17__.ResourcelistPage,
          cssClass: 'my-custom-class'
        });
        modal.onDidDismiss().then(data => {
          let user = data['data'];
          if (user !== undefined) {
            let modaldata = user.split('?');
            _this.rescLblDD = modaldata[0];
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.resourceId = modaldata[1];
            _this.rescIcon = true;
            _this.selectionErrorFlag = false;
            // Resource Reset Values
            _this.servLblDD = _this.dropDownInit;
            _this.servIcon = false;
          }
        });
        return yield modal.present();
      } else if (id == 6) {
        const modal = yield _this.modalController.create({
          component: _listscreens_servicelist_servicelist_page__WEBPACK_IMPORTED_MODULE_18__.ServicelistPage,
          cssClass: 'my-custom-class'
        });
        modal.onDidDismiss().then(data => {
          let user = data['data'];
          if (user !== undefined) {
            let modaldata = user.split('?');
            _this.servLblDD = modaldata[0];
            _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.serviceId = parseInt(modaldata[1]);
            _this.servIcon = true;
            _this.selectionErrorFlag = false;
          }
        });
        return yield modal.present();
      }
    })();
  }
  servicePageNext() {
    this.selectionErrorFlag = false;
    console.log("this.compLblDD :: ", this.compLblDD);
    console.log("this.procLblDD :: ", this.procLblDD);
    console.log("this.loctLblDD :: ", this.loctLblDD);
    console.log("this.deptLblDD :: ", this.deptLblDD);
    console.log("this.rescLblDD :: ", this.rescLblDD);
    console.log("this.servLblDD :: ", this.servLblDD);
    if (this.serviceInfo.displayCompany == "Y" && this.compLblDD === this.dropDownInit || this.serviceInfo.displayProcedure == "Y" && this.procLblDD === this.dropDownInit ||
    // (this.serviceInfo.displayLocation == "Y") && (this.loctLblDD === this.dropDownInit) ||
    this.serviceInfo.displayDepartment == "Y" && this.deptLblDD === this.dropDownInit || this.serviceInfo.displayResource == "Y" && this.rescLblDD === this.dropDownInit || this.serviceInfo.displayService == "Y" && this.servLblDD === this.dropDownInit) {
      this.selectionErrorFlag = true;
      return true;
    } else {
      this.loadingService.present();
      this.appresourceService.holdFirstAvailableApptForWalkin(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.locationId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.serviceId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.departmentId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.transId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.ccSessionId).subscribe(response => {
        console.log("holdFirstAvailableApptForWalkin :: ", response);
        if (response.status) {
          this.loadingService.dismiss();
          this.globalserviceService.addKiosklogging("WalkIn Services page Next button click", "Calling inside holdFirstAvailableApptForWalkin", "holdFirstAvailableApptForWalkin", "", "WalkIn Services");
          _common_globalconst_service__WEBPACK_IMPORTED_MODULE_9__.GlobalconstService.scheduleId = response.data.scheduleId;
          this.router.navigate(['/walk-in-personal-info']);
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
  }
  serviceBack() {
    this.router.navigate(['/apphome']);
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
            _this2.router.navigate(['/walk-in-landing']);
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
WalkInServicePage = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-walk-in-service',
  template: _walk_in_service_page_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_walk_in_service_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], WalkInServicePage);


/***/ }),

/***/ 83063:
/*!********************************************************************************!*\
  !*** ./src/app/walkinmodule/walk-in-service/walk-in-service-routing.module.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalkInServicePageRoutingModule: () => (/* binding */ WalkInServicePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _walk_in_service_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./walk-in-service.page */ 30489);




const routes = [{
  path: '',
  component: _walk_in_service_page__WEBPACK_IMPORTED_MODULE_3__.WalkInServicePage
}];
let WalkInServicePageRoutingModule = class WalkInServicePageRoutingModule {};
WalkInServicePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], WalkInServicePageRoutingModule);


/***/ })

}]);
//# sourceMappingURL=src_app_walkinmodule_walk-in-service_walk-in-service_module_ts.js.map