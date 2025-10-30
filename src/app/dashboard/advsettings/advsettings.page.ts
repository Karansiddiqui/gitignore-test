import { Component, OnInit } from '@angular/core';
import { ModalController, NavParams, AlertController } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';

@Component({
    selector: 'app-advsettings',
    templateUrl: './advsettings.page.html',
    styleUrls: ['./advsettings.page.scss'],
    standalone: false
})
export class AdvsettingsPage implements OnInit {

  radioBtnsList = new Array();
  selRadioBtnsList = new Array();
  buttonsCount: any;
  radioValue: any;
  radioValueId: any;

  loadFlag: boolean;

  constructor(
    public modalController: ModalController,
    public alertController: AlertController,
    private navParams: NavParams,
    private storage: Storage,
  ) {}

  ngOnInit() {
    this.loadFlag = false;

    this.buttonsCount = this.navParams.get('count');
    this.radioBtnsList = this.navParams.get('radioBtnList');

    this.storage.get('selectedStyle').then((style) => {
      this.radioValue = style.styleValue;
      console.log("this.radioValue :: ", this.radioValue);

    this.selRadioBtnsList = this.radioBtnsList.filter(x => x.count && x.count == this.buttonsCount);

    console.log("this.selRadioBtnsList :: ", this.selRadioBtnsList);
    console.log("this.radioValue :: ", this.radioValue);

    this.loadFlag = true;
  });

  }

  radioChanged(value: any, id: any) {
    console.log("value::", value);
    console.log("id::", id);
    this.radioValue = value;
    this.radioValueId = id;
    this.storage.set('selectedStyle', {styleValue: this.radioValue, styleId: this.radioValueId});
  }

  cancelClicked() {
    this.modalController.dismiss();
  }

  submitClicked() {
    // this.storage.set('selectedStyle', {styleValue: this.radioValue, styleId: this.radioValueId});
    this.modalController.dismiss();
  }


// Portrait: btn-1, landscape: btn-ls-1

// Portrait: btn-2-0, landscape: btn-ls-2-0

// Portrait: btn-1-1, landscape: btn-ls-1-1

// Portrait: btn-2-1-0, landscape: btn-ls-2-1-0

// Portrait: btn-1-2-0, landscape: btn-ls-1-2-0

// Portrait: btn-1-1-1, landscape: btn-ls-1-1-1

// Portrait: btn-2-2-0-0, landscape: btn-ls-2-2-0-0

// Portrait: btn-1-1-1-1, landscape: btn-ls-1-1-1-1

// Portrait: btn-2-2-1, landscape: btn-ls-2-2-1

// Portrait: btn-1-2-2, landscape: btn-ls-1-2-2

// Portrait: btn-2-1-2, landscape: btn-ls-2-1-2

// Portrait: btn-2-2-2, landscape: btn-ls-2-2-2

// Portrait: btn-2-2-2-1, landscape: btn-ls-2-2-2-1
}
