import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';
import { BarcodeScanner }from '@awesome-cordova-plugins/barcode-scanner/ngx';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

@Component({
  selector: 'app-searchlogin',
  templateUrl: './searchlogin.page.html',
  styleUrls: ['./searchlogin.page.scss'],
  standalone: false
})
export class SearchloginPage implements OnInit {
  
  appVersion: any;
  clientLogoURL: any;
  todaydate: any;
  todaytime: any;
  homeTitle: any;
  searchLoginData = new Array();
  searchList = new Array();
  textboxval = [];
  contphone1 = [];
  contphone2 = [];
  contphone3 = [];
  ssn1 = [];
  ssn2 = [];
  ssn3 = [];
  dob1 = [];
  dob2 = [];
  dob3 = [];
  loadFlag: boolean = false;
  confirm_model: any;
  searchConfirmValid: boolean = false;
  searchConfirmValidate: boolean = false;
  searchtextboxValid: boolean = false;
  searchtextboxValidate: boolean = false;
  searchphoneValid: boolean = false;
  searchssnValid: boolean = false;
  searchdobValid: boolean = false;
  searchdobValidate: boolean = false;
  confirmNum: any;
  callHelpFlag: boolean = false;
  textboxDetailsArray = new Array();
  phoneDetailsArray = new Array();
  dobDetailsArray = new Array();
  textbox_array = new Array();
  phone_array = new Array();
  dob_array = new Array();
  callHelpInterval: any;
  callHelpTimeout: any;
  bookedApptErrorKey: any;
  loginPageData: any;
  finalparams: any;

  constructor(  
    public httpClient: HttpClient,
    public alertController: AlertController,
    private router: Router,
    private storage: Storage,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
    private barcodeScanner: BarcodeScanner,
  ) { 
    this.loadFlag = false;
    this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
      let contentKeyArray = kioskAppPagesNew.checkin[0].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.checkin[0].contentValue.split('~');
      let dataText = {};
      
      for(var i in contentKeyArray) {   
        dataText[contentKeyArray[i]] = contentValueArray[i]; 
      }
      this.loginPageData = dataText;
      console.log("this.loginPageData :: ", this.loginPageData);

      this.storage.get('clientcode').then((clientcode) => {
        GlobalconstService.clientCode = clientcode;
      });

    });
  }
  
  startTime() {
    let intervalVar = setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }.bind(this),500)
  }
  
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
        if (item.pageName === "Checkin - Login") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }
  
  ionViewWillEnter() {
    
    this.appVersion = this.globalserviceService.appVersion();
    this.callHelpFlag = GlobalconstService.callHelpFlag;
    this.homeTitle = GlobalconstService.homeTitle;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.searchLoginData = GlobalconstService.getMobilePageFieldsData;
    
    this.startTime();
    this.clearData();
    
    this.globalserviceService.getObservable().subscribe((response) => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      GlobalconstService.callHelpFlag = response;
    })
    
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
  
  ngOnInit() {
  }

  barscanClick() {
    const opts = {
      preferFrontCamera : false, // iOS and Android
      showFlipCameraButton : true, // iOS and Android
      showTorchButton : true, // iOS and Android
      torchOn: true, // Android, launch with the torch switched on (if available)
      saveHistory: true, // Android, save scan history (default false)
      prompt : "Place a barcode inside the scan area", // Android
      resultDisplayDuration: 500, // Android, display scanned text for X ms. 0 suppresses it entirely, default 1500
      formats : "QR_CODE,PDF_417", // default: all but PDF_417 and RSS_EXPANDED
      orientation : "landscape", // Android only (portrait|landscape), default unset so it rotates with the device
      disableAnimations : true, // iOS
      disableSuccessBeep: false // iOS and Android
    }
    this.barcodeScanner.scan(opts).then((barcodeData: any) => {
      // alert("We got a barcode\n" +
      //   "Result: " + barcodeData.text + "\n" +
      //   "Format: " + barcodeData.format + "\n" +
      //   "Cancelled: " + barcodeData.cancelled);
      this.globalserviceService.addKiosklogging("QR scan button click", "Calling on QR Scan button click", "QR Scan", barcodeData, "Check-In Login");

        let scanData = barcodeData.text.split("|");
        GlobalconstService.clientCode = scanData[0];
        GlobalconstService.scheduleId = scanData[1];
      
        this.getCheckinApptDetails(3);

      }).catch(error => {
        // alert("Scanning failed: " + error);
        this.errorAlert(error);
      },
    );
  }
  
  moveFocus(nextElement: any, value: any, maxlength: any) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }
  
  transform(value: any) {
    let maskSSN: any;
    
    maskSSN = value;
    for(let i=0;i<maskSSN.length-4;i++) maskSSN = this.replaceAt(maskSSN, i, '*');
    
    return maskSSN;
  }
  
  replaceAt(str: string, pos: number, value: string){
    // console.log("replaceAt :: ", str, pos, value);
    var arr = str.split('');
    arr[pos]=value;
    return arr.join('');
  }
  
  textboxBlur(val: null, fieldid: any, paramcolumn: any) {
    
    if (val == undefined || val == null) {
      
      if (this.textboxDetailsArray.length > 0) {
        for (let i=0; i<this.textboxDetailsArray.length; i++) {
          if (this.textboxDetailsArray[i].id == fieldid) {
            this.textboxDetailsArray.splice(i,1);
          }
        }
      }
    } else {
      let favtest = {
        value:val,
        id:fieldid,
        paramcolumn: paramcolumn
      };
      
      if (this.textboxDetailsArray.length > 0) {
        for (let i=0; i<this.textboxDetailsArray.length; i++) {
          if (this.textboxDetailsArray[i].id == fieldid) {
            this.textboxDetailsArray.splice(i,1);
          } 
        }
        this.textboxDetailsArray.push(favtest);
      } else {
        this.textboxDetailsArray.push(favtest);
      }
    }
    // console.log("textboxBlur textboxDetailsArray :: ", this.textboxDetailsArray);
  }
      
  phoneBlur(phone1: string, phone2: string, phone3: string, fieldid: any, paramcolumn: any) {
    
    if (phone1 == undefined || phone1 == null ||
      phone2 == undefined || phone2 == null ||
      phone3 == undefined || phone3 == null) {
        
        if (this.phoneDetailsArray.length > 0) {
          for (let i=0; i<this.phoneDetailsArray.length; i++) {
            if (this.phoneDetailsArray[i].id == fieldid) {
              this.phoneDetailsArray.splice(i,1);
            }
          }
        }
      } 
      else {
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
          for (let i=0; i<this.phoneDetailsArray.length; i++) {
            if (this.phoneDetailsArray[i].id == fieldid) {
              this.phoneDetailsArray.splice(i,1);
            }
          }
          this.phoneDetailsArray.push(phonetest);
        } else {
          this.phoneDetailsArray.push(phonetest);
        }
      }
      // console.log("prContactPhoneBlur phoneDetailsArray :: ", this.phoneDetailsArray);
  }
    
  dobBlur(dob1: string, dob2: string, dob3: string, fieldid: any, paramcolumn: any) {
    
    if (dob1 == undefined || dob1 == null ||
      dob2 == undefined || dob2 == null ||
      dob3 == undefined || dob3 == null) {
        
        if (this.dobDetailsArray.length > 0) {
          for (let i=0; i<this.dobDetailsArray.length; i++) {
            if (this.dobDetailsArray[i].id == fieldid) {
              this.dobDetailsArray.splice(i,1);
            }
          }
        }
      } 
      else {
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
          for (let i=0; i<this.dobDetailsArray.length; i++) {
            if (this.dobDetailsArray[i].id == fieldid) {
              this.dobDetailsArray.splice(i,1);
            }
          }
          this.dobDetailsArray.push(phonetest);
        } 
        else {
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

    let bookselval: any;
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
      }
      else {
        this.searchConfirmValidate = true;
      }
    }
    else {
      this.confirm_model = "";
      if(this.textboxDetailsArray.length == 0 &&
        this.phoneDetailsArray.length == 0 &&
        this.dobDetailsArray.length == 0) {
        this.searchConfirmValid = true;
      }
      else {
        this.searchConfirmValid = false;
      }
      
      for(let x in this.searchLoginData) {
        let label = this.searchLoginData[x];

        if(label.loginType == 'authenticate') {
        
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
            }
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
            }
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
            }
            this.dob_array.push(bookselval);
          }
        }
      }
      
      if (this.textboxDetailsArray.length > 0) {
        
        for(let y in this.textboxDetailsArray) {
          let labelval = this.textboxDetailsArray[y];
          
          for (let i=0; i<this.textbox_array.length; i++) {
            
            // if (this.textbox_array[i].validateRequired == "Y") {
            
            if (this.textbox_array[i].id == labelval.id) {
              
              this.textbox_array.find(function(v) {
                return v.id == labelval.id;
              }).fieldval = labelval.value;
              
              if (!this.textbox_array[i].fieldval && this.textbox_array[i].required == "N") {
                this.textbox_array.splice(i,1);
              }
              else if (this.textbox_array[i].fieldval) {
                let regexResult: any;
                regexResult = this.globalserviceService.regexValidation(this.textbox_array[i].validationrules, labelval.value);
                if(regexResult) {
                  this.textbox_array.splice(i,1);
                }
              }
            }
            // } else {
            //   this.textbox_array.splice(i,1);
            // }
          }
        }
      }
      else {
        // this.textbox_array = [];
      }
      
      if (checkinphonevalid && this.phoneDetailsArray.length == 0) {
        this.searchphoneValid = true;
      }
      else if (this.phoneDetailsArray.length > 0) {
        
        for(let z in this.phoneDetailsArray) {
          let label1 = this.phoneDetailsArray[z];
          
          for (let i=0; i<this.phone_array.length; i++) {
            
            if (label1.id == this.phone_array[i].id && label1.value !== "") {
              
              this.phone_array.find(function(v) {
                return v.id == label1.id;
              }).fieldval = label1.value;
              
              if (this.phone_array[i].fieldval == "") {
                this.searchphoneValid = true;
              } 
              else {
                let regexResult = this.globalserviceService.regexValidation(this.phone_array[i].validationrules, label1.value);
                
                if(regexResult) {
                  this.phone_array.splice(i,1);
                  
                  if (this.phone_array.length == 0) {
                    this.searchphoneValid = false;
                  } else {
                    this.searchphoneValid = true;
                  }
                }
                else {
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
      }
      else if (this.dobDetailsArray.length > 0) {
        
        for(let z in this.dobDetailsArray) {
          let labelval = this.dobDetailsArray[z];
          
          for (let i=0; i<this.dob_array.length; i++) {
            
            if (this.dob_array[i].validateRequired == "Y") {
              
              if (this.dob_array[i].id == labelval.id) {
                this.dob_array.find(function(v) {
                  return v.id == labelval.id;
                }).fieldval = labelval.value;
                
                if (this.dob_array[i].fieldval == "") {
                  this.searchdobValid = true;
                } else {
                  this.searchdobValid = true;
                  let validflag = false;
                  
                  validflag = this.globalserviceService.dateValidations(this.dob_array[i].validationrules, this.dob_array[i].fieldval);
                  
                  if (validflag) {
                    this.dob_array.splice(i,1);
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
              this.dob_array.splice(i,1);
            }
          }
          // console.log("inside dob_array :: ", this.dob_array);
        }
      }
      
      if (this.textbox_array.length == 0 && 
        this.phone_array.length == 0 &&  
        this.dob_array.length == 0) {
          
        this.searchConfirmValid = false;
        
        for(let j in this.textboxDetailsArray) {
          let label = this.textboxDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
  
        for(let j in this.phoneDetailsArray) {
          let label = this.phoneDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
  
        for(let j in this.dobDetailsArray) {
          let label = this.dobDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
  
        this.finalparams = loginParameters.substring(1);
        this.getCheckinApptDetails(2);
      }
    }
  }
            
  getCheckinApptDetails(id: number) {
    this.loadingService.present();

    let tokenNumber: any = "";
    let searchType: any;
    let checkInType: any = "checkin";
    let form: any;
    let scheduleId: any;

    if (id == 1) {
      // Confirmation Number
      searchType = "confirmNum";
      scheduleId = "";
      form = {};
    }
    else if (id == 2) {
      // Dynamic Fields
      searchType = "loginAuth";
      scheduleId = "";
      form = {
        inputParamValues: this.finalparams
      };
    }
    else if (id == 3) {
      // QR Code
      this.confirm_model = "";
      searchType = "scheduleId";
      scheduleId = GlobalconstService.scheduleId;
      form = {};
    }

    let APIToken = this.globalserviceService.createCCSessionId("getCheckinApptDetails");
    this.appresourceService.getCheckinApptDetails(GlobalconstService.clientCode, APIToken, 
      GlobalconstService.loginUserId, GlobalconstService.device, GlobalconstService.langCode, 
      checkInType, searchType, this.confirm_model, tokenNumber, GlobalconstService.ccSessionId, 
      GlobalconstService.transId, scheduleId, form)
      .subscribe((result: any) => {
        console.log("getCheckinApptDetails :: ", JSON.stringify(result));

        let response = result['data'];

        if (result.status) {
          this.loadingService.dismiss();
          this.globalserviceService.addKiosklogging("search button click", "Calling inside getCheckinApptDetails API", "getCheckinApptDetails", result, "Check-In Login");

          if (response == "" || response == null) {
            this.checkedInAlert(result.errorMessage);
          }
          else {
            if (response.customerFound == "N") {
              this.checkedInAlert(response.customerNotFoundMessage);
            } else {
              if (response.appointmentFound == "N") {
                this.checkedInAlert(response.appointmentNotFoundMessage);
              } else {
                if (response.customerInfo.customerId == "-1") {
                  this.checkedInAlert("Unable to fetch appointment details for the login credentials you used. Please try again.");
                } else {
                  if(Object.keys(response.apptInfo).length == 0) {
                    this.checkedInAlert("There are no future appointments you have scheduled with us. Please make sure you have entered the correct login credentials.");
                  }
                  else {
                    GlobalconstService.bookedAppmntDetails = response.apptInfo;
                    GlobalconstService.bookedAppmntCustomerInfo = response.customerInfo;
                    GlobalconstService.scheduleId = response.apptInfo.scheduleId;
                    GlobalconstService.customerId = response.customerInfo.customerId;
                    GlobalconstService.locationName = response.apptInfo.locationName;
                    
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
        }  
        else {
          this.loadingService.dismiss();
          this.errorAlert(result.errorMessage);
        }
      },
      (error) => {
        this.loadingService.dismiss();
        if (error.status == 0) {
          this.globalserviceService.errorAlert(GlobalconstService.internetErrorMessage);
        }
        else {
          this.globalserviceService.errorAlert(GlobalconstService.errorMessage);
        }
      })
  }
                
  stopCallHelpClicked() {
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");

    this.loadingService.present();
    this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
      GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, APIToken, 
      GlobalconstService.transId, GlobalconstService.ccSessionId)
      .subscribe((result: any) => {
        console.log("stopCallHelp :: ", result);
        
        if (result.status) {
          this.loadingService.dismiss();
          
          this.storage.get('kioskMobilePageStates').then((pageValue) => {
            let pageId = 0;
            pageValue.forEach((item: any) => {
              if (item.pageName === "Stop Call Help") {
                pageId = item.id;
              }
            });
            this.globalserviceService.updateTransaction(pageId);
          });
          
          GlobalconstService.callHelpFlag = false;
          this.callHelpFlag = false;
          this.storage.set('deviceCallHelpFlag', false);
          
          GlobalconstService.canBeep = 'Y';
          
          clearInterval(this.callHelpInterval);
          clearTimeout(this.callHelpTimeout);
          
        } else {
          this.loadingService.dismiss();
          this.errorAlert(result.errorMessage);
        }
      },
      (error) => {
        this.loadingService.dismiss();
        if (error.status == 0) {
          this.errorAlert(GlobalconstService.internetErrorMessage);
        }
        else {
          this.errorAlert(GlobalconstService.errorMessage);
        }
      })
  }
                  
  homeCallHelpLoop() {
    this.storage.get('selectedAppsList').then((selectedAppsList) => {
      if(selectedAppsList) {
        selectedAppsList.forEach((item: any) => {
          if (item.contentkey == 'callhelp') {
            this.storage.get('deviceCallHelpFlag').then((deviceCallHelpFlag) => {
              
              if (deviceCallHelpFlag == true) {
                this.callHelpInterval = setInterval(() => { 
                  let APIToken = this.globalserviceService.createCCSessionId("callHelpStatus");
                  this.appresourceService.callHelpStatus(GlobalconstService.clientCode, GlobalconstService.locationId, 
                    GlobalconstService.device, APIToken, GlobalconstService.langCode, 
                    GlobalconstService.transId, GlobalconstService.ccSessionId)
                    .subscribe((result: any) => {
                    console.log("home loop callHelpStatus :: ", result);
                    
                    if (result.status) {
                      // Enable Stop Call Help Button
                      
                      GlobalconstService.callHelpFlag = true;
                      this.callHelpFlag = true;
                      
                      if (GlobalconstService.canBeep == 'Y') {
                        GlobalconstService.canBeep = 'N';
                      }
                    } 
                    else { 
                      // Enable Call Help Button
                      
                      GlobalconstService.callHelpFlag = false;
                      this.callHelpFlag = false;
                      
                      clearInterval(this.callHelpInterval);
                      clearTimeout(this.callHelpTimeout);
                      
                      GlobalconstService.canBeep = 'Y';
                    }
                  })
                }, 30000);
                
                this.callHelpTimeout = setTimeout(() => {
                  
                  if (GlobalconstService.callHelpFlag == true) {
                    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
                    this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
                      GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, APIToken, 
                      GlobalconstService.transId, GlobalconstService.ccSessionId)
                      .subscribe((result: any) => {
                        console.log("stopCallHelp :: ", result);
                        
                        if (result.status) {
                          this.storage.get('kioskMobilePageStates').then((pageValue) => {
                            let pageId = 0;
                            pageValue.forEach((item: any) => {
                              if (item.pageName === "Stop Call Help") {
                                pageId = item.id;
                              }
                            });
                            this.globalserviceService.updateTransaction(pageId);
                          });
                          
                          GlobalconstService.callHelpFlag = false;
                          this.callHelpFlag = false;
                          
                          clearInterval(this.callHelpInterval);
                          clearTimeout(this.callHelpTimeout);
                          
                          GlobalconstService.canBeep = 'Y';
                        }
                      })
                    }
                  }, 600000);
                }
                else {
                  GlobalconstService.callHelpFlag = false;
                  this.callHelpFlag = false;
                  
                  clearInterval(this.callHelpInterval);
                  clearTimeout(this.callHelpTimeout);
                }
              })
            }
          })
        }
      })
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
  
  async checkedInAlert(message: any) {
    const alert = await this.alertController.create({
      header: 'Alert',
      subHeader: '',
      message: message,
      cssClass: 'alertcss',
      backdropDismiss: false,
      buttons: [
        {
          text: 'Ok',
          cssClass: 'alertButton',
          handler: (blah) => {
            this.clearData();
          }
        },
      ]
    });
    
    await alert.present();
  }
                    
  ionViewWillLeave() {
    clearInterval(this.callHelpInterval);
    clearTimeout(this.callHelpTimeout);
  }
}
                  