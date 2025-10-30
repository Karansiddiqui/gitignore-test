import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Device } from '@awesome-cordova-plugins/device/ngx';
import { GlobalconstService } from './globalconst.service';

@Injectable({
  providedIn: 'root'
})
export class AppresourceService {
  
  private baseURL: string;
  private schedulerBaseURL: string;

  generalConURL: any;
  loginConURL: any;
  checkinoutURL: any;
  surveyURL: any;
  docbaseURL: any;
  inatkeURL: any;
  walkInURL: any;
  schPageURL: any;
  schApptURL: any;
  authURL: any;
  tokenVal: any = "";
  
  constructor(public httpClient: HttpClient) { 
    // Kisok & Scheduler OLD SERVICE URL
    // this.baseURL = 'https://dev.itfrontdesk.com/apptFrontEndRestService/service/'; //DEV
    // this.baseURL = "https://mobileapps.itfrontdesk.com/apptFrontEndRestService/service/"; //PROD

    // Kisok & Scheduler NEW SERVICE URL
    // this.baseURL = "https://dev.itfrontdesk.com/NewFrontEndRestService/kiosk/"; //DEV
    this.baseURL = "https://mobileapps.itfrontdesk.com/NewFrontEndRestService/kiosk/"; //PROD
    
    // Walk-In Appt NEW SERVICE URL
    // this.schedulerBaseURL = "https://dev.itfrontdesk.com/NewFrontEndRestService/scheduler/"; //DEV
    this.schedulerBaseURL = "https://mobileapps.itfrontdesk.com/NewFrontEndRestService/scheduler/"; //PROD
    
    // Doc Scan URL
    // this.docbaseURL = "https://dev.itfrontdesk.com/NewApptAdminRestService/service/"; // DEV
    // this.docbaseURL = "https://mobileapps.itfrontdesk.com/NewApptAdminRestService/service/"; // PROD
  
    this.loginConURL = "login/";
    this.generalConURL = "general/";
    this.checkinoutURL = "checkinout/";
    this.surveyURL = "survey/";
    this.docbaseURL = "docscan/";
    this.inatkeURL = "intakeform/";
    this.walkInURL = "walkin/";
    this.schPageURL = "page/";
    this.schApptURL = "appt/";
    this.authURL = "auth/";
  }

  // *************************************** Login Controller *******************************************

    // kiosk/login/clientAuthenticateForKiosk
    clientAuthenticateForKiosk(form: any, device: any, langCode: any, preToken: string, sessionId: string) {
      return this.httpClient.post(this.baseURL + this.loginConURL + 'clientAuthenticateForKiosk?device=' + device 
        + '&langCode=' + langCode + '&preToken=' + preToken + '&sessionId=' + sessionId, form);
    }

    // kiosk/login/sendOTP
    sendOTP(form: any, token: string, clientCode: string, langCode: string, device: string, 
      transId: string, sessionId: string) {
      return this.httpClient.post(this.baseURL + this.loginConURL + 'sendOTP?token=' + this.tokenVal + '&clientCode=' + clientCode 
        + '&langCode=' + langCode + '&device=' + device + '&transId=' + transId + '&sessionId=' + sessionId, form);
    }
    
    // kiosk/login/verifyOTP
    verifyOTP(form: any, token: string, clientCode: string, langCode: string, device: string, 
      transId: string, sessionId: string) {
      return this.httpClient.post(this.baseURL + this.loginConURL + 'verifyOTP?token=' + this.tokenVal + '&clientCode=' + clientCode 
        + '&langCode=' + langCode + '&device=' + device + '&transId=' + transId + '&sessionId=' + sessionId, form);
    }
  
// *************************************** General Controller *******************************************
  
    // /kiosk/general/addKiosklogging
    addKiosklogging(form: any, clientCode: string) { 
      return this.httpClient.post(this.baseURL + this.generalConURL + 'addKiosklogging?clientCode=' + clientCode, form);
    }

    // /kiosk/general/getKioskAppPagesNew
    getKioskAppPagesNew(clientCode: string, langCode: string, device: string) {
      return this.httpClient.get(this.baseURL + this.generalConURL + 'getKioskAppPagesNew?clientCode=' + clientCode 
        + '&langCode=' + langCode + '&device=' + device);
    }

    // /kiosk/general/callHelpStatus
    callHelpStatus(clientCode: string, locationId: any, device: string, token: string, 
      langCode: string, transId: string, ccSessionId: string) {
      return this.httpClient.get(this.baseURL + this.generalConURL + 'callHelpStatus?clientCode=' + clientCode 
        + '&locationId=' + locationId + '&device=' + device + '&token=' + this.tokenVal + '&langCode=' + langCode 
        + '&transId=' + transId + '&sessionId=' + ccSessionId);
    }

    // /kiosk/general/callHelp
    callHelp(clientCode: string, locationId: string | number, device: string, userName: string, 
      langCode: string, token: string, transId: string | number, ccSessionId: string) {
      return this.httpClient.get(this.baseURL + this.generalConURL + 'callHelp?clientCode=' + clientCode 
      + '&locationId=' + locationId + '&device=' + device + '&username=' + userName + '&langCode=' + langCode 
      + '&token=' + this.tokenVal + '&transId=' + transId + '&sessionId=' + ccSessionId);
    }
  
    // /kiosk/general/stopCallHelp
    stopCallHelp(clientCode: string, locationId: string | number, device: string, userName: string, 
      langCode: string, token: string, transId: string | number, ccSessionId: string) {
      return this.httpClient.get(this.baseURL + this.generalConURL + 'stopCallHelp?clientCode=' + clientCode 
      + '&locationId=' + locationId + '&device=' + device + '&username=' + userName + '&langCode=' + langCode 
      + '&token=' + this.tokenVal + '&transId=' + transId + '&sessionId=' + ccSessionId);
    }

    // /kiosk/general/getTransactionId
    getTransactionId(clientCode: string, device: string, langCode: string, uuid: string, 
      userName: string) {
      return this.httpClient.get(this.baseURL + this.generalConURL + 'getTransactionId?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&uuid=' + uuid + '&ipAddress=' + '00.00.00.00' 
      + '&callerId=' + '' + '&userName=' + userName);
    }

    // /kiosk/general/getSchedulerKioskPage
    getSchedulerKioskPage(clientCode: string, ccSessionId: string) { 
      let form = {};
      return this.httpClient.post(this.baseURL + this.generalConURL + 'getSchedulerKioskPage?clientCode=' + clientCode  
      + '&sessionId=' + ccSessionId, form);
    }

// *************************************** Authentication Controller *******************************************

    // /scheduler/auth/updateTransaction (old)
    // /kiosk/general/updateTransStateSchedulerKiosk
    updateTransaction(token: string, clientCode: string, device: string, langCode: string, 
      transId: string, pageId: any, ccSessionId: string, scheduleId: any) { 
      return this.httpClient.get(this.schedulerBaseURL + this.authURL + 'updateTransaction?clientCode=' + clientCode 
      + '&token=' + this.tokenVal + '&device=' + device + '&langCode=' + langCode + '&transId=' + transId 
      + '&pageId=' + pageId + '&sessionId=' + ccSessionId + '&scheduleId=' + 1);
    }

    // /scheduler/auth/getDisplayFormatSettings
    getDisplayFormatSettings(token: string, clientCode: string, device: string, langCode: string, 
      transId: string, ccSessionId: string) { 
      return this.httpClient.get(this.schedulerBaseURL + this.authURL + 'getDisplayFormatSettings?clientCode=' + clientCode 
      + '&token=' + this.tokenVal + '&device=' + device + '&langCode=' + langCode + '&transId=' + transId 
      + '&sessionId=' + ccSessionId);
    }


// *************************************** Checkinout Controller *******************************************

  getCheckinApptDetails(clientCode: string, token: any, userId: any, device: string, 
    langCode: string, checkInType: any, searchType: string, confNumber: string, 
    tokenNumber: string, ccSessionId: string, transId: any, scheduleId: any, form: any) {
    
      return this.httpClient.post(this.baseURL + this.checkinoutURL + 'getCheckinApptDetails?clientCode=' + clientCode 
    + '&token=' + this.tokenVal + '&userId=' + userId + '&device=' + device + '&langCode=' + langCode 
    + '&checkInType=' + checkInType + '&searchType=' + searchType + '&confNumber=' + confNumber
    + '&tokenNumber=' + tokenNumber + '&transId=' + transId+ '&scheduleId=' + scheduleId + '&sessionId=' + ccSessionId, form);
  }

  // /service/updateCustomerAndCreateToken
  updateCustomerAndCreateToken(device: string, token: string, clientCode: string, form: any, langCode: string, 
    transId: string | number, userId: string, ccSessionId: string) {
    return this.httpClient.post(this.baseURL + this.checkinoutURL + 'updateCustomerAndCreateToken?device=' + device 
      + '&token=' + this.tokenVal + '&clientCode=' + clientCode + '&langCode=' + langCode + '&transId=' + transId
    + '&userId=' + userId + '&sessionId=' + ccSessionId, form);
  }

  // /service/checkoutToken
  checkoutToken(clientCode: string, checkoutTokenNumber: string | number, device: string, 
    langCode: string, token: string, transId: string | number, userId: string | number, 
    scheduleId: any, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.checkinoutURL + 'checkoutToken?clientCode=' + clientCode 
    + '&tokenId=' + checkoutTokenNumber + '&device=' + device + '&langCode=' + langCode + '&token=' + this.tokenVal 
    + '&transId=' + transId + '&userId=' + userId + '&scheduleId=' + scheduleId + '&sessionId=' + ccSessionId);
  }

  // /service/createToken
  // createToken(device: string, token: string, clientCode: string, scheduleId: string | number, 
  //   form: any, langCode: string, transId: string | number, waitlistId: any, userId: any, ccSessionId: string) {
  //   return this.httpClient.post(this.baseURL + this.checkinoutURL + 'createToken?device=' + device 
  //     + '&token=' + this.tokenVal + '&clientCode=' + clientCode + '&scheduleId=' + scheduleId 
  //     + '&langCode=' + langCode + '&transId=' + transId + '&waitlistId=' + waitlistId 
  //     + '&userId=' + userId + '&sessionId=' + ccSessionId, form);
  // }

  // /service/getBookedTodayAppointments
  getBookedTodayAppointments(clientCode: string, device: string, langCode: string, customerId: string, 
    searchConfirmNum: string, ticket: string | number, token: string, checkInType: string | number, 
    loginParameters: any, transId: string | number, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.checkinoutURL + 'getBookedTodayAppointments?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&customerId=' + customerId 
    + '&confNumber=' + searchConfirmNum + '&ticket=' + ticket + '&token=' + this.tokenVal 
    + '&checkInType=' + checkInType + '&loginParameters=' + loginParameters 
    + '&transId=' + transId + '&sessionId=' + ccSessionId);
  }

  // /service/getKioskSearchFields
  getKioskSearchFields(clientCode: string, langCode: string, device: string, token: string, 
    transId: string | number, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.checkinoutURL + 'getKioskSearchFields?clientCode=' + clientCode 
    + '&langCode=' + langCode + '&device=' + device + '&token=' + this.tokenVal + '&transId=' + transId
    + '&sessionId=' + ccSessionId);
  }
  
  // /service/searchCustomers
  searchCustomers(clientCode: string, device: string, langCode: string, key: string, 
    value: string, offset: string | number, limit: string | number, token: string, 
    transId: string | number, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.checkinoutURL + 'searchCustomers?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&key=' + key + '&value=' + value 
    + '&offset=' + offset + '&limit=' + limit + '&token=' + this.tokenVal + '&transId=' + transId
    + '&sessionId=' + ccSessionId);
  }

  // /service/getPersonalInfo
  getPersonalInfo(clientCode: string, device: string, langCode: string, customerId: string | number, 
    token: string, transId: string | number, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.checkinoutURL + 'getPersonalInfo?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&customerId=' + customerId + '&token=' + this.tokenVal 
    + '&transId=' + transId + '&sessionId=' + ccSessionId);
  }

  // /service/updateCustomerInfo
  updateCustomerInfo(device: string, token: string, clientCode: string, form: any, langCode: string, 
    transId: string | number, ccSessionId: string) {
    return this.httpClient.post(this.baseURL + this.checkinoutURL + 'updateCustomerInfo?device=' + device 
      + '&token=' + this.tokenVal + '&clientCode=' + clientCode + '&langCode=' + langCode + '&transId=' + transId
    + '&sessionId=' + ccSessionId, form);
  }

  // /service/getHomePageFields ---> Why locationId, resourceId, departmentId
  // getHomePageFields(clientCode: string, device: string, langCode: string, token: string, 
  //   isMobile: string, ccSessionId: string) {
  //   return this.httpClient.get(this.baseURL + 'getHomePageFields?clientCode=' + clientCode 
  //   + '&device=' + device + '&langCode=' + langCode + '&token=' + this.tokenVal + '&isMobile=' + isMobile 
  //   + '&sessionId=' + ccSessionId);
  // }
  
  // /service/loginAuthenticateForKioskCheckTokenStatus
  loginAuthenticateForKioskCheckTokenStatus(form: any, clientCode: string, device: string, langCode: string, 
    token: string, transId: string | number, isMobile: string, ccSessionId: string) {
    return this.httpClient.post(this.baseURL + 'loginAuthenticateForKioskCheckTokenStatus?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&token=' + this.tokenVal + '&transId=' + transId 
      + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId, form);
  }  

  // *************************************** Walk In Appt Controller *******************************************

  holdFirstAvailableApptForWalkin(clientCode: string, device: string, langCode: string, 
    locationId: any, serviceId: any, departmentId: any, transId: string | number, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.walkInURL + 'holdFirstAvailableApptForWalkin?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&locationId=' + locationId + '&ServiceId=' + serviceId 
    + '&departmentId=' + departmentId + '&transId=' + transId + '&sessionId=' + ccSessionId);
  }

  getServicesForWalkinIntake(clientCode: string, device: string, langCode: string, 
    locationId: any, isMobile: string, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.walkInURL + 'getServicesForWalkinIntake?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&locationId=' + locationId 
    + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  }

  // *************************************** Scheduler Page Controller *******************************************


  // /service/getOnlineDisplayItems
  getOnlineDisplayItems(clientCode: string, langCode: string, device: string, ccSessionId: string) {
    return this.httpClient.get(this.schedulerBaseURL + this.schPageURL + 'getOnlineDisplayItems?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&sessionId=' + ccSessionId);
  }
  
  // /service/getOnlinePageFields
  getOnlinePageFields(clientCode: string, langCode: string, device: string, process: string, ccSessionId: string) {
    return this.httpClient.get(this.schedulerBaseURL + this.schPageURL + 'getOnlinePageFields?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&process=' + process + '&sessionId=' + ccSessionId);
  }

  // /service/getOnlineLandingPage
  getOnlineLandingPage(clientCode: string, langCode: string, device: string, isMobile: string, ccSessionId: string) {
    return this.httpClient.get(this.schedulerBaseURL + this.schPageURL + 'getOnlineLandingPage?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&sessionId=' + ccSessionId);
  }

  // /service/getOnlineSteps
  getOnlineSteps(clientCode: string, langCode: string, device: string, isMobile: string, ccSessionId: string) {
    return this.httpClient.get(this.schedulerBaseURL + this.schPageURL + 'getOnlineSteps?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&sessionId=' + ccSessionId);
  }

  // *************************************** Scheduler Appt Controller *******************************************

  // /service/loginAuthenticateAndUpdate
  loginAuthenticateAndUpdate(form: any, token: any, clientCode: string, langCode: string, 
    device: string, transId: any, scheduleId: any, ccSessionId: string) {
    return this.httpClient.post(this.schedulerBaseURL + this.authURL + 'loginAuthenticateAndUpdate?clientCode=' + clientCode 
      + '&token=' + this.tokenVal + '&langCode=' + langCode + '&device=' + device 
      + '&transId=' + transId + '&scheduleId=' + scheduleId  + '&sessionId=' + ccSessionId, form);
  }

  releaseHoldAppointment(clientCode: string, token: string, device: string, scheduleId: string | number,
    langCode: string, transId: any, ccSessionId: string) {
    return this.httpClient.get(this.schedulerBaseURL + this.schApptURL + 'releaseHoldAppointment?clientCode=' + clientCode 
    + '&token=' + this.tokenVal + '&device=' + device + '&scheduleId=' + scheduleId + '&sessionId=' + ccSessionId);
    }

    verifyIdentity(clientCode: string, device: string, token: string, langCode: string,
      transId: any, ccSessionId: string, form: any) {
      return this.httpClient.post(this.schedulerBaseURL + this.authURL + 'verifyIdentity?clientCode=' + clientCode 
      + '&device=' + device + '&token=' + this.tokenVal + '&langCode=' + langCode + '&transId=' + transId
      + '&sessionId=' + ccSessionId, form);
    }

    bookAppointment(clientCode: string, langCode: string, device: string, token: any, 
      scheduleId: any, customerId: any, transId: any, ccSessionId: string) {
      return this.httpClient.get(this.schedulerBaseURL + this.schApptURL + 'bookAppointment?clientCode=' + clientCode 
        + '&langCode=' + langCode + '&device=' + device + '&token=' + this.tokenVal + '&scheduleId=' + scheduleId 
        + '&customerId=' + customerId + '&transId=' + transId + '&sessionId=' + ccSessionId);
    }

    // /service/getAppointmentVerify
    getAppointmentVerify(clientCode: string, token: string, device: string, scheduleId: string | number,
      langCode: string, transId: any, ccSessionId: string) {
      return this.httpClient.get(this.schedulerBaseURL + this.schApptURL + 'getAppointmentVerify?clientCode=' + clientCode 
      + '&token=' + this.tokenVal + '&device=' + device + '&scheduleId=' + scheduleId + '&langCode=' + langCode 
      + '&transId=' + transId + '&sessionId=' + ccSessionId);
      }

  // *************************************** Survey Controller *******************************************

  // /survey/loginauthenticateForSurveyAnonymous 
  loginauthenticateForSurveyAnonymous(form: any, clientCode: string, device: string, langCode: string, 
    token: string, transId: string | number, ccSessionId: string) {
    return this.httpClient.post(this.baseURL + this.surveyURL + 'loginauthenticateForSurveyAnonymous?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&token=' + this.tokenVal + '&transId=' + transId 
      + '&sessionId=' + ccSessionId, form);
  }

  // /survey/getSurveyReportForms
  getSurveyReportForms(clientCode: string, langCode: string, device: string, 
    token: any, folderId: any, surveyId: any, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.surveyURL + 'getSurveyReportForms?clientCode=' + clientCode 
    + '&langCode=' + langCode + '&device=' + device + '&token=' + this.tokenVal 
    + '&folderId=' + folderId + '&surveyId=' + surveyId + '&sessionId=' + ccSessionId);
  }

  // /survey/updateCustomerSurveyReport
  updateCustomerSurveyReport(form: any, token: string, clientCode: string, device: string, 
    langCode: string, transId: any, ccSessionId: string) {
    return this.httpClient.post(this.baseURL + this.surveyURL + 'updateCustomerSurveyReport?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&token=' + this.tokenVal + '&transId=' + transId 
    + '&sessionId=' + ccSessionId, form);
  }

  // ************************************ Intake Forms Controller *****************************************

  // /service/loginauthenticateForCustomerRegistration
  loginauthenticateForCustomerRegistration(form: any, clientCode: string, id: any, device: string, langCode: string,
    transId: any, token: string, ccSessionId: string) {
    return this.httpClient.post(this.baseURL + this.inatkeURL + 'loginauthenticateForCustomerRegistration?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&transId=' + transId 
    + '&token=' + this.tokenVal + '&sessionId=' + ccSessionId, form);
  }
  
  // /service/getCustomerDocuments
  getCustomerDocuments(clientCode: string, device: string, langCode: string, 
    transId: any, token: string, ccSessionId: string, isMobile: string) {
    return this.httpClient.get(this.baseURL + this.inatkeURL + 'getCustomerDocuments?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&transId=' + transId 
    + '&token=' + this.tokenVal + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  }

  // /service/getCustomerRegistration
  getCustomerRegistration(clientCode: string, device: string, langCode: string, transId: any, 
    token: string, documentId: string, customerId: string, scheduleId: string, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.inatkeURL + 'getCustomerRegistration?clientCode=' + clientCode 
    + '&device=' + device + '&langCode=' + langCode + '&transId=' + transId + '&token=' + this.tokenVal 
    + '&documentId=' + documentId + '&customerId=' + customerId + '&scheduleId=' + scheduleId 
    + '&sessionId=' + ccSessionId);
  }
  
  // /service/getCustomerFormData
  getCustomerFormData(clientCode: string, customerId: string | number, device: string, langCode: string, 
    transId: any, token: string, documentId: string, scheduleId: string | number, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.inatkeURL + 'getCustomerFormData?clientCode=' + clientCode 
    + '&customerId=' + customerId + '&device=' + device + '&langCode=' + langCode + '&transId=' + transId 
    + '&token=' + this.tokenVal + '&documentId=' + documentId + '&scheduleId=' + scheduleId + '&sessionId=' + ccSessionId);
  }
  
  // /service/updateCustomerMetaInfo
  updateCustomerMetaInfo(form: any, clientCode: string,  device: string, langCode: string, 
    transId: any, token: string, ccSessionId: string) { 
    return this.httpClient.post(this.baseURL + this.inatkeURL + 'updateCustomerMetaInfo?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&transId=' + transId + '&token=' + this.tokenVal 
      + '&sessionId=' + ccSessionId, form);
  }
  
  

  // ****************************************** Doc Scan **********************************************
  
  // getOnlinePageFields use this instead of getCustomerUpdateDetails (device = "online" process = "docscan")
  // getCustomerUpdateDetails(clientCode: string, langCode: string, device: string, isMobile: string, 
  //   ccSessionId: string) { 
  //   return this.httpClient.get(this.baseURL + this.docbaseURL + 'getCustomerUpdateDetails?clientCode=' + clientCode 
  //   + '&langCode=' + langCode + '&device=' + device + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  // }
  
  loginAuthenticationForFileUpload(form: any, clientCode: string, token: string, device: string, 
    langCode: string, ccSessionId: string, transId: string, scheduleId: any, searchType: any) { 
      
    return this.httpClient.post(this.baseURL + this.docbaseURL + 'loginAuthenticationForFileUpload?clientCode=' + clientCode 
    + '&token=' + this.tokenVal + '&device=' + device + '&langcode=' + langCode + '&sessionId=' + ccSessionId 
    + '&transId=' + transId + '&scheduleId=' + scheduleId + '&searchType=' + searchType, form);
  }
  
  getDocumentUploadSlots(clientCode: string, device: string, langCode: string, ccSessionId: string) { // provides the list of available document slots for the client
    return this.httpClient.get(this.baseURL + this.docbaseURL + 'getDocumentUploadSlots?clientCode=' + clientCode 
      + '&device=' + device + '&langCode=' + langCode + '&sessionId=' + ccSessionId);
  }
  
  documentSlotUpload(form: any, clientCode: string, scheduleId: any, fileName: string, 
    slotId: any, newFileFormat: any, token: any, device: string, langCode: string, 
    ccSessionId: any, transId: any) { 
    return this.httpClient.post(this.baseURL + this.docbaseURL + 'documentSlotUpload?clientCode=' + clientCode 
      + '&scheduleId=' + scheduleId + '&fileName=' + fileName + '&slotId=' + slotId 
      + '&newFileFormat=' + newFileFormat + '&token=' + this.tokenVal + '&device=' + device 
      + '&langCode=' + langCode + '&sessionId=' + ccSessionId + '&transId=' + transId, form);
  }

  // documentSlotUpload(formData: any, clientCode: string, scheduleId: string | number, fileName: string, 
  //   filePath: string, slotId: string, newFileFormat: string, token: any, device: string, langCode: string, 
  //   ccSessionId: string, transId: string) { // uploads the file with slot id to server with scheduleId
    
  //     let URL = this.baseURL + this.docbaseURL + 'documentSlotUpload?clientCode=' + clientCode 
  //   + '&scheduleId=' + scheduleId + '&fileName=' + fileName + '&slotId=' + slotId + '&newFileFormat=' + newFileFormat 
  //   + '&token=' + this.tokenVal + '&device=' + device + '&langcode=' + langCode + '&sessionId=' + ccSessionId 
  //   + '&transId=' + transId;
  //   console.log("documentSlotUpload URL :: ", URL);

  //     return this.httpClient.post(URL, formData);
  // }
  
  documentSlotUploadWithCustomerId(formData: any, clientCode: string, customerId: string | number, fileName: string, 
    filePath: string, slotId: string, newFileFormat: string, token: any, device: string, langCode: string, 
    ccSessionId: string, transId: string) { // uploads the file with slot id to server with customerId
    return this.httpClient.post(this.baseURL + this.docbaseURL + 'documentSlotUploadWithCustomerId?clientCode=' + clientCode 
    + '&customerId=' + customerId + '&fileName=' + fileName + '&slotId=' + slotId + '&newFileFormat=' + newFileFormat 
    + '&token=' + this.tokenVal + '&device=' + device + '&langcode=' + langCode + '&sessionId=' + ccSessionId 
    + '&transId=' + transId, formData);
  }
  
  getDocumentListGroupBySlots(clientCode: string, scheduleId: string | number, token: any, device: string, 
    langCode: string, ccSessionId: string, transId: any) { // list the documents uploaded for the schedule ID along with slot details
    return this.httpClient.get(this.baseURL + this.docbaseURL + 'getDocumentListGroupBySlots?clientCode=' + clientCode 
    + '&scheduleId=' + scheduleId + '&token=' + this.tokenVal + '&device=' + device + '&langcode=' + langCode 
    + '&sessionId=' + ccSessionId + '&transId=' + transId);
  }
  
  getCustomerDocumentListGroupBySlots(clientCode: string, customerId: string | number, token: any, 
    device: string, langCode: string, ccSessionId: string, transId: any) { // list the docs uploaded by customer without customer id
    return this.httpClient.get(this.baseURL + this.docbaseURL + 'getCustomerDocumentListGroupBySlots?clientCode=' + clientCode 
    + '&customerId=' + customerId + '&token=' + this.tokenVal + '&device=' + device + '&langcode=' + langCode 
    + '&sessionId=' + ccSessionId + '&transId=' + transId);
  }
  
  deleteDocument(clientCode: string, docFileId: string | number, scheduleId: string | number, device: string, 
    fileName: string, token: string, langCode: any, ccSessionId: string, transId: any) {
    return this.httpClient.delete(this.baseURL + this.docbaseURL + 'deleteDocument?clientCode=' + clientCode 
    + '&documentFileId=' + docFileId  + '&scheduleId=' + scheduleId + '&fileName=' + fileName + '&device=' + device 
    + '&token=' + this.tokenVal + '&langcode=' + langCode + '&sessionId=' + ccSessionId + '&transId=' + transId);
  }
  
  isDocumentFileExists(clientCode: string, documentFileId: string, device: string, isMobile: string, 
    ccSessionId: string) {
    return this.httpClient.get(this.baseURL + this.docbaseURL + 'isDocumentFileExists?clientCode=' + clientCode 
    + '&documentFileId=' + documentFileId + '&device=' + device + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  }
  
  
  // ******************* Scheduler **********************
  
  getCompanyList(clientCode: string, langCode: string, transId: string | number, token: string,
     device: string, isMobile: string, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + 'getCompanyList?clientCode=' + clientCode 
    + '&langCode=' + langCode + '&transId=' + transId + '&token=' + this.tokenVal + '&device=' + device 
    + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  }
  
  getProcedureList(clientCode: string, langCode: string, transId: string | number, token: string, 
    device: string, companyId: string | number, isMobile: string, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + 'getProcedureList?clientCode=' + clientCode 
    + '&langCode=' + langCode + '&transId=' + transId + '&token=' + this.tokenVal + '&device=' + device 
    + '&companyId=' + companyId + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  }
  
  getLocationList(clientCode: string, langCode: string, transId: string | number, token: string, 
    device: string, procedureId: string | number, isMobile: string, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + 'getLocationList?clientCode=' + clientCode 
    + '&langCode=' + langCode + '&transId=' + transId + '&token=' + this.tokenVal + '&device=' + device 
    + '&procedureId=' + procedureId + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  }
  
  getDepartmentList(clientCode: string, langCode: string, transId: string | number, token: string, 
    device: string, locationId: string | number, isMobile: string, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + 'getDepartmentList?clientCode=' + clientCode 
    + '&langCode=' + langCode + '&transId=' + transId + '&token=' + this.tokenVal + '&device=' + device 
    + '&locationId=' + locationId + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  }
  
  getResourceList(clientCode: string, langCode: string, transId: string | number, token: string, 
    device: string, locationId: string | number, departmentId: string | number, isMobile: string, 
    ccSessionId: string) {
    return this.httpClient.get(this.baseURL + 'getResourceList?clientCode=' + clientCode 
    + '&langCode=' + langCode + '&transId=' + transId + '&token=' + this.tokenVal + '&device=' + device 
    + '&locationId=' + locationId + '&departmentId=' + departmentId + '&isMobile=' + isMobile 
    + '&sessionId=' + ccSessionId);
  }
  
  getServiceList(clientCode: string, langCode: string, transId: string | number, token: string, 
    device: string, locationId: string | number, departmentId: string | number, resourceId: string | number, 
    isMobile: string, ccSessionId: string) {
    return this.httpClient.get(this.baseURL + 'getServiceList?clientCode=' + clientCode 
    + '&langCode=' + langCode + '&transId=' + transId + '&token=' + this.tokenVal + '&device=' + device 
    + '&locationId=' + locationId + '&departmentId=' + departmentId + '&resourceId=' + resourceId 
    + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  }
  

  // ****************************************** Old APIs *******************************************

  // /service/getClientInfoAndTransId -- Not required if used getTransactionId
  // /service/getTransactionId
  // getClientInfoAndTransId(clientCode: string, device: string, langCode: string, uuid: string, 
  //   userName: string, token: string, isMobile: string, ccSessionId: string) {
  //   return this.httpClient.get(this.baseURL + 'getClientInfoAndTransId?clientCode=' + clientCode 
  //   + '&device=' + device + '&langCode=' + langCode + '&uuid=' + uuid + '&ipAddress=' + '' 
  //   + '&callerId=' + '' + '&userName=' + userName + '&token=' + this.tokenVal + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  // }
  
  // /service/getLocationDetailsById -- Not required
  // getLocationDetailsById(clientCode: string, locationId: string | number, 
  //   device: string, langCode: string, transId: string | number, token: string, 
  //   isMobile: string, ccSessionId: string) {
  //   return this.httpClient.get(this.baseURL + 'getLocationDetailsById?clientCode=' + clientCode 
  //   + '&id=' + locationId + '&device=' + device + '&langCode=' + langCode + '&transId=' + transId 
  //   + '&token=' + token+ '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  // }

  // releaseHoldAppointment(clientCode: string, token: string, device: string, scheduleId: string | number, 
  //   isMobile: string, ccSessionId: string) {
  //   return this.httpClient.get(this.baseURL + 'releaseHoldAppointment?clientCode=' + clientCode 
  //   + '&token=' + this.tokenVal + '&device=' + device + '&scheduleId=' + scheduleId + '&isMobile=' + isMobile 
  //   + '&sessionId=' + ccSessionId);
  // }
  
  // bookAppointment(clientCode: string, device: string, token: string, form: any, 
  //   isMobile: string, ccSessionId: string) {
  //   return this.httpClient.post(this.baseURL + 'bookAppointment?clientCode=' + clientCode 
  //   + '&device=' + device + '&token=' + this.tokenVal + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId, form);
  // }

  // /service/updateSurveyReport
  // updateSurveyReport(form: any, token: string, clientCode: string, device: string, 
  //   langCode: string,  isMobile: string, ccSessionId: string) {
  //   return this.httpClient.post(this.baseURL + 'updateSurveyReport?clientCode=' + clientCode 
  //   + '&device=' + device + '&langCode=' + langCode + '&token=' + this.tokenVal + '&isMobile=' + isMobile 
  //   + '&sessionId=' + ccSessionId, form);
  // }

  // /service/getApptStatusPageFields --> not using
  // getApptStatusPageFields(clientCode: string, device: string, langCode: string, token: string, 
  //   isMobile: string, ccSessionId: string) {
  //   return this.httpClient.get(this.baseURL + 'getApptStatusPageFields?clientCode=' + clientCode 
  //   + '&device=' + device + '&langCode=' + langCode + '&token=' + this.tokenVal + '&isMobile=' + isMobile 
  //   + '&sessionId=' + ccSessionId);
  // }
  
  // /service/getWaitingTime -- Not Using
  // getWaitingTime(device: string, token: string, clientCode: string, scheduleId: string | number, 
  //   langCode: string, isMobile: string, ccSessionId: string) {
  //   return this.httpClient.get(this.baseURL + 'getWaitingTime?device=' + device + '&token=' + this.tokenVal 
  //   + '&clientCode=' + clientCode + '&scheduleId=' + scheduleId + '&langCode=' + langCode 
  //   + '&isMobile=' + isMobile + '&sessionId=' + ccSessionId);
  // }
}
