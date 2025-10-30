import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';
import { Router } from '@angular/router';
import { Idle, DEFAULT_INTERRUPTSOURCES } from '@ng-idle/core';
import { Keepalive } from '@ng-idle/keepalive';
import { Storage } from '@ionic/storage-angular';
import { ModalController, AlertController } from '@ionic/angular';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';
import { SplashScreen } from '@awesome-cordova-plugins/splash-screen/ngx';
import { BnNgIdleService } from 'bn-ng-idle';
import { GlobalserviceService } from './common/globalservice.service';
import { StatusBar } from '@awesome-cordova-plugins/status-bar/ngx';
import { Device } from '@awesome-cordova-plugins/device/ngx';
import { GlobalconstService } from './common/globalconst.service';

@Component({
    selector: 'app-root',
    templateUrl: 'app.component.html',
    styleUrls: ['app.component.scss'],
    standalone: false
})
export class AppComponent {

  idleState = 'Not started.';
  timedOut = false;
  lastPing?: Date = null;

  pageFlag: any;

  sessionTimeout: any;
  sessionPageData: any;

  constructor(
    private platform: Platform,
    private router: Router,
    private idle: Idle, 
    // private keepalive: Keepalive,
    private storage: Storage,
    private device: Device,
    private androidPermissions: AndroidPermissions,
    public alertController: AlertController,
    public modalController: ModalController,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    // private bnIdle: BnNgIdleService,
    // private globalserviceService: GlobalserviceService,
    ) {
      this.storage.create();
      this.initializeApp();

      this.storage.get('kioskAppPagesNew').then((kioskAppPagesNew) => {
        if(kioskAppPagesNew) {
          let contentKeyArray = kioskAppPagesNew.sessionexpire[0].contentKey.split('~');
          let contentValueArray = kioskAppPagesNew.sessionexpire[0].contentValue.split('~');
          let dataText = {};
      
          for(var i in contentKeyArray) {   
            dataText[contentKeyArray[i]] = contentValueArray[i]; 
          }
          this.sessionPageData = dataText;
          console.log("this.sessionPageData :: ", this.sessionPageData);
        }
      });

      this.sessionTimeout = null;
      // idle.setIdle(60); // 4 minutes
      // idle.setTimeout(30); // 1 minute

      idle.setIdle(240); // 4 minutes
      idle.setTimeout(60); // 1 minute
      idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);

      this.idle.onIdleEnd.subscribe(() => { 
        // console.log("No longer idle.");
        this.reset();
      });
      
      this.idle.onTimeout.subscribe(() => {
        // console.log("Timed out!");
        this.reset();
        this.navigateCode();
      });

      idle.onIdleStart.subscribe(() => {
        // console.log("You\'ve gone idle!");

        this.pageFlag = this.pageCheck();
        this.idleState = 'Your Session is about to expire in a minute. Do you want to extend the session ?'

        if(this.pageFlag){
          this.errorAlert(this.idleState);

          // setTimeout(() => {
          //   this.alertController.dismiss();
          //   this.navigateCode();
          // }, 60000);
        }
        else {
          this.reset();
        }
      });

      // idle.onTimeoutWarning.subscribe((countdown: number) => {
      //   // console.log('Timeout Warning - ' + countdown);
      //   if (countdown == 3) {
      //     this.pageFlag = this.pageCheck();
      //   }
      // });

      this.reset();
    }

  reset() {
    this.idle.watch();
  }

  // initializeApp() {
  //   this.platform.ready().then(async () => {

  //     GlobalconstService.uuid = this.device.uuid;

  //     this.statusBar.show();
  //     this.statusBar.styleLightContent();
  //     this.statusBar.overlaysWebView(false);
  //     this.statusBar.backgroundColorByHexString('#3399FF');

  //     this.splashScreen.hide();

  //     const permissions = [
  //       this.androidPermissions.PERMISSION.CAMERA,
  //       this.androidPermissions.PERMISSION.READ_MEDIA_IMAGES,
  //       this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE,
  //       this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE
  //     ];

  //     for (const perm of permissions) {
  //       const result = await this.androidPermissions.checkPermission(perm);
  //       if (!result.hasPermission) {
  //         await this.androidPermissions.requestPermission(perm);
  //       }
  //     }
      
  //     this.platform.backButton.subscribeWithPriority(1, () => { // to disable hardware back button on whole app
  //     });

  //     // alert("device.cordova ::  " + this.device.cordova);
  //     // alert("device.model ::  " + this.device.model);
  //     // alert("device.platform ::  " + this.device.platform);
  //     // alert("device.uuid ::  " + this.device.uuid);
  //     // alert("device.manufacturer ::  " + this.device.manufacturer);
  //     // alert("device.isVirtual ::  " + this.device.isVirtual);
  //     // alert("device.serial ::  " + this.device.serial);

  //     // 10 mins
  //     // this.bnIdle.startWatching(600).subscribe((res) => {
  //     //   if (res) {
  //     //     this.bnIdle.stopTimer();

  //     //     this.pageFlag = this.pageCheck();
  //     //     console.log('session expired pageFlag :: ', this.pageFlag);

  //     //     this.idleState = 'Your Session is about to expire in a minute. Do you want to extend the session ?'
          
  //     //     if(this.pageFlag){
  //     //       this.errorAlert(this.idleState);

  //     //       setTimeout(() => {
  //     //         this.alertController.dismiss();
  //     //         this.navigateCode();
  //     //        }, 60000); // 1 min
            
  //     //     }
  //     //     else {
  //     //       this.bnIdle.resetTimer();
  //     //     }
  //     //   }
  //     // })


  //   })
  // }

  initializeApp() {
  this.platform.ready().then(async () => {

    GlobalconstService.uuid = this.device.uuid;

    this.statusBar.show();
    this.statusBar.styleLightContent();
    this.statusBar.overlaysWebView(false);
    this.statusBar.backgroundColorByHexString('#3399FF');

    this.splashScreen.hide();

    // Request permissions conditionally based on Android version
    let permissions = [this.androidPermissions.PERMISSION.CAMERA];

    // Check Android version (device.version is a string like "13.0")
    if (this.device.platform === 'Android') {
      const androidVersion = parseFloat(this.device.version) || 0;
      
      if (androidVersion >= 13) {
        // For Android 13+ (API 33+), use granular media permissions
        permissions.push(this.androidPermissions.PERMISSION.READ_MEDIA_IMAGES);
        // Note: WRITE_EXTERNAL_STORAGE is not needed for app-specific writes; if saving to public gallery, consider MANAGE_EXTERNAL_STORAGE (rarely granted) or stick to app dirs
      } else {
        // For Android <13 (API <33), use legacy storage permissions
        permissions.push(this.androidPermissions.PERMISSION.READ_EXTERNAL_STORAGE);
        permissions.push(this.androidPermissions.PERMISSION.WRITE_EXTERNAL_STORAGE);
      }
    }

    // Check and request each permission
    for (const perm of permissions) {
      const result = await this.androidPermissions.checkPermission(perm);
      if (!result.hasPermission) {
        const requestResult = await this.androidPermissions.requestPermission(perm);
        // Optionally, handle if requestResult.hasPermission is false (user denied)
        if (!requestResult.hasPermission) {
          console.warn(`Permission ${perm} was denied`);
          // You could show an alert here directing user to app settings
        }
      }
    }
    
    this.platform.backButton.subscribeWithPriority(1, () => { // to disable hardware back button on whole app
    });

    // alert("device.cordova ::  " + this.device.cordova);
    // alert("device.model ::  " + this.device.model);
    // alert("device.platform ::  " + this.device.platform);
    // alert("device.uuid ::  " + this.device.uuid);
    // alert("device.manufacturer ::  " + this.device.manufacturer);
    // alert("device.isVirtual ::  " + this.device.isVirtual);
    // alert("device.serial ::  " + this.device.serial);

    // 10 mins
    // this.bnIdle.startWatching(600).subscribe((res) => {
    //   if (res) {
    //     this.bnIdle.stopTimer();

    //     this.pageFlag = this.pageCheck();
    //     console.log('session expired pageFlag :: ', this.pageFlag);

    //     this.idleState = 'Your Session is about to expire in a minute. Do you want to extend the session ?'
        
    //     if(this.pageFlag){
    //       this.errorAlert(this.idleState);

    //       setTimeout(() => {
    //         this.alertController.dismiss();
    //         this.navigateCode();
    //        }, 60000); // 1 min
          
    //     }
    //     else {
    //       this.bnIdle.resetTimer();
    //     }
    //   }
    // })


  })
}

  pageCheck() {
    console.log("this.router.url :: ", this.router.url);

    if(this.router.url == "/apphome" || this.router.url == "/home" || this.router.url == "/appselection"){
      return false;
    }
    else return true;
  }

  navigateCode() {
    this.storage.get('clientcode').then((clientcodeval) => {
      this.alertController.dismiss();
      
      if (clientcodeval) {
        this.router.navigate(['/apphome']);
      }
      else {
        this.router.navigate(['/home']);
      }
      
      this.idle.watch();
    });
  }

  async errorAlert(message: any) {

    const alert = await this.alertController.create({
      header: this.sessionPageData.titleLabel,
      subHeader: '',
      message: this.sessionPageData.titleDesc,
      cssClass: 'alertcss',
      buttons: [
      {
        text: this.sessionPageData.btnleft,
        role: 'cancel',
        cssClass: 'alertButton',
        handler: () => {
          this.idle.watch();
          this.navigateCode();
        },
      },
      {
        text: this.sessionPageData.btnright,
        handler: () => {
          this.idle.watch();
        },
      },
      ]
    });

    await alert.present();
  }
}
