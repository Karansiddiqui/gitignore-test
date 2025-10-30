import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Storage } from '@ionic/storage-angular';

import { GlobalconstService } from '../../common/globalconst.service';
import { GlobalserviceService } from '../../common/globalservice.service';
import { UploaddocService } from '../../common/uploaddoc.service';

@Component({
    selector: 'app-showscanimage',
    templateUrl: './showscanimage.page.html',
    styleUrls: ['./showscanimage.page.scss'],
    standalone: false
})
export class ShowscanimagePage implements OnInit {

  fileData: any;
  fileName: any;
  filePath: any;
  scan_image: any;
  clientLogo: any;
  clientName: any;
  homeTitle: any;

  todaydate: any;
  todaytime: any;

  isLoading: boolean = false;
  
  constructor(
    private router: Router,
    private storage: Storage,
    private uploaddocService: UploaddocService,
    private domSanitizer: DomSanitizer,
    private globalserviceService: GlobalserviceService,
    ) {
    this.startTime();
    this.clientLogo = GlobalconstService.clientLogo;
    this.clientName = GlobalconstService.clientName;
    this.homeTitle = GlobalconstService.homeTitle;
  }

  startTime() {
    setInterval(function () {
      this.todaydate = new Date();
      this.todaytime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }.bind(this),500)
  }

  ionViewDidEnter() {
    this.storage.get('kioskMobilePageStates').then((pageValue) => {
        let pageId = 0;
        pageValue.forEach((item: any) => {
            if (item.pageName === "Doc Scan - Show Image") {
                pageId = item.id;
            }
        });
        this.globalserviceService.updateTransaction(pageId);
    }); 
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.scan_image = this.domSanitizer.bypassSecurityTrustUrl("data:image/jpeg;base64, " + GlobalconstService.scanResult);
  }

  aprroveClicked() {
    this.uploaddocService.aprroveClicked();
  }

  rejectClicked() {
    this.router.navigate(
      ['/scandocument'],
      { queryParams: { id: 0 } }
    );
  }

  backClicked() {
    this.router.navigate(['/apphome']);
  }

}
