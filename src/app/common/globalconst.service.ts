import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalconstService {
  
  public static ccSessionId: "";
  public static isMobile: string = 'Y';
  public static token: any = 0;
  
  public static homeTitle: string;
  public static clientCode: string;
  public static clientName: string;
  public static clientLogoURL: string;
  public static internetErrorMessage: string = "Please check your internet connection.";
  public static errorMessage: string = "Please try again later.";
  
  public static locationId: any;
  public static departmentId: any = 1;
  public static procedureId: any = 1;
  public static resourceId: any = 1;
  public static serviceId: any = 1;
  public static companyId: any = 1;
  public static checkinTokenNumber: any;
  public static scheduleId: any = 1;
  public static transId: any = 0;
  public static customerId: any;
  public static checkoutTokenNumber: any;
  public static searchConfirmNum: any;
  
  public static headerLocationName: string;
  public static locationName: string;
  public static loginUserId: string;
  public static tokenNumber: string;
  public static userName: string;
  public static password: string;
  public static device: string = "kiosk";
  public static schdevice: string = "mobile";
  public static onlinedevice: string = "online";
  public static langCode: string = "us-en";
  public static md5password: string;
  public static uuid: string = "";
  public static displayDateTime: string;
  public static checkinFlagId: string;
  public static callHelpFlag: boolean = false;
  public static canBeep: string;
  public static checkoutWaitingTime: string;
  public static checkinWaitingTime: string;
  public static sameDateFlag: any;
  public static isCheckedOut: any;
  // public static isCheckedOutMessage: any;
  
  public static displayFlags = new Array();
  public static getCustomerInfoData = new Array();
  public static getMobilePageFieldsData = new Array();
  public static checkoutTokenData = new Array();
  public static bookedAppmntDetails = new Array();
  public static bookedAppmntCustomerInfo = new Array();
  public static checkoutAppmntDetails = new Array();
  public static checkoutPageFields = new Array();
  public static selectedAppsList = new Array();
  public static homePageSelectedAppLabels = new Array();
  public static homePageFields = new Array();
  
  public static tokenConfirmationData = new Array();
  public static checkWaitlistStatusData = new Array();

	public static kioskMobilePageStates = new Array();

  public static alpha: string = "a-zA-Z"; 
  public static digits: string = "0-9";
  public static comma: string = "\,";
  public static space: string = " ";
  public static single_quote: string = "\'";
  public static hyphen: string = "\-";
  public static period: string = "\.";
  public static ampersand: string = "\&";
  public static percentage: string = "\%";
  public static pound: string = "\#";
  public static at: string = "\@";
  public static apostrophe: string = "\'";
  public static dollar: string = "\$";
  public static star: string = "\*";
  public static quote: string = "\'"; 
  public static dot: string = "\.";
  public static double_quote: string = "\"";
  public static amp: string = "\&";
  public static left_parenthesis: string = "\(";
  public static right_parenthesis: string = "\)";
  
  public static numeric: string = "[0-9]+$";
  public static inphone: string = "^[0-9]{10}$";
  public static phone: string = "^[0-9]{10}$";
  // inphone = "/^\d{3}?[-. ]?\d{3}?[-. ]?\d{4}$/g";
  public static usphone: string = "/^\d{3}[-]?\d{3}[-]?\d{4}$/g";
  public static email: string = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$";
  
  public static REGEX_PATTERN_START: string = "^(";
  public static REGEX_PATTERN_END: string = ")$";
  public static PATTERN_START: string = "[";
  public static PATTERN_END: string = "]*";
  
  public static VALIDATION_RULE_ALPHA: string = "alpha";
  public static VALIDATION_RULE_DIGITS: string = "digits";
  public static VALIDATION_RULE_NUMERIC: string = "numeric";
  public static VALIDATION_RULE_COMMA: string = "comma";
  public static VALIDATION_RULE_SPACE: string = "space";
  public static VALIDATION_RULE_SINGLE_QUOTE: string = "single-quote";
  public static VALIDATION_RULE_SINGLEQUOTE: string = "singlequote";
  public static VALIDATION_RULE_QUOTE: string = "quote";
  public static VALIDATION_RULE_HYPEN: string = "hypen";
  public static VALIDATION_RULE_PERIOD: string = "period";
  public static VALIDATION_RULE_AMPERSAND: string = "ampersand";
  public static VALIDATION_RULE_PERCENTAGE: string = "percentage";
  public static VALIDATION_RULE_POUND: string = "pound";
  public static VALIDATION_RULE_AT: string = "at";
  public static VALIDATION_RULE_APOSTROPHE: string = "apostrophe";
  public static VALIDATION_RULE_DOLLAR: string = "dollar";
  public static VALIDATION_RULE_STAR: string = "star";
  
  public static VALIDATION_RULE_DOT: string = "dot";
  public static VALIDATION_RULE_DOUBLE_QUOTE: string = "double-quote";
  public static VALIDATION_RULE_DOUBLEQUOTE: string = "doublequote";    
  public static VALIDATION_RULE_AMP: string = "amp";
  public static VALIDATION_RULE_LEFT_PARENTHESIS: string = "left_parenthesis";
  public static VALIDATION_RULE_LEFTPARENTHESIS: string = "leftparenthesis";
  public static VALIDATION_RULE_RIGHT_PARENTHESIS: string = "right_parenthesis";
  public static VALIDATION_RULE_RIGHTPARENTHESIS: string = "rightparenthesis";
  
  public static VALIDATION_RULE_PHONE: string = "phone";
  public static VALIDATION_RULE_IN_PHONE: string = "in-phone";
  public static VALIDATION_RULE_US_PHONE: string = "us-phone";
  public static VALIDATION_RULE_EMAIL: string = "email";
  
  
  //  ********************************************************************
  //  **************************** Doc Scan ******************************
  
  // public static device: string = "video";
  public static slotId: string = null;
  public static slotName: string = null;
  public static clientLogo: string = null;
  public static docdevice: string = "video";
  
  
  public static scanResult: string = null;
  public static scanImagesArray = new Array();
  
  
  //  ********************************************************************
  //  **************************** Scheduler ******************************
  
  public static closedPageContent: string = null;
  public static apptCount: string = null;
  public static selectedDate: string = null;
  
  public static documentId: number = 0;
  
  public static getCompanyListData = new Array();
  public static getProcedureListData = new Array();
  public static getLocationListData = new Array();
  public static getDepartmentListData = new Array();
  public static getResourceListData = new Array();
  public static getServiceListData = new Array();
  
  public static getAvailableDatesData = new Array();
  public static getAvailableTimesData = new Array();
  
  public static getMobilePageFieldsLabels = new Array();
  
  public static getVerifyPageData = new Array();
  public static getVerifyPageDataLabels = new Array();
  
  public static bookAppointmentPageData = new Array();
  public static bookAppointmentPageLabels = new Array();
  
  public static getIconAndButtonLabelsData = new Array();
  public static getLocResSerInfoServiceInfo = new Array();
  public static getLocResSerInfoServiceData = new Array();
  public static upcomingApptsArray = new Array();
  public static upcomingApptsLabelsArray = new Array();
  
  public static locationTabDetails = new Array();
  public static messageTabDetails = new Array();
  public static documentTabDetails = new Array();
  
  
}
