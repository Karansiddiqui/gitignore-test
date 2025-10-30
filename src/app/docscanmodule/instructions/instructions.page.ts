import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Device } from '@awesome-cordova-plugins/device/ngx';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { AppresourceService } from '../../common/appresource.service';
import { LoadingService } from '../../common/loading.service';
import { UploaddocService } from '../../common/uploaddoc.service';

import { DocumentScanner, DocumentScannerOptions } from '@awesome-cordova-plugins/document-scanner/ngx';

@Component({
    selector: 'app-instructions',
    templateUrl: './instructions.page.html',
    styleUrls: ['./instructions.page.scss'],
    standalone: false
})
export class InstructionsPage implements OnInit {

  constructor(
    private router: Router,
    private device: Device,
    private storage: Storage,
    public alertController: AlertController,
    public modalController: ModalController,
    private appresourceService: AppresourceService,
    private globalserviceService: GlobalserviceService,
    private uploaddocService: UploaddocService,
    private loadingService: LoadingService,
    private documentScanner: DocumentScanner,
  ) { }

  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
      let pageId = 0;
      pageValue.forEach((item: any) => {
        if (item.pageName === "Doc Scan - instructions") {
            pageId = item.id;
        }
      });
      this.globalserviceService.updateTransaction(pageId);
    }); 
  }

  ngOnInit() {}

  backClicked() {
    this.modalController.dismiss('0');
  }
    
  continueClicked() {
    this.modalController.dismiss();
    
    this.loadingService.present();
    const opts: DocumentScannerOptions = {
      sourceType: 1,
      fileName: 'docscan',
      quality: 2.0,
      returnBase64: true // get local path
    };
    this.documentScanner.scanDoc(opts).then((scanres: string) => {
    // this.globalserviceService.addKiosklogging("continue button click", "Calling inside documentScanner.scanDoc API", "documentScanner", scanres, "Instructions");

      GlobalconstService.scanResult = scanres;
      
      this.loadingService.dismiss();
      if (this.device.platform === "iOS") {
        this.router.navigate(['/showscanimage']);
      }
      else {
        this.uploaddocService.aprroveClicked();
      }
    })
    .catch((error: any) => {
      this.loadingService.dismiss();
      this.errorAlert(JSON.stringify(error));
    });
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
          this.modalController.dismiss('0');
          // this.router.navigate(['/scandocument']);
        }
      }]
    });
    await alert.present();
  }
  
}
