"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_docscanmodule_instructions_instructions_module_ts"],{

/***/ 4350:
/*!***************************************************************************!*\
  !*** ./src/app/docscanmodule/instructions/instructions-routing.module.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InstructionsPageRoutingModule: () => (/* binding */ InstructionsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);
/* harmony import */ var _instructions_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./instructions.page */ 29952);




const routes = [{
  path: '',
  component: _instructions_page__WEBPACK_IMPORTED_MODULE_3__.InstructionsPage
}];
let InstructionsPageRoutingModule = class InstructionsPageRoutingModule {};
InstructionsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], InstructionsPageRoutingModule);


/***/ }),

/***/ 81383:
/*!*******************************************************************!*\
  !*** ./src/app/docscanmodule/instructions/instructions.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InstructionsPageModule: () => (/* binding */ InstructionsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _instructions_routing_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./instructions-routing.module */ 4350);
/* harmony import */ var _instructions_page__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./instructions.page */ 29952);







let InstructionsPageModule = class InstructionsPageModule {};
InstructionsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule, _instructions_routing_module__WEBPACK_IMPORTED_MODULE_5__.InstructionsPageRoutingModule],
  declarations: [_instructions_page__WEBPACK_IMPORTED_MODULE_6__.InstructionsPage]
})], InstructionsPageModule);


/***/ })

}]);
//# sourceMappingURL=src_app_docscanmodule_instructions_instructions_module_ts.js.map