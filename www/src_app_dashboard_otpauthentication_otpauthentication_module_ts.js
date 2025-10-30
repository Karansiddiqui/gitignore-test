"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_dashboard_otpauthentication_otpauthentication_module_ts"],{

/***/ 21615:
/*!*********************************************************************************!*\
  !*** ./src/app/dashboard/otpauthentication/otpauthentication-routing.module.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OtpauthenticationPageRoutingModule: () => (/* binding */ OtpauthenticationPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _otpauthentication_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./otpauthentication.page */ 98881);




const routes = [{
  path: '',
  component: _otpauthentication_page__WEBPACK_IMPORTED_MODULE_3__.OtpauthenticationPage
}];
let OtpauthenticationPageRoutingModule = class OtpauthenticationPageRoutingModule {};
OtpauthenticationPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], OtpauthenticationPageRoutingModule);


/***/ }),

/***/ 62782:
/*!*************************************************************************!*\
  !*** ./src/app/dashboard/otpauthentication/otpauthentication.module.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OtpauthenticationPageModule: () => (/* binding */ OtpauthenticationPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _otpauthentication_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./otpauthentication-routing.module */ 21615);
/* harmony import */ var _otpauthentication_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./otpauthentication.page */ 98881);







let OtpauthenticationPageModule = class OtpauthenticationPageModule {};
OtpauthenticationPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _otpauthentication_routing_module__WEBPACK_IMPORTED_MODULE_5__.OtpauthenticationPageRoutingModule],
  declarations: [_otpauthentication_page__WEBPACK_IMPORTED_MODULE_6__.OtpauthenticationPage]
})], OtpauthenticationPageModule);


/***/ })

}]);
//# sourceMappingURL=src_app_dashboard_otpauthentication_otpauthentication_module_ts.js.map