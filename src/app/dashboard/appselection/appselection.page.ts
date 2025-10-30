import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';
import { ScreenOrientation } from '@awesome-cordova-plugins/screen-orientation/ngx';

import { AdvsettingsPage } from '../../dashboard/advsettings/advsettings.page';

@Component({
    selector: 'app-appselection',
    templateUrl: './appselection.page.html',
    styleUrls: ['./appselection.page.scss'],
    standalone: false
})
export class AppselectionPage implements OnInit {

  todaydate: any;
  todaytime: any;
  homeTitle: any;
  clientLogoURL: any;
  homePageFields: any;
  locationName: any;
  checkBoxList = new Array();
  checkboxArray = new Array();
  homeScreenArray = new Array();
  checkboxValid:boolean = false;
  loadFlag: boolean = false;
  appSelectionPageData: any;
  radioBtnsList = new Array();
  buttonsCount: any;
  screenOrientationType: any;

  constructor( 
    public httpClient: HttpClient,
    public alertController: AlertController,
    public modalController: ModalController,
    private router: Router,
    private storage: Storage,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
    private screenOrientation: ScreenOrientation
  ) { 
    this.globalserviceService.radioList();
    this.orientationCheck(1);
    
    // detect orientation changes
    this.screenOrientation.onChange().subscribe(
      () => {
        if (this.router.url == "/appselection"){
          console.log("appselection screenOrientation :: ", this.screenOrientation.type);
          this.orientationCheck(2);
        }
      }
    );
  }

  orientationCheck(id: any) {
    this.radioBtnsList = this.globalserviceService.orientationCheck(this.screenOrientation.type);
    this.defButtonSelection(id);  
  }

  ionViewWillEnter() {
    this.startTime();
    this.loadFlag = false;
    this.clientLogoURL = GlobalconstService.clientLogoURL;
    this.getKioskAppPagesNew();
  }

  startTime() {
    let intervalVar = setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }.bind(this),500)
  }

  ngOnInit() {  }
  
  getKioskAppPagesNew() {
    this.appresourceService.getKioskAppPagesNew(GlobalconstService.clientCode, 
      GlobalconstService.langCode, GlobalconstService.device,)
    .subscribe((result: any) => {
      console.log("getKioskAppPagesNew :: ", result);

      if (result.status) {
        this.loadingService.dismiss();
        
        let response = result.data;
        this.storage.set('kioskAppPagesNew', response);

        let contentKeyArray = response.appselection[0].contentKey.split('~');
        let contentValueArray = response.appselection[0].contentValue.split('~');
        let contentKeyArrayForHome = response.homescreen[0].contentKey.split('~');
        console.log(contentKeyArrayForHome, "contentKeyArrayForHome")
        let contentValueArrayForHome = response.homescreen[0].contentValue.split('~');

        console.log("JJJJJJJJJJJJJJJJJJJJJJJ", contentKeyArray, contentValueArray)
        let dataText = {};
      
        for(var i in contentKeyArray) {   
          dataText[contentKeyArray[i]] = contentValueArray[i]; 
        }
        this.appSelectionPageData = dataText;

        // (DISABLED) means --> you show checkbox unchecked and greyed out (not selectible)
        // (GREYOUT) means checkbox selected and greyed out (cannot uncheck it)
        // missing item (~~) means do not display that item.

        this.storage.get('selectedAppsListLabels').then((selectedAppsList) => {
          // if(selectedAppsList) {
          //   GlobalconstService.homePageSelectedAppLabels = selectedAppsList;
          //   this.homeScreenArray = selectedAppsList;
          // }
          // else {
            console.log(contentValueArrayForHome, "contentValueArrayForHome", selectedAppsList)
            let itemId = 0;

            for (let i=1; i<contentKeyArrayForHome.length; i++) {

              let checkValue = 'on';
              let contentValue = contentValueArrayForHome[i];
              // let contentValueForHome = contentValueArrayForHome[i];

              let checktestLabelsForHome = {
                id: itemId++,
                selValue: checkValue,
                contentValue: contentValue,
                contentKey: contentKeyArrayForHome[i] 
              }
              if (contentValue) {
                this.homeScreenArray.push(checktestLabelsForHome);
              }
            // }
            console.log("this.homeScreenArray :: ", this.homeScreenArray);

            this.homeScreenArray.sort((a,b)=> a.id-b.id);
            GlobalconstService.homePageSelectedAppLabels = this.homeScreenArray;
          }
        });

        this.storage.get('selectedAppsList').then((selectedAppsList) => {
          if(selectedAppsList) {
            GlobalconstService.selectedAppsList = selectedAppsList;
            this.checkboxArray = selectedAppsList;
          }
          else {
            let itemId = 0;

            for (let i=2; i<contentKeyArray.length; i++) {

              let disabled = false;
              let checkBoolVal = true;
              let checkValue = 'on';
              let contentValue = contentValueArray[i];
              let contentValueForHome = contentValueArrayForHome[i];

              if (contentValueArray[i].includes('DISABLED')) {
                // uncheck & greyout

                disabled = true;
                checkBoolVal = false;
                checkValue = 'off';
                contentValue = contentValueArray[i].split('*')[0];
              }

              if (contentValueArray[i].includes('GREYOUT')) {
                // check & greyout

                disabled = true;
                checkBoolVal = true;
                checkValue = 'on';
                contentValue = contentValueArray[i].split('*')[0];
              }

              let checktest = {
                id: itemId++,
                disabledVal: disabled,
                boolVal: checkBoolVal,
                selValue: checkValue,
                contentValue: contentValue,
                contentKey: contentKeyArray[i] 
              }
              if (contentValue) {
                this.checkboxArray.push(checktest);
              }
            }
            console.log("this.checkboxArray :: ", this.checkboxArray);

            this.checkboxArray.sort((a,b)=> a.id-b.id);
            GlobalconstService.selectedAppsList = this.checkboxArray;
          }
          this.defButtonSelection(1);
          this.getSchedulerKioskPage();
          this.loadFlag = true;
        });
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

  getSchedulerKioskPage() {
    this.appresourceService.getSchedulerKioskPage(GlobalconstService.clientCode, GlobalconstService.ccSessionId)
    .subscribe((response: any) => {
      console.log("getSchedulerKioskPage :: ", response);
      
      if (response.status) {
        this.storage.set('kioskMobilePageStates', response.data);
        this.loadFlag = true;
      }
      else {
        this.errorAlert(response.errorMessage);
      }
    },
    (error) => {
      if (error.status == 0) {
        this.errorAlert(GlobalconstService.internetErrorMessage);
      }
      else {
        this.errorAlert(error.error.errors.message);
      }
    })
  }

  checkboxChanged(event: any, fieldid: any, textval: any, contentkey: any, disabled: any) {

    let bool = event.detail.checked;
    let val = event.detail.value;

    let checktest = {
      id: fieldid,
      disabledVal: disabled,
      boolVal: event.detail.checked,
      selValue: event.detail.value,
      contentValue: textval,
      contentKey: contentkey
    } 

    // let checktest = {
    //   boolval: event.detail.checked,
    //   value: event.detail.value,
    //   id: fieldid,
    //   textvalue: textval,
    //   contentkey: contentkey
    // };

    let boolval = false;
    if (this.checkboxArray.length > 0) {
      for (let i=0; i<this.checkboxArray.length; i++) {
        if (this.checkboxArray[i].id == fieldid) { 

          if (this.checkboxArray[i].selValue == val) {
            this.checkboxArray.splice(i,1);
            boolval = true;
          // } 
          // else if (this.checkboxArray[i].value == "") {
          //   this.checkboxArray.splice(i,1);
          //   boolval = false;
          }
        }
      }
      if (boolval == true) {
        this.checkboxArray.push(checktest);
      }
    } else {
      this.checkboxArray.push(checktest);
    }

    this.checkboxArray.sort((a,b)=> a.id-b.id);

    GlobalconstService.selectedAppsList = this.checkboxArray;

    console.log("GlobalconstService.selectedAppsList :: ", GlobalconstService.selectedAppsList);
    // console.log("checkboxChanged checkboxArray :: ", this.checkboxArray);

    this.defButtonSelection(3);
  }

  proceedClicked() {
    console.log(this.storage.get('selectedAppsListLabels'), this.storage.get('selectedAppsList'), "this.storage.get('homePageSelectedAppLabels'), this.storage.get")
    this.checkboxValid = false;

    if (this.checkboxArray.length == 0) {
      this.checkboxValid = true;
    }
    else {
      this.globalserviceService.addKiosklogging("Proceed button click", "Calling inside Proceed button", "getKioskAppPagesNew, getSchedulerKioskPage", "", "App Selection");
      this.storage.set('selectedAppsList', GlobalconstService.selectedAppsList);
      this.storage.set('selectedAppsListLabels', GlobalconstService.homePageSelectedAppLabels);

      console.log(this.storage.get('selectedAppsList'),
      this.storage.get('selectedAppsListLabels'), "GlobalconstService.homePageSelectedAppLabels, GlobalconstService.selectedAppsList" )
      this.router.navigate(['/apphome']);
    }
  }

  cancelClicked() {
    this.router.navigate(['/home']);
  }

  defButtonSelection(id: any) {
    this.buttonsCount = 0;
    let selCheckCountArray : any[];
    selCheckCountArray = this.checkboxArray.filter(x => x.boolVal);
    this.buttonsCount = selCheckCountArray.length;

    selCheckCountArray.forEach(item => {
      if (item.contentValue.indexOf("Help") !== -1) {
        // Contains Help
        this.buttonsCount--;
      }
    });

    let radioArray: any;

    if (id == 1) {
      // First time selection 

      this.storage.get('selectedStyle').then((style) => {
        if(style) {
          this.radioBtnsList.forEach((radioItem: any) => {
            if (radioItem.id == style.styleId) {
              radioArray = {
                styleValue: radioItem.value,
                styleId: radioItem.id
              }
              this.storage.set('selectedStyle', radioArray);
            }
          })
        }
        else {
          this.radioBtnsList.forEach(radioItem => {
            if (radioItem.count == this.buttonsCount && radioItem.def == true) {
              radioArray = {
                styleValue: radioItem.value,
                styleId: radioItem.id
              }
            }
          });
         this.storage.set('selectedStyle', radioArray);
        }
      });
    }
    else if (id == 2) {
      // Orientation change selection 
      this.globalserviceService.orientationChange(this.screenOrientation.type);
    }
    else {
      this.radioBtnsList.forEach(radioItem => {
        if (radioItem.count == this.buttonsCount && radioItem.def == true) {
          radioArray = {
            styleValue: radioItem.value,
            styleId: radioItem.id
          }
        }
      });
      this.storage.set('selectedStyle', radioArray);
    }
    
  }

  advSettingsClicked() {
    this.presentModal();
  }

  async presentModal() {
    this.radioBtnsList = this.globalserviceService.orientationCheck(this.screenOrientation.type);
    console.log("presentModal this.radioBtnsList :: ", this.radioBtnsList);

    const modal = await this.modalController.create({
      component: AdvsettingsPage,
      cssClass: 'my-custom-class',
      backdropDismiss: false,
      componentProps: { 
        count: this.buttonsCount,
        radioBtnList: this.radioBtnsList,
       }
    });
    return await modal.present();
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
          this.router.navigate(['/home']);
        }
      }]
    });
    await alert.present();
  }
}
