(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_docscanmodule_showscanimage_showscanimage_module_ts"],{

/***/ 14050:
/*!*****************************************************************************!*\
  !*** ./src/app/docscanmodule/showscanimage/showscanimage-routing.module.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShowscanimagePageRoutingModule: () => (/* binding */ ShowscanimagePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _showscanimage_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./showscanimage.page */ 91300);




const routes = [{
  path: '',
  component: _showscanimage_page__WEBPACK_IMPORTED_MODULE_3__.ShowscanimagePage
}];
let ShowscanimagePageRoutingModule = class ShowscanimagePageRoutingModule {};
ShowscanimagePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], ShowscanimagePageRoutingModule);


/***/ }),

/***/ 25932:
/*!********************************************************************************!*\
  !*** ./src/app/docscanmodule/showscanimage/showscanimage.page.html?ngResource ***!
  \********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "\r\n<ion-header>\r\n  <ion-toolbar>\r\n    <ion-button fill=\"clear\" class=\"discardButton float_left\" (click)=\"rejectClicked()\"><img src=\"assets/img/discard.svg\" width=\"32px\">Discard</ion-button>\r\n    <ion-button fill=\"clear\" class=\"keepButton float_right\" (click)=\"aprroveClicked()\"><img src=\"assets/img/keep.svg\" width=\"32px\">Keep</ion-button>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content>\r\n  <div class=\"scanimg_div\">\r\n    <img [src]=\"scan_image\"/>\r\n  </div>\r\n</ion-content>";

/***/ }),

/***/ 28756:
/*!********************************************************************************!*\
  !*** ./src/app/docscanmodule/showscanimage/showscanimage.page.scss?ngResource ***!
  \********************************************************************************/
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

/***/ 91300:
/*!*******************************************************************!*\
  !*** ./src/app/docscanmodule/showscanimage/showscanimage.page.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShowscanimagePage: () => (/* binding */ ShowscanimagePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _showscanimage_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./showscanimage.page.html?ngResource */ 25932);
/* harmony import */ var _showscanimage_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./showscanimage.page.scss?ngResource */ 28756);
/* harmony import */ var _showscanimage_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_showscanimage_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/platform-browser */ 80436);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../common/globalservice.service */ 95597);
/* harmony import */ var _common_uploaddoc_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/uploaddoc.service */ 18978);
var _staticBlock;










let ShowscanimagePage = (class ShowscanimagePage {
  constructor(router, storage, uploaddocService, domSanitizer, globalserviceService) {
    this.router = router;
    this.storage = storage;
    this.uploaddocService = uploaddocService;
    this.domSanitizer = domSanitizer;
    this.globalserviceService = globalserviceService;
    this.isLoading = false;
    this.startTime();
    this.clientLogo = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.clientLogo;
    this.clientName = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.clientName;
    this.homeTitle = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.homeTitle;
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
        if (item.pageName === "Doc Scan - Show Image") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  ngOnInit() {}
  ionViewWillEnter() {
    this.scan_image = this.domSanitizer.bypassSecurityTrustUrl("data:image/jpeg;base64, " + _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.scanResult);
  }
  aprroveClicked() {
    this.uploaddocService.aprroveClicked();
  }
  rejectClicked() {
    this.router.navigate(['/scandocument'], {
      queryParams: {
        id: 0
      }
    });
  }
  backClicked() {
    this.router.navigate(['/apphome']);
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_6__.Storage
  }, {
    type: _common_uploaddoc_service__WEBPACK_IMPORTED_MODULE_9__.UploaddocService
  }, {
    type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_5__.DomSanitizer
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_8__.GlobalserviceService
  }], this);
}, _staticBlock());
ShowscanimagePage = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
  selector: 'app-showscanimage',
  template: _showscanimage_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  standalone: false,
  styles: [(_showscanimage_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2___default())]
})], ShowscanimagePage);


/***/ }),

/***/ 96811:
/*!*********************************************************************!*\
  !*** ./src/app/docscanmodule/showscanimage/showscanimage.module.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShowscanimagePageModule: () => (/* binding */ ShowscanimagePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _showscanimage_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./showscanimage-routing.module */ 14050);
/* harmony import */ var _showscanimage_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./showscanimage.page */ 91300);







let ShowscanimagePageModule = class ShowscanimagePageModule {};
ShowscanimagePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _showscanimage_routing_module__WEBPACK_IMPORTED_MODULE_5__.ShowscanimagePageRoutingModule],
  declarations: [_showscanimage_page__WEBPACK_IMPORTED_MODULE_6__.ShowscanimagePage]
})], ShowscanimagePageModule);


/***/ })

}]);
//# sourceMappingURL=src_app_docscanmodule_showscanimage_showscanimage_module_ts.js.map