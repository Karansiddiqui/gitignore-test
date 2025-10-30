import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';
// import { NativeAudio } from '@awesome-cordova-plugins/native-audio/ngx';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';
import { scheduled } from 'rxjs';

@Component({
    selector: 'app-surveyforms',
    templateUrl: './surveyforms.page.html',
    styleUrls: ['./surveyforms.page.scss'],
    standalone: false
})
export class SurveyformsPage implements OnInit {

  appVersion: any;

  todaydate: any;
  todaytime: any;
  homeTitle: any;
  callHelpFlag: any;
  clientLogoURL: any;
  tokennum: any;

  surveyFormData = new Array();

  surveyRadioValList = new Array();
  surveyRadioColValList = new Array();
  surveyCheckBoxList = new Array();
  surveySelectList = new Array();
  surveyTwocolCheckBoxList = new Array();
  surveySlider = new Array();
  surRangeArray = new Array();
  surLabelsArray = new Array();
  checkTwocolValueArray = new Array();
  radioTextboxArray = new Array();
  checkTextboxArray = new Array();

  loadFlag:boolean = false;

  textboxval = [];
  radiotextboxval = [];
  checktextboxval = [];
  authradiocol = [];
  authradio = [];
  textareaval = [];
  contphone1 = [];
  contphone2 = [];
  contphone3 = [];
  ssn1 = [];
  ssn2 = [];
  ssn3 = [];
  dob1 = [];
  dob2 = [];
  dob3 = [];

  surveyDetailsArray = new Array();
  surveyTextAreaArray = new Array();
  surveyPhoneArray = new Array();
  surveyDobArray = new Array();
  surveyRadioArray = new Array();
  surveyRadioColArray = new Array();
  surveyCheckArray = new Array();
  surveyCheckTwocolArray = new Array();
  surveySelectArray = new Array();
  surveyCheckColArray = new Array();
  surveyValuesArray = new Array();
  sliderStepArray = new Array();
  multiSliderArray = new Array();

  surveytextboxValid:boolean = false;
  surveytextboxValidate:boolean = false;
  surveytextareaValid:boolean = false;
  surveyphoneValid:boolean = false;
  surveydobValid:boolean = false;
  surveydobValidate:boolean = false;
  surveyradioValid:boolean = false;
  surveyradiocolValid:boolean = false;
  surveycheckboxValid:boolean = false;
  surveyselectValid:boolean = false;
  surveycheckboxtwocolValid:boolean = false;
  surveycheckboxcolValid:boolean = false;

  surveytextbox_array = new Array();
  surveytextarea_array = new Array();
  surveyphone_array = new Array();
  surveydob_array = new Array();
  surveyradio_array = new Array();
  surveyradiocol_array = new Array();
  surveycheckbox_array = new Array();
  surveyselect_array = new Array();
  surveycheckboxcol_array = new Array();
  surveycheckboxtwocol_array = new Array();

  clientNameLogo: any;
  screenId: any;

  surveyPageData: any;

  constructor(
    public httpClient: HttpClient,
    public alertController: AlertController,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private storage: Storage,
    // private nativeAudio: NativeAudio,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
    ) { 
      this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
        let contentKeyArray = kioskAppPagesNew.surveyform[0].contentKey.split('~');
        let contentValueArray = kioskAppPagesNew.surveyform[0].contentValue.split('~');
        let dataText = {};
  
        for(var i in contentKeyArray) {   
          dataText[contentKeyArray[i]] = contentValueArray[i]; 
        }
        this.surveyPageData = dataText;
        console.log("this.surveyPageData :: ", this.surveyPageData);

        this.storage.get('clientcode').then((clientcode) => {
          GlobalconstService.clientCode = clientcode;
        });
      });
     }

    ionViewDidEnter() {
      this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
        if (item.pageName === "Forms - Survey Form") {
            pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
      }); 
    }

  startTime() {
    let intervalVar = setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }.bind(this),500)
  }

  ngOnInit() {
    this.radiotextboxval = [];
  }

 moveFocus(nextElement: { setFocus: () => void; }, value: string | any[], maxlength: any) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }

  ionViewWillEnter() {

    this.appVersion = this.globalserviceService.appVersion();
    this.startTime();

    this.callHelpFlag = GlobalconstService.callHelpFlag;
    this.homeTitle = GlobalconstService.homeTitle;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.tokennum = GlobalconstService.checkoutTokenNumber;

    this.activatedRoute.queryParams.subscribe((res)=>{
      this.screenId = res.screenId;
    });

    this.globalserviceService.getObservable().subscribe((response) => {
      console.log("getObservable response :: ", response);
      this.callHelpFlag = response;
      GlobalconstService.callHelpFlag = response;
    });
    
    this.loadFlag = false;
    let folderId = 0;
    let surveyId = 0;

    this.loadingService.present();
    let APItoken = this.globalserviceService.createCCSessionId("getSurveyReportForms");
    this.appresourceService.getSurveyReportForms(GlobalconstService.clientCode, GlobalconstService.langCode, 
      GlobalconstService.device, APItoken, folderId, surveyId, GlobalconstService.ccSessionId)
    .subscribe((result: any) => {
      console.log("getSurveyReportForms :: ", result);

      let response = result['data'];

      if (result.status) {
        this.loadingService.dismiss();

        for (let i in response.documents) {
          let label = response.documents[i];

          for (let j in label.forms) {
            let label1 = label.forms[j];

            let formval = {
              documentid: label.documentId,
              documentname: label.documentName,
              formid: label1.formId,
              formname: label1.formName,
              fields:label1.fields
            }
            this.surveyFormData.push(formval);
          }
        }

        console.log("this.surveyFormData :: ", this.surveyFormData);

        let radiolist: { text: any; value: any; name: any; formid: any; docid: any; };
        let radiocollist: { text: any; value: any; name: any; formid: any; docid: any; fieldid: any; };
        let checklist: { text: any; value: any; name: any; formid: any; docid: any; fieldid: any; };
        let checkcollist: { text: any; value: any; name: any; formid: any; docid: any; fieldid: any; };
        let selectlist: { text: any; value: any; name: any; formid: any; docid: any; };

        for (let i in this.surveyFormData) {
          let value = this.surveyFormData[i];

          for (let j in value.fields) {
            let label = value.fields[j];

            if (label.displayType == "radiobutton") {

              let radiolabel = label.listLabels.split('~');
              let radioval = label.listValues.split('~');

              for (let j=0; j<radiolabel.length; j++) {
                radiolist = {
                  text: radiolabel[j],
                  value: radioval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid,
                }
                this.surveyRadioValList.push(radiolist);
              }
            }

            if (label.displayType == "radiobutton-multicolumn") {

              let radiolabel = label.listLabels.split('~');
              let radioval = label.listValues.split('~');

              for (let j=0; j<radiolabel.length; j++) {
                radiocollist = {
                  text: radiolabel[j],
                  value: radioval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid,
                  fieldid: label.id
                }
                this.surveyRadioColValList.push(radiocollist);
              }
            }

            if (label.displayType == "checkbox") {

              let checklabel = label.listLabels.split('~');
              let checkval = label.listValues.split('~');

              for (let j=0; j<checklabel.length; j++) {
                checklist = {
                  text:checklabel[j],
                  value:checkval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid,
                  fieldid: label.id
                }
                this.surveyCheckBoxList.push(checklist);
              }
            }

            if (label.displayType == "checkbox-twocolumn") {

              let checklabel = label.listLabels.split('~');
              let checkval = label.listValues.split('~');

              for (let j=0; j<checklabel.length; j++) {
                checkcollist = {
                  text:checklabel[j],
                  value:checkval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid,
                  fieldid: label.id
                }
                this.surveyTwocolCheckBoxList.push(checkcollist);
              }
            }

            if (label.displayType == "dropdownbox") {

              let selectlabel = label.listLabels.split('~');
              let selectval = label.listValues.split('~');

              for (let j=0; j<selectlabel.length; j++) {
                selectlist = {
                  text:selectlabel[j],
                  value:selectval[j],
                  name: label.columnKey,
                  formid: value.formid,
                  docid: value.documentid
                }
                this.surveySelectList.push(selectlist);
              }
            }

            if (label.displayType == "slider-survey") {

              // this.surveySlider.push(label);

              this.surRangeArray = label.listValues.split('~');
              this.surLabelsArray = label.listLabels.split('~');

              this.sliderStepArray = [];
              this.multiSliderArray = [];

              let favtest: { value: any; legend: any; };

              if (label.listLabels.length == 0){

                for (let i=0; i<this.surRangeArray.length; i++) {
                  favtest = {
                    value: this.surRangeArray[i],
                    legend: ""
                  };
                  this.sliderStepArray.push(favtest);
                }
              } else {

                for (let i=0; i<this.surLabelsArray.length; i++) {

                  favtest = {
                    value: this.surRangeArray[i],
                    legend: this.surLabelsArray[i]
                  };

                  this.sliderStepArray.push(favtest);
                }
              }

              let selval = {
                data: label,
                formid: value.formid,
                surRangeArray: this.surRangeArray,
                surLabelsArray: this.sliderStepArray
              }
              this.surveySlider.push(selval);

              for(let i in this.surveySlider) {
                let labelval = this.surveySlider[i].data;

                let slider = {
                  min: this.surRangeArray[0],
                  name: labelval.columnKey,
                  id: labelval.id,
                  stepsArray: this.surveySlider[i].surLabelsArray,
                  formid: this.surveySlider[i].formid,
                  docid: value.documentid
                };

                this.multiSliderArray.push(slider);
              }
            }
          }
        }

        this.multiSliderArray.forEach(item => {
          let slideval = {
            answer: item.min,
            questionId: item.id,
          }
          this.surveyValuesArray.push(slideval);
        })
        console.log("this.multiSliderArray  favtest: ", this.multiSliderArray);
        console.log("this.surveyRadioValList  favtest: ", this.surveyRadioValList);
        console.log("this.this.surveyRadioColValList :: ", this.surveyRadioColValList);
        // console.log("this.this.surveyCheckBoxList :: ", this.surveyCheckBoxList);

        this.loadFlag = true;
      } 
      else {
        this.loadingService.dismiss();
        if (response.message == "Invalid token") {
              this.globalserviceService.tokenErrorAlert();
            }
            else {
              this.globalserviceService.errorAlert(response.message);
            }
      }
    },
    (error) => {
      this.loadingService.dismiss();
      console.log(error);
      if (error.status == 0) {
        this.globalserviceService.errorAlert(GlobalconstService.internetErrorMessage);
      }
      else {
        this.globalserviceService.errorAlert(GlobalconstService.errorMessage);
      }
    })
  }

  surveyBack() {
    this.router.navigate(['/apphome']);
  }

  segmentChanged(event: any, sliderid: any) {
    let val = event.detail.value;

    let favtest = {
      answer:val,
      questionId:sliderid,
    };

    if (this.surveyValuesArray.length > 0) {
      for (let i=0; i<this.surveyValuesArray.length; i++) {
        if (this.surveyValuesArray[i].questionId == sliderid) {
          this.surveyValuesArray.splice(i,1);
        } 
      }
      this.surveyValuesArray.push(favtest);
    } 
    else {
      this.surveyValuesArray.push(favtest);
    }
  }

  surveyDetailsBlur(val: any, fieldid: any) {

    if (val == undefined || val == null) {

      if (this.surveyDetailsArray.length > 0) {
        for (let i=0; i<this.surveyDetailsArray.length; i++) {
          if (this.surveyDetailsArray[i].id == fieldid) {
            this.surveyDetailsArray.splice(i,1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid
      };

      if (this.surveyDetailsArray.length > 0) {
        for (let i=0; i<this.surveyDetailsArray.length; i++) {
          if (this.surveyDetailsArray[i].id == fieldid) {
            this.surveyDetailsArray.splice(i,1);
          } 
        }
        this.surveyDetailsArray.push(favtest);
      } else {
        this.surveyDetailsArray.push(favtest);
      }
    }

    if (this.surveyDetailsArray.length > 0) {
      for (let i=0; i<this.surveyDetailsArray.length; i++) {
        let labelval = this.surveyDetailsArray[i];
        
          if (this.surveyRadioColArray.length > 0) {
            this.surveyRadioColArray.forEach(item => {
              
              if(item.id == labelval.id) {
                this.surveyRadioColArray.find(function(v) {
                  return v.id == labelval.id;
                }).value = labelval.value;

                this.surveyDetailsArray.splice(i,1);
              }
            })
          }

          if (this.surveyCheckArray.length > 0) {
            this.surveyCheckArray.forEach(checkitem => {
              
              if(checkitem.id == labelval.id) {

                this.surveyCheckArray.find(function(v) {
                    if(v.oldvalue.indexOf('%TEXTBOX%') !== -1) { // contains other
                      return v.id == labelval.id;
                    }
                  }).value = labelval.value;

                this.surveyDetailsArray.splice(i,1);
              }
            })
          }
        }
      }
  };

  surveyTextAreaBlur(val: any, fieldid: any) {

    if (val == undefined || val == null) {

      if (this.surveyTextAreaArray.length > 0) {
        for (let i=0; i<this.surveyTextAreaArray.length; i++) {
          if (this.surveyTextAreaArray[i].id == fieldid) {
            this.surveyTextAreaArray.splice(i,1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid
      };

      if (this.surveyTextAreaArray.length > 0) {
        for (let i=0; i<this.surveyTextAreaArray.length; i++) {
          if (this.surveyTextAreaArray[i].id == fieldid) {
            this.surveyTextAreaArray.splice(i,1);
          } 
        }
        this.surveyTextAreaArray.push(favtest);
      } else {
        this.surveyTextAreaArray.push(favtest);
      }
    }
  };

  surveyContactPhoneBlur(phone1: string, phone2: string, phone3: string, fieldid: any) {

    if (phone1 == undefined || phone1 == null ||
      phone2 == undefined || phone2 == null ||
      phone3 == undefined || phone3 == null) {

      if (this.surveyPhoneArray.length > 0) {
        for (let i=0; i<this.surveyPhoneArray.length; i++) {
          if (this.surveyPhoneArray[i].id == fieldid) {
            this.surveyPhoneArray.splice(i,1);
          }
        }
      }
    } 
    else {
      let phonetest: { value: any; id: any; };

      if (phone1 == "" || phone2 == "" || phone3 == "") {
        phonetest = {
          value: "",
          id: fieldid
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid
        };
      }

      if (this.surveyPhoneArray.length > 0) {
        for (let i=0; i<this.surveyPhoneArray.length; i++) {
          if (this.surveyPhoneArray[i].id == fieldid) {
            this.surveyPhoneArray.splice(i,1);
          }
        }
        this.surveyPhoneArray.push(phonetest);
      } else {
        this.surveyPhoneArray.push(phonetest);
      }
    }

    console.log("this.surveyPhoneArray :: ", this.surveyPhoneArray);
  };

  surveyDobBlur(dob1: string, dob2: string, dob3: string, fieldid: any) {

    if (dob1 == undefined || dob1 == null ||
      dob2 == undefined || dob2 == null ||
      dob3 == undefined || dob3 == null) {

      if (this.surveyDobArray.length > 0) {
        for (let i=0; i<this.surveyDobArray.length; i++) {
          if (this.surveyDobArray[i].id == fieldid) {
            this.surveyDobArray.splice(i,1);
          }
        }
      }
    } 
    else {
      let phonetest: { value: string; id: any; };

      if (dob1 == "" || dob2 == "" || dob3 == "") {
        phonetest = {
          value: "",
          id: fieldid
        };
      } else {
        phonetest = {
          value: dob1 + '/' + dob2 + '/' + dob3,
          id: fieldid
        };
      }

      if (this.surveyDobArray.length > 0) {
        for (let i=0; i<this.surveyDobArray.length; i++) {
          if (this.surveyDobArray[i].id == fieldid) {
            this.surveyDobArray.splice(i,1);
          }
        }
        this.surveyDobArray.push(phonetest);
      } else {
        this.surveyDobArray.push(phonetest);
      }
    }
  };

  surveyRadioButtonChanged(event: any, fieldid: any, value: any) {
    console.log("surveyRadioButtonChanged :: ", event);
    console.log("surveyRadioButtonChanged value :: ", value);

    let val = event.detail.value;

    let radiotest = {
      value:value,
      id:fieldid
    };

    if (this.surveyRadioArray.length > 0) {
      for (let i=0; i<this.surveyRadioArray.length; i++) {
        if (this.surveyRadioArray[i].id == fieldid) {
          this.surveyRadioArray.splice(i,1);
        }
      }
      this.surveyRadioArray.push(radiotest);
    } else {
      this.surveyRadioArray.push(radiotest);
    }
    console.log("radioButtonChanged surveyRadioArray :: ", this.surveyRadioArray);
  };

  surveyRadioColButtonChanged(event: any, fieldid: any, value: any, text: any) {
    let val: any;

    let string = value;
    let substring = " %TEXTBOX%";

    if(string.indexOf(substring) !== -1) { // Contains %TEXTBOX%

      let splitArray = string.split(' %TEXTBOX%');
      val = splitArray[0];

      let boolval = false;
      let selval = {
        id: fieldid,
        flag: true,
        val: val,
        oldvalue: text
      }
      if (this.radioTextboxArray.length > 0) {
        for (let i=0; i<this.radioTextboxArray.length; i++) {
          if (this.radioTextboxArray[i].id == fieldid) {
            this.radioTextboxArray.splice(i,1);
          }
        }
      }
      this.radioTextboxArray.push(selval);

      let radiotest = {
        value: val,
        id:fieldid
      };
      let boolval2 = false;
      if (this.surveyRadioColArray.length > 0) {
        for (let i=0; i<this.surveyRadioColArray.length; i++) {
          if (this.surveyRadioColArray[i].id == fieldid) {
            if(this.surveyRadioColArray[i].value.indexOf(' : ') !== -1) { // contains other
              boolval2 = true;
            }
            else {
              this.surveyRadioColArray.splice(i,1);
              boolval2 = false;
            }
          }
        }
        if (boolval2 == false) {
          this.surveyRadioColArray.push(radiotest);
        }
      } else {
        this.surveyRadioColArray.push(radiotest);
      }
    }
    else {
      
      let radioselval: any;
      Object.keys(this.surveyRadioColValList).forEach(key => {

        if (this.surveyRadioColValList[key].fieldid == fieldid) {
          radioselval = this.surveyRadioColValList[key].text;

          if (this.radioTextboxArray.length > 0) {
            for (let i=0; i<this.radioTextboxArray.length; i++) {
              if (this.radioTextboxArray[i].id == fieldid) {

                    // console.log("radioselval :: ", radioselval);
                    // console.log("this.radioTextboxArray :: ", this.radioTextboxArray[i].oldvalue);

                    if (this.radioTextboxArray[i].oldvalue === radioselval) {
                      this.radiotextboxval[key] = [];
                    }
                  }
                }
              }
            }
          })


      let radiotest = {
        value:value,
        id:fieldid
      };

      if (this.surveyRadioColArray.length > 0) {
        for (let i=0; i<this.surveyRadioColArray.length; i++) {
          if (this.surveyRadioColArray[i].id == fieldid) {
            this.surveyRadioColArray.splice(i,1);
          }
        }
        this.surveyRadioColArray.push(radiotest);
      } else {
        this.surveyRadioColArray.push(radiotest);
      }

      if (this.radioTextboxArray.length > 0) {
        for (let i=0; i<this.radioTextboxArray.length; i++) {
          if (this.radioTextboxArray[i].id == fieldid) {
            this.radioTextboxArray.splice(i,1);
          }
        }
      }

      if (this.surveyDetailsArray.length > 0) {
        for (let i=0; i<this.surveyDetailsArray.length; i++) {
          if (this.surveyDetailsArray[i].id == fieldid) {
            this.surveyDetailsArray.splice(i,1);
          }
        }
      }
    }

    console.log("radioButtonChanged this.radioTextboxArray ::", this.radioTextboxArray);
    console.log("radioButtonChanged this.surveyRadioColArray ::", this.surveyRadioColArray);
    console.log("radioButtonChanged this.surveyDetailsArray ::", this.surveyDetailsArray);
  };

  surveyCheckboxChanged(event: any, fieldid: any, value: any) {
    let bool = event.detail.checked;
    let val: any;
    let string = value;
    let substring = " %TEXTBOX%";

    if(string.indexOf(substring) !== -1) { // Contains %TEXTBOX%

      if (bool) {
        let splitArray = string.split(' %TEXTBOX%');
        val = splitArray[0];

        let selval = {
          id: fieldid,
          flag: true,
          val: val,
          oldvalue: value
        }
        if (this.checkTextboxArray.length > 0) {
          for (let i=0; i<this.checkTextboxArray.length; i++) {
            if (this.checkTextboxArray[i].id == fieldid) {
              this.checkTextboxArray.splice(i,1);
            }
          }
        }
        this.checkTextboxArray.push(selval);

        let radiotest = {
          boolval:bool,
          value:val,
          id:fieldid,
          oldvalue: value
        };

        if (this.surveyCheckArray.length > 0) {
          for (let i=0; i<this.surveyCheckArray.length; i++) {
            if (this.surveyCheckArray[i].id == fieldid && this.surveyCheckArray[i].oldvalue == value) {
              this.surveyCheckArray.splice(i,1);
            }
          }
          this.surveyCheckArray.push(radiotest);
        } else {
          this.surveyCheckArray.push(radiotest);
        }
      }
      else {
        let radioselval: any;
        Object.keys(this.surveyCheckBoxList).forEach(key => {

          if (this.surveyCheckBoxList[key].fieldid == fieldid) {
            radioselval = this.surveyCheckBoxList[key].value;

            if (this.checkTextboxArray.length > 0) {
              for (let i=0; i<this.checkTextboxArray.length; i++) {
                if (this.checkTextboxArray[i].id == fieldid) {

                      // console.log("radioselval :: ", radioselval);
                      // console.log("this.checkTextboxArray :: ", this.checkTextboxArray[i].oldvalue);

                      if (this.checkTextboxArray[i].oldvalue === radioselval) {
                        this.checktextboxval[key] = [];
                      }
                    }
                  }
                }
              }
            })

        if (this.checkTextboxArray.length > 0) {
          for (let i=0; i<this.checkTextboxArray.length; i++) {
            if (this.checkTextboxArray[i].id == fieldid) {
              this.checkTextboxArray.splice(i,1);
            }
          }
        }
        if (this.surveyCheckArray.length > 0) {
          for (let i=0; i<this.surveyCheckArray.length; i++) {
            if (this.surveyCheckArray[i].id == fieldid && this.surveyCheckArray[i].oldvalue == value) {
              this.surveyCheckArray.splice(i,1);
            }
          }
        } 
      }
    }
    else {

      let checktest = {
        boolval:bool,
        value:value,
        id:fieldid,
        oldvalue: value
      };

      console.log("checktest :: ", checktest);

      let boolval = false;
      if (this.surveyCheckArray.length > 0) {
        for (let i=0; i<this.surveyCheckArray.length; i++) {
          if (this.surveyCheckArray[i].id == fieldid) { 
            if (this.surveyCheckArray[i].value == value && (bool == false || bool == undefined)) {
              this.surveyCheckArray.splice(i,1);
              boolval = true;
            } 
            else if (this.surveyCheckArray[i].value == "") {
              this.surveyCheckArray.splice(i,1);
              boolval = false;
            }
          }
        }
        if (boolval == false) {
          this.surveyCheckArray.push(checktest);
        }
      } else {
        this.surveyCheckArray.push(checktest);
      }

      // if (this.checkTextboxArray.length > 0) {
      //  for (let i=0; i<this.checkTextboxArray.length; i++) {
      //    if (this.checkTextboxArray[i].id == fieldid) {
      //      this.checkTextboxArray.splice(i,1);
      //    }
      //  }
      // }

      // if (this.surveyDetailsArray.length > 0) {
      //  for (let i=0; i<this.surveyDetailsArray.length; i++) {
      //    if (this.surveyDetailsArray[i].id == fieldid) {
      //      this.surveyDetailsArray.splice(i,1);
      //    }
      //  }
      // }
    }
    console.log("checkboxChanged surveyCheckArray :: ", this.surveyCheckArray);
    console.log("checkboxChanged checkTextboxArray :: ", this.checkTextboxArray);
    console.log("checkboxChanged surveyDetailsArray :: ", this.surveyDetailsArray);
  };

  surveyCheckTwoColChanged(event: any, fieldid: any) {
    let bool = event.detail.checked;
    let val = event.detail.value;

    let checktest = {
      boolval:bool,
      value:val,
      id:fieldid
    };

    let boolval = false;
    if (this.surveyCheckTwocolArray.length > 0) {
      for (let i=0; i<this.surveyCheckTwocolArray.length; i++) {
        if (this.surveyCheckTwocolArray[i].id == fieldid) { 

          if (this.surveyCheckTwocolArray[i].value == val && (bool == false || bool == undefined)) {
            this.surveyCheckTwocolArray.splice(i,1);
            boolval = true;
          } 
          else if (this.surveyCheckTwocolArray[i].value == "") {
            this.surveyCheckTwocolArray.splice(i,1);
            boolval = false;
          }
        }
      }
      if (boolval == false) {
        this.surveyCheckTwocolArray.push(checktest);
      }
    } else {
      this.surveyCheckTwocolArray.push(checktest);
    }
    console.log("checkTwoColChanged surveyCheckTwocolArray :: ", this.surveyCheckTwocolArray);
  };

  surveySelectChanged(event: any, fieldid: any) {
    let val = event.detail.value;

    let seltest = {
      value:val,
      id:fieldid
    };

    if (this.surveySelectArray.length > 0) {
      for (let i=0; i<this.surveySelectArray.length; i++) {
        if (this.surveySelectArray[i].id == fieldid) {
          this.surveySelectArray.splice(i,1);
        }
      }
      this.surveySelectArray.push(seltest);
    } else {
      this.surveySelectArray.push(seltest);
    }
    console.log("selectChanged surveySelectArray :: ", this.surveySelectArray);
  };

  surveySubmitClicked() {
    let finalparams = "";

    let textboxValid = false;
    let textareaValid = false;
    let phoneValid = false;
    let dobValid = false;
    let radioValid = false;
    let radiocolValid = false;
    let selectValid = false;
    let checkValid = false;
    let checkcolValid = false;
    let checktwocolValid = false;

    this.surveytextboxValid = false;
    this.surveytextboxValidate = false;
    this.surveytextareaValid = false;
    this.surveyphoneValid = false;
    this.surveydobValid = false;
    this.surveydobValidate = false;
    this.surveyradioValid = false;
    this.surveycheckboxValid = false;
    this.surveyselectValid = false;
    this.surveycheckboxtwocolValid = false;
    this.surveycheckboxcolValid = false;
    this.surveyradiocolValid = false;

    this.surveytextbox_array = [];
    this.surveytextarea_array = [];
    this.surveyphone_array = [];
    this.surveydob_array = [];
    this.surveyradio_array = [];
    this.surveyradiocol_array = [];
    this.surveycheckbox_array = [];
    this.surveyselect_array = [];
    this.surveycheckboxcol_array = [];
    this.surveycheckboxtwocol_array = [];


    let selval: {};
    for (let i in this.surveyFormData) {
      let item = this.surveyFormData[i];

      for (let i in item.fields) {
        let label = item.fields[i];

        if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.validateRequired == "Y") {
          textboxValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id: label.id,
            fieldval:""
          }
          this.surveytextbox_array.push(selval);
        }

        if ((label.displayType == "textbox-3-3-4" || label.displayType == "textbox-3-2-4") && label.validateRequired == "Y") {
          phoneValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id:label.id,
            fieldval:""
          }
          this.surveyphone_array.push(selval);
        }

        if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y") {
          dobValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRules,
            id:label.id,
            fieldval:""
          }
          this.surveydob_array.push(selval);
        }

        if (label.displayType == "textarea" && label.required == "Y") {
          textareaValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id:label.id,
            fieldval:""
          }
          this.surveytextarea_array.push(selval);
        }

        if (label.displayType == "radiobutton" && label.required == "Y") {
          radioValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id:label.id,
            fieldval:""
          }
          this.surveyradio_array.push(selval);
        }

        if (label.displayType == "radiobutton-multicolumn" && label.required == "Y") {
          radiocolValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id:label.id,
            fieldval:""
          }
          this.surveyradiocol_array.push(selval);
        }

        if (label.displayType == "checkbox" && label.required == "Y") {
          checkValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id:label.id,
            fieldval:""
          }
          this.surveycheckbox_array.push(selval);
        }

        if (label.displayType == "dropdownbox" && label.required == "Y") {
          selectValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id:label.id,
            fieldval:""
          }
          this.surveyselect_array.push(selval);
        }

        if (label.displayType == "checkbox-onecolumn" && label.required == "Y") {
          checkcolValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            id:label.id,
            fieldval:""
          }
          this.surveycheckboxcol_array.push(selval);
        }

        if (label.displayType == "checkbox-twocolumn" && label.required == "Y") {
          checktwocolValid = true;

          selval = {
            errmsg:label.emptyErrorMessage,
            invaliderrmsg:label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id:label.id,
            fieldval:""
          }
          this.surveycheckboxtwocol_array.push(selval);
        }
      };
    };

    console.log("surveytextbox_array :: ", this.surveytextbox_array);
    console.log("surveytextarea_array :: ", this.surveytextarea_array);
    console.log("surveyphone_array :: ", this.surveyphone_array);
    console.log("surveydob_array :: ", this.surveydob_array);
    console.log("surveyradio_array :: ", this.surveyradio_array);
    console.log("surveyradiocol_array :: ", this.surveyradiocol_array);
    console.log("surveyselect_array :: ", this.surveyselect_array);
    console.log("surveycheckbox_array :: ", this.surveycheckbox_array);
    console.log("surveycheckboxcol_array :: ", this.surveycheckboxcol_array);
    console.log("surveyCheckColArray :: ", this.surveyCheckColArray);
    console.log("surveycheckboxtwocol_array :: ", this.surveycheckboxtwocol_array);

    if (this.surveyDetailsArray.length > 0) {

      for (let w in this.surveyDetailsArray) {
        let labelval = this.surveyDetailsArray[w];

        for (let i=0; i<this.surveytextbox_array.length; i++) {
          
            if (this.surveytextbox_array[i].id == labelval.id) {
              this.surveytextbox_array.find(function(v) {
                return v.id == labelval.id;
              }).fieldval = labelval.value;

              if (!this.surveytextbox_array[i].fieldval && this.surveytextbox_array[i].required == "N") {
                this.surveytextbox_array.splice(i,1);
              }
              else if (this.surveytextbox_array[i].fieldval) {
                let regexResult = this.globalserviceService.regexValidation(this.surveytextbox_array[i].validationrules, labelval.value);
                if(regexResult) {
                  this.surveytextbox_array.splice(i,1);
                }
              }
          } else {
            this.surveytextbox_array.splice(i,1);
          }
        }
      };
    }
    else {
      this.surveytextbox_array = [];
    }

    if (textareaValid && this.surveyTextAreaArray.length == 0) {
      this.surveytextareaValid = true;
    } 
    else if (this.surveyTextAreaArray.length > 0) {

      for (let w in this.surveyTextAreaArray) {
        let label1 = this.surveyTextAreaArray[w];

        for (let i=0; i<this.surveytextarea_array.length; i++) {

          if (label1.id == this.surveytextarea_array[i].id && label1.value !== "") {
            
            this.surveytextarea_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.surveytextarea_array[i].fieldval == "") {
              this.surveytextareaValid = true;
            } else {
              this.surveytextarea_array.splice(i,1);

              if (this.surveytextarea_array.length == 0) {
                this.surveytextareaValid = false;
              } else {
                this.surveytextareaValid = true;
              }
            }
          } else {
            this.surveytextareaValid = true;
          }
        }
      };
    }

    if (phoneValid && this.surveyPhoneArray.length == 0) {
      this.surveyphoneValid = true;
    }
    else if (this.surveyPhoneArray.length > 0) {
      for ( let w in this.surveyPhoneArray) {
        let label1 = this.surveyPhoneArray[w];

        for (let i=0; i<this.surveyphone_array.length; i++) {

          if (label1.id == this.surveyphone_array[i].id && label1.value !== "") {
            
            this.surveyphone_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.surveyphone_array[i].fieldval == "") {
              this.surveyphoneValid = true;
            } 
            else {

              if (this.surveyphone_array[i].fieldval) {
                let regexResult = this.globalserviceService.regexValidation(this.surveyphone_array[i].validationrules, label1.value);

                if(regexResult) {
                  this.surveyphone_array.splice(i,1);

                  if (this.surveyphone_array.length == 0) {
                    this.surveyphoneValid = false;
                  } else {
                    this.surveyphoneValid = true;
                  }
                }
                else {
                  this.surveyphoneValid = true;
                }
              }

              // this.surveyphone_array.splice(i,1);

              // if (this.surveyphone_array.length == 0) {
              //   this.surveyphoneValid = false;
              // } else {
              //   this.surveyphoneValid = true;
              // }
            }
          } else {
            this.surveyphoneValid = true;
          }
        }
      };
    }

    if (dobValid && this.surveyDobArray.length == 0) {
      this.surveydobValid = true;
    }
    else if (this.surveyDobArray.length > 0) {

      for ( let w in this.surveyDobArray) {
        let labelval = this.surveyDobArray[w];

        for (let i=0; i<this.surveydob_array.length; i++) {

          if (this.surveydob_array[i].validateRequired == "Y") {

            if (this.surveydob_array[i].id == labelval.id) {
              this.surveydob_array.find(function(v) {
                return v.id == labelval.id;
              }).fieldval = labelval.value;

              if (this.surveydob_array[i].fieldval == "") {
                this.surveydobValid = true;
              } else {
                this.surveydobValid = true;
                var validflag = false;

                validflag = this.globalserviceService.dateValidations(this.surveydob_array[i].validationrules, this.surveydob_array[i].fieldval);
                console.log("survey date validflag :: ", validflag);

                if (validflag) {
                  this.surveydob_array.splice(i,1);
                }
                // if (validflag == false) {
                //   this.surveydobValidate = true;
                //   this.surveydobValid = false;
                // } 
                // else {
                //   this.surveydobValidate = false;
                //   this.surveydob_array.splice(i,1);

                //   if (this.surveydob_array.length == 0) {
                //     this.surveydobValid = false;
                //   } else {
                //     this.surveydobValid = true;
                //   }
                // }
              }
            }
          } else {
            this.surveydobValid = true;
            this.surveydobValidate = false;
            this.surveydob_array.splice(i,1);
          }
        }
      };
    }

    if (radioValid && this.surveyRadioArray.length == 0) {
      this.surveyradioValid = true;
    }
    else if (this.surveyRadioArray.length > 0) {

      for (let w in this.surveyRadioArray) {
        let label1 = this.surveyRadioArray[w];

        for (let i=0; i<this.surveyradio_array.length; i++) {

          if (label1.id == this.surveyradio_array[i].id && label1.value !== "") {
            
            this.surveyradio_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.surveyradio_array[i].fieldval == "") {
              this.surveyradioValid = true;
            } else {
              this.surveyradio_array.splice(i,1);

              if (this.surveyradio_array.length == 0) {
                this.surveyradioValid = false;
              } else {
                this.surveyradioValid = true;
              }
            }
          } else {
            this.surveyradioValid = true;
          }
        }
      };
    }

    if (radiocolValid && this.surveyRadioColArray.length == 0) {
      this.surveyradiocolValid = true;
    }
    else if (this.surveyRadioColArray.length > 0) {

      for (let w in this.surveyRadioColArray) {
        let label1 = this.surveyRadioColArray[w];

        for (let i=0; i<this.surveyradiocol_array.length; i++) {

          if (label1.id == this.surveyradiocol_array[i].id && label1.value !== "") {
            
            this.surveyradiocol_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.surveyradiocol_array[i].fieldval == "") {
              this.surveyradiocolValid = true;
            } else {
              this.surveyradiocol_array.splice(i,1);

              if (this.surveyradiocol_array.length == 0) {
                this.surveyradiocolValid = false;
              } else {
                this.surveyradiocolValid = true;
              }
            }
          } else {
            this.surveyradiocolValid = true;
          }
        }
      };
    }

    if (checkValid && this.surveyCheckArray.length == 0) {
      this.surveycheckboxValid = true;
    } 
    else if (this.surveyCheckArray.length > 0) {

      for (let w in this.surveyCheckArray) {
        let label1 = this.surveyCheckArray[w];

        for (let i=0; i<this.surveycheckbox_array.length; i++) {

          if (label1.id == this.surveycheckbox_array[i].id && label1.value !== "") {
            
            this.surveycheckbox_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.surveycheckbox_array[i].fieldval == "") {
              this.surveycheckboxValid = true;
            } else {
              this.surveycheckbox_array.splice(i,1);

              if (this.surveycheckbox_array.length == 0) {
                this.surveycheckboxValid = false;
              } else {
                this.surveycheckboxValid = true;
              }
            }
          } else {
            this.surveycheckboxValid = true;
          }
        }
      };
    }

    if (selectValid && this.surveySelectArray.length == 0) {
      this.surveyselectValid = true;
    } 
    else if (this.surveySelectArray.length > 0) {

      for (let w in this.surveySelectArray) {
        let label1 = this.surveySelectArray[w];

        console.log("label1 :: ", label1);

        for (let i=0; i<this.surveyselect_array.length; i++) {

          if (label1.id == this.surveyselect_array[i].id && label1.value !== "") {
            
            this.surveyselect_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.surveyselect_array[i].fieldval == "") {
              this.surveyselectValid = true;
            } else {
              this.surveyselect_array.splice(i,1);

              if (this.surveyselect_array.length == 0) {
                this.surveyselectValid = false;
              } else {
                this.surveyselectValid = true;
              }
            }
          } else {
            this.surveyselectValid = true;
          }
        }
      };
    }

    if (checkcolValid && this.surveyCheckColArray.length == 0) {
      this.surveycheckboxcolValid = true;
    } 
    else if (this.surveyCheckColArray.length > 0) {

      if (this.surveyCheckColArray[0].boolval == true) {
        this.surveycheckboxcolValid = false;
        this.surveycheckboxcol_array.splice(0,1);
      } 
      else {
        this.surveycheckboxcolValid = true;
      }
    }

    if (checktwocolValid && this.surveyCheckTwocolArray.length == 0) {
      this.surveycheckboxtwocolValid = true;
    } 
    else if (this.surveyCheckTwocolArray.length > 0) {

      for (let w in this.surveyCheckTwocolArray) {
        let label1 = this.surveyCheckTwocolArray[w];

        for (let i=0; i<this.surveycheckboxtwocol_array.length; i++) {

          if (label1.id == this.surveycheckboxtwocol_array[i].id && label1.value !== "") {
            
            this.surveycheckboxtwocol_array.find(function(v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.surveycheckboxtwocol_array[i].fieldval == "") {
              this.surveycheckboxtwocolValid = true;
            } else {
              this.surveycheckboxtwocol_array.splice(i,1);

              if (this.surveycheckboxtwocol_array.length == 0) {
                this.surveycheckboxtwocolValid = false;
              } else {
                this.surveycheckboxtwocolValid = true;
              }
            }
          } else {
            this.surveycheckboxtwocolValid = true;
          }
        }
      };
    }

    // console.log("inside surveytextbox_array :: ", this.surveytextbox_array.length);
    // console.log("inside surveytextarea_array :: ", this.surveytextarea_array.length);
    // console.log("inside surveyphone_array :: ", this.surveyphone_array.length);
    // console.log("inside surveydob_array :: ", this.surveydob_array.length);
    // console.log("inside surveyradio_array :: ", this.surveyradio_array.length);
    // console.log("inside surveyradiocol_array :: ", this.surveyradiocol_array.length);
    // console.log("inside surveycheckbox_array :: ", this.surveycheckbox_array.length);
    // console.log("inside surveyselect_array :: ", this.surveyselect_array.length);
    // console.log("inside surveycheckboxcol_array :: ", this.surveycheckboxcol_array.length);
    // console.log("inside surveycheckboxtwocol_array :: ", this.surveycheckboxtwocol_array.length);

    // console.log("surveyDetailsArray :: ", this.surveyDetailsArray);
    // console.log("surveyPhoneArray :: ", this.surveyPhoneArray);
    // console.log("surveyRadioArray :: ", this.surveyRadioArray);
    // console.log("surveyRadioColArray :: ", this.surveyRadioColArray);
    // console.log("surveyradio_array :: ", this.surveyradio_array);
    // console.log("surveyradiocol_array :: ", this.surveyradiocol_array);
    // console.log("surveyCheckArray :: ", this.surveyCheckArray);
    // console.log("surveySelectArray :: ", this.surveySelectArray);
    // console.log("surveyTextAreaArray :: ", this.surveyTextAreaArray);
    // console.log("surveyCheckColArray :: ", this.surveyCheckColArray);
    // console.log("surveyDobArray :: ", this.surveyDobArray);
    // console.log("surveyCheckTwocolArray :: ", this.surveyCheckTwocolArray);
    // console.log("surveyValuesArray :: ", this.surveyValuesArray);

    if (this.surveytextbox_array.length == 0 &&
      this.surveytextarea_array.length == 0 &&
      this.surveyphone_array.length == 0 &&
      this.surveydob_array.length == 0 &&
      this.surveyradio_array.length == 0 &&
      this.surveyradiocol_array.length == 0 &&
      this.surveycheckbox_array.length == 0 &&
      this.surveyselect_array.length == 0 &&
      this.surveycheckboxcol_array.length == 0 &&
      this.surveycheckboxtwocol_array.length == 0) {

      for(let j in this.surveyDetailsArray) {
        let label = this.surveyDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.surveyPhoneArray) {
        let label = this.surveyPhoneArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.surveyRadioArray) {
        let label = this.surveyRadioArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

       for(let j in this.surveyRadioColArray) {
        let label = this.surveyRadioColArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.surveyTextAreaArray) {
        let label = this.surveyTextAreaArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.surveySelectArray) {
        let label = this.surveySelectArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.surveyCheckColArray) {
        let label = this.surveyCheckColArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for(let j in this.surveyDobArray) {
        let label = this.surveyDobArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      let checkvalue: any;
      let checkid: any;
      checkvalue = "";
      checkid = "";
      for (let i in this.surveyCheckArray) {
        let label = this.surveyCheckArray[i];

        checkvalue = checkvalue + '~' + label.value;
        checkid = label.id;
        if (checkvalue.charAt(0) == '~') {
          checkvalue = checkvalue.substr(1);
        }
        finalparams = finalparams + "|" + checkid + "~" + checkvalue;
      };
      
// ****************************************************************************
      let checktwocolvalue: any;
      let checktwocolid: any;
      checktwocolvalue = "";
      checktwocolid = "";
      let duplicateArray = new Array();
      let finalTwoColArray = new Array();
      duplicateArray = this.surveyCheckTwocolArray.filter((obj, pos, arr) => {
        return arr
        .map(mapObj => mapObj.id)
        .indexOf(obj.id) == pos;
      });

      duplicateArray.forEach(item => {
        var targetID = [item.id];

        let result = this.surveyCheckTwocolArray.filter(e => {
          return targetID.includes(e.id);
        }).map(person => ({
          id: person.id,
          value: person.value
        }));
        finalTwoColArray.push(result);
      });

      finalTwoColArray.forEach(item => {
        checktwocolvalue = "";
        checktwocolid = "";

        for (let j=0; j<item.length; j++) {
          let label = item[j];

          checktwocolvalue = checktwocolvalue + '~' + label.value;
          checktwocolid = label.id;

          if (checktwocolvalue.charAt(0) == '~') {
            checktwocolvalue = checktwocolvalue.substr(1);
          }
        }
        finalparams = finalparams + "|" + checktwocolid + "~" + checktwocolvalue;
      });


      let countval = 0;
      for (let i in this.surveyValuesArray) {
        let labelval = this.surveyValuesArray[i];
        if (labelval.answer == 1) {
          countval = countval + 1;
        }
      };

      if (this.surveyValuesArray.length && countval == this.surveyValuesArray.length) {
        finalparams = finalparams.substring(1);
        console.log("if finalparams :: ", finalparams);

        this.segmentAlert(finalparams);
      } 
      else {
        for (let i in this.surveyValuesArray) {
          let label = this.surveyValuesArray[i];

          finalparams = finalparams + "|" + label.questionId + "~" + label.answer;
        };

        finalparams = finalparams.substring(1);
        console.log("else survey form finalparams 1:: ", finalparams);

        this.surveySubmitCode(finalparams);
      }
    }
  };

  async segmentAlert(finalparams: any) {
    const alert = await this.alertController.create({
      message: 'Are you sure you want to leave your answer -' + this.sliderStepArray[0].legend + ' for all your survey questions?',
      cssClass: 'alertcss',
      buttons: [
      {
        text: 'Cancel',
        role: 'cancel',
        cssClass: 'alertButton',
        handler: () => {
          console.log('Cancel clicked');
        }
      },
      {
        text: 'Ok',
        cssClass: 'alertButton',
        handler: () => {
          for (let i in this.surveyValuesArray) {
            let label = this.surveyValuesArray[i];
            finalparams[label.questionId] = label.answer;
          };
          console.log("survey form finalparams:: ", finalparams);

          this.surveySubmitCode(finalparams);
        }
      }
      ]
    });

    await alert.present();
  }

  surveySubmitCode(inputdata: any) {
    this.loadingService.present();
    let customerId: any;
    let scheduleId: any;

    if (this.screenId == 1) {
      // From Survey Login
      scheduleId = GlobalconstService.scheduleId;
      customerId = GlobalconstService.customerId;
    }
    else {
      // From Home Page
      scheduleId = "";
      customerId = "";
    }
    let form = {
      clientCode: GlobalconstService.clientCode,
      scheduleId: scheduleId,
      customerId: customerId,
      inputParamValues: inputdata,
      device: GlobalconstService.device,
      langCode: GlobalconstService.langCode,
      transId: GlobalconstService.transId,
    }
    
    let APItoken = this.globalserviceService.createCCSessionId("updateCustomerSurveyReport");

    this.appresourceService.updateCustomerSurveyReport(form, APItoken, GlobalconstService.clientCode, 
      GlobalconstService.device, GlobalconstService.langCode, GlobalconstService.transId, GlobalconstService.ccSessionId)
    .subscribe((response: any) => {
      console.log("updateCustomerSurveyReport :: ", response);

      if (response.status) {
        this.loadingService.dismiss();

        this.storage.get('kioskMobilePageStates').then((pageValue) => {
            let pageId = 0;
            pageValue.forEach((item: any) => {
                if (item.pageName === "Forms - Survey Form Submission") {
                    pageId = item.id;
                }
            });
            this.globalserviceService.updateTransaction(pageId);
        }); 

        this.alertPopup(response.errorMessage);

          // setTimeout(() => {
          //  this.alertController.dismiss();
          //  this.router.navigate(['/apphome']);
          // }, 30000);

        } else {
        this.loadingService.dismiss();
        this.globalserviceService.errorAlert(response.errorMessage);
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
  };

  surveyCancelClicked() {
    this.router.navigate(['/apphome']);
  }

  stopCallHelpClicked() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("stopCallHelp");
    this.appresourceService.stopCallHelp(GlobalconstService.clientCode, GlobalconstService.locationId, 
      GlobalconstService.device, GlobalconstService.userName, GlobalconstService.langCode, APIToken, 
      GlobalconstService.transId, GlobalconstService.ccSessionId)
      .subscribe((result: any) => {
      console.log("stopCallHelp :: ", result);

      let response = result['data'];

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

        GlobalconstService.canBeep = 'Y';
      } else {
        this.loadingService.dismiss();
        if (response.message == "Invalid token") {
              this.globalserviceService.tokenErrorAlert();
            }
            else {
              this.globalserviceService.errorAlert(response.message);
            }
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
  };

  async alertPopup(message: any) {
    const alert = await this.alertController.create({
      header: 'Alert',
      subHeader: '',
      message: message,
      cssClass: 'alertcss',
      buttons: [
      {
        text: 'Ok',
        cssClass: 'alertButton',
        handler: (blah) => {
          this.router.navigate(['/apphome']);
        }
      },
      ]
    });

    await alert.present();
  }

}
