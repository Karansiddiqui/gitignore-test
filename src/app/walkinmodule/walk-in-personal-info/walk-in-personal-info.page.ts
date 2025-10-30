import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

@Component({
    selector: 'app-walk-in-personal-info',
    templateUrl: './walk-in-personal-info.page.html',
    styleUrls: ['./walk-in-personal-info.page.scss'],
    standalone: false
})
export class WalkInPersonalInfoPage implements OnInit {

  Object = Object;
  appVersion: any;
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
  radiogroup: any;
  phoneModelArray = [];
  dobModelArray = [];
  ssnModelArray = [];
  textboxDetailsArray = new Array();
  phoneDetailsArray = new Array();
  ssnDetailsArray = new Array();
  selectDetailsArray = new Array();
  radioDetailsArray = new Array();
  dobDetailsArray = new Array();
  selModelArray = new Array();
   textbox_array = new Array();
   phone_array = new Array();
   ssn_array = new Array();
   select_array = new Array();
   radio_array = new Array();
   dob_array = new Array();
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
   textareaValidate: boolean  = false;
   selectValid: boolean  = false;
   radioValid: boolean  = false;
   loadFlag: boolean  = false;
   verifyFlag: boolean  = false;
   finalparams: any;
   pageFields: any;
   pageLabels: any;
   tabBarLabels = new Array();
   todaydate: any;
   todaytime: any;
   homeTitle: any;
   callHelpFlag: any;
   clientLogoURL: any;
   customerId: any;
   screenId: any;
   checkWaitlistStatusData: any;
   duplicateToken: any;
   fetchInfoList = new Array();
   custData: any;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private httpClient: HttpClient,
    public alertController: AlertController,
    private loadingService: LoadingService,
    private appresourceService: AppresourceService,
    private storage: Storage,
    private globalserviceService: GlobalserviceService,
  ) { 
    this.loadFlag = false;
    this.verifyFlag = false;
    this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
      let contentKeyArray = kioskAppPagesNew.gettoken[4].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.gettoken[4].contentValue.split('~');
      let dataText = {};
  
      for(var i in contentKeyArray) {   
        dataText[contentKeyArray[i]] = contentValueArray[i]; 
      }
      this.duplicateToken = dataText;
      console.log("this.duplicateToken :: ", this.duplicateToken);

      this.storage.get('clientcode').then((clientcode) => {
          GlobalconstService.clientCode = clientcode;
        });
    });

    this.storage.get('onlineStepsData').then((stepsData) => {
      console.log("stepsData :: ", stepsData);
      stepsData.forEach((item: any) => {
        if (item.type === "walkin" && item.folderName === "personal-info") {
          this.pageLabels = item;
        }
      })
    })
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
        if (item.pageName === "Book - User Info") {
            pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }
 
  ngOnInit() {
    this.storage.get('customerId').then((value) => {
      if (value) {
        this.customerId = value;
      }
      else {
        this.customerId = "";
      }
    })

    this.getOnlinePageFields();
  }

  getOnlinePageFields() {
    this.loadingService.present();
    this.appresourceService.getOnlinePageFields(GlobalconstService.clientCode, GlobalconstService.langCode, 
      GlobalconstService.onlinedevice, "book", GlobalconstService.ccSessionId).subscribe((response: any) => {
      console.log("getOnlinePageFields :: ", response);

      if (response.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("Going to WalkIn Personal Info Page", "Calling inside holdFirstAvailableApptForWalkin", "holdFirstAvailableApptForWalkin", "", "WalkIn Services");

        this.pageFields = response.data;

        let radiolist: any;
        let checklist: any;
        let selectlist: any;
    
        for(let i in this.pageFields) {
          let label = this.pageFields[i];
    
          if (label.displayType == "radio") {
    
            let radiolabel = label.listLabels.split(',');
            let radioval = label.listValues.split(',');
    
            for (let j=0; j<radiolabel.length; j++) {
              radiolist = {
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
              checklist = {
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
              selectlist = {
                text:selectlabel[j],
                value:selectval[j],
                name: label.javaRef
              }
              this.selectDataList.push(selectlist);
            }
          }
        }
        this.loadFlag = true;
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
        this.errorAlert(error.error.errors.message);
      }
    })
  }
   
  ionViewWillEnter() {
    this.appVersion = this.globalserviceService.appVersion();
    this.startTime();
    this.callHelpFlag = GlobalconstService.callHelpFlag;
    this.homeTitle = GlobalconstService.homeTitle;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
  }
 
  ionViewWillAppear() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.textareaValid = false;
    this.textareaValidate = false;
    this.selectValid = false;
    this.radioValid = false;

    this.textboxval = [];
    this.contphone1 = [];
    this.contphone2 = [];
    this.contphone3 = [];
    this.phoneModelArray = [];
    this.dobModelArray = [];
    this.ssnModelArray = [];
  }
 
  moveFocus(nextElement: any, value: any, maxlength: any) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }

  textboxBlur(event: any, fieldid: any, paramcolumn) {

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

  phoneBlur(phone1: any, phone2: any, phone3: any, fieldid: any, paramcolumn: any) {

    console.log("phone1 :: ", phone1);
    console.log("phone2 :: ", phone2);
    console.log("phone3 :: ", phone3);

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
    console.log("phoneBlur phoneDetailsArray :: ", this.phoneDetailsArray);
  }

  ssnInputFun(event: any) {
    this.verifyFlag = false;
    this.textboxDetailsArray = [];
    this.phoneDetailsArray = [];
    this.ssnDetailsArray = [];
    this.dobDetailsArray = [];
    this.selectDetailsArray = [];
    this.radioDetailsArray = [];

    this.phoneModelArray = [];
    this.dobModelArray = [];
    this.ssnModelArray = [];
  }

  ssnBlur(phone1: any, phone2: any, phone3: any, fieldid: any, paramcolumn: any) {
 
    console.log("phone1 :: ", phone1);
    console.log("phone2 :: ", phone2);
    console.log("phone3 :: ", phone3);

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
          paramcolumn: paramcolumn
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          paramcolumn: paramcolumn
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
    console.log("phoneBlur ssnDetailsArray :: ", this.ssnDetailsArray);
  }
 
  dobBlur(phone1: any, phone2: any, phone3: any, fieldid: any, paramcolumn: any) {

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
          paramcolumn: paramcolumn
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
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
      } else {
        this.dobDetailsArray.push(phonetest);
      }
    }
    // console.log("phoneBlur dobDetailsArray :: ", this.dobDetailsArray);
  }

  selectChanged(event: any, fieldid: any, paramcolumn: any) {
    let val = event.detail.value;

    let seltest = {
      value:val,
      id:fieldid,
      paramcolumn: paramcolumn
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

  radioChanged(val: any, fieldid: any, paramcolumn: any) {
    // let val = event.detail.value;

    let seltest = {
      value:val,
      id:fieldid,
      paramcolumn: paramcolumn
    };

    if (this.radioDetailsArray.length > 0) {
      for (let i=0; i<this.radioDetailsArray.length; i++) {
        if (this.radioDetailsArray[i].id == fieldid) {
          this.radioDetailsArray.splice(i,1);
        }
      }
      this.radioDetailsArray.push(seltest);
    } else {
      this.radioDetailsArray.push(seltest);
    }
    console.log("radioChanged radioDetailsArray :: ", this.radioDetailsArray);
  }

  userFocus() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.textareaValid = false;
    this.textareaValidate = false;
    this.selectValid = false;
    this.radioValid = false;
  }
 
  userInfoNext(id: any) {

    let finalparams = "";
    let phoneValid = false;
    let ssnValid = false;
    let dobValid = false;
    let selectValid = false;
    let radioValid = false;
    let textboxValid = false;

    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.selectValid = false;
    this.radioValid = false;

    this.textbox_array = [];
    this.phone_array = [];
    this.ssn_array = [];
    this.dob_array = [];
    this.select_array = [];
    this.radio_array = [];

    let selval: any;
    let loginTypeFlag: any = "";

    if (id == 1) {
      loginTypeFlag = "authenticate";
    }
    else {
      loginTypeFlag = "update";
    }

    for(let y in this.pageFields) {
      let label = this.pageFields[y];

      if ((label.displayType == "textbox" || label.displayType == "textbox-4" || label.displayType == "password") 
        && label.validateRequired == "Y" && label.loginType == loginTypeFlag) {
        textboxValid = true;

        selval = {
          errmsg: label.emptyErrorMsg,
          invaliderrmsg: label.invalidErrorMsg,
          required: label.required,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id: label.fieldId,
          fieldval: ""
        }
        this.textbox_array.push(selval);
      }

      if ((label.displayType == "textbox-3-3-4") && label.validateRequired == "Y"  && label.loginType == loginTypeFlag) {
        phoneValid = true;

        selval = {
          errmsg:label.emptyErrorMsg,
          invaliderrmsg:label.invalidErrorMsg,
          required: label.required,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id:label.fieldId,
          fieldval:""
        }
        this.phone_array.push(selval);
      }

      if ((label.displayType == "textbox-3-2-4") && label.validateRequired == "Y" && label.loginType == loginTypeFlag) {
        ssnValid = true;

        selval = {
          errmsg:label.emptyErrorMsg,
          invaliderrmsg:label.invalidErrorMsg,
          required: label.required,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id:label.fieldId,
          fieldval:""
        }
        this.ssn_array.push(selval);
      }

      if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y" && label.loginType == loginTypeFlag) {
          dobValid = true;

          selval = {
            errmsg:label.emptyErrorMsg,
            invaliderrmsg:label.invalidErrorMsg,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id:label.fieldId,
            fieldval:""
          }
          this.dob_array.push(selval);
      }   

      if (label.displayType == "select" && label.required == "Y" && label.loginType == loginTypeFlag) {
        selectValid = true;

        selval = {
          errmsg:label.emptyErrorMsg,
          invaliderrmsg:label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id:label.fieldId,
          fieldval: ""
        }
        this.select_array.push(selval);
      }

      if (label.displayType == "radio" && label.required == "Y" && label.loginType == loginTypeFlag) {
        radioValid = true;

        selval = {
          errmsg:label.emptyErrorMsg,
          invaliderrmsg:label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          validationrules: label.validationRules,
          id:label.fieldId,
          fieldval: ""
        }
        this.radio_array.push(selval);
      }
    }

    console.log("personal info textbox_array :: ", this.textbox_array);
    console.log("personal info phone_array :: ", this.phone_array);
    console.log("personal info ssn_array :: ", this.ssn_array);
    console.log("personal info radio_array :: ", this.radio_array);
    console.log("personal info select_array :: ", this.select_array);
    console.log("personal info ssnDetailsArray :: ", this.ssnDetailsArray);
      
  if (this.textboxDetailsArray.length > 0) {

    for(let y in this.textboxDetailsArray) {
      let labelval = this.textboxDetailsArray[y];

      for (let i=0; i<this.textbox_array.length; i++) {

        if (this.textbox_array[i].id == labelval.id) {

          this.textbox_array.find(function(v) {
            return v.id == labelval.id;
          }).fieldval = labelval.value;

          if (this.textbox_array[i].required == "N" && this.textbox_array[i].fieldval == "") {
            this.textbox_array.splice(i,1);
          }

          // if (!this.textbox_array[i].fieldval && this.textbox_array[i].required == "N") {
          //   this.textbox_array.splice(i,1);
          // }
          // else 
          if (this.textbox_array[i].fieldval && this.textbox_array[i].required == "Y" && this.textbox_array[i].validateRequired == "Y") {
            let regexResult: any;
            regexResult = this.globalserviceService.regexValidation(this.textbox_array[i].validationrules, labelval.value);

            if(regexResult) {
              this.textbox_array.splice(i,1);
            }
          }
      } else {
        if (this.textbox_array[i].required == "N") {
          this.textbox_array.splice(i,1);
        }
      }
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

          if (this.phone_array[i].fieldval == "") {
            this.phoneValid = true;
          } 
          else {
            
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
          }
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

          if (this.ssn_array[i].fieldval == "") {
            this.ssnValid = true;
          } 
          else {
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

  if (radioValid == true && this.radioDetailsArray.length == 0) {
    this.radioValid = true;
  }
  else if (this.radioDetailsArray.length > 0) {

    for(let z in this.radioDetailsArray) {
      let label1 = this.radioDetailsArray[z];

      for (let i=0; i<this.radio_array.length; i++) {

        if (label1.id == this.radio_array[i].id && label1.value !== "") {
          this.radio_array.find(function(v) {
            return v.id == label1.id;
          }).fieldval = label1.value;

          if (this.radio_array[i].fieldval == "") {
            this.radioValid = true;
          } else {
            this.radio_array.splice(i,1);
            if (this.radio_array.length == 0) {
              this.radioValid = false;
            } else {
              this.radioValid = true;
            }
          }
        } else {
          this.radioValid = true;
        }
      }
    }
  }

  if (this.textbox_array.length == 0 && 
    this.phone_array.length == 0 &&
    this.ssn_array.length == 0 &&
    this.dob_array.length == 0 &&
    this.select_array.length == 0 &&
    this.radio_array.length == 0 
    ) {

      for(let j in this.textboxDetailsArray) {
        let label = this.textboxDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.phoneDetailsArray) {
        let label = this.phoneDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.ssnDetailsArray) {
        let label = this.ssnDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.dobDetailsArray) {
        let label = this.dobDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.selectDetailsArray) {
        let label = this.selectDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.radioDetailsArray) {
        let label = this.radioDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      finalparams = finalparams.substring(1);
      this.finalparams = finalparams;

      let form = {
        inputParamValues: finalparams
      }

      if (id == 1) {
        this.verifyIdentity(form);
      }
      else {
        this.loginAuthenticateAndUpdate(form);
      }
    }
  }

  loginAuthenticateAndUpdate(form: any) {
    this.loadingService.present();
    let APItoken = this.globalserviceService.createCCSessionId("loginAuthenticateAndUpdate");
    this.appresourceService.loginAuthenticateAndUpdate(form, APItoken, 
      GlobalconstService.clientCode, GlobalconstService.langCode, GlobalconstService.onlinedevice,
      GlobalconstService.transId, GlobalconstService.scheduleId, GlobalconstService.ccSessionId)
    .subscribe((response: any) => {
      console.log("loginAuthenticateAndUpdate :: ", response);

      if (response.status) {
        this.loadingService.dismiss();

        this.globalserviceService.addKiosklogging("Next button click in WalkIn Personal Info Page", "Calling inside loginAuthenticateAndUpdate", "loginAuthenticateAndUpdate", "", "WalkIn Personal Info");

        GlobalconstService.customerId = response.data.customer.customerId;

        if(response.data.duplicateAppt == true) {
          this.errorAlert(response.data.duplicateApptMessage);
        } else {
          this.router.navigate(['/walk-in-verification']);
        }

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
        this.errorAlert(error.error.errors.message);
      }
    })
  }

  verifyIdentity(form: any) {
    this.loadingService.present();
    let APItoken = this.globalserviceService.createCCSessionId("verifyIdentity");
    this.appresourceService.verifyIdentity(GlobalconstService.clientCode, GlobalconstService.onlinedevice, 
      APItoken, GlobalconstService.langCode, GlobalconstService.transId, GlobalconstService.ccSessionId, form)
    .subscribe((response: any) => {
      console.log("verifyIdentity :: ", response);

      if (response.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("Fetch Info button click in WalkIn Personal Info Page", "Calling inside verifyIdentity", "verifyIdentity", "", "WalkIn Personal Info");
        
        this.verifyFlag = true;
        this.custData = "";

        if (response.data.customer.customerId > 0) {
          GlobalconstService.customerId = response.data.customer.customerId;
          this.custData = response.data.customer;

          let testarray: any;
          let itemval: any;
          this.textboxDetailsArray = [];
          this.phoneDetailsArray = [];
          this.ssnDetailsArray = [];
          this.dobDetailsArray = [];
          this.selectDetailsArray = [];
          this.radioDetailsArray = [];

          for(let i in this.pageFields) {
            let label = this.pageFields[i];
      
            Object.keys(this.custData).forEach(key => {

              if (label.displayType == "textbox"  || label.displayType == "textbox-4" || label.displayType == "password") {
                if (key == label.javaRef) {
                  let dataval: any;
                  if(this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  }
                  else dataval = this.custData[key];
                  
                  testarray = {
                    value: dataval,
                    id:label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.textboxDetailsArray.push(testarray);
                }
              }
          
              if (label.displayType == "textbox-3-3-4") {
                let finalphoneval: any = "";
                let testFlag: any;

                if (key == label.javaRef) {

                  let dataval: any;
                  if(this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  }
                  else dataval = this.custData[key];

                  if(dataval) {
                    testFlag = dataval.includes("-");
                    if (testFlag == true) {
                      var phoneval = dataval.split('-');
                      finalphoneval = phoneval[0]+phoneval[1]+phoneval[2];
                    } else {
                      finalphoneval = dataval;
                    }
                  }
                  testarray = {
                    value:finalphoneval,
                    id:label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.phoneDetailsArray.push(testarray);
        
                  let data = {
                    paramcolumn:label.javaRef,
                    phone1:finalphoneval.slice(0,3),
                    phone2:finalphoneval.slice(3,6),
                    phone3:finalphoneval.slice(6,10)
                  }
          
                  this.phoneModelArray.push(data);
                }
              }

              if (label.displayType == "textbox-3-2-4") {
                let finalphoneval: any = "";
                let testFlag: any;

                if (key == label.javaRef) {
                  let dataval: any;
                  if(this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  }
                  else dataval = this.custData[key];

                  if(dataval) {
                    testFlag = dataval.includes("-");
                    if (testFlag == true) {
                      var phoneval = dataval.split('-');
                      finalphoneval = phoneval[0]+phoneval[1]+phoneval[2];
                    } else {
                      finalphoneval = dataval;
                    }
                  }
                  testarray = {
                    value:finalphoneval,
                    id:label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.ssnDetailsArray.push(testarray);
        
                  let data = {
                    paramcolumn:label.javaRef,
                    phone1:finalphoneval.slice(0,3),
                    phone2:finalphoneval.slice(3,6),
                    phone3:finalphoneval.slice(6,10)
                  }
          
                  this.ssnModelArray.push(data);
                }
              }
        
              if (label.displayType == "textbox-2-2-4") {
                if (key == label.javaRef) {
                  if (this.custData[key] == null || this.custData[key] == undefined || this.custData[key] == "null"){
                    itemval = "";
                    let data = {
                      paramcolumn:label.javaRef,
                      phone1:itemval.slice(0,2),
                      phone2:itemval.slice(3,5),
                      phone3:itemval.slice(6,10)
                    }
                    this.dobModelArray.push(data);
                  } 
                  else {
                    itemval = this.custData[key];
                    let dobflag = false;
          
                    if (itemval.indexOf("-") == -1) {
                      dobflag = false;
                    } else {
                      dobflag = true;
                    }
          
                    if (dobflag == true) { // Contains '-'
                      let dobsplitarray = itemval.split('-');
                      
                      testarray = {
                        value:dobsplitarray[1] + '/' + dobsplitarray[2] + '/' + dobsplitarray[0],
                        id:label.fieldId,
                        paramcolumn: label.javaRef
                      };
          
                      let data = {
                        paramcolumn:label.javaRef,
                        phone1:dobsplitarray[1],
                        phone2:dobsplitarray[2],
                        phone3:dobsplitarray[0]
                      }
                      this.dobModelArray.push(data);
                    }
                    else { // Not contains '-'
                      testarray = {
                        value:itemval,
                        id:label.fieldId,
                        paramcolumn: label.javaRef
                      };
          
                      let data = {
                        paramcolumn:label.javaRef,
                        phone1:itemval.slice(0,2),
                        phone2:itemval.slice(3,5),
                        phone3:itemval.slice(6,10)
                      }
                      this.dobModelArray.push(data);
                    }
                  }
                  this.dobDetailsArray.push(testarray);
                }
              }
        
              if (label.displayType == "select") {
                if (key == label.javaRef) {
                  let dataval: any;
                  if(this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  }
                  else dataval = this.custData[key];

                  let testarray = {
                    value:dataval,
                    id:label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.selectDetailsArray.push(testarray);
                }
              }
        
              if (label.displayType == "radio") {
                if (key == label.javaRef) {
                  let dataval: any;
                  if(this.custData[key] == null || this.custData[key] == "null") {
                    dataval = "";
                  }
                  else dataval = this.custData[key];
                  
                  let testarray = {
                    value:dataval,
                    id:label.fieldId,
                    paramcolumn: label.javaRef
                  };
                  this.radioDetailsArray.push(testarray);
                }
              }
            })
          }
          console.log("verify textboxDetailsArray :: ", this.textboxDetailsArray);
          console.log("verify phoneDetailsArray :: ", this.phoneDetailsArray);
          console.log("verify ssnDetailsArray :: ", this.ssnDetailsArray);
          console.log("verify dobDetailsArray :: ", this.dobDetailsArray);
          console.log("verify selectDetailsArray :: ", this.selectDetailsArray);
          console.log("verify radioDetailsArray :: ", this.radioDetailsArray);
        }
        // else {
          // this.verifyErrorAlert("Unable to fetch your personal info. Please enter all of the required fields.");
        // }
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
        this.errorAlert(error.error.errors.message);
      }
    })
  }
 
   userInfoBack() {
      this.loadingService.present();
      this.appresourceService.releaseHoldAppointment(GlobalconstService.clientCode, GlobalconstService.token, 
      GlobalconstService.onlinedevice, GlobalconstService.scheduleId, GlobalconstService.langCode, 
      GlobalconstService.transId, GlobalconstService.ccSessionId)
      .subscribe((response: any) => {
        console.log("releaseHoldAppointment :: ", response);

        if (response.status) {
        this.globalserviceService.addKiosklogging("User Info Back button click in WalkIn Personal Info Page", "Calling on button click", "releaseHoldAppointment", "", "WalkIn Personal Info");

          this.loadingService.dismiss();
          this.router.navigate(['/walk-in-service']);
        }
        else {
          this.loadingService.dismiss();
          // this.releaseErrorAlert(response.errorMessage);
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
          this.userInfoBack();
        }
      }]
    });
    await alert.present();
  }

  async releaseErrorAlert(message: string) {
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
          this.router.navigate(['/walk-in-service']);
        }
      }]
    });
    await alert.present();
  }

  async verifyErrorAlert(message: string) {
    const alert = await this.alertController.create({
      header: 'Alert',
      subHeader: '',
      message: message, 
      cssClass: 'alertcss',
      backdropDismiss: false,
      buttons: [{
        text: 'Ok',
        cssClass: 'alertButton',
        handler: (blah) => {
        }
      }]
    });
    await alert.present();
  }

  // for (let i=0; i<this.textbox_array.length; i++) {
  //   let textbox_array_Data = this.textbox_array[i];

  //   console.log("textbox_array_Data ::  ", textbox_array_Data.id);

  //   labelval = this.textboxDetailsArray.filter(x => x.id === textbox_array_Data.id);

  //   console.log("isPresent labelval ::  ", labelval);

  //   if (labelval.length > 0) {
  //     this.textbox_array.find(function(v) {
  //       return v.id == labelval[0].id;
  //     }).fieldval = labelval[0].value;

  //     console.log("isPresent this.textbox_array ::  ", this.textbox_array);

  //     if(this.textbox_array[i].fieldval && labelval[0].id == this.textbox_array[i].id) {
  //       if (this.textbox_array[i].required == "Y") {
  //         // required == "Y"
  //         if (this.textbox_array[i].validateRequired == "Y") {
  //           // validateRequired == "Y"
  //           let regexResult: any;
  //           regexResult = this.globalserviceService.regexValidation(this.textbox_array[i].validationrules, labelval[0].value);

  //           if(regexResult) {
  //             this.textbox_array.splice(i,1);
  //           }
  //         }
  //         else {
  //           // validateRequired == "N"
  //           this.textbox_array.splice(i,1);
  //         }
  //       }
  //       else {
  //         // required == "N"
  //         if (this.textbox_array[i].validateRequired == "Y") {
  //           // validateRequired == "Y"
  //           let regexResult: any;
  //           regexResult = this.globalserviceService.regexValidation(this.textbox_array[i].validationrules, labelval[0].value);

  //           if(regexResult) {
  //             this.textbox_array.splice(i,1);
  //           }
  //         }
  //         else {
  //           // validateRequired == "N"
  //           this.textbox_array.splice(i,1);
  //         }
  //       }
  //     }
  //   } 
  //   else {
  //     // if (this.textbox_array[i].required == "N") {
  //     //   this.textbox_array.splice(i,1);
  //     // }
  //   }
  // }
 }
 
