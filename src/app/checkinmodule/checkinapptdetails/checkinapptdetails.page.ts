import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

@Component({
    selector: 'app-checkinapptdetails',
    templateUrl: './checkinapptdetails.page.html',
    styleUrls: ['./checkinapptdetails.page.scss'],
    standalone: false
})
export class CheckinapptdetailsPage implements OnInit {

  appVersion: any;
  todaydate: any;
  todaytime: any;
  homeTitle: any;
  callHelpFlag: any;
  clientLogoURL: any;
  locationName: any;
  Object = Object;
  apptStatusPageFields: any;
  personalInfoPageFields = new Array();
  mobilePageFields = new Array();
  customerInfoData = new Array();
  displayFlags: any;
  bookedAppmntDetails: any;
  textboxval = [];
  contphone1 = [];
  contphone2 = [];
  contphone3 = [];
  ssn1 = [];
  ssn2 = [];
  ssn3 = [];
  selmodel = [];
  phoneModelArray = [];
  ssnModelArray = [];
  dobModelArray = [];
  textboxDetailsArray = new Array();
  phoneDetailsArray = new Array();
  ssnDetailsArray = new Array();
  dobDetailsArray = new Array();
  selectDetailsArray = new Array();
  textbox_array = new Array();
  phone_array = new Array();
  ssn_array = new Array();
  dob_array = new Array();
  select_array = new Array();
  selectDataList = new Array();
  radioDataList = new Array();
  checkboxDataList = new Array();
  textboxValid: boolean = false;
  textboxValidate: boolean = false;
  phoneValid: boolean = false;
  ssnValid: boolean = false;
  dobValid: boolean = false;
  dobValidate: boolean = false;
  textareaValid: boolean  = false;
  selectValid: boolean  = false;
  finalparams: any;
  waitingTime: any;
  sameDateFlag: any;
  loadFlag: boolean = false;
  checkinApptPageData: any;

  constructor(
    public httpClient: HttpClient,
    public alertController: AlertController,
    private router: Router,
    private storage: Storage,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
    ) { 
      this.loadFlag = false;
      this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
        let contentKeyArray = kioskAppPagesNew.checkin[1].contentKey.split('~');
        let contentValueArray = kioskAppPagesNew.checkin[1].contentValue.split('~');
        let dataText = {};

        for(var i in contentKeyArray) {   
          dataText[contentKeyArray[i]] = contentValueArray[i]; 
        }
        this.checkinApptPageData = dataText;
        console.log("this.checkinApptPageData :: ", this.checkinApptPageData);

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

  reloadData() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.selectValid = false;

    this.textboxval = [];
    this.contphone1 = [];
    this.contphone2 = [];
    this.contphone3 = [];
    this.ssn1 = [];
    this.ssn2 = [];
    this.ssn3 = [];
    this.selmodel = [];
    this.phoneModelArray = [];
    this.ssnModelArray = [];
    this.dobModelArray = [];
  } 

  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
          if (item.pageName === "Checkin - Appt Details") {
              pageId = item.id;
          }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }

  ngOnInit() { }

  ionViewWillEnter() {
    this.startTime();
    this.reloadData();

    this.globalserviceService.getObservable().subscribe((response) => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      GlobalconstService.callHelpFlag = response;
    });

    this.appVersion = this.globalserviceService.appVersion();
    this.callHelpFlag = GlobalconstService.callHelpFlag;
    this.homeTitle = GlobalconstService.homeTitle;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.bookedAppmntDetails = GlobalconstService.bookedAppmntDetails;
    this.customerInfoData = GlobalconstService.bookedAppmntCustomerInfo;
    this.displayFlags = GlobalconstService.displayFlags;
    this.locationName = GlobalconstService.headerLocationName;

    this.getOnlinePageFields();

    // console.log("this.bookedAppmntDetails :: ", this.bookedAppmntDetails);
    // console.log("this.mobilePageFields :: ", this.mobilePageFields);
    // console.log("this.customerInfoData :: ", this.customerInfoData);
    // console.log("this.displayFlags :: ", this.displayFlags);
  }

  getOnlinePageFields() {
    this.loadingService.present();
    this.appresourceService.getOnlinePageFields(GlobalconstService.clientCode, GlobalconstService.langCode, 
      GlobalconstService.device, "checkin", GlobalconstService.ccSessionId).subscribe((result: any) => {
        console.log("getOnlinePageFields :: ", result);

        if (result.status) {
          this.mobilePageFields = result.data;
          let testarray: any;
          this.textboxDetailsArray = new Array();
          this.phoneDetailsArray = new Array();
          this.ssnDetailsArray = new Array();
          this.dobDetailsArray = new Array();
          this.selectDetailsArray = new Array();
          // this.radioDetailsArray = new Array();

          for (let i in this.mobilePageFields) {
            let label = this.mobilePageFields[i];

            if (label.displayType == "radiobutton") {
              
              let radiolabel = label.listLabels.split(',');
              let radioval = label.listValues.split(',');

              for (let j=0; j<radiolabel.length; j++) {
                let radiolist = {
                  text: radiolabel[j],
                  value: radioval[j],
                  name: label.javaRef
                }
                this.radioDataList.push(radiolist);
              }
            }

            if (label.displayType == "checkbox") {
              
              let checklabel = label.listLabels.split(',');
              let checkval = label.listValues.split(',');

              for (let j=0; j<checklabel.length; j++) {
                let checklist = {
                  text:checklabel[j],
                  value:checkval[j],
                  name: label.javaRef
                }
                this.checkboxDataList.push(checklist);
              }
            }

            if (label.displayType == "select") {
              
              let selectlabel = label.listLabels.split(',');
              let selectval = label.listValues.split(',');

              for (let j=0; j<selectlabel.length; j++) {
                let selectlist = {
                  text:selectlabel[j],
                  value:selectval[j],
                  name: label.javaRef
                }
                this.selectDataList.push(selectlist);
              }
            }

            for(const [itemkey, itemval] of Object.entries(this.customerInfoData)) {
              
              if ((label.displayType == "textbox"  || label.displayType == "textbox-4") && label.javaRef == itemkey && label.loginType == "update") {
                testarray = {
                  value:itemval,
                  id:label.fieldId,
                  javaRef: label.javaRef
                };
                this.textboxDetailsArray.push(testarray);
              }

              if ((label.displayType == "textbox-3-3-4") && label.javaRef == itemkey && label.loginType == "update") {
                testarray = {
                  value:itemval,
                  id:label.fieldId,
                  javaRef: label.javaRef
                };
                this.phoneDetailsArray.push(testarray);

                let data = {
                  javaRef:label.javaRef,
                  phone1:itemval.slice(0,3),
                  phone2:itemval.slice(3,6),
                  phone3:itemval.slice(6,10)
                }

                this.phoneModelArray.push(data);
              }

              if ((label.displayType == "textbox-3-2-4") && label.javaRef == itemkey && label.loginType == "update") {
                testarray = {
                  value:itemval,
                  id:label.fieldId,
                  javaRef: label.javaRef
                };
                this.ssnDetailsArray.push(testarray);

                let data = {
                  javaRef:label.javaRef,
                  phone1:itemval.slice(0,3),
                  phone2:itemval.slice(3,6),
                  phone3:itemval.slice(6,10)
                }

                this.ssnModelArray.push(data);
              }

              if (label.displayType == "textbox-2-2-4" && label.javaRef == itemkey && label.loginType == "update") {
                testarray = {
                  value:itemval,
                  id:label.fieldId,
                  javaRef: label.javaRef
                };
                this.dobDetailsArray.push(testarray);

                let data = {
                  javaRef:label.javaRef,
                  phone1:itemval.slice(0,3),
                  phone2:itemval.slice(3,6),
                  phone3:itemval.slice(6,10)
                }

                this.dobModelArray.push(data);
              }

              if (label.displayType == "select" && label.javaRef == itemkey && label.loginType == "update") {
                let testarray = {
                  value:itemval,
                  id:label.fieldId,
                  javaRef: label.javaRef
                };
                this.selectDetailsArray.push(testarray);
              }
            }
          }
          this.loadFlag = true;
          this.loadingService.dismiss();
        }
        else {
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

  moveFocus(nextElement: any, value: any, maxlength: any) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }

  textboxBlur(event: any, fieldid: any, javaRef: any) {

    let val = event.detail.value;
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
        javaRef: javaRef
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

  phoneBlur(phone1: any, phone2: any, phone3: any, fieldid: any, javaRef: any) {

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
          javaRef: javaRef
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          javaRef: javaRef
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
    // console.log("phoneBlur phoneDetailsArray :: ", this.phoneDetailsArray);
  }

  ssnBlur(phone1: any, phone2: any, phone3: any, fieldid: any, javaRef: any) {

    if (phone1 == undefined || phone1 == null ||
      phone2 == undefined || phone2 == null ||
      phone3 == undefined || phone3 == null) {

      if (this.ssnDetailsArray.length > 0) {
        for (let i=0; i<this.ssnDetailsArray.length; i++) {
          if (this.ssnDetailsArray[i].id == fieldid) {
            this.ssnDetailsArray.splice(i,1);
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
          javaRef: javaRef
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          javaRef: javaRef
        };
      }

      if (this.ssnDetailsArray.length > 0) {
        for (let i=0; i<this.ssnDetailsArray.length; i++) {
          if (this.ssnDetailsArray[i].id == fieldid) {
            this.ssnDetailsArray.splice(i,1);
          }
        }
        this.ssnDetailsArray.push(phonetest);
      } else {
        this.ssnDetailsArray.push(phonetest);
      }
    }
    // console.log("ssnBlur ssnDetailsArray :: ", this.ssnDetailsArray);
  }

  dobBlur(phone1: any, phone2: any, phone3: any, fieldid: any, javaRef) {

    if (phone1 == undefined || phone1 == null ||
      phone2 == undefined || phone2 == null ||
      phone3 == undefined || phone3 == null) {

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

      if (phone1 == "" || phone2 == "" || phone3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          javaRef: javaRef
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          javaRef: javaRef
        };
      }

      if (this.dobDetailsArray.length > 0) {
        for (let i=0; i<this.dobDetailsArray.length; i++) {
          if (this.dobDetailsArray[i].id == fieldid) {
            this.dobDetailsArray.splice(i,1);
          }
        }
        this.dobDetailsArray.push(phonetest);
      } else {
        this.dobDetailsArray.push(phonetest);
      }
    }
    // console.log("phoneBlur dobDetailsArray :: ", this.dobDetailsArray);
  }

  selectChanged(event: any, fieldid: any, javaRef: any) {
    let val = event.detail.value;

    let seltest = {
      value:val,
      id:fieldid,
      javaRef: javaRef
    };

    if (this.selectDetailsArray.length > 0) {
      for (let i=0; i<this.selectDetailsArray.length; i++) {
        if (this.selectDetailsArray[i].id == fieldid) {
          this.selectDetailsArray.splice(i,1);
        }
      }
      this.selectDetailsArray.push(seltest);
    } else {
      this.selectDetailsArray.push(seltest);
    }
    // console.log("selectChanged selectDetailsArray :: ", this.selectDetailsArray);
  }

  userFocus() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.selectValid = false;
  }
  
  cancelClicked() {
    this.router.navigate(['/searchlogin']);
  }

  saveClicked() {
    let loginParameters = "";
    this.finalparams = {};

    let textboxValid = false;
    let phoneValid = false;
    let ssnValid = false;
    let dobValid = false;
    let selectValid = false;
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.selectValid = false;
    this.textbox_array = [];
    this.phone_array = [];
    this.ssn_array = [];
    this.dob_array = [];
    this.select_array = [];

    let selval: any;
    let serviceId = 0;

    for(let y in this.mobilePageFields) {
      let label = this.mobilePageFields[y];

      for(const [itemkey, itemval] of Object.entries(this.customerInfoData)) {

        if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.validateRequired == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          textboxValid = true;

          selval = {
            errmsg: label.emptyErrorMsg,
            invaliderrmsg: label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.fieldId,
            fieldval: itemval
          }
          this.textbox_array.push(selval);
        }
        if ((label.displayType == "textbox-3-3-4") && label.validateRequired == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          phoneValid = true;

          selval = {
            errmsg:label.emptyErrorMsg,
            invaliderrmsg:label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id:label.fieldId,
            fieldval:itemval
          }
          this.phone_array.push(selval);
        }
        if (label.displayType == "textbox-3-2-4" && label.validateRequired == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          ssnValid = true;

          selval = {
            errmsg:label.emptyErrorMsg,
            invaliderrmsg:label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id:label.fieldId,
            fieldval:itemval
          }
          this.ssn_array.push(selval);
        }
        if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          dobValid = true;

          selval = {
            errmsg:label.emptyErrorMsg,
            invaliderrmsg:label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id:label.fieldId,
            fieldval:itemval
          }
          this.dob_array.push(selval);
        }        
        if (label.displayType == "select" && label.required == "Y" && label.loginType == "update" && label.javaRef == itemkey) {
          selectValid = true;

          selval = {
            errmsg:label.emptyErrorMsg,
            invaliderrmsg:label.invalidErrorMsg,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id:label.fieldId,
            fieldval:itemval
          }
          this.select_array.push(selval);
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

    if (phoneValid == true && this.phoneDetailsArray.length == 0) {
      this.phoneValid = true;
    }
    else if (this.phoneDetailsArray.length > 0) {

      for(let z in this.phoneDetailsArray) {
        let label1 = this.phoneDetailsArray[z];

        for (let i=0; i<this.phone_array.length; i++) {

          if (label1.id == this.phone_array[i].id && label1.value !== "") {
            
            this.phone_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.phone_array[i].fieldval) {
              let regexResult = this.globalserviceService.regexValidation(this.phone_array[i].validationrules, label1.value);

              if(regexResult) {
                this.phone_array.splice(i,1);

                if (this.phone_array.length == 0) {
                  this.phoneValid = false;
                } else {
                  this.phoneValid = true;
                }
              }
              else {
                this.phoneValid = true;
              }
            }

            // if (this.phone_array[i].fieldval == "") {
            //   this.phoneValid = true;
            // } else {
            //   this.phone_array.splice(i,1);

            //   if (this.phone_array.length == 0) {
            //     this.phoneValid = false;
            //   } else {
            //     this.phoneValid = true;
            //   }
            // }
          } else {
            this.phoneValid = true;
          }
        }
      }
    }

    if (ssnValid == true && this.ssnDetailsArray.length == 0) {
      this.ssnValid = true;
    }
    else if (this.ssnDetailsArray.length > 0) {

      for(let z in this.ssnDetailsArray) {
        let label1 = this.ssnDetailsArray[z];

        for (let i=0; i<this.ssn_array.length; i++) {

          if (label1.id == this.ssn_array[i].id && label1.value !== "") {
            
            this.ssn_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.ssn_array[i].fieldval) {
              let regexResult = this.globalserviceService.regexValidation(this.ssn_array[i].validationrules, label1.value);

              if(regexResult) {
                this.ssn_array.splice(i,1);

                if (this.ssn_array.length == 0) {
                  this.ssnValid = false;
                } else {
                  this.ssnValid = true;
                }
              }
              else {
                this.ssnValid = true;
              }
            }
          } else {
            this.ssnValid = true;
          }
        }
      }
    }

    if (dobValid == true && this.dobDetailsArray.length == 0) {
      this.dobValid = true;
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
                this.dobValid = true;
              } else {
                this.dobValid = true;
                let validflag = false;

                validflag = this.globalserviceService.dateValidations(this.dob_array[i].validationrules, this.dob_array[i].fieldval);

                if (validflag) {
                  this.dob_array.splice(i,1);
                }
                
                // if (!validflag) {
                //   this.dobValidate = true;
                //   this.dobValid = false;
                // } else {
                //   this.dobValidate = false;
                //   this.dob_array.splice(i,1);

                //   if (this.dob_array.length == 0) {
                //     this.dobValid = false;
                //   } else {
                //     this.dobValid = true;
                //   }
                // }
              }
            }
          } else {
            this.dobValid = true;
            this.dobValidate = false;
            this.dob_array.splice(i,1);
          }
        }
        // console.log("inside dob_array :: ", this.dob_array);
      }
    }

    if (selectValid == true && this.selectDetailsArray.length == 0) {
      this.selectValid = true;
    }
    else if (this.selectDetailsArray.length > 0) {

      for(let z in this.selectDetailsArray) {
        let label1 = this.selectDetailsArray[z];

        for (let i=0; i<this.select_array.length; i++) {

          if (label1.id == this.select_array[i].id && label1.value !== "") {
            this.select_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.select_array[i].fieldval == "") {
              this.selectValid = true;
            } else {
              this.select_array.splice(i,1);
              if (this.select_array.length == 0) {
                this.selectValid = false;
              } else {
                this.selectValid = true;
              }
            }
          } else {
            this.selectValid = true;
          }
        }
      }
    }

    if (this.textbox_array.length == 0 && 
      this.phone_array.length == 0 &&
      this.ssn_array.length == 0 &&
      this.dob_array.length == 0 &&
      this.select_array.length == 0 
      ) {

      for(let j in this.textboxDetailsArray) {
        let label = this.textboxDetailsArray[j];
        loginParameters = loginParameters + '|'+ label.id + '~' + label.value;
      }

      for(let j in this.phoneDetailsArray) {
        let label = this.phoneDetailsArray[j];
        loginParameters = loginParameters + '|'+ label.id + '~' + label.value;
      }

      for(let j in this.ssnDetailsArray) {
        let label = this.ssnDetailsArray[j];
        loginParameters = loginParameters + '|'+ label.id + '~' + label.value;
      }

      for(let j in this.dobDetailsArray) {
        let label = this.dobDetailsArray[j];
        loginParameters = loginParameters + '|'+ label.id + '~' + label.value;
      }

      for(let j in this.selectDetailsArray) {
        let label = this.selectDetailsArray[j];
        loginParameters = loginParameters + '|'+ label.id + '~' + label.value;
      }

      // this.finalparams = inputparams1 + inputparams2 + inputparams3 + inputparams4;

      if (loginParameters.charAt(0) == '|') {
        this.finalparams = loginParameters.substr(1);
      }

      let form = {
        clientCode: GlobalconstService.clientCode,
        customerId: GlobalconstService.customerId,
        scheduleId: GlobalconstService.scheduleId,
        inputParamValues: this.finalparams,
        userName: GlobalconstService.userName
      }

      this.loadingService.present();
      let APIToken = this.globalserviceService.createCCSessionId("updateCustomerAndCreateToken");
      this.appresourceService.updateCustomerAndCreateToken(GlobalconstService.onlinedevice, APIToken, 
      GlobalconstService.clientCode, form, GlobalconstService.langCode, GlobalconstService.transId,
      GlobalconstService.loginUserId, GlobalconstService.ccSessionId).subscribe((response: any) => {
        console.log("updateCustomerAndCreateToken :: ", response);

        if (response.status) {
          this.loadingService.dismiss();
          this.globalserviceService.addKiosklogging("save button click", "Calling inside updateCustomerAndCreateToken API", "updateCustomerAndCreateToken", response, "Check-In Appt Details");
          GlobalconstService.checkinTokenNumber = response.data.transId;
          this.router.navigate(['/checkinconfirmation']);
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
    }
  }

  stopCallHelpClicked() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
    this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
      GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, APIToken, 
      GlobalconstService.transId, APIToken)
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
      } else {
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
