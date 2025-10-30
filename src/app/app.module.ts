import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { IonicStorageModule } from '@ionic/storage-angular';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgIdleKeepaliveModule } from '@ng-idle/keepalive';
// import { CalendarModule } from 'ion7-calendar';

// import { NativeAudio } from '@awesome-cordova-plugins/native-audio/ngx';
// import { MaskssnPipe } from './pipes/maskssn.pipe';

import { Device } from '@awesome-cordova-plugins/device/ngx';
import { File } from '@awesome-cordova-plugins/file/ngx';
import { Camera } from '@awesome-cordova-plugins/camera/ngx';
import { DocumentScanner } from '@awesome-cordova-plugins/document-scanner/ngx';
import { BarcodeScanner }from '@awesome-cordova-plugins/barcode-scanner/ngx';
import { SplashScreen } from '@awesome-cordova-plugins/splash-screen/ngx';
import { StatusBar } from '@awesome-cordova-plugins/status-bar/ngx';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';

import { BnNgIdleService } from 'bn-ng-idle';
import { ScreenOrientation } from '@awesome-cordova-plugins/screen-orientation/ngx';
import { Diagnostic } from '@awesome-cordova-plugins/diagnostic/ngx';

@NgModule({ 
    declarations: [AppComponent],
    bootstrap: [AppComponent], 
    imports: [BrowserModule,
        IonicModule.forRoot(),
        AppRoutingModule,
        IonicStorageModule.forRoot(),
        // CalendarModule,
        NgIdleKeepaliveModule.forRoot()], 
    providers: [
        // NativeAudio,
        Device,
        File,
        Camera,
        DocumentScanner,
        BarcodeScanner,
        SplashScreen,
        StatusBar,
        AndroidPermissions,
        BnNgIdleService,
        ScreenOrientation,
        Diagnostic,
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
        provideHttpClient(withInterceptorsFromDi()),
    ] })
export class AppModule {}
