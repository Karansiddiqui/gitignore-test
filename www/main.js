(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["main"],{

/***/ 20092:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app.component.html?ngResource */ 61584);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app.component.scss?ngResource */ 37282);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 4059);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ng_idle_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ng-idle/core */ 87491);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _awesome_cordova_plugins_android_permissions_ngx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @awesome-cordova-plugins/android-permissions/ngx */ 14113);
/* harmony import */ var _awesome_cordova_plugins_splash_screen_ngx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @awesome-cordova-plugins/splash-screen/ngx */ 28293);
/* harmony import */ var _awesome_cordova_plugins_status_bar_ngx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @awesome-cordova-plugins/status-bar/ngx */ 61203);
/* harmony import */ var _awesome_cordova_plugins_device_ngx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @awesome-cordova-plugins/device/ngx */ 90735);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./common/globalconst.service */ 44285);

var _staticBlock;














let AppComponent = (class AppComponent {
  constructor(platform, router, idle,
  // private keepalive: Keepalive,
  storage, device, androidPermissions, alertController, modalController, splashScreen, statusBar) {
    this.platform = platform;
    this.router = router;
    this.idle = idle;
    this.storage = storage;
    this.device = device;
    this.androidPermissions = androidPermissions;
    this.alertController = alertController;
    this.modalController = modalController;
    this.splashScreen = splashScreen;
    this.statusBar = statusBar;
    this.idleState = 'Not started.';
    this.timedOut = false;
    this.lastPing = null;
    this.storage.create();
    this.initializeApp();
    this.storage.get('kioskAppPagesNew').then(kioskAppPagesNew => {
      if (kioskAppPagesNew) {
        let contentKeyArray = kioskAppPagesNew.sessionexpire[0].contentKey.split('~');
        let contentValueArray = kioskAppPagesNew.sessionexpire[0].contentValue.split('~');
        let dataText = {};
        for (var i in contentKeyArray) {
          dataText[contentKeyArray[i]] = contentValueArray[i];
        }
        this.sessionPageData = dataText;
        console.log("this.sessionPageData :: ", this.sessionPageData);
      }
    });
    this.sessionTimeout = null;
    // idle.setIdle(60); // 4 minutes
    // idle.setTimeout(30); // 1 minute
    idle.setIdle(240); // 4 minutes
    idle.setTimeout(60); // 1 minute
    idle.setInterrupts(_ng_idle_core__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_INTERRUPTSOURCES);
    this.idle.onIdleEnd.subscribe(() => {
      // console.log("No longer idle.");
      this.reset();
    });
    this.idle.onTimeout.subscribe(() => {
      // console.log("Timed out!");
      this.reset();
      this.navigateCode();
    });
    idle.onIdleStart.subscribe(() => {
      // console.log("You\'ve gone idle!");
      this.pageFlag = this.pageCheck();
      this.idleState = 'Your Session is about to expire in a minute. Do you want to extend the session ?';
      if (this.pageFlag) {
        this.errorAlert(this.idleState);
        // setTimeout(() => {
        //   this.alertController.dismiss();
        //   this.navigateCode();
        // }, 60000);
      } else {
        this.reset();
      }
    });
    // idle.onTimeoutWarning.subscribe((countdown: number) => {
    //   // console.log('Timeout Warning - ' + countdown);
    //   if (countdown == 3) {
    //     this.pageFlag = this.pageCheck();
    //   }
    // });
    this.reset();
  }
  reset() {
    this.idle.watch();
  }
  // initializeApp() {
  //   this.platform.ready().then(async () => {
  //     GlobalconstService.uuid = this.device.uuid;
  //     this.statusBar.show();
  //     this.statusBar.styleLightContent();
  //     this.statusBar.overlaysWebView(false);
  //     this.statusBar.backgroundColorByHexString('#3399FF');
  //     this.splashScreen.hide();
  //     const permissions = [
  //       this.androidPermissions.PERMISSION.CAMERA,
  //       this.androidPermissions.PERMISSION.READ_MEDIA_IMAGES,
  //       this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE,
  //       this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE
  //     ];
  //     for (const perm of permissions) {
  //       const result = await this.androidPermissions.checkPermission(perm);
  //       if (!result.hasPermission) {
  //         await this.androidPermissions.requestPermission(perm);
  //       }
  //     }
  //     this.platform.backButton.subscribeWithPriority(1, () => { // to disable hardware back button on whole app
  //     });
  //     // alert("device.cordova ::  " + this.device.cordova);
  //     // alert("device.model ::  " + this.device.model);
  //     // alert("device.platform ::  " + this.device.platform);
  //     // alert("device.uuid ::  " + this.device.uuid);
  //     // alert("device.manufacturer ::  " + this.device.manufacturer);
  //     // alert("device.isVirtual ::  " + this.device.isVirtual);
  //     // alert("device.serial ::  " + this.device.serial);
  //     // 10 mins
  //     // this.bnIdle.startWatching(600).subscribe((res) => {
  //     //   if (res) {
  //     //     this.bnIdle.stopTimer();
  //     //     this.pageFlag = this.pageCheck();
  //     //     console.log('session expired pageFlag :: ', this.pageFlag);
  //     //     this.idleState = 'Your Session is about to expire in a minute. Do you want to extend the session ?'
  //     //     if(this.pageFlag){
  //     //       this.errorAlert(this.idleState);
  //     //       setTimeout(() => {
  //     //         this.alertController.dismiss();
  //     //         this.navigateCode();
  //     //        }, 60000); // 1 min
  //     //     }
  //     //     else {
  //     //       this.bnIdle.resetTimer();
  //     //     }
  //     //   }
  //     // })
  //   })
  // }
  initializeApp() {
    var _this = this;
    this.platform.ready().then(/*#__PURE__*/(0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_14__.GlobalconstService.uuid = _this.device.uuid;
      _this.statusBar.show();
      _this.statusBar.styleLightContent();
      _this.statusBar.overlaysWebView(false);
      _this.statusBar.backgroundColorByHexString('#3399FF');
      _this.splashScreen.hide();
      // Request permissions conditionally based on Android version
      let permissions = [_this.androidPermissions.PERMISSION.CAMERA];
      // Check Android version (device.version is a string like "13.0")
      if (_this.device.platform === 'Android') {
        const androidVersion = parseFloat(_this.device.version) || 0;
        if (androidVersion >= 13) {
          // For Android 13+ (API 33+), use granular media permissions
          permissions.push(_this.androidPermissions.PERMISSION.READ_MEDIA_IMAGES);
          // Note: WRITE_EXTERNAL_STORAGE is not needed for app-specific writes; if saving to public gallery, consider MANAGE_EXTERNAL_STORAGE (rarely granted) or stick to app dirs
        } else {
          // For Android <13 (API <33), use legacy storage permissions
          permissions.push(_this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE);
          permissions.push(_this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE);
        }
      }
      // Check and request each permission
      for (const perm of permissions) {
        const result = yield _this.androidPermissions.checkPermission(perm);
        if (!result.hasPermission) {
          const requestResult = yield _this.androidPermissions.requestPermission(perm);
          // Optionally, handle if requestResult.hasPermission is false (user denied)
          if (!requestResult.hasPermission) {
            console.warn(`Permission ${perm} was denied`);
            // You could show an alert here directing user to app settings
          }
        }
      }
      _this.platform.backButton.subscribeWithPriority(1, () => {});
      // alert("device.cordova ::  " + this.device.cordova);
      // alert("device.model ::  " + this.device.model);
      // alert("device.platform ::  " + this.device.platform);
      // alert("device.uuid ::  " + this.device.uuid);
      // alert("device.manufacturer ::  " + this.device.manufacturer);
      // alert("device.isVirtual ::  " + this.device.isVirtual);
      // alert("device.serial ::  " + this.device.serial);
      // 10 mins
      // this.bnIdle.startWatching(600).subscribe((res) => {
      //   if (res) {
      //     this.bnIdle.stopTimer();
      //     this.pageFlag = this.pageCheck();
      //     console.log('session expired pageFlag :: ', this.pageFlag);
      //     this.idleState = 'Your Session is about to expire in a minute. Do you want to extend the session ?'
      //     if(this.pageFlag){
      //       this.errorAlert(this.idleState);
      //       setTimeout(() => {
      //         this.alertController.dismiss();
      //         this.navigateCode();
      //        }, 60000); // 1 min
      //     }
      //     else {
      //       this.bnIdle.resetTimer();
      //     }
      //   }
      // })
    }));
  }
  pageCheck() {
    console.log("this.router.url :: ", this.router.url);
    if (this.router.url == "/apphome" || this.router.url == "/home" || this.router.url == "/appselection") {
      return false;
    } else return true;
  }
  navigateCode() {
    this.storage.get('clientcode').then(clientcodeval => {
      this.alertController.dismiss();
      if (clientcodeval) {
        this.router.navigate(['/apphome']);
      } else {
        this.router.navigate(['/home']);
      }
      this.idle.watch();
    });
  }
  errorAlert(message) {
    var _this2 = this;
    return (0,F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const alert = yield _this2.alertController.create({
        header: _this2.sessionPageData.titleLabel,
        subHeader: '',
        message: _this2.sessionPageData.titleDesc,
        cssClass: 'alertcss',
        buttons: [{
          text: _this2.sessionPageData.btnleft,
          role: 'cancel',
          cssClass: 'alertButton',
          handler: () => {
            _this2.idle.watch();
            _this2.navigateCode();
          }
        }, {
          text: _this2.sessionPageData.btnright,
          handler: () => {
            _this2.idle.watch();
          }
        }]
      });
      yield alert.present();
    })();
  }
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.Platform
  }, {
    type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
  }, {
    type: _ng_idle_core__WEBPACK_IMPORTED_MODULE_7__.Idle
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__.Storage
  }, {
    type: _awesome_cordova_plugins_device_ngx__WEBPACK_IMPORTED_MODULE_13__.Device
  }, {
    type: _awesome_cordova_plugins_android_permissions_ngx__WEBPACK_IMPORTED_MODULE_10__.AndroidPermissions
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.AlertController
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.ModalController
  }, {
    type: _awesome_cordova_plugins_splash_screen_ngx__WEBPACK_IMPORTED_MODULE_11__.SplashScreen
  }, {
    type: _awesome_cordova_plugins_status_bar_ngx__WEBPACK_IMPORTED_MODULE_12__.StatusBar
  }], this);
}, _staticBlock());
AppComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-root',
  template: _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_2__,
  standalone: false,
  styles: [(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_3___default())]
})], AppComponent);


/***/ }),

/***/ 37282:
/*!***********************************************!*\
  !*** ./src/app/app.component.scss?ngResource ***!
  \***********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 53142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ 35950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ``, "",{"version":3,"sources":[],"names":[],"mappings":"","sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 44285:
/*!***********************************************!*\
  !*** ./src/app/common/globalconst.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GlobalconstService: () => (/* binding */ GlobalconstService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
var _staticBlock;


let GlobalconstService = (class GlobalconstService {
  static #_ = _staticBlock = () => (this.isMobile = 'Y', this.token = 0, this.internetErrorMessage = "Please check your internet connection.", this.errorMessage = "Please try again later.", this.departmentId = 1, this.procedureId = 1, this.resourceId = 1, this.serviceId = 1, this.companyId = 1, this.scheduleId = 1, this.transId = 0, this.device = "kiosk", this.schdevice = "mobile", this.onlinedevice = "online", this.langCode = "us-en", this.uuid = "", this.callHelpFlag = false
  // public static isCheckedOutMessage: any;
  , this.displayFlags = new Array(), this.getCustomerInfoData = new Array(), this.getMobilePageFieldsData = new Array(), this.checkoutTokenData = new Array(), this.bookedAppmntDetails = new Array(), this.bookedAppmntCustomerInfo = new Array(), this.checkoutAppmntDetails = new Array(), this.checkoutPageFields = new Array(), this.selectedAppsList = new Array(), this.homePageSelectedAppLabels = new Array(), this.homePageFields = new Array(), this.tokenConfirmationData = new Array(), this.checkWaitlistStatusData = new Array(), this.kioskMobilePageStates = new Array(), this.alpha = "a-zA-Z", this.digits = "0-9", this.comma = "\,", this.space = " ", this.single_quote = "\'", this.hyphen = "\-", this.period = "\.", this.ampersand = "\&", this.percentage = "\%", this.pound = "\#", this.at = "\@", this.apostrophe = "\'", this.dollar = "\$", this.star = "\*", this.quote = "\'", this.dot = "\.", this.double_quote = "\"", this.amp = "\&", this.left_parenthesis = "\(", this.right_parenthesis = "\)", this.numeric = "[0-9]+$", this.inphone = "^[0-9]{10}$", this.phone = "^[0-9]{10}$"
  // inphone = "/^\d{3}?[-. ]?\d{3}?[-. ]?\d{4}$/g";
  , this.usphone = "/^\d{3}[-]?\d{3}[-]?\d{4}$/g", this.email = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$", this.REGEX_PATTERN_START = "^(", this.REGEX_PATTERN_END = ")$", this.PATTERN_START = "[", this.PATTERN_END = "]*", this.VALIDATION_RULE_ALPHA = "alpha", this.VALIDATION_RULE_DIGITS = "digits", this.VALIDATION_RULE_NUMERIC = "numeric", this.VALIDATION_RULE_COMMA = "comma", this.VALIDATION_RULE_SPACE = "space", this.VALIDATION_RULE_SINGLE_QUOTE = "single-quote", this.VALIDATION_RULE_SINGLEQUOTE = "singlequote", this.VALIDATION_RULE_QUOTE = "quote", this.VALIDATION_RULE_HYPEN = "hypen", this.VALIDATION_RULE_PERIOD = "period", this.VALIDATION_RULE_AMPERSAND = "ampersand", this.VALIDATION_RULE_PERCENTAGE = "percentage", this.VALIDATION_RULE_POUND = "pound", this.VALIDATION_RULE_AT = "at", this.VALIDATION_RULE_APOSTROPHE = "apostrophe", this.VALIDATION_RULE_DOLLAR = "dollar", this.VALIDATION_RULE_STAR = "star", this.VALIDATION_RULE_DOT = "dot", this.VALIDATION_RULE_DOUBLE_QUOTE = "double-quote", this.VALIDATION_RULE_DOUBLEQUOTE = "doublequote", this.VALIDATION_RULE_AMP = "amp", this.VALIDATION_RULE_LEFT_PARENTHESIS = "left_parenthesis", this.VALIDATION_RULE_LEFTPARENTHESIS = "leftparenthesis", this.VALIDATION_RULE_RIGHT_PARENTHESIS = "right_parenthesis", this.VALIDATION_RULE_RIGHTPARENTHESIS = "rightparenthesis", this.VALIDATION_RULE_PHONE = "phone", this.VALIDATION_RULE_IN_PHONE = "in-phone", this.VALIDATION_RULE_US_PHONE = "us-phone", this.VALIDATION_RULE_EMAIL = "email"
  //  ********************************************************************
  //  **************************** Doc Scan ******************************
  // public static device: string = "video";
  , this.slotId = null, this.slotName = null, this.clientLogo = null, this.docdevice = "video", this.scanResult = null, this.scanImagesArray = new Array()
  //  ********************************************************************
  //  **************************** Scheduler ******************************
  , this.closedPageContent = null, this.apptCount = null, this.selectedDate = null, this.documentId = 0, this.getCompanyListData = new Array(), this.getProcedureListData = new Array(), this.getLocationListData = new Array(), this.getDepartmentListData = new Array(), this.getResourceListData = new Array(), this.getServiceListData = new Array(), this.getAvailableDatesData = new Array(), this.getAvailableTimesData = new Array(), this.getMobilePageFieldsLabels = new Array(), this.getVerifyPageData = new Array(), this.getVerifyPageDataLabels = new Array(), this.bookAppointmentPageData = new Array(), this.bookAppointmentPageLabels = new Array(), this.getIconAndButtonLabelsData = new Array(), this.getLocResSerInfoServiceInfo = new Array(), this.getLocResSerInfoServiceData = new Array(), this.upcomingApptsArray = new Array(), this.upcomingApptsLabelsArray = new Array(), this.locationTabDetails = new Array(), this.messageTabDetails = new Array(), this.documentTabDetails = new Array(), this);
}, _staticBlock());
GlobalconstService = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Injectable)({
  providedIn: 'root'
})], GlobalconstService);


/***/ }),

/***/ 45312:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   environment: () => (/* binding */ environment)
/* harmony export */ });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
  production: false
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.

/***/ }),

/***/ 50635:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppModule: () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/platform-browser */ 62190);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 4059);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./app.component */ 20092);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./app-routing.module */ 94114);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/storage-angular */ 26817);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ 63855);
/* harmony import */ var _ng_idle_keepalive__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ng-idle/keepalive */ 41151);
/* harmony import */ var _awesome_cordova_plugins_device_ngx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @awesome-cordova-plugins/device/ngx */ 90735);
/* harmony import */ var _awesome_cordova_plugins_file_ngx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @awesome-cordova-plugins/file/ngx */ 66411);
/* harmony import */ var _awesome_cordova_plugins_camera_ngx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @awesome-cordova-plugins/camera/ngx */ 68782);
/* harmony import */ var _awesome_cordova_plugins_document_scanner_ngx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @awesome-cordova-plugins/document-scanner/ngx */ 28719);
/* harmony import */ var _awesome_cordova_plugins_barcode_scanner_ngx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @awesome-cordova-plugins/barcode-scanner/ngx */ 86948);
/* harmony import */ var _awesome_cordova_plugins_splash_screen_ngx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @awesome-cordova-plugins/splash-screen/ngx */ 28293);
/* harmony import */ var _awesome_cordova_plugins_status_bar_ngx__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @awesome-cordova-plugins/status-bar/ngx */ 61203);
/* harmony import */ var _awesome_cordova_plugins_android_permissions_ngx__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @awesome-cordova-plugins/android-permissions/ngx */ 14113);
/* harmony import */ var bn_ng_idle__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! bn-ng-idle */ 68947);
/* harmony import */ var _awesome_cordova_plugins_screen_orientation_ngx__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @awesome-cordova-plugins/screen-orientation/ngx */ 51242);
/* harmony import */ var _awesome_cordova_plugins_diagnostic_ngx__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @awesome-cordova-plugins/diagnostic/ngx */ 31730);










// import { CalendarModule } from 'ion7-calendar';
// import { NativeAudio } from '@awesome-cordova-plugins/native-audio/ngx';
// import { MaskssnPipe } from './pipes/maskssn.pipe';











let AppModule = class AppModule {};
AppModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  declarations: [_app_component__WEBPACK_IMPORTED_MODULE_6__.AppComponent],
  bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_6__.AppComponent],
  imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__.BrowserModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicModule.forRoot(), _app_routing_module__WEBPACK_IMPORTED_MODULE_7__.AppRoutingModule, _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_8__.IonicStorageModule.forRoot(),
  // CalendarModule,
  _ng_idle_keepalive__WEBPACK_IMPORTED_MODULE_10__.NgIdleKeepaliveModule.forRoot()],
  providers: [
  // NativeAudio,
  _awesome_cordova_plugins_device_ngx__WEBPACK_IMPORTED_MODULE_11__.Device, _awesome_cordova_plugins_file_ngx__WEBPACK_IMPORTED_MODULE_12__.File, _awesome_cordova_plugins_camera_ngx__WEBPACK_IMPORTED_MODULE_13__.Camera, _awesome_cordova_plugins_document_scanner_ngx__WEBPACK_IMPORTED_MODULE_14__.DocumentScanner, _awesome_cordova_plugins_barcode_scanner_ngx__WEBPACK_IMPORTED_MODULE_15__.BarcodeScanner, _awesome_cordova_plugins_splash_screen_ngx__WEBPACK_IMPORTED_MODULE_16__.SplashScreen, _awesome_cordova_plugins_status_bar_ngx__WEBPACK_IMPORTED_MODULE_17__.StatusBar, _awesome_cordova_plugins_android_permissions_ngx__WEBPACK_IMPORTED_MODULE_18__.AndroidPermissions, bn_ng_idle__WEBPACK_IMPORTED_MODULE_19__.BnNgIdleService, _awesome_cordova_plugins_screen_orientation_ngx__WEBPACK_IMPORTED_MODULE_20__.ScreenOrientation, _awesome_cordova_plugins_diagnostic_ngx__WEBPACK_IMPORTED_MODULE_21__.Diagnostic, {
    provide: _angular_router__WEBPACK_IMPORTED_MODULE_3__.RouteReuseStrategy,
    useClass: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonicRouteStrategy
  }, (0,_angular_common_http__WEBPACK_IMPORTED_MODULE_9__.provideHttpClient)((0,_angular_common_http__WEBPACK_IMPORTED_MODULE_9__.withInterceptorsFromDi)())]
})], AppModule);


/***/ }),

/***/ 54140:
/*!************************************************************************************************************************************************************!*\
  !*** ./node_modules/@stencil/core/internal/client/ lazy ^\.\/.*\.entry\.js.*$ include: \.entry\.js$ exclude: \.system\.entry\.js$ strict namespace object ***!
  \************************************************************************************************************************************************************/
/***/ ((module) => {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(() => {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = () => ([]);
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 54140;
module.exports = webpackEmptyAsyncContext;

/***/ }),

/***/ 61584:
/*!***********************************************!*\
  !*** ./src/app/app.component.html?ngResource ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = "<ion-app>\r\n  <ion-router-outlet></ion-router-outlet>\r\n</ion-app>\r\n";

/***/ }),

/***/ 84429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ 52476);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/app.module */ 50635);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./environments/environment */ 45312);




if (_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.production) {
  (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.enableProdMode)();
}
(0,_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__.platformBrowserDynamic)().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_2__.AppModule).catch(err => console.log(err));

/***/ }),

/***/ 88996:
/*!******************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
  \******************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./ion-accordion_2.entry.js": [
		37518,
		"common",
		"node_modules_ionic_core_dist_esm_ion-accordion_2_entry_js"
	],
	"./ion-action-sheet.entry.js": [
		41981,
		"common",
		"node_modules_ionic_core_dist_esm_ion-action-sheet_entry_js"
	],
	"./ion-alert.entry.js": [
		71603,
		"common",
		"node_modules_ionic_core_dist_esm_ion-alert_entry_js"
	],
	"./ion-app_8.entry.js": [
		82273,
		"common",
		"node_modules_ionic_core_dist_esm_ion-app_8_entry_js"
	],
	"./ion-avatar_3.entry.js": [
		19642,
		"node_modules_ionic_core_dist_esm_ion-avatar_3_entry_js"
	],
	"./ion-back-button.entry.js": [
		32095,
		"common",
		"node_modules_ionic_core_dist_esm_ion-back-button_entry_js"
	],
	"./ion-backdrop.entry.js": [
		72335,
		"node_modules_ionic_core_dist_esm_ion-backdrop_entry_js"
	],
	"./ion-breadcrumb_2.entry.js": [
		78221,
		"common",
		"node_modules_ionic_core_dist_esm_ion-breadcrumb_2_entry_js"
	],
	"./ion-button_2.entry.js": [
		47184,
		"node_modules_ionic_core_dist_esm_ion-button_2_entry_js"
	],
	"./ion-card_5.entry.js": [
		38759,
		"node_modules_ionic_core_dist_esm_ion-card_5_entry_js"
	],
	"./ion-checkbox.entry.js": [
		24248,
		"node_modules_ionic_core_dist_esm_ion-checkbox_entry_js"
	],
	"./ion-chip.entry.js": [
		69863,
		"node_modules_ionic_core_dist_esm_ion-chip_entry_js"
	],
	"./ion-col_3.entry.js": [
		51769,
		"node_modules_ionic_core_dist_esm_ion-col_3_entry_js"
	],
	"./ion-datetime-button.entry.js": [
		2569,
		"default-node_modules_ionic_core_dist_esm_data-DCORV9FH_js",
		"node_modules_ionic_core_dist_esm_ion-datetime-button_entry_js"
	],
	"./ion-datetime_3.entry.js": [
		76534,
		"default-node_modules_ionic_core_dist_esm_data-DCORV9FH_js",
		"common",
		"node_modules_ionic_core_dist_esm_ion-datetime_3_entry_js"
	],
	"./ion-fab_3.entry.js": [
		25458,
		"common",
		"node_modules_ionic_core_dist_esm_ion-fab_3_entry_js"
	],
	"./ion-img.entry.js": [
		70654,
		"node_modules_ionic_core_dist_esm_ion-img_entry_js"
	],
	"./ion-infinite-scroll_2.entry.js": [
		36034,
		"common",
		"node_modules_ionic_core_dist_esm_ion-infinite-scroll_2_entry_js"
	],
	"./ion-input-otp.entry.js": [
		20381,
		"common",
		"node_modules_ionic_core_dist_esm_ion-input-otp_entry_js"
	],
	"./ion-input-password-toggle.entry.js": [
		5196,
		"common",
		"node_modules_ionic_core_dist_esm_ion-input-password-toggle_entry_js"
	],
	"./ion-input.entry.js": [
		20761,
		"default-node_modules_ionic_core_dist_esm_input_utils-DrvTa8gz_js-node_modules_ionic_core_dist-ed3a0b",
		"common",
		"node_modules_ionic_core_dist_esm_ion-input_entry_js"
	],
	"./ion-item-option_3.entry.js": [
		6492,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item-option_3_entry_js"
	],
	"./ion-item_8.entry.js": [
		29557,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item_8_entry_js"
	],
	"./ion-loading.entry.js": [
		68353,
		"common",
		"node_modules_ionic_core_dist_esm_ion-loading_entry_js"
	],
	"./ion-menu_3.entry.js": [
		51024,
		"common",
		"node_modules_ionic_core_dist_esm_ion-menu_3_entry_js"
	],
	"./ion-modal.entry.js": [
		29160,
		"common",
		"node_modules_ionic_core_dist_esm_ion-modal_entry_js"
	],
	"./ion-nav_2.entry.js": [
		60393,
		"node_modules_ionic_core_dist_esm_ion-nav_2_entry_js"
	],
	"./ion-picker-column-option.entry.js": [
		68442,
		"node_modules_ionic_core_dist_esm_ion-picker-column-option_entry_js"
	],
	"./ion-picker-column.entry.js": [
		43110,
		"common",
		"node_modules_ionic_core_dist_esm_ion-picker-column_entry_js"
	],
	"./ion-picker.entry.js": [
		15575,
		"node_modules_ionic_core_dist_esm_ion-picker_entry_js"
	],
	"./ion-popover.entry.js": [
		16772,
		"common",
		"node_modules_ionic_core_dist_esm_ion-popover_entry_js"
	],
	"./ion-progress-bar.entry.js": [
		34810,
		"node_modules_ionic_core_dist_esm_ion-progress-bar_entry_js"
	],
	"./ion-radio_2.entry.js": [
		14639,
		"common",
		"node_modules_ionic_core_dist_esm_ion-radio_2_entry_js"
	],
	"./ion-range.entry.js": [
		90628,
		"common",
		"node_modules_ionic_core_dist_esm_ion-range_entry_js"
	],
	"./ion-refresher_2.entry.js": [
		10852,
		"common",
		"node_modules_ionic_core_dist_esm_ion-refresher_2_entry_js"
	],
	"./ion-reorder_2.entry.js": [
		61479,
		"common",
		"node_modules_ionic_core_dist_esm_ion-reorder_2_entry_js"
	],
	"./ion-ripple-effect.entry.js": [
		24065,
		"node_modules_ionic_core_dist_esm_ion-ripple-effect_entry_js"
	],
	"./ion-route_4.entry.js": [
		57971,
		"node_modules_ionic_core_dist_esm_ion-route_4_entry_js"
	],
	"./ion-searchbar.entry.js": [
		93184,
		"common",
		"node_modules_ionic_core_dist_esm_ion-searchbar_entry_js"
	],
	"./ion-segment-content.entry.js": [
		94312,
		"node_modules_ionic_core_dist_esm_ion-segment-content_entry_js"
	],
	"./ion-segment-view.entry.js": [
		54540,
		"common",
		"node_modules_ionic_core_dist_esm_ion-segment-view_entry_js"
	],
	"./ion-segment_2.entry.js": [
		469,
		"common",
		"node_modules_ionic_core_dist_esm_ion-segment_2_entry_js"
	],
	"./ion-select-modal.entry.js": [
		57101,
		"node_modules_ionic_core_dist_esm_ion-select-modal_entry_js"
	],
	"./ion-select_3.entry.js": [
		78471,
		"common",
		"node_modules_ionic_core_dist_esm_ion-select_3_entry_js"
	],
	"./ion-spinner.entry.js": [
		40388,
		"common",
		"node_modules_ionic_core_dist_esm_ion-spinner_entry_js"
	],
	"./ion-split-pane.entry.js": [
		42392,
		"node_modules_ionic_core_dist_esm_ion-split-pane_entry_js"
	],
	"./ion-tab-bar_2.entry.js": [
		36059,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab-bar_2_entry_js"
	],
	"./ion-tab_2.entry.js": [
		5427,
		"node_modules_ionic_core_dist_esm_ion-tab_2_entry_js"
	],
	"./ion-text.entry.js": [
		50198,
		"node_modules_ionic_core_dist_esm_ion-text_entry_js"
	],
	"./ion-textarea.entry.js": [
		1735,
		"default-node_modules_ionic_core_dist_esm_input_utils-DrvTa8gz_js-node_modules_ionic_core_dist-ed3a0b",
		"node_modules_ionic_core_dist_esm_ion-textarea_entry_js"
	],
	"./ion-toast.entry.js": [
		7510,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toast_entry_js"
	],
	"./ion-toggle.entry.js": [
		45297,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toggle_entry_js"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return Promise.all(ids.slice(1).map(__webpack_require__.e)).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 88996;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 94114:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRoutingModule: () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 34487);



const routes = [{
  path: 'home',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("default-src_app_dashboard_otpauthentication_otpauthentication_page_ts"), __webpack_require__.e("src_app_home_home_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./home/home.module */ 45055)).then(m => m.HomePageModule)
}, {
  path: '',
  redirectTo: 'home',
  pathMatch: 'full'
}, {
  path: 'otpauthentication',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("default-src_app_dashboard_otpauthentication_otpauthentication_page_ts"), __webpack_require__.e("src_app_dashboard_otpauthentication_otpauthentication_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./dashboard/otpauthentication/otpauthentication.module */ 62782)).then(m => m.OtpauthenticationPageModule)
}, {
  path: 'otpauthenticationtext',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_dashboard_otpauthenticationtext_otpauthenticationtext_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./dashboard/otpauthenticationtext/otpauthenticationtext.module */ 93102)).then(m => m.OtpauthenticationtextPageModule)
}, {
  path: 'apphome',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_dashboard_apphome_apphome_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./dashboard/apphome/apphome.module */ 71582)).then(m => m.ApphomePageModule)
}, {
  path: 'appselection',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_dashboard_appselection_appselection_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./dashboard/appselection/appselection.module */ 50754)).then(m => m.AppselectionPageModule)
}, {
  path: 'searchlogin',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_checkinmodule_searchlogin_searchlogin_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./checkinmodule/searchlogin/searchlogin.module */ 87875)).then(m => m.SearchloginPageModule)
}, {
  path: 'checkinapptdetails',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_checkinmodule_checkinapptdetails_checkinapptdetails_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./checkinmodule/checkinapptdetails/checkinapptdetails.module */ 85997)).then(m => m.CheckinapptdetailsPageModule)
}, {
  path: 'checkinconfirmation',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_checkinmodule_checkinconfirmation_checkinconfirmation_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./checkinmodule/checkinconfirmation/checkinconfirmation.module */ 39279)).then(m => m.CheckinconfirmationPageModule)
}, {
  path: 'checkoutticketlogin',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_checkoutmodule_checkoutticketlogin_checkoutticketlogin_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./checkoutmodule/checkoutticketlogin/checkoutticketlogin.module */ 96400)).then(m => m.CheckoutticketloginPageModule)
}, {
  path: 'checkoutticketverify',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_checkoutmodule_checkoutticketverify_checkoutticketverify_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./checkoutmodule/checkoutticketverify/checkoutticketverify.module */ 37924)).then(m => m.CheckoutticketverifyPageModule)
}, {
  path: 'checkoutapptstatus',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_checkoutmodule_checkoutapptstatus_checkoutapptstatus_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./checkoutmodule/checkoutapptstatus/checkoutapptstatus.module */ 26308)).then(m => m.CheckoutapptstatusPageModule)
}, {
  path: 'surveyforms',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_formsmodule_surveyforms_surveyforms_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./formsmodule/surveyforms/surveyforms.module */ 20471)).then(m => m.SurveyformsPageModule)
}, {
  path: 'customerlogin',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_docscanmodule_customerlogin_customerlogin_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./docscanmodule/customerlogin/customerlogin.module */ 84083)).then(m => m.CustomerloginPageModule)
}, {
  path: 'scandocument',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("default-src_app_common_uploaddoc_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_docscanmodule_scandocument_scandocument_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./docscanmodule/scandocument/scandocument.module */ 12317)).then(m => m.ScandocumentPageModule)
}, {
  path: 'showscanimage',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("default-src_app_common_uploaddoc_service_ts"), __webpack_require__.e("src_app_docscanmodule_showscanimage_showscanimage_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./docscanmodule/showscanimage/showscanimage.module */ 96811)).then(m => m.ShowscanimagePageModule)
}, {
  path: 'surveylogin',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_formsmodule_surveylogin_surveylogin_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./formsmodule/surveylogin/surveylogin.module */ 28827)).then(m => m.SurveyloginPageModule)
},
// {
//   path: 'landing',
//   loadChildren: () => import('./schedulermodule/landing/landing.module').then( m => m.LandingPageModule)
// },
// {
//   path: 'scheduleclose',
//   loadChildren: () => import('./schedulermodule/scheduleclose/scheduleclose.module').then( m => m.ScheduleclosePageModule)
// },
// {
//   path: 'services',
//   loadChildren: () => import('./schedulermodule/services/services.module').then( m => m.ServicesPageModule)
// },
// {
//   path: 'datetimeselection',
//   loadChildren: () => import('./schedulermodule/bookapptscreens/datetimeselection/datetimeselection.module').then( m => m.DatetimeselectionPageModule)
// },
// {
//   path: 'userinformation',
//   loadChildren: () => import('./schedulermodule/bookapptscreens/userinformation/userinformation.module').then( m => m.UserinformationPageModule)
// },
// {
//   path: 'verification',
//   loadChildren: () => import('./schedulermodule/bookapptscreens/verification/verification.module').then( m => m.VerificationPageModule)
// },
// {
//   path: 'confirmation',
//   loadChildren: () => import('./schedulermodule/bookapptscreens/confirmation/confirmation.module').then( m => m.ConfirmationPageModule)
// },
{
  path: 'companylist',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_walkinmodule_listscreens_companylist_companylist_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/listscreens/companylist/companylist.module */ 85932)).then(m => m.CompanylistPageModule)
}, {
  path: 'procedurelist',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_walkinmodule_listscreens_procedurelist_procedurelist_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/listscreens/procedurelist/procedurelist.module */ 8920)).then(m => m.ProcedurelistPageModule)
}, {
  path: 'locationlist',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_walkinmodule_listscreens_locationlist_locationlist_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/listscreens/locationlist/locationlist.module */ 56244)).then(m => m.LocationlistPageModule)
}, {
  path: 'departmentlist',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_walkinmodule_listscreens_departmentlist_departmentlist_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/listscreens/departmentlist/departmentlist.module */ 96158)).then(m => m.DepartmentlistPageModule)
}, {
  path: 'resourcelist',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_walkinmodule_listscreens_resourcelist_resourcelist_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/listscreens/resourcelist/resourcelist.module */ 27478)).then(m => m.ResourcelistPageModule)
}, {
  path: 'servicelist',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_walkinmodule_listscreens_servicelist_servicelist_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/listscreens/servicelist/servicelist.module */ 46796)).then(m => m.ServicelistPageModule)
},
// {
//   path: 'locationtab',
//   loadChildren: () => import('./schedulermodule/footerscreens/locationtab/locationtab.module').then( m => m.LocationtabPageModule)
// },
// {
//   path: 'messagestab',
//   loadChildren: () => import('./schedulermodule/footerscreens/messagestab/messagestab.module').then( m => m.MessagestabPageModule)
// },
// {
//   path: 'docstobringtab',
//   loadChildren: () => import('./schedulermodule/footerscreens/docstobringtab/docstobringtab.module').then( m => m.DocstobringtabPageModule)
// },
{
  path: 'intakeforms',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_formsmodule_intakeforms_intakeforms_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./formsmodule/intakeforms/intakeforms.module */ 54531)).then(m => m.IntakeformsPageModule)
},
// {
//   path: 'checktokenstatus',
//   loadChildren: () => import('./tokenmodule/checktokenstatus/checktokenstatus.module').then( m => m.ChecktokenstatusPageModule)
// },
// {
//   path: 'tokenstatus',
//   loadChildren: () => import('./tokenmodule/tokenstatus/tokenstatus.module').then( m => m.TokenstatusPageModule)
// },
// {
//   path: 'tokenconfirmation',
//   loadChildren: () => import('./tokenmodule/tokenconfirmation/tokenconfirmation.module').then( m => m.TokenconfirmationPageModule)
// },
// {
//   path: 'token-auth-login',
//   loadChildren: () => import('./tokenmodule/token-auth-login/token-auth-login.module').then( m => m.TokenAuthLoginPageModule)
// },
{
  path: 'instructions',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("default-src_app_common_uploaddoc_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_docscanmodule_instructions_instructions_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./docscanmodule/instructions/instructions.module */ 81383)).then(m => m.InstructionsPageModule)
}, {
  path: 'advsettings',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_dashboard_advsettings_advsettings_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./dashboard/advsettings/advsettings.module */ 86718)).then(m => m.AdvsettingsPageModule)
}, {
  path: 'walk-in-service',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_walkinmodule_walk-in-service_walk-in-service_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/walk-in-service/walk-in-service.module */ 23398)).then(m => m.WalkInServicePageModule)
}, {
  path: 'walk-in-personal-info',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_walkinmodule_walk-in-personal-info_walk-in-personal-info_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/walk-in-personal-info/walk-in-personal-info.module */ 29898)).then(m => m.WalkInPersonalInfoPageModule)
}, {
  path: 'walk-in-confirmation',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_walkinmodule_walk-in-confirmation_walk-in-confirmation_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/walk-in-confirmation/walk-in-confirmation.module */ 66602)).then(m => m.WalkInConfirmationPageModule)
}, {
  path: 'walk-in-landing',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_walkinmodule_walk-in-landing_walk-in-landing_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/walk-in-landing/walk-in-landing.module */ 90362)).then(m => m.WalkInLandingPageModule)
}, {
  path: 'walk-in-verification',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_common_globalservice_service_ts-src_app_common_loading_service_ts"), __webpack_require__.e("src_app_walkinmodule_walk-in-verification_walk-in-verification_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./walkinmodule/walk-in-verification/walk-in-verification.module */ 54946)).then(m => m.WalkInVerificationPageModule)
}];
let AppRoutingModule = class AppRoutingModule {};
AppRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forRoot(routes, {
    preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_2__.PreloadAllModules
  })],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
})], AppRoutingModule);


/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(84429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map