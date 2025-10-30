import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';

@Component({
    selector: 'app-otpauthenticationtext',
    templateUrl: './otpauthenticationtext.page.html',
    styleUrls: ['./otpauthenticationtext.page.scss'],
    standalone: false
})
export class OtpauthenticationtextPage implements OnInit {
  
  otpTextFlag: boolean = false;
  otpValidate: boolean = false;
  authtext_model: any;
  
  constructor(
    public httpClient: HttpClient,
    public modalController: ModalController,
    public alertController: AlertController,
    private router: Router,
    private storage: Storage,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private loadingService: LoadingService,
    ) { }
    
    ngOnInit() {}
    
    authTextSubmitClicked() {

      this.otpTextFlag = false;
      this.otpValidate = false;

      if (!this.authtext_model) {
        this.otpTextFlag = true;
      }
      else {
        let APItoken = this.globalserviceService.createCCSessionId("verifyOTP");
        let validFlag = this.globalserviceService.regexValidation("numeric", this.authtext_model);
        
        if (validFlag) {
          var form = {
            device: GlobalconstService.device,
            ipAddress: "",
            otp: this.authtext_model,
            username: GlobalconstService.userName
          }

          this.loadingService.present();
          this.appresourceService.verifyOTP(form, APItoken, GlobalconstService.clientCode,
            GlobalconstService.langCode, GlobalconstService.device, GlobalconstService.transId,
            APItoken).subscribe((result: any) => {
            console.log("verifyOTP :: ", result);
            
            if (result.status) {
              this.loadingService.dismiss();
              this.globalserviceService.addKiosklogging("Verify OTP button click", "Calling inside verifyOTP API", "verifyOTP", result, "One Time Passcode (Verification)");
              
              this.modalController.dismiss({
                'dismissed': true
              });
              
              this.storage.set('username', GlobalconstService.userName);
              this.storage.set('password', GlobalconstService.password);
              this.storage.set('clientcode', GlobalconstService.clientCode);
              this.storage.set('clientlogo', GlobalconstService.clientLogoURL);
              this.storage.set('clientlocationid', GlobalconstService.locationId);
              this.storage.set('loginuserid', GlobalconstService.loginUserId);
              
              this.router.navigate(['/appselection']);
            }  
            else {
              this.loadingService.dismiss();
              this.errorAlert(result.errorMessage, 1);
            }
          },
          (error) => {
            this.loadingService.dismiss();
            if (error.status == 0) {
              this.errorAlert(GlobalconstService.internetErrorMessage, 0);
            }
            else {
              this.errorAlert(GlobalconstService.errorMessage, 0);
            }
          })
        }
        else {
          this.otpValidate = true;
        }
      }
    };
    
    authTextCancelClicked() {
      this.otpTextFlag = false;
      this.modalController.dismiss({
        'dismissed': true
      });
    };
    
    userFocus() {
      this.otpTextFlag = false;
      this.otpValidate = false;
    }

    async errorAlert(message: string, status: any) {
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
            if (status == 0) 
              // API Error
              this.authTextCancelClicked();
            else;
            // Response Error
          }
        }]
      });
      await alert.present();
    }
  }
  