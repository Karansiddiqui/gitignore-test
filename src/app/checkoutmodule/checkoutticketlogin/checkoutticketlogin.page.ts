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
  selector: 'app-checkoutticketlogin',
  templateUrl: './checkoutticketlogin.page.html',
  styleUrls: ['./checkoutticketlogin.page.scss'],
  standalone: false
})
export class CheckoutticketloginPage implements OnInit {
  
  appVersion: any;
  todaydate: any;
  todaytime: any;
  homeTitle: any;
  callHelpFlag: any;
  clientLogoURL: any;
  ticket_model: any;
  ticketValid: boolean = false;
  ticketValidate: boolean = false;
  checkQueuePageFields: any;
  checkoutDetails: any;
  loadFlag: boolean = false;
  callHelpInterval: any;
  callHelpTimeout: any;
  bookedApptErrorKey: any;
  searchtextboxValid: boolean = false;
  searchtextboxValidate: boolean = false;
  searchphoneValid: boolean = false;
  searchssnValid: boolean = false;
  searchdobValid: boolean = false;
  searchdobValidate: boolean = false;
  confirmNum: any;
  textboxDetailsArray = new Array();
  phoneDetailsArray = new Array();
  dobDetailsArray = new Array();
  textbox_array = new Array();
  phone_array = new Array();
  dob_array = new Array();
  searchLoginLabels: any;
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
  searchConfirmValid: boolean = false;
  searchConfirmValidate: boolean = false;
  checkoutLogin: any;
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
      let contentKeyArray = kioskAppPagesNew.checkout[0].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.checkout[0].contentValue.split('~');
      let dataText = {};
      
      for(var i in contentKeyArray) {   
        dataText[contentKeyArray[i]] = contentValueArray[i]; 
      }
      this.checkoutLogin = dataText;
      console.log("this.checkoutLogin :: ", this.checkoutLogin);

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
        if (item.pageName === "Checkout - Login") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }
  
  ngOnInit() {}
  
  ionViewWillEnter() {
    this.startTime();
    this.clearData();
    
    this.globalserviceService.getObservable().subscribe((response) => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      GlobalconstService.callHelpFlag = response;
    });
    
    this.appVersion = this.globalserviceService.appVersion();
    this.callHelpFlag = GlobalconstService.callHelpFlag;
    this.homeTitle = GlobalconstService.homeTitle;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.searchLoginData = GlobalconstService.getMobilePageFieldsData;
    
    this.homeCallHelpLoop();
    this.loadFlag = true;
  }
  
  clearData() {
    this.ticket_model = "";
    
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
  
  cancelClicked() {
    this.router.navigate(['/apphome']);
  }
  
  userFocus() {
    this.ticketValid = false;
    this.ticketValidate = false;
    
    this.searchtextboxValid = false;
    this.searchtextboxValidate = false;
    this.searchphoneValid = false;
    this.searchdobValid = false;
    this.searchdobValidate = false;
  }
  
  continueClicked() {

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
    this.ticketValid = false;
    this.ticketValidate = false;

    let loginParameters = "";
    this.finalparams = "";

    GlobalconstService.checkoutTokenNumber = this.ticket_model;

    if (this.ticket_model) {
      let validaFlag = this.globalserviceService.regexValidation("numeric", this.ticket_model);
      
      if (validaFlag) {
         this.getCheckinApptDetails(1);
      }
      else {
        this.ticketValidate = true;
      }
    }
    else {
      this.ticket_model = "";

      if(this.textboxDetailsArray.length == 0 &&
        this.phoneDetailsArray.length == 0 &&
        this.dobDetailsArray.length == 0
      ) {
        this.ticketValid = true;
      }
      else {
        this.ticketValid = false;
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
          }
        }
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
                if (this.phone_array[i].fieldval) {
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
                
                // this.phone_array.splice(i,1);
                
                // if (this.phone_array.length == 0) {
                //   this.searchphoneValid = false;
                // } else {
                //   this.searchphoneValid = true;
                // }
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
                }
              }
            } else {
              this.searchdobValid = true;
              this.searchdobValidate = false;
              this.dob_array.splice(i,1);
            }
          }
        }
      }
      
      if (this.textbox_array.length == 0 && 
        this.phone_array.length == 0 &&  
        this.dob_array.length == 0) {
          
        this.ticketValid = false;
        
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
        console.log("loginParameterskey :: ", loginParameters);
          
        this.getCheckinApptDetails(2);
      }
    }
  }
    
  getCheckinApptDetails(id: number) {
    this.loadingService.present();
    let confirNum: any = "";
    let searchType: any;
    let checkInType: any = "checkout";
    let form: any;
    let scheduleId: any;

    if (id == 1) {
      // Token Number
      searchType = "tokenNumber";
      scheduleId = "";
      form = {};
    }
    else if (id == 2) {
      // Dynamic Fields
      searchType = "loginAuth";
      scheduleId = "";
      form = {
        inputParamValues: this.finalparams
      }
    }
    else if (id == 3) {
      // QR Code
      this.ticket_model = "";
      searchType = "scheduleId";
      scheduleId = GlobalconstService.scheduleId;
      form = {};
    }

    let APIToken = this.globalserviceService.createCCSessionId("getCheckinApptDetails");
    this.appresourceService.getCheckinApptDetails(GlobalconstService.clientCode, APIToken, 
      GlobalconstService.loginUserId, GlobalconstService.device, GlobalconstService.langCode, 
      checkInType, searchType, confirNum, this.ticket_model, GlobalconstService.ccSessionId, 
      GlobalconstService.transId, scheduleId, form).subscribe((result: any) => {
      console.log("getCheckinApptDetails :: ", result);
      let response = result['data'];

      if (result.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("continue button click", "Calling inside getBookedTodayAppointments API", "getBookedTodayAppointments", response, "Check-Out Login");
        
        if (response == "" || response == null) {
          this.alert(result.errorMessage);
        }
        else {
          if (response.customerFound == "N") {
            this.alert(response.customerNotFoundMessage);
          } else {
            if (response.appointmentFound == "N") {
              this.alert(response.appointmentNotFoundMessage);
            } else {
              if (response.customerInfo.customerId == "-1") {
                this.alert("Unable to fetch appointment details for the login credentials you used. Please try again.");
              } else {
                
                if(Object.keys(response.apptInfo).length == 0) {
                  this.alert("There are no future appointments you have scheduled with us. Please make sure you have entered the correct SSN.");
                }
                else {
                  GlobalconstService.checkoutAppmntDetails = response.apptInfo;
                  GlobalconstService.scheduleId = response.apptInfo.scheduleId;
                  GlobalconstService.customerId = response.customerInfo.customerId;
                  GlobalconstService.locationName = response.apptInfo.locationName;
                  GlobalconstService.isCheckedOut = response.isCheckedOut;
                  GlobalconstService.checkoutTokenNumber = response.token;
                  
                  if (response.alreadyCheckedOut == "N") {
                    this.router.navigate(['/checkoutticketverify']);
                  }
                  else {
                    this.alert(response.alreadyCheckedOutMessage);
                  }
                }
              }
            }
          }
          
        }
      } 
      else {
        this.loadingService.dismiss();
        // if (response.alreadyCheckedIn == 'N') {
        //   this.alert(response.statusMessage);
        // }
        // else {
          this.alert(result.errorMessage);
        // }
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
      this.globalserviceService.addKiosklogging("QR scan button click", "Calling on QR Scan button click", "QR Scan", barcodeData, "Check-Out Login");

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

  moveFocus(nextElement, value, maxlength) {
  if (value) {
  if (value.length == maxlength) {
    nextElement.setFocus();
  }
  }
  }

  textboxBlur(val, fieldid, paramcolumn) {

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

  phoneBlur(phone1, phone2, phone3, fieldid, paramcolumn) {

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

  dobBlur(dob1, dob2, dob3, fieldid, paramcolumn) {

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
              
  stopCallHelpClicked() {
  this.stopCallHelpCalled();
  };

  stopCallHelpCalled() {
  this.loadingService.present();
  this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
  GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, GlobalconstService.token, 
  GlobalconstService.transId, GlobalconstService.ccSessionId)
  .subscribe((response: any) => {
    console.log("stopCallHelp :: ", response);
    
    if (response.status) {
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
      
    } 
    else {
      this.loadingService.dismiss();
      this.errorAlert(response.errorMessage);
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
  };

  homeCallHelpLoop() {
  this.storage.get('selectedAppsList').then((selectedAppsList) => {
    if(selectedAppsList) {
      
      selectedAppsList.forEach(item => {
        if (item.contentkey == 'callhelp') {
          
          this.storage.get('deviceCallHelpFlag').then((deviceCallHelpFlag) => {
            console.log("homeCallHelpLoop :: ", deviceCallHelpFlag);
            
            if (deviceCallHelpFlag == true) {
              this.callHelpInterval = setInterval(() => { 
                
                this.appresourceService.callHelpStatus(GlobalconstService.clientCode, GlobalconstService.locationId, 
                  GlobalconstService.device, GlobalconstService.token, GlobalconstService.langCode, GlobalconstService.transId,
                  GlobalconstService.ccSessionId)
                  .subscribe((response: any) => {
                  console.log("home loop callHelpStatus :: ", response);
                  
                  if (response.status) {
                    // Enable Stop Call Help Button
                    
                    GlobalconstService.callHelpFlag = true;
                    this.callHelpFlag = true;
                    
                    if (GlobalconstService.canBeep == 'Y') {
                      // this.loopStopCallHelpClicked();
                      GlobalconstService.canBeep = 'N';
                    }
                  } 
                  else { 
                    // Enable Call Help Button
                    
                    GlobalconstService.callHelpFlag = false;
                    this.callHelpFlag = false;
                    
                    clearInterval(this.callHelpInterval);
                    clearTimeout(this.callHelpTimeout);
                    
                    // this.loopCallHelpClicked();
                    GlobalconstService.canBeep = 'Y';
                  }
                })
                
              }, 30000);
              
              this.callHelpTimeout = setTimeout(() => {
                
                if (GlobalconstService.callHelpFlag == true) {
                  
                  this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
                    GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, GlobalconstService.token, 
                    GlobalconstService.transId, GlobalconstService.ccSessionId)
                    .subscribe((response: any) => {
                      console.log("stopCallHelp :: ", response);
                      
                      if (response.status) {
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
                      } else {
                        if (response.message == "Invalid token") {
                          this.globalserviceService.tokenErrorAlert();
                        }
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

  async alert(message: any) {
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

  ionViewWillLeave() {
    clearInterval(this.callHelpInterval);
    clearTimeout(this.callHelpTimeout);
  }
}
                