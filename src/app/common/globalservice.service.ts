import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, AlertController } from '@ionic/angular';
import {Subject} from 'rxjs';
import {Md5} from 'ts-md5/dist/md5';
import * as moment from 'moment-timezone';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../common/globalconst.service';
import { AppresourceService } from '../common/appresource.service';

@Injectable({
  providedIn: 'root'
})
export class GlobalserviceService {
  
  radioBtnsListPortrait = new Array();
  radioBtnsListLandScape = new Array();

  constructor(
    private router: Router,
    private storage: Storage,
    public modalController: ModalController,
    public alertController: AlertController,
    private appresourceService: AppresourceService,

    ) { }
    
    appVersion() {
      let locationName = "";
      if (GlobalconstService.headerLocationName) {
        locationName = GlobalconstService.headerLocationName + ' | ';
      }
      let version = "V 8.5.6";
      let displayText = locationName + version;
      return displayText;
    }
    
    createSessionId() {
      const usDate = moment().tz("US/Central").format('MM/DD/YYYY');
      // const md5salt = "dT#7pl*FAvf9";
      const md5salt = "3H*dQ$HjKdcmpC";
      const md5Code = usDate + md5salt;
      const md5pwd = Md5.hashStr(md5Code);
      // console.log("GlobalconstService.preToken :: ", md5pwd);
      return md5pwd;
    }
    
    createCCSessionId(APIName: any) {
      const usDate = moment().tz("US/Central").format('MM/DD/YYYY');
      // const md5salt = "dT#7pl*FAvf9";
      const md5salt = "3H*dQ$HjKdcmpC";
      // const md5Code = usDate + md5salt + GlobalconstService.clientCode + APIName + GlobalconstService.transId;
      const md5Code = usDate + md5salt;
      const md5pwd = Md5.hashStr(md5Code);
      // console.log("MD5 token :: ", md5pwd);
      GlobalconstService.ccSessionId = md5pwd;

      return md5pwd;
    }
    
    addKiosklogging(actionMessage: any, notes: any, requestUrl: any, responseJson: any, screenName: any,
    ) {
      let form = {
        id: 0,
        action: actionMessage,
        location_Name: GlobalconstService.locationName,
        notes: notes,
        requestUrl: requestUrl,
        responseJson: JSON.stringify(responseJson),
        screenName: screenName,
        timestamp: '',
        transId: GlobalconstService.transId,
        userName: GlobalconstService.userName,
        uuid: GlobalconstService.uuid
      }
      
      this.appresourceService.addKiosklogging(form, GlobalconstService.clientCode).subscribe((result) => {
        console.log("addKiosklogging :: ", result);
      })
    }

    dateValidations(validationRule: any, fieldval: any) {
      
    // today, past_date, future_date, today_past_date, today_future_date, dob

      let validFlag = false;
  
      const todayDate = new Date().setHours(0, 0, 0, 0);
      const fieldDate = new Date(fieldval).setHours(0, 0, 0, 0);
  
      console.log("todayDate :: ", todayDate);
      console.log("fieldDate :: ", fieldDate);
      console.log("global validationRule :: ", validationRule);
  
      if (validationRule == "today") {
        if (fieldDate === todayDate) {
          validFlag = true;
          console.log('Today');
        }
        else {
          console.log('Today error');
        }
      }
  
      if (validationRule == "past_date" || validationRule == "dob") {
        if (fieldDate < todayDate){
          validFlag = true;
          console.log('past');
        }else {
          console.log('past_date error');
        }
      }
  
      if (validationRule == "future_date") {
        if (fieldDate > todayDate){
          validFlag = true;
          console.log('future');
        }else {
          console.log('future_date error');
        }
      }
  
      if (validationRule == "today_past_date") {
        if (fieldDate <= todayDate){
          validFlag = true;
          console.log('past today');
        }else {
          console.log('today_past_date error');
        }
      }
  
      if (validationRule == "today_future_date") {
        if (fieldDate >= todayDate){
          validFlag = true;
          console.log('future today');
        }else {
          console.log('today_future_date error');
        }
      }
      return validFlag;
    }
    
    regexValidation(validationrules: string, fieldval: string) {

      let REGEX_PATTERN = "";
      var rulesvar = validationrules.includes(",");
      console.log('regexValidation rules :: ', rulesvar);
      
      if (rulesvar) {
        var rules = validationrules.split(',');

        REGEX_PATTERN = GlobalconstService.REGEX_PATTERN_START;
        REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.PATTERN_START;
        
        for (let i=0; i<rules.length; i++) {
          if (rules[i] === GlobalconstService.VALIDATION_RULE_ALPHA){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.alpha;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_DIGITS){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.digits;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_NUMERIC){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.digits;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_COMMA){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.comma;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_SPACE){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.space;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_SINGLE_QUOTE){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.single_quote;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_SINGLEQUOTE){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.single_quote;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_QUOTE){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.quote;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_HYPEN){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.hyphen;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_PERIOD){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.period;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_AMPERSAND){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.ampersand;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_PERCENTAGE){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.percentage;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_POUND){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.pound;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_AT){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.at;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_APOSTROPHE){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.apostrophe;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_DOLLAR){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.dollar;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_STAR){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.star;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_DOT){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.dot;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_DOUBLE_QUOTE){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.double_quote;
          }
          else if (rules[i] === GlobalconstService.VALIDATION_RULE_AMP){
            REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.amp;
          }
        }
        REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.PATTERN_END;
        REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.REGEX_PATTERN_END;
      } 
      else {
        if (validationrules === GlobalconstService.VALIDATION_RULE_PHONE){
          REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.phone;
        }
        else if (validationrules === GlobalconstService.VALIDATION_RULE_IN_PHONE){
          REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.inphone;
        }
        else if (validationrules === GlobalconstService.VALIDATION_RULE_US_PHONE){
          REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.usphone;
        }
        else if (validationrules === GlobalconstService.VALIDATION_RULE_NUMERIC){
          REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.numeric;
        }
        else if (validationrules === GlobalconstService.VALIDATION_RULE_EMAIL){
          REGEX_PATTERN = REGEX_PATTERN + GlobalconstService.email;
        }
      }
      
      let regex = new RegExp(REGEX_PATTERN);
      let result = regex.test(fieldval);
      
      // console.log("globalService regex REGEX_PATTERN :: ", REGEX_PATTERN);
      // console.log("globalService regex :: ", regex);
      console.log("globalService regex result :: ", result);
      
      return result;
    }
    
    updateTransaction(pageId: number) {
      let APIToken = this.createCCSessionId("updateTransaction");
      this.appresourceService.updateTransaction(APIToken, GlobalconstService.clientCode, GlobalconstService.device,
         GlobalconstService.langCode, GlobalconstService.transId, pageId, APIToken, 
         GlobalconstService.scheduleId).subscribe((response: any) => {
        console.log("updateTransaction :: ", response);
      })
    }

    async tokenErrorAlert() {
      const alert = await this.alertController.create({
        header: 'Session Timeout',
        subHeader: '',
        message: "Your session is timed out due to inactivity. Please try again.",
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
    
  // ****************** Dynamic Data ********************
    
    private fooSubject = new Subject<any>();
    
    publishDynamicData(data: any) {
      this.fooSubject.next(data);
    }
    
    getObservable(): Subject<any> {
      return this.fooSubject;
    }
    
  // ****************** Dynamic CSS ********************

    radioList() {
      this.radioBtnsListPortrait = [
        { // one button
          id: 1,
          label: "1 button first row",
          value: "btn-1",
          count: 1,
          def: true
        },
        { // two buttons
          id: 2,
          label: "2 buttons first row",
          value: "btn-2-0",
          count: 2,
          def: true
        },
        { 
          id: 3,
          label: "1 button first row, 1 button second row",
          value: "btn-1-1",
          count: 2,
          def: false
        },
        { // three buttons
          id: 4,
          label: "2 buttons first row, 1 button second row",
          value: "btn-2-1-0",
          count: 3,
          def: true
        },
        { 
          id: 5,
          label: "1 button first row, 2 button second row",
          value: "btn-1-2-0",
          count: 3,
          def: false
        },
        { 
          id: 6,
          label: "1 button first row, 1 button second row, 1 button third row",
          value: "btn-1-1-1",
          count: 3,
          def: false
        },
        { // four buttons
          id: 7,
          label: "2 buttons first row, 2 buttons second row",
          value: "btn-2-2-0-0",
          count: 4,
          def: true
        },
        { 
          id: 8,
          label: "1 button first row, 1 button second row, 1 button third row, 1 button fourth row",
          value: "btn-1-1-1-1",
          count: 4,
          def: false
        },
        { 
          id: 9,
          label: "1 button first row, 2 buttons second row, 1 button third row",
          value: "btn-1-2-1",
          count: 4,
          def: false
        },
        { 
          id: 10,
          label: "2 buttons first row, 1 button second row, 1 button third row",
          value: "btn-2-1-1",
          count: 4,
          def: false
        },
        { 
          id: 11,
          label: "1 button first row, 1 button second row, 2 buttons third row",
          value: "btn-1-1-2",
          count: 4,
          def: false
        },
        { // five buttons
          id: 12,
          label: "2 buttons first row, 2 buttons second row, 1 button third row",
          value: "btn-2-2-1",
          count: 5,
          def: true
        },
        {
          id: 13,
          label: "1 button first row, 2 buttons second row, 2 buttons third row",
          value: "btn-1-2-2",
          count: 5,
          def: false
        },
        {
          id: 14,
          label: "2 buttons first row, 1 button second row, 2 buttons third row",
          value: "btn-2-1-2",
          count: 5,
          def: false
        },
        { // six buttons
          id: 15,
          label: "2 buttons first row, 2 buttons second row, 2 buttons third row",
          value: "btn-2-2-2",
          count: 6,
          def: true
        },
        { // seven buttons
          id: 16,
          label: "2 buttons first row, 2 buttons second row, 2 buttons third row, 1 button fourth row",
          value: "btn-2-2-2-1",
          count: 7,
          def: true
        },
        { // eight buttons
          id: 17,
          label: "2 buttons first row, 2 buttons second row, 2 buttons third row, 2 buttons fourth row",
          value: "btn-2-2-2-2",
          count: 8,
          def: true
        },
      ]

      this.radioBtnsListLandScape = [
        { // one button
          id: 1,
          label: "1 button first row",
          value: "btn-ls-1",
          count: 1,
          def: true
        },
        { // two buttons
          id: 2,
          label: "2 buttons first row",
          value: "btn-ls-2-0",
          count: 2,
          def: true
        },
        { 
          id: 3,
          label: "1 button first row, 1 button second row",
          value: "btn-ls-1-1",
          count: 2,
          def: false
        },
        { // three buttons
          id: 4,
          label: "2 buttons first row, 1 button second row",
          value: "btn-ls-2-1-0",
          count: 3,
          def: true
        },
        { 
          id: 5,
          label: "1 button first row, 2 button second row",
          value: "btn-ls-1-2-0",
          count: 3,
          def: false
        },
        { 
          id: 6,
          label: "1 button first row, 1 button second row, 1 button third row",
          value: "btn-ls-1-1-1",
          count: 3,
          def: false
        },
        { // four buttons
          id: 7,
          label: "2 buttons first row, 2 buttons second row",
          value: "btn-ls-2-2-0-0",
          count: 4,
          def: true
        },
        { 
          id: 8,
          label: "1 button first row, 1 button second row, 1 button third row, 1 button fourth row",
          value: "btn-ls-1-1-1-1",
          count: 4,
          def: false
        },
        { 
          id: 9,
          label: "1 button first row, 2 buttons second row, 1 button third row",
          value: "btn-ls-1-2-1",
          count: 4,
          def: false
        },
        { 
          id: 10,
          label: "2 buttons first row, 1 button second row, 1 button third row",
          value: "btn-ls-2-1-1",
          count: 4,
          def: false
        },
        { 
          id: 11,
          label: "1 button first row, 1 button second row, 2 buttons third row",
          value: "btn-ls-1-1-2",
          count: 4,
          def: false
        },
        { // five buttons
          id: 12,
          label: "2 buttons first row, 2 buttons second row, 1 button third row",
          value: "btn-ls-2-2-1",
          count: 5,
          def: true
        },
        {
          id: 13,
          label: "1 button first row, 2 buttons second row, 2 buttons third row",
          value: "btn-ls-1-2-2",
          count: 5,
          def: false
        },
        {
          id: 14,
          label: "2 buttons first row, 1 button second row, 2 buttons third row",
          value: "btn-ls-2-1-2",
          count: 5,
          def: false
        },
        { // six buttons
          id: 15,
          label: "2 buttons first row, 2 buttons second row, 2 buttons third row",
          value: "btn-ls-2-2-2",
          count: 6,
          def: true
        },
        { // seven buttons
          id: 16,
          label: "2 buttons first row, 2 buttons second row, 2 buttons third row, 1 button fourth row",
          value: "btn-ls-2-2-2-1",
          count: 7,
          def: true
        },
        { // eight buttons
          id: 17,
          label: "2 buttons first row, 2 buttons second row, 2 buttons third row, 2 buttons fourth row",
          value: "btn-ls-2-2-2-2",
          count: 8,
          def: true
        },
      ]
      return this.radioBtnsListPortrait;
    }

    orientationCheck(type: any) {

      let radioBtnsList: any;

      if (type.indexOf("portrait") !== -1) {
        // contains portrait
        radioBtnsList = this.radioBtnsListPortrait;
      }
      if (type.indexOf("landscape") !== -1) {
        // contains landscape
        radioBtnsList = this.radioBtnsListLandScape;
      }
      
      return radioBtnsList;
    }

    orientationChange(type: any) {
      // Orientation change selection 
      let radioBtnsList: any;
      let radioArray: any;

      console.log("global orientationChange :: ", type);
      radioBtnsList = this.orientationCheck(type);

      this.storage.get('selectedStyle').then((style) => {

        radioBtnsList.forEach((radioItem: any) => {
          console.log("global radioItem :: ", radioItem);
          if (radioItem.id == style.styleId) {
            radioArray = {
              styleValue: radioItem.value,
              styleId: radioItem.id
            }
            this.storage.set('selectedStyle', radioArray);
            return radioItem.value;
          }
        });
      });

    }
  }
  