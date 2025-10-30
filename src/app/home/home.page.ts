import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, AlertController, IonRouterOutlet } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Diagnostic } from '@awesome-cordova-plugins/diagnostic/ngx';

import { GlobalconstService } from '../common/globalconst.service';
import { GlobalserviceService } from '../common/globalservice.service';
import { AppresourceService } from '../common/appresource.service';
import { LoadingService } from '../common/loading.service';

import { OtpauthenticationPage } from '../dashboard/otpauthentication/otpauthentication.page';

@Component({
    selector: 'app-home',
    templateUrl: 'home.page.html',
    styleUrls: ['home.page.scss'],
    standalone: false
})
export class HomePage {
  
  username_model: any;
  password_model: any;
  usernameFlag: boolean = false;
  passwordFlag: boolean = false;
  authRadioValList: any;
  scannedData: any;
  encodedData: '';
  encodeData: any;
  inputData: any;

  constructor(
    public modalController: ModalController,
    public alertController: AlertController,
    private router: Router,
    private storage: Storage,
    private routerOutlet: IonRouterOutlet,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
    ) { 
      this.username_model = "";
      this.password_model = "";
    }
    
    ionViewWillEnter() {
      this.storage.create();
      this.routerOutlet.swipeGesture = false;
      this.globalserviceService.createSessionId();

      this.storage.set('deviceCallHelpFlag', false);
      this.storage.get('clientcode').then((clientcodeval) => {
        
        if (clientcodeval) {
          GlobalconstService.clientCode = clientcodeval;
          
          this.storage.get('username').then((usernameval) => {
            GlobalconstService.userName = usernameval;
             if(usernameval) {
              this.username_model = usernameval;
             }
             this.storage.get('password').then((password) => {
              if(usernameval) {
                this.password_model = password;
              }
            });
          });
        }
      });
    }
    
    loginButtonClicked() {
      this.usernameFlag = false;
      this.passwordFlag = false;
      
      if (!this.username_model) {
        this.usernameFlag = true;
      }
      if (!this.password_model) {
        this.passwordFlag = true;
      }
      
      if (!this.usernameFlag && !this.passwordFlag) {
        this.loadingService.present();
        let preToken = this.globalserviceService.createSessionId();
        let form = {
          ipAddress: "",
          username: this.username_model,
          password: this.password_model,
          device: GlobalconstService.device
        }
        this.appresourceService.clientAuthenticateForKiosk(form, GlobalconstService.device, GlobalconstService.langCode, preToken, preToken)
        .subscribe((result: any) => {
          console.log("clientAuthenticateForKiosk :: ", result);
          let response = result.data;
          
          if (response.authStatus) {
            this.loadingService.dismiss();
            
            GlobalconstService.clientCode = response.clientCode;
            GlobalconstService.clientName = response.clientName;
            GlobalconstService.clientLogoURL = response.clientLogo;
            GlobalconstService.locationId = response.locationIds;

            GlobalconstService.headerLocationName = "";
            if (response.locations.length > 0) {
              GlobalconstService.headerLocationName = response.locations[0].locationName;
            }
            GlobalconstService.loginUserId = response.loginUserId;
            GlobalconstService.userName = response.userName;
            GlobalconstService.password = this.password_model;
            
            this.getTransactionId();
            this.globalserviceService.addKiosklogging("login button click", "Calling inside clientAuthenticateForKiosk API", "clientAuthenticateForKiosk", response, "Login");
 
            this.storage.get('username').then((usernameVal) => {
              this.storage.get('password').then((passwordVal) => {

                if (usernameVal !== this.username_model || passwordVal !== this.password_model) {
                  this.storage.remove('selectedAppsList');
                  this.authRadioValues(response.email, response.phone);
                }
                else {
                  this.storage.set('username', response.userName);
                  this.storage.set('password', this.password_model);
                  this.storage.set('clientcode', GlobalconstService.clientCode);
                  this.storage.set('clientlogo', GlobalconstService.clientLogoURL);
                  this.storage.set('clientlocationid', GlobalconstService.locationId);
                  this.storage.set('loginuserid', GlobalconstService.loginUserId);

                  this.router.navigate(['/appselection']);
                }
              });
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
    }

    getTransactionId() {
      this.appresourceService.getTransactionId(GlobalconstService.clientCode, GlobalconstService.device, 
        GlobalconstService.langCode, GlobalconstService.uuid, GlobalconstService.userName)
      .subscribe((result: any) => {
        console.log("getTransactionId :: ", result);
  
        if (result.status) {
          GlobalconstService.transId = result.data.transId;
          this.globalserviceService.addKiosklogging("login button click", "Calling inside getTransactionId API", "getTransactionId", result, "Login");
        }
        else {
          this.errorAlert(result.errorMessage);
        }
      },
      (error) => {
        if (error.status == 0) {
          this.errorAlert(GlobalconstService.internetErrorMessage);
        }
        else {
          this.errorAlert(GlobalconstService.errorMessage);
        }
      })
    }

    authRadioValues(email: any, phone: any) {
      this.authRadioValList = new Array();
      let radioval = {
        text:email,
        value:1
      };
      
      let radioval1 = {
        text:phone,
        value:2
      };
      this.authRadioValList.push(radioval);
      this.authRadioValList.push(radioval1);
      
      this.presentModal();
    }
    
    userFocus() {
      this.usernameFlag = false;
      this.passwordFlag = false;
    }
    
    async presentModal() {
      const modal = await this.modalController.create({
        component: OtpauthenticationPage,
        cssClass: 'my-custom-class',
        backdropDismiss: false,
        componentProps: { 
          value: this.authRadioValList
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
          }
        }]
      });
      await alert.present();
    }
  }
  