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
    selector: 'app-customerlogin',
    templateUrl: './customerlogin.page.html',
    styleUrls: ['./customerlogin.page.scss'],
    standalone: false
})
export class CustomerloginPage implements OnInit {
  
  appVersion: any;
  custPageFields = new Array();
  Object = Object;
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
  selmodel = [];
  phoneModelArray = [];
  ssnModelArray = [];
  dobModelArray = [];
  textarea_model: any;
  custInfoParams = {};
  textboxDetailsArray = new Array();
  textAreaDetailsArray = new Array();
  phoneDetailsArray = new Array();
  ssnDetailsArray = new Array();
  dobDetailsArray = new Array();
  selectDetailsArray = new Array();
  radioDetailsArray = new Array();
  checkboxDetailsArray = new Array();
  textbox_array = new Array();
  textarea_array = new Array();
  phone_array = new Array();
  ssn_array = new Array();
  dob_array = new Array();
  select_array = new Array();
  radio_array = new Array();
  checkbox_array = new Array();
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
  radioValid: boolean  = false;
  checkboxValid: boolean  = false;
  finalparams: any;
  clientNameLogo: any;
  clientName: any;
  internetFlag: boolean = false;
  customerId: any;
  loadFlag: boolean = false;
  todaydate: any;
  todaytime: any;
  homeTitle: any;
  clientLogoURL: any;
  loginPageData: any;
  noApptsError: any;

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
    this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
      let contentKeyArray = kioskAppPagesNew.docscan[0].contentKey.split('~');
      let contentValueArray = kioskAppPagesNew.docscan[0].contentValue.split('~');
      let dataText = {};

      for(var i in contentKeyArray) {   
        dataText[contentKeyArray[i]] = contentValueArray[i]; 
      }
      this.loginPageData = dataText;
      console.log("this.document scan data:: ", this.loginPageData);

      let contentKeyArray1 = kioskAppPagesNew.docscan[3].contentKey.split('~');
      let contentValueArray1 = kioskAppPagesNew.docscan[3].contentValue.split('~');
      let dataText1 = {};

      for(var i in contentKeyArray1) {   
        dataText1[contentKeyArray1[i]] = contentValueArray1[i]; 
      }
      this.noApptsError = dataText1;
      console.log("this.noApptsError :: ", this.noApptsError);

      this.storage.get('clientcode').then((clientcode) => {
        GlobalconstService.clientCode = clientcode;
      });
    });
  }
    
  startTime() {
    setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }.bind(this),500)
  }
  
  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
        if (item.pageName === "Doc Scan - Login") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }

  ngOnInit() {
  }
  
  ionViewWillEnter() {
    this.startTime();

    this.loadFlag = false;
    this.appVersion = this.globalserviceService.appVersion();
    this.homeTitle = GlobalconstService.homeTitle;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    
    this.getOnlinePageFields();
  }

  getOnlinePageFields() {
    this.loadingService.present();
    this.appresourceService.getOnlinePageFields(GlobalconstService.clientCode, GlobalconstService.langCode, 
      GlobalconstService.device, "docscan", GlobalconstService.ccSessionId).subscribe((result: any) => {
        console.log("getOnlinePageFields :: ", result);

        if (result.status) {
          this.custPageFields = result.data;

          let label: any;
          for (let i in this.custPageFields) {
            label = this.custPageFields[i];
            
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
          }
          this.loadingService.dismiss();
          this.loadFlag = true;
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
  
  moveFocus(nextElement: any, value: string | any[], maxlength: any) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }
  
  textboxBlur(val: any, fieldid: any, paramcolumn: any) {
    
    if (!val) {
      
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
    console.log("textboxBlur textboxDetailsArray :: ", this.textboxDetailsArray);
  };
  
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
        let phonetest: any;
        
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
  };

  ssnBlur(phone1: string, phone2: string, phone3: string, fieldid: any, paramcolumn: any) {
    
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
        let phonetest: any;
        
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
  };
      
  dobBlur(phone1: string, phone2: string, phone3: string, fieldid: any, paramcolumn: any) {
    
    if (!phone1 || phone2 || !phone3) {
      
      if (this.dobDetailsArray.length > 0) {
        for (let i=0; i<this.dobDetailsArray.length; i++) {
          if (this.dobDetailsArray[i].id == fieldid) {
            this.dobDetailsArray.splice(i,1);
          }
        }
      }
    } 
    else {
      let phonetest: any;
      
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
    console.log("phoneBlur dobDetailsArray :: ", this.dobDetailsArray);
  };
      
  radioButtonBlur(event: any, fieldid: any, paramcolumn: any) {
    
    let val = event.detail.value;
    
    let radiotest = {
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
      this.radioDetailsArray.push(radiotest);
    } else {
      this.radioDetailsArray.push(radiotest);
    }
    console.log("radioButtonBlur radioDetailsArray :: ", this.radioDetailsArray);
  };
  
  checkboxBlur(event: any, fieldid: any, paramcolumn: any) {
    
    let bool = event.detail.checked;
    let val = event.detail.value;
    
    let checktest = {
      boolval:bool,
      value:val,
      id:fieldid,
      paramcolumn: paramcolumn
    };
    
    let boolval: boolean;
    if (this.checkboxDetailsArray.length > 0) {
      for (let i=0; i<this.checkboxDetailsArray.length; i++) {
        if (this.checkboxDetailsArray[i].id == fieldid) { 
          if (this.checkboxDetailsArray[i].value == val && (bool == false || bool == undefined)) {
            this.checkboxDetailsArray.splice(i,1);
            boolval = true;
          } 
          else if (this.checkboxDetailsArray[i].value == "") {
            this.checkboxDetailsArray.splice(i,1);
            boolval = false;
          }
        }
      }
      if (boolval == false) {
        this.checkboxDetailsArray.push(checktest);
      }
    } else {
      this.checkboxDetailsArray.push(checktest);
    }
    console.log("checkboxChanged checkboxDetailsArray :: ", this.checkboxDetailsArray);
  };
  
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
    console.log("selectChanged selectDetailsArray :: ", this.selectDetailsArray);
  }
  
  sericeSelectChanged(event: any){
    // this.serviceId = event.detail.value;
  }
      
  submitClicked() {
    
    GlobalconstService.customerId = null;
    GlobalconstService.scheduleId = null;
    
    let loginParameters = "";
    this.finalparams = {};
    this.custInfoParams = {};
    
    let textboxvalid = false;
    let textareavalid = false;
    let phonevalid = false;
    let ssnvalid = false;
    let dobvalid = false;
    let radiovalid = false;
    let checkvalid = false;
    let selectvalid = false;
    
    this.textboxValid = false;
    this.textboxValidate = false;
    this.textareaValid = false;
    this.phoneValid = false;
    this.ssnValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    this.radioValid = false;
    this.checkboxValid = false;
    this.selectValid = false;
    
    this.textbox_array = new Array();
    this.textarea_array = new Array();
    this.phone_array = new Array();
    this.ssn_array = new Array();
    this.dob_array = new Array();
    this.radio_array = new Array();
    this.checkbox_array = new Array();
    this.select_array = new Array();
    
    let selval: any;
    
    for (let i in this.custPageFields) {
      let label = this.custPageFields[i];
      
      if ((label.displayType == "textbox" || label.displayType == "textbox-4" || label.displayType == "password") && label.validateRequired == "Y") {
        textboxvalid = true;
        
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
      
      if ((label.displayType == "textbox-3-3-4") && label.validateRequired == "Y") {
        phonevalid = true;
        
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

      if ((label.displayType == "textbox-3-2-4") && label.validateRequired == "Y") {
        ssnvalid = true;
        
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
      
      if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y") {
        dobvalid = true;
        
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
      
      if (label.displayType == "textarea" && label.required == "Y") {
        textareavalid = true;
        
        selval = {
          errmsg:label.emptyErrorMsg,
          invaliderrmsg:label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          id:label.fieldId,
          fieldval:""
        }
        this.textarea_array.push(selval);
      }
      
      if (label.displayType == "radiobutton" && label.required == "Y") {
        radiovalid = true;
        
        selval = {
          errmsg:label.emptyErrorMsg,
          invaliderrmsg:label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          id:label.fieldId,
          fieldval:""
        }
        this.radio_array.push(selval);
      }
      
      if (label.displayType == "checkbox" && label.required == "Y") {
        checkvalid = true;
        
        selval = {
          errmsg:label.emptyErrorMsg,
          invaliderrmsg:label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          id:label.fieldId,
          fieldval:""
        }
        this.checkbox_array.push(selval);
      }
      
      if (label.displayType == "dropdownbox" && label.required == "Y") {
        selectvalid = true;
        
        selval = {
          errmsg:label.emptyErrorMsg,
          invaliderrmsg:label.invalidErrorMsg,
          validateRequired: label.validateRequired,
          id:label.fieldId,
          fieldval:""
        }
        this.select_array.push(selval);
      }
    }
    
    console.log("textbox_array :: ", this.textbox_array);
    console.log("textarea_array :: ", this.textarea_array);
    console.log("phone_array :: ", this.phone_array);
    console.log("ssn_array :: ", this.ssn_array);
    console.log("dob_array :: ", this.dob_array);
    console.log("radio_array :: ", this.radio_array);
    console.log("select_array :: ", this.select_array);
    console.log("checkbox_array :: ", this.checkbox_array);
    // console.log("signature_array :: ", this.signature_array);
    // console.log("checkboxcol_array :: ", this.checkboxcol_array);
    // console.log("prCheckColArray :: ", this.CheckColArray);
    // console.log("prCheckTwocolArray :: ", this.CheckTwocolArray);
    console.log("textboxDetailsArray :: ", this.textboxDetailsArray);
    
    if (this.textboxDetailsArray.length > 0) {

      this.textboxDetailsArray.forEach(labelval => {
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
          } else {
            // this.textbox_array.splice(i,1);
          }
        }
      });
    }
    else {
      // this.textbox_array = [];
    }
    
    if (textareavalid && this.textAreaDetailsArray.length == 0) {
      this.textareaValid = true;
    } 
    else if (this.textAreaDetailsArray.length > 0) {
      this.textAreaDetailsArray.forEach(label1 => {
        for (let i=0; i<this.textarea_array.length; i++) {
          
          if (label1.id == this.textarea_array[i].id && label1.value !== "") {
            
            this.textarea_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            
            if (this.textarea_array[i].fieldval == "") {
              this.textareaValid = true;
            } else {
              this.textarea_array.splice(i,1);
              
              if (this.textarea_array.length == 0) {
                this.textareaValid = false;
              } else {
                this.textareaValid = true;
              }
            }
          } else {
            this.textareaValid = true;
          }
        }
        // console.log("inside textarea_array :: ", this.textarea_array);
      });
    }
    
    if (phonevalid && this.phoneDetailsArray.length == 0) {
      this.phoneValid = true;
    }
    else if (this.phoneDetailsArray.length > 0) {
      
      this.phoneDetailsArray.forEach(label1 => {
        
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
              // this.phone_array.splice(i,1);
              
              // if (this.phone_array.length == 0) {
              //   this.phoneValid = false;
              // } else {
              //   this.phoneValid = true;
              // }
            }
          } else {
            this.phoneValid = true;
          }
        }
        // console.log("inside phone_array :: ", this.phone_array);
      });
    }

    if (ssnvalid && this.ssnDetailsArray.length == 0) {
      this.ssnValid = true;
    }
    else if (this.ssnDetailsArray.length > 0) {
      
      this.ssnDetailsArray.forEach(label1 => {
        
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
              // this.phone_array.splice(i,1);
              
              // if (this.phone_array.length == 0) {
              //   this.phoneValid = false;
              // } else {
              //   this.phoneValid = true;
              // }
            }
          } else {
            this.ssnValid = true;
          }
        }
        // console.log("inside phone_array :: ", this.phone_array);
      });
    }
    
    if (dobvalid && this.dobDetailsArray.length == 0) {
      this.dobValid = true;
    }
    else if (this.dobDetailsArray.length > 0) {
      
      this.dobDetailsArray.forEach(labelval => {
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
      });
    }
    
    if (radiovalid && this.radioDetailsArray.length == 0) {
      this.radioValid = true;
    }
    else if (this.radioDetailsArray.length > 0) {
      
      this.radioDetailsArray.forEach(label1 => {
        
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
        // console.log("inside radio_array :: ", this.radio_array);
      });
    }
    
    if (checkvalid && this.checkboxDetailsArray.length == 0) {
      this.checkboxValid = true;
    } 
    else if (this.checkboxDetailsArray.length > 0) {
      
      this.checkboxDetailsArray.forEach(label1 => {
        
        for (let i=0; i<this.checkbox_array.length; i++) {
          
          if (label1.id == this.checkbox_array[i].id && label1.value !== "") {
            
            this.checkbox_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;
            
            if (this.checkbox_array[i].fieldval == "") {
              this.checkboxValid = true;
            } else {
              this.checkbox_array.splice(i,1);
              
              if (this.checkbox_array.length == 0) {
                this.checkboxValid = false;
              } else {
                this.checkboxValid = true;
              }
            }
          } else {
            this.checkboxValid = true;
          }
        }
        // console.log("inside checkbox_array :: ", this.checkbox_array);
      });
    }
    
    if (selectvalid && this.selectDetailsArray.length == 0) {
      this.selectValid = true;
    } 
    else if (this.selectDetailsArray.length > 0) {
      
      this.selectDetailsArray.forEach(label1 => {
        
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
        // console.log("inside select_array :: ", this.select_array);
      });
    }
    
    // console.log("inside textbox_array :: ", this.textbox_array.length);
    // console.log("inside textarea_array :: ", this.textarea_array.length);
    // console.log("inside phone_array :: ", this.phone_array.length);
    // console.log("inside dob_array :: ", this.dob_array.length);
    // console.log("inside radio_array :: ", this.radio_array.length);
    // console.log("inside checkbox_array :: ", this.checkbox_array.length);
    // console.log("inside select_array :: ", this.select_array.length);
    
    if (this.textbox_array.length == 0 &&
      this.textarea_array.length == 0 &&
      this.phone_array.length == 0 &&
      this.ssn_array.length == 0 &&
      this.dob_array.length == 0 &&
      this.radio_array.length == 0 &&
      this.checkbox_array.length == 0 &&
      this.select_array.length == 0
      ) {
        
        for(let j in this.textboxDetailsArray) {
          let label = this.textboxDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
  
        for(let j in this.phoneDetailsArray) {
          let label = this.phoneDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }

        for(let j in this.ssnDetailsArray) {
          let label = this.ssnDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
  
        for(let j in this.dobDetailsArray) {
          let label = this.dobDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }

        for(let j in this.radioDetailsArray) {
          let label = this.radioDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }
        
        let checkvalue = "";
        this.checkboxDetailsArray.forEach(label => {
          
          checkvalue = checkvalue + '-' + label.value;
          
          if (checkvalue.charAt(0) == '-') {
            checkvalue = checkvalue.substr(1);
          }
          loginParameters = loginParameters + "|" + label.id + "~" + checkvalue;
        });
        
        for(let j in this.selectDetailsArray) {
          let label = this.selectDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }

        for(let j in this.textAreaDetailsArray) {
          let label = this.textAreaDetailsArray[j];
          loginParameters = loginParameters + "|" + label.id + "~" + label.value;
        }

        this.finalparams = loginParameters.substring(1);

        let form = {
          inputParamValues: this.finalparams
        }
        
        this.loginAuthenticationForFileUpload(form, 1);
      }
  }
  
  loginAuthenticationForFileUpload(form: any, id: any) {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("loginAuthenticationForFileUpload");
    
    let searchType: any;
    let scheduleId: any;

    if (id == 1) {
      searchType = "loginAuth";
      scheduleId = "";
    }
    else if (id == 2) {
      searchType = "scheduleId";
      scheduleId = GlobalconstService.scheduleId;
    }
    
    this.appresourceService.loginAuthenticationForFileUpload(form, GlobalconstService.clientCode, 
      APIToken, GlobalconstService.device, GlobalconstService.langCode, GlobalconstService.ccSessionId, 
      GlobalconstService.transId, scheduleId, searchType).subscribe((result:any) => {
      console.log("loginAuthenticationForFileUpload :: ", result);
      console.log("loginAuthenticationForFileUpload :: ", JSON.stringify(result));
      
      let response = result['data'];
      
      if (result.status) {
        this.loadingService.dismiss();
        this.globalserviceService.addKiosklogging("submit button click", "Calling inside loginAuthenticationForFileUpload API", "loginAuthenticationForFileUpload", response, "Doc Scan Login");

        if(response.apptList.length > 0) {
          GlobalconstService.customerId = response.customerId;
          GlobalconstService.scheduleId = response.apptList[0].scheduleId;
          this.router.navigate(['/scandocument']);
        }
        else {
          this.noApptAlert();
        }
      } 
      else {
        this.loadingService.dismiss();
        this.noApptAlert();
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
      this.globalserviceService.addKiosklogging("QR scan button click", "Calling on QR Scan button click", "QR Scan", barcodeData, "Doc Scan login Login");

      console.log("barcodeData :: ", JSON.stringify(barcodeData));

        let scanData = barcodeData.text.split("|");
        GlobalconstService.clientCode = scanData[0];
        GlobalconstService.scheduleId = scanData[1];
      
        this.loginAuthenticationForFileUpload({}, 2);

      }).catch(error => {
        // alert("Scanning failed: " + error);
        this.errorAlert(error);
      },
    );
  }

  backClicked() {
    this.router.navigate(['/apphome']);
  }
  
  cancelClicked() {
    this.router.navigate(['/apphome']);
  }
  
  clearData() {
    this.textboxValid = false;
    this.textboxValidate = false;
    this.phoneValid = false;
    this.dobValid = false;
    this.dobValidate = false;
    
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

  async noApptAlert() {
    const alert = await this.alertController.create({
      header: this.noApptsError.titleLabel,
      subHeader: '',
      message: this.noApptsError.titleDesc,
      cssClass: 'alertcss',
      backdropDismiss: false,
      buttons: [{
        text: "Ok",
        cssClass: 'alertButton',
        handler: (blah) => {
          // this.router.navigate(['/apphome']);
          this.clearData();
        }
      }]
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
}
      