import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Device } from '@awesome-cordova-plugins/device/ngx';
import { Storage } from '@ionic/storage-angular';
import { AlertController } from '@ionic/angular';

import { GlobalconstService } from '../common/globalconst.service';
import { GlobalserviceService } from '../common/globalservice.service';
import { AppresourceService } from '../common/appresource.service';
import { LoadingService } from '../common/loading.service';

import { File } from '@awesome-cordova-plugins/file/ngx';
declare let window: any;

@Injectable({
  providedIn: 'root'
})
export class UploaddocService {
  
  fileData: any;
  fileName: any;
  filePath: any;
  scan_image: any;
  uploadDocAPI: any;
  clientLogo: any;
  clientName: any;
  
  constructor(
    private router: Router,
    private storage: Storage,
    private device: Device,
    private alertController: AlertController,
    private file: File,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
  ) { 
    this.storage.get('clientcode').then((clientcode) => {
      GlobalconstService.clientCode = clientcode;
    });
  }
    
  aprroveClicked() {
    this.scan_image = "data:image/jpeg;base64, " + GlobalconstService.scanResult;

    this.fileName = null;
    let scheduleId = 'S' + GlobalconstService.scheduleId;
    let customerId = 'C' + GlobalconstService.customerId;
    let device = "MOBILE";
    let myRandString = this.randomString(10);

    if (GlobalconstService.scheduleId) {
      this.fileName = GlobalconstService.slotName + '_' + scheduleId + '_' + device + '_' + myRandString + '.jpg';
    }
    else {
      this.fileName = GlobalconstService.slotName + '_' + customerId + '_' + device + '_' + myRandString + '.jpg';
    }
    this.writeFile(this.scan_image); 
  }

  randomString(length: any) {
    var result           = '';
    var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }

  //here is the method is used to write a file in storage  
  public writeFile(base64Data: any) {  
    let contentType = this.getContentType(base64Data);  
    let DataBlob = this.base64toBlob(base64Data, contentType); 

    if (this.device.platform == "iOS") {
      this.filePath = this.file.cacheDirectory;
    }
    else {
      this.filePath = this.file.externalRootDirectory + "/Download";
    }
    // this.filePath = this.file.cacheDirectory;
    // alert("this.filePath ::" + this.filePath);
    let formData: FormData = new FormData();
    formData.append('file', DataBlob);
    
    // this.globalserviceService.addKiosklogging("Approve button Click", "after blob data conversion", "Write into file", formData, "Doc Scan");
    if (GlobalconstService.scheduleId) {
      this.documentSlotUpload(formData);
    }
    else {
      this.documentSlotUploadWithCustomerId(formData);
    }
  }  

  //here is the method is used to get content type of an bas64 data  
  public getContentType(base64Data) { 
    let block = base64Data.split(";");  
    let contentType = block[0].split(":")[1];
    return contentType;  
  }  

  //here is the method is used to convert base64 data to blob data  
  public base64toBlob(b64Data, contentType, sliceSize = 512) {  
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
    return new Blob(byteArrays, {type: contentType}); 
  } 

  documentSlotUpload(formData: any) {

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
    this.appresourceService.documentSlotUpload(formData, GlobalconstService.clientCode, GlobalconstService.scheduleId, 
    this.fileName, GlobalconstService.slotId, "Y", APIToken, GlobalconstService.device, 
    GlobalconstService.langCode, GlobalconstService.ccSessionId, GlobalconstService.transId)
    .subscribe((result: any) => {
      console.log('documentSlotUpload: ', JSON.stringify(result));
      let response = result['data'];
      this.loadingService.dismiss();
      
      if (result.status) {
        // this.globalserviceService.addKiosklogging("Approve button Click", "Calling inside documentSlotUpload API, If scheduleId exists", "documentSlotUpload", "", "Doc Scan");

        this.updateTransState();

        if (this.device.platform == "iOS") {
          this.removeLocalFile();
        }

        this.router.navigate(
          ['/scandocument'],
          { queryParams: { id: 1 } }
          );
        }
        else {
          this.errorAlert(response.errorMessage);
        }
      },
      (error) => {
        this.loadingService.dismiss();
        console.log('documentSlotUpload error :: ', JSON.stringify(error));
        if (error.status == 0) {
          this.errorAlert(GlobalconstService.internetErrorMessage);
        }
        else {
          this.errorAlert(error.error.errors.message);
        }
      })
  }
    
  documentSlotUploadWithCustomerId(formData: any) {

    // console.log("documentSlotUploadWithCustomerId GlobalconstService.clientCode :: ", GlobalconstService.clientCode);
    // console.log("documentSlotUploadWithCustomerId  GlobalconstService.scheduleId :: ",  GlobalconstService.scheduleId);
    // console.log("documentSlotUploadWithCustomerId this.fileName :: ", this.fileName);
    // console.log("documentSlotUploadWithCustomerId GlobalconstService.slotId :: ", GlobalconstService.slotId);
    // console.log("documentSlotUploadWithCustomerId  GlobalconstService.isMobile :: ",  GlobalconstService.isMobile);
    // console.log("documentSlotUploadWithCustomerId  GlobalconstService.ccSessionId :: ",  GlobalconstService.ccSessionId);
    // console.log("documentSlotUploadWithCustomerId JSON.stringify formData :: ", JSON.stringify(formData));
    
    let APIToken = this.globalserviceService.createCCSessionId("documentSlotUploadWithCustomerId");

    this.loadingService.present();
    this.appresourceService.documentSlotUploadWithCustomerId(formData, GlobalconstService.clientCode, 
      GlobalconstService.customerId, this.fileName, this.filePath, GlobalconstService.slotId, "Y", APIToken, 
      GlobalconstService.device, GlobalconstService.langCode, GlobalconstService.ccSessionId, GlobalconstService.transId)
    .subscribe((result: any) => {
      console.log('documentSlotUploadWithCustomerId: ', JSON.stringify(result));
      
      let response = result['data'];
      this.loadingService.dismiss();

      if (result.status) {
        // this.globalserviceService.addKiosklogging("Approve button Click", "Calling inside documentSlotUploadWithCustomerId API, If customerId exists", "documentSlotUploadWithCustomerId", response, "Doc Scan");

        this.updateTransState();
        if (this.device.platform == "iOS") {
          this.removeLocalFile();
        }

        this.router.navigate(
          ['/scandocument'],
          { queryParams: { id: 1 } }
          );
        }
        else {
          this.errorAlert(response.errorMessage);
        }
      },
      (error) => {
        this.loadingService.dismiss();
        if (error.status == 0) {
          this.errorAlert(GlobalconstService.internetErrorMessage);
        }
        else {
          this.errorAlert(error.error.errors.message);
        }
      })
  }

  updateTransState() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
        let pageId = 0;
        pageValue.forEach((item: any) => {
            if (item.pageName === "Scan Docs - Accept Image") {
                pageId = item.id;
            }
        });
        this.globalserviceService.updateTransaction(pageId);
    }); 
  }

  removeLocalFile() {

    window.resolveLocalFileSystemURL(this.file.cacheDirectory, function(dir) {
      console.log("got main dir",JSON.stringify(dir));
      dir.getFile(this.fileName, {create:true}, function(fileEntry) {
          console.log("got the file", JSON.stringify(fileEntry));
          fileEntry.remove(function (file: any) {
              // alert("file removed at :::: " + this.filePath);
          }, function (error: any) {
              alert("error occurred: " + error.code);
          }, function () {
              alert("file does not exist");
          });
  
      });
    });
  }

  async errorAlert(message: string) {
    const alert = await this.alertController.create({
      header: 'Error',
      subHeader: '',
      message: message,
      cssClass: 'alertcss',
      backdropDismiss: false,
      buttons: [{
        text: 'Ok',
        cssClass: 'alertButton',
        handler: (blah) => {
          this.router.navigate(['/apphome']);
        }
      }]
    });
    await alert.present();
  }
}