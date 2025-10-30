import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { OtpauthenticationtextPage } from './otpauthenticationtext.page';

describe('OtpauthenticationtextPage', () => {
  let component: OtpauthenticationtextPage;
  let fixture: ComponentFixture<OtpauthenticationtextPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ OtpauthenticationtextPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(OtpauthenticationtextPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
