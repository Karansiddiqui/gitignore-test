import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';
import SignaturePad from 'signature_pad';

import { GlobalserviceService } from '../../common/globalservice.service';
import { GlobalconstService } from '../../common/globalconst.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

@Component({
  selector: 'app-intakeforms',
  templateUrl: './intakeforms.page.html',
  styleUrls: ['./intakeforms.page.scss'],
  standalone: false
})
export class IntakeformsPage implements AfterViewInit {

  appVersion: any;
  signaturePad!: SignaturePad;
  signatureImg: string;
  // signaturePadOptions: any = {
  //   'minWidth': 1,
  //   'canvasWidth': 340,
  //   'canvasHeight': 160
  // };
  signaturePadOptions: any = {      // <-- CHANGED
    backgroundColor: '#ffffff',
    penColor: '#000000',
  };

  signatureImgFlag: boolean = false;
  signatureClearFlag: boolean = false;

  Object = Object;
  updateApptPrepopulateData: any;

  homeTitle: any;
  clientLogoURL: any;
  customerId: any;

  intakeDocumentsList = new Array();
  intakeFormData = new Array();
  intakeDocuments = new Array();

  intakeRadioValList = new Array();
  intakeRadioColValList = new Array();
  intakeCheckBoxList = new Array();
  intakeCheckBoxColList = new Array();
  intakeSelectList = new Array();
  intakeTwocolCheckBoxList = new Array();
  intakeSlider = new Array();
  surRangeArray = new Array();
  surLabelsArray = new Array();
  checkTwocolValueArray = new Array();
  radioTextboxArray = new Array();
  checkTextboxArray = new Array();

  selectedIndex: any;
  loadFlag: boolean = false;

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
  selmodel = [];
  phoneModelArray = [];
  dobModelArray = [];
  ssnModelArray = [];
  textarea_model: any;


  intakeDetailsArray = new Array();
  intakeTextAreaArray = new Array();
  intakePhoneArray = new Array();
  intakeDobArray = new Array();
  intakeRadioArray = new Array();
  intakeRadioColArray = new Array();
  intakeCheckArray = new Array();
  intakeCheckTwocolArray = new Array();
  intakeSelectArray = new Array();
  intakeCheckColArray = new Array();
  intakeValuesArray = new Array();
  sliderStepArray = new Array();
  multiSliderArray = new Array();
  signatureDetailsArray = new Array();

  intaketextboxValid: boolean = false;
  intaketextboxValidate: boolean = false;
  intaketextareaValid: boolean = false;
  intakephoneValid: boolean = false;
  intakedobValid: boolean = false;
  intakedobValidate: boolean = false;
  intakeradioValid: boolean = false;
  intakeradiocolValid: boolean = false;
  intakecheckboxValid: boolean = false;
  intakeselectValid: boolean = false;
  intakecheckboxtwocolValid: boolean = false;
  intakecheckboxcolValid: boolean = false;
  intakesignatureValid: boolean = false;

  intaketextbox_array = new Array();
  intaketextarea_array = new Array();
  intakephone_array = new Array();
  intakedob_array = new Array();
  intakeradio_array = new Array();
  intakeradiocol_array = new Array();
  intakecheckbox_array = new Array();
  intakeselect_array = new Array();
  intakecheckboxcol_array = new Array();
  intakecheckboxtwocol_array = new Array();
  intakesignature_array = new Array();

  tabBarLabels = new Array();
  todaydate: any;
  todaytime: any;
  k: any;
  intakessn_array: any;
  ssnValid: any;

  intakePageData: any;

  constructor(private router: Router,
    public alertController: AlertController,
    private loadingService: LoadingService,
    public httpClient: HttpClient,
    private storage: Storage,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
  ) {
    this.storage.get('clientcode').then((clientcode) => {
      GlobalconstService.clientCode = clientcode;
    });
  }

  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
        if (item.pageName === "Forms - Intake Form") {
          pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    });
  }

  ngOnInit() {
  }
  ngAfterViewInit() {

  }

  private _canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('signaturePadCanvas')
  set canvasRef(canvasRef: ElementRef<HTMLCanvasElement>) {
    // Only initialize if the canvas element is available
    if (canvasRef) {
      this._canvasRef = canvasRef;

      // 🔹 Resize the canvas resolution to match container
      this.resizeCanvas(this._canvasRef.nativeElement);

      this.signaturePad = new SignaturePad(this._canvasRef.nativeElement, this.signaturePadOptions);

      const canvasId = this.canvasRef.nativeElement.id;
      const paramColumn = this.canvasRef.nativeElement.getAttribute('data-param-column');
      this.signaturePad.addEventListener("beginStroke", () => this.drawBegin());
      // For savePad, you'll need a way to get the item's ID and paramColumn
      // Perhaps store the current item's data in a component property
      this.signaturePad.addEventListener("endStroke", () => this.savePad(canvasId, paramColumn));
    }
  }

  get canvasRef(): ElementRef<HTMLCanvasElement> {
    return this._canvasRef;
  }

  private resizeCanvas(canvas: HTMLCanvasElement) {
    const parentWidth = canvas.parentElement?.offsetWidth || 300;

    // ⚡ Resize the drawing surface
    canvas.width = parentWidth;
    canvas.height = Math.round(parentWidth * 0.5); // keep 2:1 ratio
  }


  startTime() {
    setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }.bind(this), 500)
  }


  clearPad() {
    if (this.signaturePad) {
      this.signaturePad.clear();
      this.signatureDetailsArray = [];
      this.signatureClearFlag = false;
    } else {
      console.warn("Signature pad is not initialized.");
    }
  }


  savePad(fieldId: any, paramColumn: any) {
    if (this.signaturePad && !this.signaturePad.isEmpty()) {
      this.signatureImg = this.signaturePad.toDataURL();

      this.signatureDetailsArray = [];
      let favtest = {
        value: this.signatureImg,
        id: fieldId,
        paramcolumn: paramColumn
      };
      this.signatureDetailsArray.push(favtest);
    } else {
      console.warn("Signature is empty, not saving.");
    }
  }


  editSignPad() {
    this.signatureDetailsArray = [];
    this.signatureImgFlag = true;
  }

  drawBegin() {
    this.signatureClearFlag = true;
  }

  ionViewWillEnter() {
    this.appVersion = this.globalserviceService.appVersion();
    this.startTime();
    this.loadFlag = false;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.homeTitle = GlobalconstService.homeTitle;
    this.signatureImgFlag = false;
    this.signatureClearFlag = false;

    this.getCustomerDocuments();
  }

  getCustomerDocuments() {
    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("getCustomerDocuments");
    this.appresourceService.getCustomerDocuments(GlobalconstService.clientCode, GlobalconstService.onlinedevice,
      GlobalconstService.langCode, GlobalconstService.transId, APIToken, GlobalconstService.ccSessionId,
      GlobalconstService.isMobile).subscribe((result: any) => {
        console.log("getCustomerDocuments :: ", result);

        let response = result['data'];

        if (result.status) {
          this.loadingService.dismiss();
          this.intakeDocumentsList = response;

          this.selectedIndex = 0;
          this.getCustomerRegistration(this.intakeDocumentsList[0]);
        }
        else {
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
  }

  getCustomerRegistration(documentId: string) {
    this.intakeDocuments = [];
    this.intakeFormData = [];

    this.loadingService.present();
    let APIToken = this.globalserviceService.createCCSessionId("getCustomerRegistration");
    this.appresourceService.getCustomerRegistration(GlobalconstService.clientCode, GlobalconstService.onlinedevice,
      GlobalconstService.langCode, GlobalconstService.transId, APIToken, documentId, GlobalconstService.customerId,
      GlobalconstService.scheduleId, GlobalconstService.ccSessionId).subscribe((result: any) => {
        console.log("getCustomerRegistration :: ", result);

        let response = result['data'];

        if (result.status) {

          for (let i in response) {
            let label = response[i];

            this.intakeDocuments.push(label);

            for (let j in label.forms) {
              let label1 = label.forms[j];

              let formval = {
                documentid: label.documentId,
                documentname: label.documentName,
                formid: label1.formId,
                formname: label1.formName,
                fields: label1.fields
              }
              this.intakeFormData.push(formval);
            }
          }
          console.log("this.intakeDocuments :: ", this.intakeDocuments);
          console.log("this.intakeFormData :: ", this.intakeFormData);

          this.getCustomerFormData(documentId);
        }
        else {
          this.loadingService.dismiss();
          this.globalserviceService.errorAlert(response.erroMessage);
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

  getCustomerFormData(documentId: string) {
    this.updateApptPrepopulateData = [];
    let APIToken = this.globalserviceService.createCCSessionId("getCustomerFormData");
    this.appresourceService.getCustomerFormData(GlobalconstService.clientCode, GlobalconstService.customerId,
      GlobalconstService.onlinedevice, GlobalconstService.langCode, GlobalconstService.transId,
      APIToken, documentId, GlobalconstService.scheduleId, GlobalconstService.ccSessionId)
      .subscribe((result: any) => {
        console.log("getCustomerFormData :: ", result);

        let response = result['data'];

        if (result.status) {
          this.loadingService.dismiss();
          this.updateApptPrepopulateData = response;

          let radiolist: any;
          let radiocollist: any;
          let checklist: any;
          let checkcollist: any;
          let selectlist: any;

          this.intakeRadioValList = [];
          this.intakeRadioColValList = [];
          this.intakeCheckBoxList = [];
          this.intakeCheckBoxColList = [];
          this.intakeSelectList = [];
          this.intakeTwocolCheckBoxList = [];
          this.intakeSlider = [];
          this.surRangeArray = [];
          this.surLabelsArray = [];
          this.checkTwocolValueArray = [];
          this.radioTextboxArray = [];
          this.checkTextboxArray = [];

          this.intakeDetailsArray = [];
          this.intakeTextAreaArray = [];
          this.intakePhoneArray = [];
          this.intakeDobArray = [];
          this.intakeRadioArray = [];
          this.intakeRadioColArray = [];
          this.intakeCheckArray = [];
          this.intakeCheckTwocolArray = [];
          this.intakeSelectArray = [];
          this.intakeCheckColArray = [];
          this.signatureDetailsArray = [];

          this.phoneModelArray = [];
          this.dobModelArray = [];

          let testarray: any;
          let itemval: any;
          let itemboolval: boolean;

          for (let i in this.intakeFormData) {
            let value = this.intakeFormData[i];

            for (let j in value.fields) {
              let label = value.fields[j];


              if (label.displayType == "radiobutton") {

                let radiolabel = label.listLabels.split('~');
                let radioval = label.listValues.split('~');

                for (let j = 0; j < radiolabel.length; j++) {
                  radiolist = {
                    text: radiolabel[j],
                    value: radioval[j],
                    name: label.paramColumn,
                    formid: value.formid,
                    documentid: value.documentid,
                  }
                  this.intakeRadioValList.push(radiolist);
                }
              }

              if (label.displayType == "radiobutton-multicolumn") {

                let radiolabel = label.listLabels.split('~');
                let radioval = label.listValues.split('~');

                for (let j = 0; j < radiolabel.length; j++) {
                  radiocollist = {
                    text: radiolabel[j],
                    value: radioval[j],
                    name: label.paramColumn,
                    formid: value.formid,
                    documentid: value.documentid,
                    fieldid: label.id
                  }
                  this.intakeRadioColValList.push(radiocollist);
                }
              }

              if (label.displayType == "checkbox") {

                let checklabel = label.listLabels.split('~');
                let checkval = label.listValues.split('~');

                for (let j = 0; j < checklabel.length; j++) {
                  checklist = {
                    text: checklabel[j],
                    value: checkval[j],
                    name: label.paramColumn,
                    formid: value.formid,
                    documentid: value.documentid,
                    fieldid: label.id,
                    isChecked: false
                  }
                  this.intakeCheckBoxList.push(checklist);
                }
              }

              if (label.displayType == "checkbox-onecolumn") {

                let checklabel = label.listLabels.split('~');
                let checkval = label.listValues.split('~');

                for (let j = 0; j < checklabel.length; j++) {
                  checklist = {
                    text: checklabel[j],
                    value: checkval[j],
                    name: label.paramColumn,
                    formid: value.formid,
                    documentid: value.documentid,
                    fieldid: label.id
                  }
                  this.intakeCheckBoxColList.push(checklist);
                }
              }

              if (label.displayType == "checkbox-twocolumn") {

                let checklabel = label.listLabels.split('~');
                let checkval = label.listValues.split('~');

                for (let j = 0; j < checklabel.length; j++) {
                  checkcollist = {
                    text: checklabel[j],
                    value: checkval[j],
                    name: label.paramColumn,
                    formid: value.formid,
                    documentid: value.documentid,
                    fieldid: label.id,
                    isChecked: false
                  }
                  this.intakeTwocolCheckBoxList.push(checkcollist);
                }
              }

              if (label.displayType == "dropdownbox") {

                let selectlabel = label.listLabels.split('~');
                let selectval = label.listValues.split('~');

                for (let j = 0; j < selectlabel.length; j++) {
                  selectlist = {
                    text: selectlabel[j],
                    value: selectval[j],
                    name: label.paramColumn,
                    formid: value.formid,
                    documentid: value.documentid
                  }
                  this.intakeSelectList.push(selectlist);
                }
              }

              for (const [itemkey, item] of Object.entries(this.updateApptPrepopulateData)) {

                if (item == null || item == undefined) {
                  itemval = "";
                  itemboolval = false;
                } else {
                  itemval = item;
                  itemboolval = true;
                }

                if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.id == itemkey) {
                  testarray = {
                    value: itemval,
                    id: label.id,
                    paramcolumn: label.paramColumn,
                    documentid: value.documentid
                  };
                  this.intakeDetailsArray.push(testarray);
                }

                if ((label.displayType == "textbox-3-3-4" || label.displayType == "textbox-3-2-4") && label.id == itemkey) {
                  let testFlag = itemval.includes("-");
                  let finalphoneval: string | any[];
                  if (testFlag == true) {
                    var phoneval = itemval.split('-');
                    finalphoneval = phoneval[0] + phoneval[1] + phoneval[2];
                  } else {
                    finalphoneval = itemval;
                  }
                  testarray = {
                    value: finalphoneval,
                    id: label.id,
                    paramcolumn: label.paramColumn,
                    documentid: value.documentid
                  };
                  this.intakePhoneArray.push(testarray);

                  let data = {
                    paramcolumn: label.paramColumn,
                    phone1: finalphoneval.slice(0, 3),
                    phone2: finalphoneval.slice(3, 6),
                    phone3: finalphoneval.slice(6, 10)
                  }
                  this.phoneModelArray.push(data);
                }

                if (label.displayType == "textbox-2-2-4" && label.id == itemkey) {

                  if (item == null || item == undefined) {
                    itemval = "";
                    testarray = {
                      value: itemval,
                      id: label.id,
                      paramcolumn: label.paramColumn,
                      documentid: value.documentid
                    };

                    let data = {
                      paramcolumn: label.paramColumn,
                      phone1: itemval.slice(0, 2),
                      phone2: itemval.slice(3, 5),
                      phone3: itemval.slice(6, 10)
                    }
                    this.dobModelArray.push(data);
                  } else {
                    itemval = item;
                    let dobflag = false;

                    if (itemval.indexOf("-") == -1) {
                      dobflag = false;
                    } else {
                      dobflag = true;
                    }

                    if (dobflag == true) { // Contains '-'
                      let dobsplitarray = itemval.split('-');
                      testarray = {
                        value: dobsplitarray[1] + '/' + dobsplitarray[2] + '/' + dobsplitarray[0],
                        id: label.id,
                        paramcolumn: label.paramColumn,
                        documentid: value.documentid
                      };

                      let data = {
                        paramcolumn: label.paramColumn,
                        phone1: dobsplitarray[1],
                        phone2: dobsplitarray[2],
                        phone3: dobsplitarray[0]
                      }
                      this.dobModelArray.push(data);
                    }
                    else { // Not contains '-'
                      testarray = {
                        value: itemval,
                        id: label.id,
                        paramcolumn: label.paramColumn,
                        documentid: value.documentid
                      };

                      let data = {
                        paramcolumn: label.paramColumn,
                        phone1: itemval.slice(0, 2),
                        phone2: itemval.slice(3, 5),
                        phone3: itemval.slice(6, 10)
                      }
                      this.dobModelArray.push(data);
                    }
                  }
                  this.intakeDobArray.push(testarray);

                  console.log("this.dobModelArray :: ", this.dobModelArray);
                  console.log("this.intakeDobArray :: ", this.intakeDobArray);
                }

                if (label.displayType == "dropdownbox" && label.id == itemkey) {
                  let testarray = {
                    value: itemval,
                    id: label.id,
                    paramcolumn: label.paramColumn,
                    documentid: value.documentid
                  };
                  this.intakeSelectArray.push(testarray);
                }

                if (label.displayType == "signature" && label.id == itemkey) {
                  testarray = {
                    value: itemval,
                    id: label.id,
                    paramcolumn: label.paramColumn,
                    documentid: value.documentid
                  };
                  this.signatureDetailsArray.push(testarray);
                }

                if (label.displayType == "radiobutton" && label.id == itemkey) {
                  testarray = {
                    value: itemval,
                    id: label.id,
                    paramcolumn: label.paramColumn,
                    documentid: value.documentid
                  };
                  this.intakeRadioArray.push(testarray);
                }

                if (label.displayType == "radiobutton-multicolumn" && label.id == itemkey) {
                  testarray = {
                    value: itemval,
                    id: label.id,
                    paramcolumn: label.paramColumn,
                    documentid: value.documentid
                  };
                  this.intakeRadioColArray.push(testarray);
                }

                if (label.displayType == "checkbox-twocolumn" && label.id == itemkey) {

                  if (itemval) {
                    let checkboxtwoval = itemval.split('~');

                    for (let i in checkboxtwoval) {
                      this.intakeTwocolCheckBoxList.find(function (v) {
                        return v.value === checkboxtwoval[i];
                      }).isChecked = true;
                    }

                    let checktwotest: any;
                    this.intakeTwocolCheckBoxList.forEach(item => {
                      // if (item.isChecked) {
                      checktwotest = {
                        boolval: item.isChecked,
                        value: item.value,
                        id: item.fieldid,
                        paramcolumn: item.name,
                        documentid: item.documentid
                      };
                      this.intakeCheckTwocolArray.push(checktwotest);
                      // }
                    })
                  }
                }

                if (label.displayType == "checkbox" && label.id == itemkey) {

                  if (itemval) {
                    this.intakeCheckBoxList.find(function (v) {
                      return v.value === itemval;
                    }).isChecked = true;

                    let checktest: { boolval: any; value: any; id: any; paramcolumn: any; documentid: any; };
                    this.intakeCheckBoxList.forEach(item => {
                      if (item.isChecked) {
                        checktest = {
                          boolval: item.isChecked,
                          value: item.value,
                          id: item.fieldid,
                          paramcolumn: item.name,
                          documentid: item.documentid
                        };
                        this.checkTextboxArray.push(checktest);
                      }
                    })
                  }
                }
              }
            }
          }
          console.log("this.intakeTwocolCheckBoxList :: ", this.intakeTwocolCheckBoxList);
          console.log("this.intakeCheckTwocolArray :: ", this.intakeCheckTwocolArray);
          console.log("this.checkTextboxArray :: ", this.checkTextboxArray);
          this.loadFlag = true;
        }
        else {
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
  }

  moveFocus(nextElement: { setFocus: () => void; }, value: string | any[], maxlength: any) {
    if (value) {
      if (value.length == maxlength) {
        nextElement.setFocus();
      }
    }
  }

  intakeDetailsBlur(val: any, fieldid: any, paramcolumn: any, documentId: any) {

    console.log("intakeDetailsBlur :: ", val);

    if (val == undefined || val == null) {

      if (this.intakeDetailsArray.length > 0) {
        for (let i = 0; i < this.intakeDetailsArray.length; i++) {
          if (this.intakeDetailsArray[i].id == fieldid) {
            this.intakeDetailsArray.splice(i, 1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };

      if (this.intakeDetailsArray.length > 0) {
        for (let i = 0; i < this.intakeDetailsArray.length; i++) {
          if (this.intakeDetailsArray[i].id == fieldid) {
            this.intakeDetailsArray.splice(i, 1);
          }
        }
        this.intakeDetailsArray.push(favtest);
      } else {
        this.intakeDetailsArray.push(favtest);
      }
    }

    if (this.intakeDetailsArray.length > 0) {
      for (let i = 0; i < this.intakeDetailsArray.length; i++) {
        let labelval = this.intakeDetailsArray[i];

        if (this.intakeRadioColArray.length > 0) {
          this.intakeRadioColArray.forEach(item => {

            if (item.id == labelval.id) {
              this.intakeRadioColArray.find(function (v) {
                return v.id == labelval.id;
              }).value = labelval.value;

              this.intakeDetailsArray.splice(i, 1);
            }
          })
        }

        if (this.intakeCheckArray.length > 0) {
          this.intakeCheckArray.forEach(checkitem => {

            if (checkitem.id == labelval.id) {

              this.intakeCheckArray.find(function (v) {
                if (v.oldvalue.indexOf('%TEXTBOX%') !== -1) { // contains other
                  return v.id == labelval.id;
                }
              }).value = labelval.value;

              this.intakeDetailsArray.splice(i, 1);
            }
          })
        }
      }
    }
  }

  intakeTextAreaBlur(val: null, fieldid: any, paramcolumn: any, documentId: any) {

    if (val == undefined || val == null) {

      if (this.intakeTextAreaArray.length > 0) {
        for (let i = 0; i < this.intakeTextAreaArray.length; i++) {
          if (this.intakeTextAreaArray[i].id == fieldid) {
            this.intakeTextAreaArray.splice(i, 1);
          }
        }
      }
    } else {
      let favtest = {
        value: val,
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };

      if (this.intakeTextAreaArray.length > 0) {
        for (let i = 0; i < this.intakeTextAreaArray.length; i++) {
          if (this.intakeTextAreaArray[i].id == fieldid) {
            this.intakeTextAreaArray.splice(i, 1);
          }
        }
        this.intakeTextAreaArray.push(favtest);
      } else {
        this.intakeTextAreaArray.push(favtest);
      }
    }
  }

  intakeContactPhoneBlur(phone1: string, phone2: string, phone3: string, fieldid: any, paramcolumn: any, documentId: any) {

    if (phone1 == undefined || phone1 == null ||
      phone2 == undefined || phone2 == null ||
      phone3 == undefined || phone3 == null) {

      if (this.intakePhoneArray.length > 0) {
        for (let i = 0; i < this.intakePhoneArray.length; i++) {
          if (this.intakePhoneArray[i].id == fieldid) {
            this.intakePhoneArray.splice(i, 1);
          }
        }
      }
    }
    else {
      let phonetest: { value: any; id: any; paramcolumn: any; documentid: any; };

      if (phone1 == "" || phone2 == "" || phone3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
      } else {
        phonetest = {
          value: phone1 + phone2 + phone3,
          id: fieldid,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
      }

      if (this.intakePhoneArray.length > 0) {
        for (let i = 0; i < this.intakePhoneArray.length; i++) {
          if (this.intakePhoneArray[i].id == fieldid) {
            this.intakePhoneArray.splice(i, 1);
          }
        }
        this.intakePhoneArray.push(phonetest);
      } else {
        this.intakePhoneArray.push(phonetest);
      }
    }
    console.log("intakeContactPhoneBlur intakePhoneArray :: ", this.intakePhoneArray);
  }

  intakeDobBlur(dob1: string, dob2: string, dob3: string, fieldid: any, paramcolumn: any, documentId: any) {

    console.log("intakeDobBlur intakeDobArray  dob1 :: ", dob1);

    if (dob1 == undefined || dob1 == null ||
      dob2 == undefined || dob2 == null ||
      dob3 == undefined || dob3 == null) {

      if (this.intakeDobArray.length > 0) {
        for (let i = 0; i < this.intakeDobArray.length; i++) {
          if (this.intakeDobArray[i].id == fieldid) {
            this.intakeDobArray.splice(i, 1);
          }
        }
      }
    }
    else {
      let phonetest: { value: string; id: any; paramcolumn: any; documentid: any; };

      if (dob1 == "" || dob2 == "" || dob3 == "") {
        phonetest = {
          value: "",
          id: fieldid,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
      } else {
        phonetest = {
          value: dob1 + '/' + dob2 + '/' + dob3,
          id: fieldid,
          paramcolumn: paramcolumn,
          documentid: documentId
        };
      }

      if (this.intakeDobArray.length > 0) {
        for (let i = 0; i < this.intakeDobArray.length; i++) {
          if (this.intakeDobArray[i].id == fieldid) {
            this.intakeDobArray.splice(i, 1);
          }
        }
        this.intakeDobArray.push(phonetest);
      } else {
        this.intakeDobArray.push(phonetest);
      }
    }
    console.log("intakeDobBlur intakeDobArray :: ", this.intakeDobArray);
  }

  intakeRadioButtonChanged(event: any, fieldid: any, value: any, paramcolumn: any, documentId: any) {
    let val = event.detail.value;

    let radiotest = {
      value: value,
      id: fieldid,
      paramcolumn: paramcolumn,
      documentid: documentId
    };

    if (this.intakeRadioArray.length > 0) {
      for (let i = 0; i < this.intakeRadioArray.length; i++) {
        if (this.intakeRadioArray[i].id == fieldid) {
          this.intakeRadioArray.splice(i, 1);
        }
      }
      this.intakeRadioArray.push(radiotest);
    } else {
      this.intakeRadioArray.push(radiotest);
    }
    console.log("radioButtonChanged intakeRadioArray :: ", this.intakeRadioArray);
  }

  intakeRadioColButtonChanged(event: any, fieldid: any, value: any, text: any, paramcolumn: any, documentId: any) {
    let val: any;

    let string = value;
    let substring = " %TEXTBOX%";

    if (string.indexOf(substring) !== -1) { // Contains %TEXTBOX%

      let splitArray = string.split(' %TEXTBOX%');
      val = splitArray[0];

      let boolval = false;
      let selval = {
        id: fieldid,
        flag: true,
        val: val,
        oldvalue: text,
        paramcolumn: paramcolumn,
        documentid: documentId
      }
      if (this.radioTextboxArray.length > 0) {
        for (let i = 0; i < this.radioTextboxArray.length; i++) {
          if (this.radioTextboxArray[i].id == fieldid) {
            this.radioTextboxArray.splice(i, 1);
          }
        }
      }
      this.radioTextboxArray.push(selval);

      let radiotest = {
        value: val,
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };
      let boolval2 = false;
      if (this.intakeRadioColArray.length > 0) {
        for (let i = 0; i < this.intakeRadioColArray.length; i++) {
          if (this.intakeRadioColArray[i].id == fieldid) {
            if (this.intakeRadioColArray[i].value.indexOf(' : ') !== -1) { // contains other
              boolval2 = true;
            }
            else {
              this.intakeRadioColArray.splice(i, 1);
              boolval2 = false;
            }
          }
        }
        if (boolval2 == false) {
          this.intakeRadioColArray.push(radiotest);
        }
      } else {
        this.intakeRadioColArray.push(radiotest);
      }
    }
    else {

      let radioselval: any;
      Object.keys(this.intakeRadioColValList).forEach(key => {

        if (this.intakeRadioColValList[key].fieldid == fieldid) {
          radioselval = this.intakeRadioColValList[key].text;

          if (this.radioTextboxArray.length > 0) {
            for (let i = 0; i < this.radioTextboxArray.length; i++) {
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
        value: value,
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };

      if (this.intakeRadioColArray.length > 0) {
        for (let i = 0; i < this.intakeRadioColArray.length; i++) {
          if (this.intakeRadioColArray[i].id == fieldid) {
            this.intakeRadioColArray.splice(i, 1);
          }
        }
        this.intakeRadioColArray.push(radiotest);
      } else {
        this.intakeRadioColArray.push(radiotest);
      }

      if (this.radioTextboxArray.length > 0) {
        for (let i = 0; i < this.radioTextboxArray.length; i++) {
          if (this.radioTextboxArray[i].id == fieldid) {
            this.radioTextboxArray.splice(i, 1);
          }
        }
      }

      if (this.intakeDetailsArray.length > 0) {
        for (let i = 0; i < this.intakeDetailsArray.length; i++) {
          if (this.intakeDetailsArray[i].id == fieldid) {
            this.intakeDetailsArray.splice(i, 1);
          }
        }
      }
    }

    // console.log("radioButtonChanged this.radioTextboxArray ::", this.radioTextboxArray);
    // console.log("radioButtonChanged this.intakeRadioColArray ::", this.intakeRadioColArray);
    // console.log("radioButtonChanged this.intakeDetailsArray ::", this.intakeDetailsArray);
  }

  intakeCheckboxChanged(event: any, fieldid: any, value: any, paramcolumn: any, documentId: any) {
    let bool = event.detail.checked;
    let val: any;
    let string = value;
    let substring = " %TEXTBOX%";

    if (string.indexOf(substring) !== -1) { // Contains %TEXTBOX%

      if (bool) {
        let splitArray = string.split(' %TEXTBOX%');
        val = splitArray[0];

        let selval = {
          id: fieldid,
          flag: true,
          val: val,
          oldvalue: value,
          paramcolumn: paramcolumn,
          documentid: documentId
        }
        if (this.checkTextboxArray.length > 0) {
          for (let i = 0; i < this.checkTextboxArray.length; i++) {
            if (this.checkTextboxArray[i].id == fieldid) {
              this.checkTextboxArray.splice(i, 1);
            }
          }
        }
        this.checkTextboxArray.push(selval);

        let radiotest = {
          boolval: bool,
          value: val,
          id: fieldid,
          oldvalue: value,
          paramcolumn: paramcolumn,
          documentid: documentId
        };

        if (this.intakeCheckArray.length > 0) {
          for (let i = 0; i < this.intakeCheckArray.length; i++) {
            if (this.intakeCheckArray[i].id == fieldid && this.intakeCheckArray[i].oldvalue == value) {
              this.intakeCheckArray.splice(i, 1);
            }
          }
          this.intakeCheckArray.push(radiotest);
        } else {
          this.intakeCheckArray.push(radiotest);
        }
      }
      else {
        let radioselval: any;
        Object.keys(this.intakeCheckBoxList).forEach(key => {

          if (this.intakeCheckBoxList[key].fieldid == fieldid) {
            radioselval = this.intakeCheckBoxList[key].value;

            if (this.checkTextboxArray.length > 0) {
              for (let i = 0; i < this.checkTextboxArray.length; i++) {
                if (this.checkTextboxArray[i].id == fieldid) {
                  if (this.checkTextboxArray[i].oldvalue === radioselval) {
                    this.checktextboxval[key] = [];
                  }
                }
              }
            }
          }
        })

        if (this.checkTextboxArray.length > 0) {
          for (let i = 0; i < this.checkTextboxArray.length; i++) {
            if (this.checkTextboxArray[i].id == fieldid) {
              this.checkTextboxArray.splice(i, 1);
            }
          }
        }
        if (this.intakeCheckArray.length > 0) {
          for (let i = 0; i < this.intakeCheckArray.length; i++) {
            if (this.intakeCheckArray[i].id == fieldid && this.intakeCheckArray[i].oldvalue == value) {
              this.intakeCheckArray.splice(i, 1);
            }
          }
        }
      }
    }
    else {

      let checktest = {
        boolval: bool,
        value: value,
        id: fieldid,
        oldvalue: value,
        paramcolumn: paramcolumn,
        documentid: documentId
      };

      let boolval = false;
      if (this.intakeCheckArray.length > 0) {
        for (let i = 0; i < this.intakeCheckArray.length; i++) {
          if (this.intakeCheckArray[i].id == fieldid) {

            if (this.intakeCheckArray[i].value == "") {
              this.intakeCheckArray.splice(i, 1);
              boolval = false;
            }
            else if (this.intakeCheckArray[i].value == value && (bool == false || bool == undefined)) {
              this.intakeCheckArray.splice(i, 1);
              boolval = true;
            }
            else if (this.intakeCheckArray[i].value == value && (bool == true)) {
              this.intakeCheckArray.splice(i, 1);
              boolval = false;
            }
          }
        }
        if (boolval == false) {
          this.intakeCheckArray.push(checktest);
        }
      } else {
        this.intakeCheckArray.push(checktest);
      }
    }
  }

  intakeCheckboxColChanged(event: any, fieldid: any, value: any, paramcolumn: any, documentId: any) {

    let bool = event.detail.checked;
    let val: any;
    let string = value;

    let checktest = {
      boolval: bool,
      value: value,
      id: fieldid,
      paramcolumn: paramcolumn,
      documentid: documentId
    };

    console.log("checktest :: ", checktest);

    let boolval = false;
    if (this.intakeCheckColArray.length > 0) {
      for (let i = 0; i < this.intakeCheckColArray.length; i++) {
        if (this.intakeCheckColArray[i].id == fieldid) {
          if (this.intakeCheckColArray[i].value == value && (bool == false || bool == undefined)) {
            this.intakeCheckColArray.splice(i, 1);
            boolval = true;
          }
          else if (this.intakeCheckColArray[i].value == "") {
            this.intakeCheckColArray.splice(i, 1);
            boolval = false;
          }
        }
      }
      if (boolval == false) {
        this.intakeCheckColArray.push(checktest);
      }
    } else {
      this.intakeCheckColArray.push(checktest);
    }
  }

  intakeCheckTwoColChanged(event: any, fieldid: any, value: any, paramcolumn: any, documentId: any) {

    let bool = event.detail.checked;
    let val = event.detail.value;

    let checktest = {
      boolval: bool,
      value: value,
      id: fieldid,
      paramcolumn: paramcolumn,
      documentid: documentId
    };

    let boolval = false;
    if (this.intakeCheckTwocolArray.length > 0) {
      for (let i = 0; i < this.intakeCheckTwocolArray.length; i++) {
        if (this.intakeCheckTwocolArray[i].id == fieldid) {

          if (this.intakeCheckTwocolArray[i].value == "") {
            this.intakeCheckTwocolArray.splice(i, 1);
            boolval = false;
          }
          else if (this.intakeCheckTwocolArray[i].value === value && (bool == false || bool == undefined)) {
            this.intakeCheckTwocolArray.splice(i, 1);
            boolval = true;
          }
          else if (this.intakeCheckTwocolArray[i].value === value && (bool == true)) {
            this.intakeCheckTwocolArray.splice(i, 1);
            boolval = false;
          }
        }
      }
      if (boolval == false) {
        this.intakeCheckTwocolArray.push(checktest);
      }
    } else {
      this.intakeCheckTwocolArray.push(checktest);
    }
    console.log("checkTwoColChanged intakeCheckTwocolArray :: ", this.intakeCheckTwocolArray);
  }

  intakeSelectChanged(event: any, fieldid: any, paramcolumn: any, documentId: any) {
    let val = event.detail.value;

    if (val == undefined || val == null) {

      if (this.intakeSelectArray.length > 0) {
        for (let i = 0; i < this.intakeSelectArray.length; i++) {
          if (this.intakeSelectArray[i].id == fieldid) {
            this.intakeSelectArray.splice(i, 1);
          }
        }
      }
    }
    else {

      let seltest = {
        value: val,
        id: fieldid,
        paramcolumn: paramcolumn,
        documentid: documentId
      };

      if (this.intakeSelectArray.length > 0) {
        for (let i = 0; i < this.intakeSelectArray.length; i++) {
          if (this.intakeSelectArray[i].id == fieldid) {
            this.intakeSelectArray.splice(i, 1);
          }
        }
        this.intakeSelectArray.push(seltest);
      } else {
        this.intakeSelectArray.push(seltest);
      }
      console.log("selectChanged intakeSelectArray :: ", this.intakeSelectArray);
    }
  }

  segmentChanged(event, sliderid, paramcolumn, documentId) {
    let val = event.detail.value;

    let favtest = {
      answer: val,
      questionId: sliderid,
      paramcolumn: paramcolumn,
      documentid: documentId
    };

    if (this.intakeValuesArray.length > 0) {
      for (let i = 0; i < this.intakeValuesArray.length; i++) {
        if (this.intakeValuesArray[i].questionId == sliderid) {
          this.intakeValuesArray.splice(i, 1);
        }
      }
      this.intakeValuesArray.push(favtest);
    }
    else {
      this.intakeValuesArray.push(favtest);
    }

    console.log("segmentChanged intakeValuesArray :: ", this.intakeValuesArray);
  }

  // nextClicked(documentId) {

  //   if (this.intakeDocumentsList.length > 1) {
  //     for (let i=0; i<this.intakeDocumentsList.length; i++) {
  //       if (this.intakeDocumentsList[i] == documentId) {
  //         this.selectedIndex = this.selectedIndex + 1;
  //         this.getCustomerRegistration(this.intakeDocumentsList[i+1]);
  //       }
  //     }
  //   }
  //   else {
  //     this.updateSuccessAlert();
  //   }

  //   console.log(" next this.documentId : ", documentId);
  //   console.log(" next this.selectedIndex : ", this.selectedIndex);
  //   console.log(" next this.intakeDocumentsList.length : ", this.intakeDocumentsList.length);
  // }

  nextClicked(documentId: any) {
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
    let signatureValid = false;

    this.intaketextboxValid = false;
    this.intaketextboxValidate = false;
    this.intaketextareaValid = false;
    this.intakephoneValid = false;
    this.intakedobValid = false;
    this.intakedobValidate = false;
    this.intakeradioValid = false;
    this.intakecheckboxValid = false;
    this.intakeselectValid = false;
    this.intakecheckboxtwocolValid = false;
    this.intakecheckboxcolValid = false;
    this.intakeradiocolValid = false;
    this.intakesignatureValid = false;

    this.intaketextbox_array = [];
    this.intaketextarea_array = [];
    this.intakephone_array = [];
    this.intakedob_array = [];
    this.intakeradio_array = [];
    this.intakeradiocol_array = [];
    this.intakecheckbox_array = [];
    this.intakeselect_array = [];
    this.intakecheckboxcol_array = [];
    this.intakecheckboxtwocol_array = [];
    this.intakesignature_array = [];

    let selval: any;

    for (let i in this.intakeFormData) {
      let item = this.intakeFormData[i];

      for (let i in item.fields) {
        let label = item.fields[i];

        if ((label.displayType == "textbox" || label.displayType == "textbox-4") && label.validateRequired == "Y") {
          textboxValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRulesList,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intaketextbox_array.push(selval);
        }

        if ((label.displayType == "textbox-3-3-4" || label.displayType == "textbox-3-2-4") && label.validateRequired == "Y") {
          phoneValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRulesList,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakephone_array.push(selval);
        }

        if (label.displayType == "textbox-2-2-4" && label.validateRequired == "Y") {
          dobValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            required: label.required,
            validateRequired: label.validateRequired,
            validationrules: label.validationRulesList,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakedob_array.push(selval);
        }

        if (label.displayType == "textarea" && label.required == "Y") {
          textareaValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intaketextarea_array.push(selval);
        }

        if (label.displayType == "radiobutton" && label.required == "Y") {
          radioValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakeradio_array.push(selval);
        }

        if (label.displayType == "radiobutton-multicolumn" && label.required == "Y") {
          radiocolValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakeradiocol_array.push(selval);
        }

        if (label.displayType == "checkbox" && label.required == "Y") {
          checkValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakecheckbox_array.push(selval);
        }

        if (label.displayType == "dropdownbox" && label.required == "Y") {
          selectValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakeselect_array.push(selval);
        }

        if (label.displayType == "checkbox-onecolumn" && label.required == "Y") {
          checkcolValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakecheckboxcol_array.push(selval);
        }

        if (label.displayType == "checkbox-twocolumn" && label.required == "Y") {
          checktwocolValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakecheckboxtwocol_array.push(selval);
        }

        if (label.displayType == "signature" && label.required == "Y") {
          signatureValid = true;

          selval = {
            errmsg: label.emptyErrorMessage,
            invaliderrmsg: label.invalidErrorMessage,
            validateRequired: label.validateRequired,
            id: label.id,
            documentid: item.documentid,
            fieldval: ""
          }
          this.intakesignature_array.push(selval);
        }
      };
    }

    // console.log("intaketextbox_array :: ", this.intaketextbox_array);
    // console.log("intaketextarea_array :: ", this.intaketextarea_array);
    // console.log("intakephone_array :: ", this.intakephone_array);
    // console.log("intakedob_array :: ", this.intakedob_array);
    // console.log("intakeradio_array :: ", this.intakeradio_array);
    // console.log("intakeradiocol_array :: ", this.intakeradiocol_array);
    // console.log("intakeselect_array :: ", this.intakeselect_array);
    // console.log("intakecheckbox_array :: ", this.intakecheckbox_array);
    // console.log("intakecheckboxcol_array :: ", this.intakecheckboxcol_array);
    // console.log("intakeCheckColArray :: ", this.intakeCheckColArray);
    // console.log("intakecheckboxtwocol_array :: ", this.intakecheckboxtwocol_array);

    if (this.intakeDetailsArray.length > 0) {

      for (let w in this.intakeDetailsArray) {
        let labelval = this.intakeDetailsArray[w];

        for (let i = 0; i < this.intaketextbox_array.length; i++) {

          if (parseInt(this.intaketextbox_array[i].id) === parseInt(labelval.id)) {

            this.intaketextbox_array.find(function (v) {
              return v.id == labelval.id;
            }).fieldval = labelval.value;

            if (!this.intaketextbox_array[i].fieldval && this.intaketextbox_array[i].required == "N") {
              this.intaketextbox_array.splice(i, 1);
            }
            else if (this.intaketextbox_array[i].fieldval) {
              let regexResult = this.globalserviceService.regexValidation(this.intaketextbox_array[i].validationrules, labelval.value);

              if (regexResult) {
                this.intaketextbox_array.splice(i, 1);
              }
            }
          } else {
            this.intaketextbox_array.splice(i, 1);
          }
        }
      };
    }
    else {
      this.intaketextbox_array = [];
    }

    if (textareaValid && this.intakeTextAreaArray.length == 0) {
      this.intaketextareaValid = true;
    }
    else if (this.intakeTextAreaArray.length > 0) {

      for (let w in this.intakeTextAreaArray) {
        let label1 = this.intakeTextAreaArray[w];

        for (let i = 0; i < this.intaketextarea_array.length; i++) {

          if (label1.id == this.intaketextarea_array[i].id && label1.value !== "") {

            this.intaketextarea_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.intaketextarea_array[i].fieldval == "") {
              this.intaketextareaValid = true;
            } else {
              this.intaketextarea_array.splice(i, 1);

              if (this.intaketextarea_array.length == 0) {
                this.intaketextareaValid = false;
              } else {
                this.intaketextareaValid = true;
              }
            }
          } else {
            this.intaketextareaValid = true;
          }
        }
      };
    }

    if (phoneValid && this.intakePhoneArray.length == 0) {
      this.intakephoneValid = true;
    }
    else if (this.intakePhoneArray.length > 0) {
      for (let w in this.intakePhoneArray) {
        let label1 = this.intakePhoneArray[w];

        for (let i = 0; i < this.intakephone_array.length; i++) {

          if (label1.id == this.intakephone_array[i].id && label1.value !== "") {

            this.intakephone_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.intakephone_array[i].fieldval == "") {
              this.intakephoneValid = true;
            }
            else {
              if (this.intakephone_array[i].fieldval) {
                let regexResult = this.globalserviceService.regexValidation(this.intakephone_array[i].validationrules, label1.value);

                if (regexResult) {
                  this.intakephone_array.splice(i, 1);

                  if (this.intakephone_array.length == 0) {
                    this.intakephoneValid = false;
                  } else {
                    this.intakephoneValid = true;
                  }
                }
                else {
                  this.intakephoneValid = true;
                }
              }
            }
          } else {
            this.intakephoneValid = true;
          }
        }
      };
    }

    if (dobValid && this.intakeDobArray.length == 0) {
      this.intakedobValid = true;
    }
    else if (this.intakeDobArray.length > 0) {

      for (let w in this.intakeDobArray) {
        let labelval = this.intakeDobArray[w];

        for (let i = 0; i < this.intakedob_array.length; i++) {

          if (this.intakedob_array[i].validateRequired == "Y") {

            if (this.intakedob_array[i].id == labelval.id) {
              this.intakedob_array.find(function (v) {
                return v.id == labelval.id;
              }).fieldval = labelval.value;

              if (this.intakedob_array[i].fieldval == "") {
                this.intakedobValid = true;
              } else {
                this.intakedobValid = true;
                var validflag = false;

                validflag = this.globalserviceService.dateValidations(this.intakedob_array[i].validationrules, this.intakedob_array[i].fieldval);
                console.log("intake date validflag :: ", validflag);

                if (validflag) {
                  this.intakedob_array.splice(i, 1);
                }
                // if (validflag == false) {
                //   this.intakedobValidate = true;
                //   this.intakedobValid = false;
                // } else {
                //   this.intakedobValidate = false;
                //   this.intakedob_array.splice(i,1);

                //   if (this.intakedob_array.length == 0) {
                //     this.intakedobValid = false;
                //   } else {
                //     this.intakedobValid = true;
                //   }
                // }
              }
            }
          } else {
            this.intakedobValid = true;
            this.intakedobValidate = false;
            this.intakedob_array.splice(i, 1);
          }
        }
      };
    }

    if (radioValid && this.intakeRadioArray.length == 0) {
      this.intakeradioValid = true;
    }
    else if (this.intakeRadioArray.length > 0) {

      for (let w in this.intakeRadioArray) {
        let label1 = this.intakeRadioArray[w];

        for (let i = 0; i < this.intakeradio_array.length; i++) {

          if (label1.id == this.intakeradio_array[i].id && label1.value !== "") {

            this.intakeradio_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.intakeradio_array[i].fieldval == "") {
              this.intakeradioValid = true;
            } else {
              this.intakeradio_array.splice(i, 1);

              if (this.intakeradio_array.length == 0) {
                this.intakeradioValid = false;
              } else {
                this.intakeradioValid = true;
              }
            }
          } else {
            this.intakeradioValid = true;
          }
        }
      };
    }

    if (radiocolValid && this.intakeRadioColArray.length == 0) {
      this.intakeradiocolValid = true;
    }
    else if (this.intakeRadioColArray.length > 0) {

      for (let w in this.intakeRadioColArray) {
        let label1 = this.intakeRadioColArray[w];

        for (let i = 0; i < this.intakeradiocol_array.length; i++) {

          if (label1.id == this.intakeradiocol_array[i].id && label1.value !== "") {

            this.intakeradiocol_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.intakeradiocol_array[i].fieldval == "") {
              this.intakeradiocolValid = true;
            } else {
              this.intakeradiocol_array.splice(i, 1);

              if (this.intakeradiocol_array.length == 0) {
                this.intakeradiocolValid = false;
              } else {
                this.intakeradiocolValid = true;
              }
            }
          } else {
            this.intakeradiocolValid = true;
          }
        }
      };
    }

    if (checkValid && this.intakeCheckArray.length == 0) {
      this.intakecheckboxValid = true;
    }
    else if (this.intakeCheckArray.length > 0) {

      for (let w in this.intakeCheckArray) {
        let label1 = this.intakeCheckArray[w];

        for (let i = 0; i < this.intakecheckbox_array.length; i++) {

          if (label1.id == this.intakecheckbox_array[i].id && label1.value !== "") {

            this.intakecheckbox_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.intakecheckbox_array[i].fieldval == "") {
              this.intakecheckboxValid = true;
            } else {
              this.intakecheckbox_array.splice(i, 1);

              if (this.intakecheckbox_array.length == 0) {
                this.intakecheckboxValid = false;
              } else {
                this.intakecheckboxValid = true;
              }
            }
          } else {
            this.intakecheckboxValid = true;
          }
        }
      };
    }

    if (selectValid && this.intakeSelectArray.length == 0) {
      this.intakeselectValid = true;
    }
    else if (this.intakeSelectArray.length > 0) {

      for (let w in this.intakeSelectArray) {
        let label1 = this.intakeSelectArray[w];

        for (let i = 0; i < this.intakeselect_array.length; i++) {

          if (label1.id == this.intakeselect_array[i].id && label1.value !== "") {

            this.intakeselect_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.intakeselect_array[i].fieldval == "") {
              this.intakeselectValid = true;
            } else {
              this.intakeselect_array.splice(i, 1);

              if (this.intakeselect_array.length == 0) {
                this.intakeselectValid = false;
              } else {
                this.intakeselectValid = true;
              }
            }
          } else {
            this.intakeselectValid = true;
          }
        }
      };
    }

    if (checkcolValid && this.intakeCheckColArray.length == 0) {
      this.intakecheckboxcolValid = true;
    }
    else if (this.intakeCheckColArray.length > 0) {

      if (this.intakeCheckColArray[0].boolval == true) {
        this.intakecheckboxcolValid = false;
        this.intakecheckboxcol_array.splice(0, 1);
      }
      else {
        this.intakecheckboxcolValid = true;
      }
    }

    if (checktwocolValid && this.intakeCheckTwocolArray.length == 0) {
      this.intakecheckboxtwocolValid = true;
    }
    else if (this.intakeCheckTwocolArray.length > 0) {

      for (let w in this.intakeCheckTwocolArray) {
        let label1 = this.intakeCheckTwocolArray[w];

        for (let i = 0; i < this.intakecheckboxtwocol_array.length; i++) {

          if (label1.id == this.intakecheckboxtwocol_array[i].id && label1.value !== "") {

            this.intakecheckboxtwocol_array.find(function (v) {
              return v.id == label1.id;
            }).fieldval = label1.value;

            if (this.intakecheckboxtwocol_array[i].fieldval == "") {
              this.intakecheckboxtwocolValid = true;
            } else {
              this.intakecheckboxtwocol_array.splice(i, 1);

              if (this.intakecheckboxtwocol_array.length == 0) {
                this.intakecheckboxtwocolValid = false;
              } else {
                this.intakecheckboxtwocolValid = true;
              }
            }
          } else {
            this.intakecheckboxtwocolValid = true;
          }
        }
        // console.log("inside intakecheckboxtwocol_array :: ", this.intakecheckboxtwocol_array);
      };
    }

    if (signatureValid && this.signatureDetailsArray.length == 0) {
      this.intakesignatureValid = true;
    }
    else {
      this.intakesignatureValid = false;
      this.intakesignature_array.splice(0, 1);
    }

    console.log("inside intaketextbox_array :: ", this.intaketextbox_array.length);
    console.log("inside intaketextarea_array :: ", this.intaketextarea_array.length);
    console.log("inside intakephone_array :: ", this.intakephone_array.length);
    console.log("inside intakedob_array :: ", this.intakedob_array.length);
    console.log("inside intakeradio_array :: ", this.intakeradio_array.length);
    console.log("inside intakeradiocol_array :: ", this.intakeradiocol_array.length);
    console.log("inside intakecheckbox_array :: ", this.intakecheckbox_array.length);
    console.log("inside intakeselect_array :: ", this.intakeselect_array.length);
    console.log("inside intakecheckboxcol_array :: ", this.intakecheckboxcol_array.length);
    console.log("inside intakecheckboxtwocol_array :: ", this.intakecheckboxtwocol_array.length);
    console.log("inside intakesignature_array :: ", this.intakesignature_array.length);

    // console.log("intakeDetailsArray :: ", this.intakeDetailsArray);
    //    console.log("intakePhoneArray :: ", this.intakePhoneArray);
    //    console.log("intakeRadioArray :: ", this.intakeRadioArray);
    //    console.log("intakeRadioColArray :: ", this.intakeRadioColArray);
    //    console.log("intakeradio_array :: ", this.intakeradio_array);
    //    console.log("intakeradiocol_array :: ", this.intakeradiocol_array);
    //    console.log("intakeCheckArray :: ", this.intakeCheckArray);
    //    console.log("intakeSelectArray :: ", this.intakeSelectArray);
    //    console.log("intakeTextAreaArray :: ", this.intakeTextAreaArray);
    //    // console.log("intakeCheckColArray :: ", this.intakeCheckColArray);
    //    console.log("intakeDobArray :: ", this.intakeDobArray);
    // console.log("intakeCheckTwocolArray :: ", this.intakeCheckTwocolArray);
    //    console.log("intakeValuesArray :: ", this.intakeValuesArray);

    if (this.intaketextbox_array.length == 0 &&
      this.intaketextarea_array.length == 0 &&
      this.intakephone_array.length == 0 &&
      this.intakedob_array.length == 0 &&
      this.intakeradio_array.length == 0 &&
      this.intakeradiocol_array.length == 0 &&
      this.intakecheckbox_array.length == 0 &&
      this.intakeselect_array.length == 0 &&
      this.intakecheckboxcol_array.length == 0 &&
      this.intakecheckboxtwocol_array.length == 0 &&
      this.intakesignature_array.length == 0
    ) {

      for (let j in this.intakeDetailsArray) {
        let label = this.intakeDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for (let j in this.intakePhoneArray) {
        let label = this.intakePhoneArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for (let j in this.intakeRadioArray) {
        let label = this.intakeRadioArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for (let j in this.intakeRadioColArray) {
        let label = this.intakeRadioColArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for (let j in this.intakeSelectArray) {
        let label = this.intakeSelectArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for (let j in this.intakeTextAreaArray) {
        let label = this.intakeTextAreaArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      for (let j in this.intakeCheckColArray) {
        let label = this.intakeCheckColArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.boolval;
      }

      for (let j in this.intakeDobArray) {
        let label = this.intakeDobArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      let checkvalue: any;
      checkvalue = "";
      for (let i in this.intakeCheckArray) {
        let label = this.intakeCheckArray[i];

        checkvalue = checkvalue + '~' + label.value;

        if (checkvalue.charAt(0) == '~') {
          checkvalue = checkvalue.substr(1);
        }
        finalparams = finalparams + "|" + label.id + "~" + checkvalue;
      };

      let checktwocolvalue: any;
      let checktwocolid: any;
      checktwocolvalue = "";
      checktwocolid = "";

      let duplicateArray = new Array();
      let finalTwoColArray = new Array();
      duplicateArray = this.intakeCheckTwocolArray.filter((obj, pos, arr) => {
        return arr
          .map(mapObj => mapObj.id)
          .indexOf(obj.id) == pos;
      });

      // console.log(duplicateArray);

      duplicateArray.forEach(item => {
        var targetID = [item.id];

        let result = this.intakeCheckTwocolArray.filter(e => {
          return targetID.includes(e.id);
        }).map(person => ({
          id: person.id,
          value: person.value,
          boolval: person.boolval
        }));

        finalTwoColArray.push(result);
      });

      // console.log("finalTwoColArray :: ", finalTwoColArray);

      finalTwoColArray.forEach(item => {
        checktwocolvalue = "";
        checktwocolid = "";

        for (let j = 0; j < item.length; j++) {
          let label = item[j];
          checktwocolid = label.id;

          if (label.boolval) {
            checktwocolvalue = checktwocolvalue + '~' + label.value;

            if (checktwocolvalue.charAt(0) == '~') {
              checktwocolvalue = checktwocolvalue.substr(1);
            }
          }
        }

        finalparams = finalparams + "|" + checktwocolid + "~" + checktwocolvalue;
      });

      for (let j in this.signatureDetailsArray) {
        let label = this.signatureDetailsArray[j];
        finalparams = finalparams + "|" + label.id + "~" + label.value;
      }

      finalparams = finalparams.substring(1);
      console.log("finalparams :: ", finalparams);

      this.intakeSubmitCode(finalparams, documentId);
    }
  };

  intakeSubmitCode(inputdata: string, documentId: string) {

    this.loadingService.present();
    let form: any;

    if (this.intakeDocumentsList.length == parseInt(documentId)) {
      form = {
        clientCode: GlobalconstService.clientCode,
        customerId: GlobalconstService.customerId,
        scheduleId: GlobalconstService.scheduleId,
        inputParamValues: inputdata,
        documentId: parseInt(documentId),
        formId: null,
        device: GlobalconstService.onlinedevice,
        serviceId: GlobalconstService.serviceId,
        token: GlobalconstService.token,
        transId: GlobalconstService.transId,
        finalSubmission: "Y"
      }
    }
    else {
      form = {
        clientCode: GlobalconstService.clientCode,
        customerId: GlobalconstService.customerId,
        scheduleId: GlobalconstService.scheduleId,
        inputParamValues: inputdata,
        documentId: parseInt(documentId),
        formId: null,
        device: GlobalconstService.onlinedevice,
        serviceId: GlobalconstService.serviceId,
        token: GlobalconstService.token,
        transId: GlobalconstService.transId
      }
    }

    let APIToken = this.globalserviceService.createCCSessionId("updateCustomerMetaInfo");
    this.appresourceService.updateCustomerMetaInfo(form, GlobalconstService.clientCode,
      GlobalconstService.onlinedevice, GlobalconstService.langCode, GlobalconstService.transId,
      APIToken, GlobalconstService.ccSessionId).subscribe((result: any) => {
        console.log('updateCustomerMetaInfo: ', result);

        let response = result['data'];

        if (result.status) {
          this.loadingService.dismiss();

          if (this.intakeDocumentsList.length > 1 && this.selectedIndex + 1 < this.intakeDocumentsList.length) {
            for (let i = 0; i < this.intakeDocumentsList.length; i++) {
              if (this.intakeDocumentsList[i] == documentId) {
                this.selectedIndex = this.selectedIndex + 1;
                this.getCustomerRegistration(this.intakeDocumentsList[i + 1]);
              }
            }
          }
          else {
            this.storage.get('kioskMobilePageStates').then((pageValue) => {
              let pageId = 0;
              pageValue.forEach((item: any) => {
                if (item.pageName === "Forms - Intake Form Submission") {
                  pageId = item.id;
                }
              });
              this.globalserviceService.updateTransaction(pageId);
            });

            this.updateSuccessAlert();
          }
          console.log(" next this.documentId : ", documentId);
          console.log(" next this.selectedIndex : ", this.selectedIndex);
          console.log(" next this.intakeDocumentsList.length : ", this.intakeDocumentsList.length);
        }
        else {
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

  backClicked(documentId: any) {

    if (this.intakeDocumentsList.length > 1) {
      for (let i = 0; i < this.intakeDocumentsList.length; i++) {
        if (this.intakeDocumentsList[i] == documentId) {
          this.selectedIndex = this.selectedIndex - 1;
          this.intakeDocuments = [];
          this.intakeFormData = [];
          this.getCustomerRegistration(this.intakeDocumentsList[i - 1]);
        }
      }
    }

    console.log(" back this.documentId : ", documentId);
    console.log(" back this.selectedIndex : ", this.selectedIndex);
    console.log(" back this.intakeDocumentsList.length : ", this.intakeDocumentsList.length);
  }

  logoutClicked() {
    this.router.navigate(['/apphome']);
  }

  exitClicked() {
    if (this.selectedIndex == 0) {
      this.exitFirstDocsAlert();
    }
    else if (this.selectedIndex > 0) {
      this.exitOtherDocsAlert();
    }
    else {
      this.router.navigate(['/apphome']);
    }
  }

  async updateSuccessAlert() {
    const alert = await this.alertController.create({
      header: 'Update Success',
      subHeader: '',
      message: "Your details successfully updated.",
      cssClass: 'alertcss',
      buttons: [
        {
          text: 'Ok',
          cssClass: 'alertButton',
          handler: () => {
            this.router.navigate(['/apphome']);
          },
        },
      ]
    });

    await alert.present();
  }

  async exitFirstDocsAlert() {
    const alert = await this.alertController.create({
      header: 'Warning',
      subHeader: '',
      message: "Your intake form is not completed and not saved.",
      cssClass: 'alertcss',
      buttons: [
        {
          text: 'Ok',
          cssClass: 'alertButton',
          handler: () => {
            this.router.navigate(['/apphome']);
          },
        },
      ]
    });

    await alert.present();
  }

  async exitOtherDocsAlert() {
    const alert = await this.alertController.create({
      header: 'Warning',
      subHeader: '',
      message: "Your Intake Form is not completed. However your data is saved up to previous page and you can resume later.",
      cssClass: 'alertcss',
      buttons: [
        {
          text: 'Ok',
          cssClass: 'alertButton',
          handler: () => {
            this.router.navigate(['/apphome']);
          },
        },
      ]
    });

    await alert.present();
  }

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
