import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ModalController, AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

import { CompanylistPage } from '../listscreens/companylist/companylist.page';
import { ProcedurelistPage } from '../listscreens/procedurelist/procedurelist.page';
import { LocationlistPage } from '../listscreens/locationlist/locationlist.page';
import { DepartmentlistPage } from '../listscreens/departmentlist/departmentlist.page';
import { ResourcelistPage } from '../listscreens/resourcelist/resourcelist.page';
import { ServicelistPage } from '../listscreens/servicelist/servicelist.page';


@Component({
    selector: 'app-walk-in-service',
    templateUrl: './walk-in-service.page.html',
    styleUrls: ['./walk-in-service.page.scss'],
    standalone: false
})
export class WalkInServicePage implements OnInit {

  appVersion: any;
  
    serviceInfo: any;
    serviceData: any;
    dropDownInit: any;
  
    compLblDD: any;
    procLblDD: any;
    loctLblDD: any;
    deptLblDD: any;
    rescLblDD: any;
    servLblDD: any;
  
    selectionErrorFlag: boolean = false;
  
    compIcon: boolean = false;
    procIcon: boolean = false;
    loctIcon: boolean = false;
    deptIcon: boolean = false;
    servIcon: boolean = false;
    rescIcon: boolean = false;
  
    tabBarLabels = new Array();
    todaydate: any;
    todaytime: any;
    homeTitle: any;
    callHelpFlag: any;
    clientLogoURL: any;
  
    screenId: any;
  
    compLoadFlag: boolean = false;
    procLoadFlag: boolean = false;
    loctLoadFlag: boolean = false;
    deptLoadFlag: boolean = false;
    servLoadFlag: boolean = false;
    rescLoadFlag: boolean = false;
    
    compListLength: any;
    procListLength: any;
    loctListLength: any;
    deptListLength: any;
    rescListLength: any;
    servListLength: any;
  
    locationName: any;
    loadFlag: boolean = false;
  
    constructor(
      public httpClient: HttpClient,
      public alertController: AlertController,
      public modalController: ModalController,
      private router: Router,
      private activatedRoute: ActivatedRoute,
      private storage: Storage,
      private appresourceService: AppresourceService,
      private globalserviceService: GlobalserviceService,
      private loadingService: LoadingService,
      ) {
        GlobalconstService.companyId = '1';
        GlobalconstService.procedureId = '1';
        // GlobalconstService.locationId = '1';
        GlobalconstService.departmentId = '1';
        GlobalconstService.resourceId = '1';
        GlobalconstService.serviceId = '1';
  
        this.dropDownInit = "Select";
        this.locationName = GlobalconstService.headerLocationName;
        this.loadFlag = false;

        this.storage.get('onlineStepsData').then((stepsData) => {
          console.log("stepsData :: ", stepsData);
          stepsData.forEach((item: any) => {
            if (item.type === "walkin" && item.folderName === "service-selection") {
               this.serviceData = item;
            }
          })
          this.storage.get('clientcode').then((clientcode) => {
          GlobalconstService.clientCode = clientcode;
        });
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
              if (item.pageName === "Book - Select Service") {
                  pageId = item.id;
              }
          });
          this.globalserviceService.updateTransaction(pageId);
      }); 
    }
  
    ngOnInit() {
      this.compLblDD = this.dropDownInit;
      this.procLblDD = this.dropDownInit;
      this.loctLblDD = this.dropDownInit;
      this.deptLblDD = this.dropDownInit;
      this.rescLblDD = this.dropDownInit;
      this.servLblDD = this.dropDownInit;

      this.getOnlineDisplayItems();
    }
  
    ionViewWillEnter() {
      this.appVersion = this.globalserviceService.appVersion();
      this.startTime();
      this.callHelpFlag = GlobalconstService.callHelpFlag;
      this.homeTitle = GlobalconstService.homeTitle;
      this.clientLogoURL = GlobalconstService.clientLogoURL;
  
      this.activatedRoute.queryParams.subscribe((res)=>{
        this.screenId = res.screenId;
        // screenId == 1 --> From landing
        // screenId == 2 --> From token
      });
    }
    
    ionViewWillAppear() {
      this.compIcon = false;
      this.procIcon = false;
      // this.loctIcon = false;
      this.deptIcon = false;
      this.servIcon = false;
      this.rescIcon = false;
    }
  
    getOnlineDisplayItems() {
      this.appresourceService.getOnlineDisplayItems(GlobalconstService.clientCode, GlobalconstService.langCode, 
        GlobalconstService.onlinedevice, GlobalconstService.ccSessionId).subscribe((response: any) => {
        console.log("getOnlineDisplayItems :: ", response);
        
        if (response.status) {
          this.globalserviceService.addKiosklogging("Going to WalkIn Services Page", "Calling inside getOnlineDisplayItems", "getOnlineDisplayItems", "", "WalkIn Services");

          this.serviceInfo = response.data;

          // this.storage.get('onlineStepsData').then((stepsData) => {
          //   console.log("stepsData :: ", stepsData);
          //   stepsData.forEach((item: any) => {
          //     if (item.type === "walkin" && item.folderName === "service-selection") {
          //        this.serviceData = item;
          //     }
          //   })
          // })

          if(this.serviceInfo.displayCompany == 'Y') {
            this.compLoadFlag = true;
            this.getCompanyList(1);
          }
           if(this.serviceInfo.displayProcedure == 'Y') {
            this.procLoadFlag = true;
            this.getProcedureList(1);
          }
          //  if(this.serviceInfo.displayLocation == 'Y') {
          //   this.loctLoadFlag = true;
          //   this.getLocationList(1);
          // }
           if(this.serviceInfo.displayDepartment == 'Y') {
            this.deptLoadFlag = true;
            this.getDepartmentList(1);
          }
           if(this.serviceInfo.displayResource == 'Y') {
            this.rescLoadFlag = true;
            this.getResourceList(1);
          }
           if(this.serviceInfo.displayService == 'Y') {
            this.servLoadFlag = true;
            this.getServiceList(1);
          }

          this.loadFlag = true;
        }
        else {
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
      
    // *********************** Button Clicks *************************
  
      companyClicked() {
        if(this.compListLength > 0) {
          this.presentModal(1);
        }
        else {
          this.getCompanyList(2);
        }
      }
      
      procedureClicked() {
        if(this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y"){
          alert("Please select above dropdown");
        } 
        else {
          if(this.procListLength > 0) {
            this.presentModal(2);
          }
          else {
            this.getProcedureList(2);
          }
        }
      }
      
      // locationClicked() {
      //   if((this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y") || 
      //   (this.procLblDD === this.dropDownInit) && this.serviceInfo.displayProcedure == "Y")){
      //     alert("Please select above dropdown");
      //   } 
      //   else {
      //     if(this.loctListLength == 1) {
      //       this.presentModal(3);
      //     }
      //     else {
      //       this.getLocationList(2);
      //     }
      //   }
      // }
      
      deaprtmentClicked() {
        if((this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y") || 
        (this.procLblDD === this.dropDownInit && this.serviceInfo.displayProcedure == "Y")
        ){
          // (this.loctLblDD === this.dropDownInit && this.serviceInfo.displayLocation == "Y")){
          alert("Please select above dropdown");
        } else {
          if(this.deptListLength > 0) {
            this.presentModal(4);
          }
          else {
          this.getDepartmentList(2);
          }
        }
      }
      
      resourceClicked() {
        if((this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y") || 
        (this.procLblDD === this.dropDownInit && this.serviceInfo.displayProcedure == "Y") || 
        // (this.loctLblDD === this.dropDownInit && this.serviceInfo.displayLocation == "Y") ||
        (this.deptLblDD === this.dropDownInit && this.serviceInfo.displayDepartment == "Y")){
          alert("Please select above dropdown");
        } else {
          if(this.rescListLength == 1) {
            this.presentModal(5);
          }
          else {
            this.getResourceList(2);
          }
        }
      }
      
      serviceClicked() {
        if((this.compLblDD === this.dropDownInit && this.serviceInfo.displayCompany == "Y") || 
        (this.procLblDD === this.dropDownInit && this.serviceInfo.displayProcedure == "Y") || 
        // (this.loctLblDD === this.dropDownInit && this.serviceInfo.displayLocation == "Y") ||
        (this.deptLblDD === this.dropDownInit && this.serviceInfo.displayDepartment == "Y") ||
        (this.rescLblDD === this.dropDownInit && this.serviceInfo.displayResource == "Y")){
          alert("Please select above dropdown");
        } 
        else {
          if(this.servListLength == 1) {
            this.presentModal(6);
          }
          else {
            this.getServiceList(2);
          }
        }
      }
    
    // *********************** API Calls *************************
  
    getCompanyList(id: number) {
      if (id == 2) {
        this.loadingService.present();
      }
      this.appresourceService.getCompanyList(GlobalconstService.clientCode, GlobalconstService.langCode, 
        GlobalconstService.transId, GlobalconstService.token, GlobalconstService.device, 
        GlobalconstService.isMobile, GlobalconstService.ccSessionId)
      .subscribe((result) => {
        console.log("getCompanyList :: ", result);
        
        let response = result['data'];
        
        if (response.status) {
          if (id == 2) {
            this.loadingService.dismiss();
          }
  
          GlobalconstService.getCompanyListData = response.companyList;
          this.compListLength = response.companyList.length;
          
          if(response.companyList.length == 1){
            this.compLblDD = response.companyList[0].companyNameOnline;
            GlobalconstService.companyId = response.companyList[0].companyId;
            this.compIcon = true;
            
            // if(this.serviceInfo.displayProcedure == 'Y' && !this.procLoadFlag) {
            //   this.getProcedureList(1);
            // }
            // else if(this.serviceInfo.displayLocation == 'Y' && !this.loctLoadFlag) {
            //   this.getLocationList(1);
            // }
          }else {
            if (id == 2) {
              this.presentModal(1);
            }
          }
        }
        else {
          this.loadingService.dismiss();
              this.errorAlert(response.message);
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
    kkkk
    getProcedureList(id: number) {
      if (id == 2) {
        this.loadingService.present();
      }
      this.appresourceService.getProcedureList(GlobalconstService.clientCode, GlobalconstService.langCode, 
        GlobalconstService.transId, GlobalconstService.token, GlobalconstService.device, 
        GlobalconstService.companyId, GlobalconstService.isMobile, GlobalconstService.ccSessionId)
      .subscribe((result) => {
        console.log("getProcedureList :: ", result);
        // this.loadingService.dismiss();
        
        let response = result['data'];
        
        if (response.status) {
          if (id == 2) {
            this.loadingService.dismiss();
          }
          GlobalconstService.getProcedureListData = response.procedureList;
          this.procListLength = response.procedureList.length;
          
          if(response.procedureList.length == 1){
            this.procLblDD = response.procedureList[0].procedureNameOnline;
            GlobalconstService.procedureId = response.procedureList[0].procedureId;
            this.procIcon = true;
  
            // if(this.serviceInfo.displayLocation == 'Y' && !this.loctLoadFlag) {
            //   this.getLocationList(1);
            // }
            // else if(this.serviceInfo.displayDerpartment == 'Y' && !this.deptLoadFlag) {
            //   this.getDepartmentList(1);
            // }
          }else {
            if (id == 2) {
              this.presentModal(2);
            }
          }
        }
        else {
          this.loadingService.dismiss();
              this.errorAlert(response.message);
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
  
    getLocationList(id: number) {
      if (id == 2) {
        this.loadingService.present();
      }
      this.appresourceService.getLocationList(GlobalconstService.clientCode, GlobalconstService.langCode, 
        GlobalconstService.transId, GlobalconstService.token, GlobalconstService.device, 
        GlobalconstService.procedureId, GlobalconstService.isMobile, GlobalconstService.ccSessionId)
      .subscribe((result) => {
        console.log("getLocationList :: ", result);
        // this.loadingService.dismiss();
        
        let response = result['data'];
        
        if (response.status) {
          if (id == 2) {
            this.loadingService.dismiss();
          }
  
          if(response.locations.length > 0){
            GlobalconstService.locationId = response.locations[0].locationId;
          }
  
          GlobalconstService.getLocationListData = response.locations;
          this.loctListLength = response.locations.length;
  
  
          if(response.locations.length == 1){
            this.loctLblDD = response.locations[0].locationName;
            GlobalconstService.locationId = response.locations[0].locationId;
            this.loctIcon = true;
  
            // if(this.serviceInfo.displayDerpartment == 'Y' && !this.deptLoadFlag) {
            //   this.getDepartmentList(1);
            // }
            // else if(this.serviceInfo.displayResource == 'Y' && !this.rescLoadFlag) {
            //   this.getResourceList(1);
            // }
          }
          // else {
            if (id == 2) {
              this.presentModal(3);
            // }
          }
        }
        else {
          this.loadingService.dismiss();
              this.errorAlert(response.message);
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
    
    getDepartmentList(id: number) {
      if (id == 2) {
        this.loadingService.present();
      }
      this.appresourceService.getDepartmentList(GlobalconstService.clientCode, GlobalconstService.langCode, 
        GlobalconstService.transId, GlobalconstService.token, GlobalconstService.device, 
        GlobalconstService.locationId, GlobalconstService.isMobile, GlobalconstService.ccSessionId)
      .subscribe((result) => {
        console.log("getDepartmentList :: ", result);
        // this.loadingService.dismiss();
        
        let response = result['data'];
        
        if (response.status) {
          if (id == 2) {
            this.loadingService.dismiss();
          }
          GlobalconstService.getDepartmentListData = response.departmentList;
          this.deptListLength = response.departmentList.length;
          
          if(response.departmentList.length == 1){
            this.deptLblDD = response.departmentList[0].departmentName;
            GlobalconstService.departmentId = response.departmentList[0].departmentId;
            this.deptIcon = true;
  
            // if(this.serviceInfo.displayResource == 'Y' && !this.rescLoadFlag) {
            //   this.getResourceList(1);
            // }
            // else if(this.serviceInfo.displayService == 'Y' && !this.servLoadFlag) {
            //   this.getServiceList(1);
            // }
          }else {
            if (id == 2) {
              this.presentModal(4);
            }
          }
        }
        else {
          this.loadingService.dismiss();
              this.errorAlert(response.message);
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
    
    getResourceList(id: number) {
      if (id == 2) {
        this.loadingService.present();
      }
      this.appresourceService.getResourceList(GlobalconstService.clientCode, GlobalconstService.langCode, 
        GlobalconstService.transId, GlobalconstService.token, GlobalconstService.device, 
        GlobalconstService.locationId, GlobalconstService.departmentId, GlobalconstService.isMobile, 
        GlobalconstService.ccSessionId)
      .subscribe((result) => {
        console.log("getResourceList :: ", result);
        // this.loadingService.dismiss();
        
        let response = result['data'];
        
        if (response.status) {
          if (id == 2) {
            this.loadingService.dismiss();
          }
  
          if(response.resourceList.length > 0){
            GlobalconstService.resourceId = response.resourceList[0].resourceId;
          }
  
          GlobalconstService.getResourceListData = response.resourceList;
          this.rescListLength = response.resourceList.length;
          
          if(response.resourceList.length == 1){
            this.rescLblDD = response.resourceList[0].resourceName;
            GlobalconstService.resourceId = response.resourceList[0].resourceId;
            this.rescIcon = true;
  
            // if(this.serviceInfo.displayService == 'Y' && !this.servLoadFlag) {
            //   this.getServiceList(1);
            // }
          }else {
            if (id == 2) {
              this.presentModal(5);
            }
          }
        }
        else {
          this.loadingService.dismiss();
              this.errorAlert(response.message);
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
    
    getServiceList(id: number) {
      if (id == 2) {
        this.loadingService.present();
      }
      this.appresourceService.getServicesForWalkinIntake(GlobalconstService.clientCode, GlobalconstService.device, 
        GlobalconstService.langCode, GlobalconstService.locationId, GlobalconstService.isMobile, 
        GlobalconstService.ccSessionId).subscribe((response: any) => {
        console.log("getServicesForWalkinIntake :: ", response);
        
        if (response.status) {
          this.globalserviceService.addKiosklogging("WalkIn Service dropdown click", "Calling inside getServicesForWalkinIntake", "getServicesForWalkinIntake", "", "WalkIn Services");

          if (id == 2) {
            this.loadingService.dismiss();
          }
  
          if(response.data.length > 0){
            GlobalconstService.serviceId = parseInt(response.data[0].serviceId);
          }
  
          GlobalconstService.getServiceListData = response.data;
          this.servListLength = response.data.length;
          
          if(response.data.length == 1){
            this.servLblDD = response.data[0].serviceNameOnline;
            GlobalconstService.serviceId = parseInt(response.services[0].serviceId);
            this.servIcon = true;
          }else {
            if (id == 2) {
              this.presentModal(6);
            }
          }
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
  
  async presentModal(id: number) {
  
    if (id == 1) {
      const modal = await this.modalController.create({
        component: CompanylistPage,
        cssClass: 'my-custom-class'
      });
  
      modal.onDidDismiss()
      .then((data) => {
        let user = data['data'];
  
        if (user !== undefined) {
          let modaldata = user.split('?');
  
          this.compLblDD = modaldata[0];
          GlobalconstService.companyId = modaldata[0];
          this.compIcon = true;
          this.selectionErrorFlag = false;
  
            // Company Reset Values
            this.procLblDD = this.dropDownInit;
            // this.loctLblDD = this.dropDownInit;
            this.deptLblDD = this.dropDownInit;
            this.rescLblDD = this.dropDownInit;
            this.servLblDD = this.dropDownInit;
  
            this.procIcon = false;
            // this.loctIcon = false;
            this.deptIcon = false;
            this.rescIcon = false;
            this.servIcon = false;
          }
        });
      return await modal.present();
    }
    else if (id == 2) {
      const modal = await this.modalController.create({
        component: ProcedurelistPage,
        cssClass: 'my-custom-class'
      });
  
      modal.onDidDismiss()
      .then((data) => {
        let user = data['data'];
  
        if (user !== undefined) {
          let modaldata = user.split('?');
  
          this.procLblDD = modaldata[0];
          GlobalconstService.procedureId = modaldata[1];
          this.procIcon = true;
          this.selectionErrorFlag = false;
  
            // Procedure Reset Values
            // this.loctLblDD = this.serviceData.locationDropDownInit;
            this.deptLblDD = this.dropDownInit
            this.rescLblDD = this.dropDownInit;
            this.servLblDD = this.dropDownInit;
  
            // this.loctIcon = false;
            this.deptIcon = false;
            this.rescIcon = false;
            this.servIcon = false;
          }
        });
      return await modal.present();
    }
    else if (id == 3) {
      const modal = await this.modalController.create({
        component: LocationlistPage,
        cssClass: 'my-custom-class'
      });
  
      modal.onDidDismiss()
      .then((data) => {
        let user = data['data'];
  
        if (user !== undefined) {
          let modaldata = user.split('?');
  
          this.loctLblDD = modaldata[0];
          this.loctIcon = true;
          GlobalconstService.locationId = modaldata[1];
          this.selectionErrorFlag = false;
  
            // Location Reset Values
            this.deptLblDD = this.dropDownInit;
            this.rescLblDD = this.dropDownInit;
            this.servLblDD = this.dropDownInit;
  
            this.deptIcon = false;
            this.rescIcon = false;
            this.servIcon = false;
          }
        });
      return await modal.present();
    }
    else if (id == 4) {
      const modal = await this.modalController.create({
        component: DepartmentlistPage,
        cssClass: 'my-custom-class'
      });
  
      modal.onDidDismiss()
      .then((data) => {
        let user = data['data'];
  
        if (user !== undefined) {
          let modaldata = user.split('?');
  
          this.deptLblDD = modaldata[0];
          GlobalconstService.departmentId = modaldata[1];
          this.deptIcon = true;
          this.selectionErrorFlag = false;
  
            // Department Reset Values
            this.rescLblDD = this.dropDownInit;
            this.servLblDD = this.dropDownInit;
  
            this.rescIcon = false;
            this.servIcon = false;
          }
        });
      return await modal.present();
    }
    else if (id == 5) {
      const modal = await this.modalController.create({
        component: ResourcelistPage,
        cssClass: 'my-custom-class'
      });
  
      modal.onDidDismiss()
      .then((data) => {
        let user = data['data'];
  
        if (user !== undefined) {
          let modaldata = user.split('?');
  
          this.rescLblDD = modaldata[0];
          GlobalconstService.resourceId = modaldata[1];
          this.rescIcon = true;
          this.selectionErrorFlag = false;
  
            // Resource Reset Values
            this.servLblDD = this.dropDownInit;
            this.servIcon = false;
          }
        });
      return await modal.present();
    }
    else if (id == 6) {
      const modal = await this.modalController.create({
        component: ServicelistPage,
        cssClass: 'my-custom-class'
      });
  
      modal.onDidDismiss()
      .then((data) => {
        let user = data['data'];
  
        if (user !== undefined) {
          let modaldata = user.split('?');
  
          this.servLblDD = modaldata[0];
          GlobalconstService.serviceId = parseInt(modaldata[1]);
          this.servIcon = true;
          this.selectionErrorFlag = false;
        }
      });
      return await modal.present();
    }
  }
  
  servicePageNext() {
    this.selectionErrorFlag = false;
  
    console.log("this.compLblDD :: ", this.compLblDD);
    console.log("this.procLblDD :: ", this.procLblDD);
    console.log("this.loctLblDD :: ", this.loctLblDD);
    console.log("this.deptLblDD :: ", this.deptLblDD);
    console.log("this.rescLblDD :: ", this.rescLblDD);
    console.log("this.servLblDD :: ", this.servLblDD);

    if ((this.serviceInfo.displayCompany == "Y") && (this.compLblDD === this.dropDownInit) ||
      (this.serviceInfo.displayProcedure == "Y") && (this.procLblDD === this.dropDownInit) ||
      // (this.serviceInfo.displayLocation == "Y") && (this.loctLblDD === this.dropDownInit) ||
      (this.serviceInfo.displayDepartment == "Y") && (this.deptLblDD === this.dropDownInit) ||
      (this.serviceInfo.displayResource == "Y") && (this.rescLblDD === this.dropDownInit) ||
      (this.serviceInfo.displayService == "Y") && (this.servLblDD === this.dropDownInit)
      ) {
        this.selectionErrorFlag = true;
        return true;
      } 
      else {
        this.loadingService.present();
        this.appresourceService.holdFirstAvailableApptForWalkin(GlobalconstService.clientCode, 
          GlobalconstService.device, GlobalconstService.langCode, GlobalconstService.locationId, 
          GlobalconstService.serviceId, GlobalconstService.departmentId, GlobalconstService.transId, 
          GlobalconstService.ccSessionId).subscribe((response: any) => {
          console.log("holdFirstAvailableApptForWalkin :: ", response);

          if (response.status) {
            this.loadingService.dismiss();
            this.globalserviceService.addKiosklogging("WalkIn Services page Next button click", "Calling inside holdFirstAvailableApptForWalkin", "holdFirstAvailableApptForWalkin", "", "WalkIn Services");
            GlobalconstService.scheduleId = response.data.scheduleId;
            this.router.navigate(['/walk-in-personal-info']);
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
  }
  
  serviceBack(){
    this.router.navigate(['/apphome']);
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
          this.router.navigate(['/walk-in-landing']);
        }
      }]
    });
    await alert.present();
  }

}
