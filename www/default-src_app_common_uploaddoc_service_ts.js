"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_app_common_uploaddoc_service_ts"],{

/***/ 18978:
/*!*********************************************!*\
  !*** ./src/app/common/uploaddoc.service.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UploaddocService: () => (/* binding */ UploaddocService)
/* harmony export */ });
/* harmony import */ var F_Angular_kios_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 24398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _awesome_cordova_plugins_device_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @awesome-cordova-plugins/device/ngx */ 90735);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/storage-angular */ 60850);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../common/globalconst.service */ 44285);
/* harmony import */ var _common_globalservice_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../common/globalservice.service */ 95597);
/* harmony import */ var _common_appresource_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../common/appresource.service */ 96044);
/* harmony import */ var _common_loading_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../common/loading.service */ 11971);
/* harmony import */ var _awesome_cordova_plugins_file_ngx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @awesome-cordova-plugins/file/ngx */ 66411);

var _staticBlock;











let UploaddocService = (class UploaddocService {
  constructor(router, storage, device, alertController, file, appresourceService, globalserviceService, loadingService) {
    this.router = router;
    this.storage = storage;
    this.device = device;
    this.alertController = alertController;
    this.file = file;
    this.appresourceService = appresourceService;
    this.globalserviceService = globalserviceService;
    this.loadingService = loadingService;
    this.storage.get('clientcode').then(clientcode => {
      _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.clientCode = clientcode;
    });
  }
  aprroveClicked() {
    this.scan_image = "data:image/jpeg;base64, " + _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.scanResult;
    this.fileName = null;
    let scheduleId = 'S' + _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.scheduleId;
    let customerId = 'C' + _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.customerId;
    let device = "MOBILE";
    let myRandString = this.randomString(10);
    if (_common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.scheduleId) {
      this.fileName = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.slotName + '_' + scheduleId + '_' + device + '_' + myRandString + '.jpg';
    } else {
      this.fileName = _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.slotName + '_' + customerId + '_' + device + '_' + myRandString + '.jpg';
    }
    this.writeFile(this.scan_image);
  }
  randomString(length) {
    var result = '';
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }
  //here is the method is used to write a file in storage  
  writeFile(base64Data) {
    let contentType = this.getContentType(base64Data);
    let DataBlob = this.base64toBlob(base64Data, contentType);
    if (this.device.platform == "iOS") {
      this.filePath = this.file.cacheDirectory;
    } else {
      this.filePath = this.file.externalRootDirectory + "/Download";
    }
    // this.filePath = this.file.cacheDirectory;
    // alert("this.filePath ::" + this.filePath);
    let formData = new FormData();
    formData.append('file', DataBlob);
    // this.globalserviceService.addKiosklogging("Approve button Click", "after blob data conversion", "Write into file", formData, "Doc Scan");
    if (_common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.scheduleId) {
      this.documentSlotUpload(formData);
    } else {
      this.documentSlotUploadWithCustomerId(formData);
    }
  }
  //here is the method is used to get content type of an bas64 data  
  getContentType(base64Data) {
    let block = base64Data.split(";");
    let contentType = block[0].split(":")[1];
    return contentType;
  }
  //here is the method is used to convert base64 data to blob data  
  base64toBlob(b64Data, contentType, sliceSize = 512) {
    contentType = contentType || '';
    sliceSize = sliceSize || 512;
    b64Data = b64Data.toString().replace(/^[^,]+,/, '');
    b64Data = b64Data.toString().replace(/\s/g, '');
    let byteCharacters = window.atob(b64Data);
    let byteArrays = [];
    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      let slice = byteCharacters.slice(offset, offset + sliceSize);
      let byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
      var byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }
    let blob = new Blob(byteArrays, {
      type: contentType
    });
    return new Blob(byteArrays, {
      type: contentType
    });
  }
  documentSlotUpload(formData) {
    // console.log("documentSlotUpload GlobalconstService.clientCode :: ", GlobalconstService.clientCode);
    // console.log("documentSlotUpload  GlobalconstService.scheduleId :: ",  GlobalconstService.scheduleId);
    // console.log("documentSlotUpload this.fileName :: ", this.fileName);
    // console.log("documentSlotUpload GlobalconstService.slotId :: ", GlobalconstService.slotId);
    // console.log("documentSlotUpload  GlobalconstService.isMobile :: ",  GlobalconstService.isMobile);
    // console.log("documentSlotUpload  GlobalconstService.ccSessionId :: ",  GlobalconstService.ccSessionId);
    // console.log("documentSlotUpload JSON.stringify formData :: ", JSON.stringify(formData));
    let APIToken = this.globalserviceService.createCCSessionId("documentSlotUpload");
    // console.log("documentSlotUpload  APIToken :: ",  APIToken);
    this.loadingService.present();
    this.appresourceService.documentSlotUpload(formData, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.scheduleId, this.fileName, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.slotId, "Y", APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.ccSessionId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.transId).subscribe(result => {
      console.log('documentSlotUpload: ', JSON.stringify(result));
      let response = result['data'];
      this.loadingService.dismiss();
      if (result.status) {
        // this.globalserviceService.addKiosklogging("Approve button Click", "Calling inside documentSlotUpload API, If scheduleId exists", "documentSlotUpload", "", "Doc Scan");
        this.updateTransState();
        if (this.device.platform == "iOS") {
          this.removeLocalFile();
        }
        this.router.navigate(['/scandocument'], {
          queryParams: {
            id: 1
          }
        });
      } else {
        this.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      console.log('documentSlotUpload error :: ', JSON.stringify(error));
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(error.error.errors.message);
      }
    });
  }
  documentSlotUploadWithCustomerId(formData) {
    // console.log("documentSlotUploadWithCustomerId GlobalconstService.clientCode :: ", GlobalconstService.clientCode);
    // console.log("documentSlotUploadWithCustomerId  GlobalconstService.scheduleId :: ",  GlobalconstService.scheduleId);
    // console.log("documentSlotUploadWithCustomerId this.fileName :: ", this.fileName);
    // console.log("documentSlotUploadWithCustomerId GlobalconstService.slotId :: ", GlobalconstService.slotId);
    // console.log("documentSlotUploadWithCustomerId  GlobalconstService.isMobile :: ",  GlobalconstService.isMobile);
    // console.log("documentSlotUploadWithCustomerId  GlobalconstService.ccSessionId :: ",  GlobalconstService.ccSessionId);
    // console.log("documentSlotUploadWithCustomerId JSON.stringify formData :: ", JSON.stringify(formData));
    let APIToken = this.globalserviceService.createCCSessionId("documentSlotUploadWithCustomerId");
    this.loadingService.present();
    this.appresourceService.documentSlotUploadWithCustomerId(formData, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.clientCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.customerId, this.fileName, this.filePath, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.slotId, "Y", APIToken, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.device, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.langCode, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.ccSessionId, _common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.transId).subscribe(result => {
      console.log('documentSlotUploadWithCustomerId: ', JSON.stringify(result));
      let response = result['data'];
      this.loadingService.dismiss();
      if (result.status) {
        // this.globalserviceService.addKiosklogging("Approve button Click", "Calling inside documentSlotUploadWithCustomerId API, If customerId exists", "documentSlotUploadWithCustomerId", response, "Doc Scan");
        this.updateTransState();
        if (this.device.platform == "iOS") {
          this.removeLocalFile();
        }
        this.router.navigate(['/scandocument'], {
          queryParams: {
            id: 1
          }
        });
      } else {
        this.errorAlert(response.errorMessage);
      }
    }, error => {
      this.loadingService.dismiss();
      if (error.status == 0) {
        this.errorAlert(_common_globalconst_service__WEBPACK_IMPORTED_MODULE_7__.GlobalconstService.internetErrorMessage);
      } else {
        this.errorAlert(error.error.errors.message);
      }
    });
  }
  updateTransState() {
    this.storage.get('kioskMobilePageStates').then(pageValue => {
      let pageId = 0;
      pageValue.forEach(item => {
        if (item.pageName === "Scan Docs - Accept Image") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }
  removeLocalFile() {
    window.resolveLocalFileSystemURL(this.file.cacheDirectory, function (dir) {
      console.log("got main dir", JSON.stringify(dir));
      dir.getFile(this.fileName, {
        create: true
      }, function (fileEntry) {
        console.log("got the file", JSON.stringify(fileEntry));
        fileEntry.remove(function (file) {
          // alert("file removed at :::: " + this.filePath);
        }, function (error) {
          alert("error occurred: " + error.code);
        }, function () {
          alert("file does not exist");
        });
      });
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
  static #_ = _staticBlock = () => (this.ctorParameters = () => [{
    type: _angular_router__WEBPACK_IMPORTED_MODULE_3__.Router
  }, {
    type: _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_5__.Storage
  }, {
    type: _awesome_cordova_plugins_device_ngx__WEBPACK_IMPORTED_MODULE_4__.Device
  }, {
    type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.AlertController
  }, {
    type: _awesome_cordova_plugins_file_ngx__WEBPACK_IMPORTED_MODULE_11__.File
  }, {
    type: _common_appresource_service__WEBPACK_IMPORTED_MODULE_9__.AppresourceService
  }, {
    type: _common_globalservice_service__WEBPACK_IMPORTED_MODULE_8__.GlobalserviceService
  }, {
    type: _common_loading_service__WEBPACK_IMPORTED_MODULE_10__.LoadingService
  }], this);
}, _staticBlock());
UploaddocService = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)({
  providedIn: 'root'
})], UploaddocService);


/***/ })

}]);
//# sourceMappingURL=default-src_app_common_uploaddoc_service_ts.js.map