import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'otpauthentication',
    loadChildren: () => import('./dashboard/otpauthentication/otpauthentication.module').then( m => m.OtpauthenticationPageModule)
  },
  {
    path: 'otpauthenticationtext',
    loadChildren: () => import('./dashboard/otpauthenticationtext/otpauthenticationtext.module').then( m => m.OtpauthenticationtextPageModule)
  },
  {
    path: 'apphome',
    loadChildren: () => import('./dashboard/apphome/apphome.module').then( m => m.ApphomePageModule)
  },
  {
    path: 'appselection',
    loadChildren: () => import('./dashboard/appselection/appselection.module').then( m => m.AppselectionPageModule)
  },
  {
    path: 'searchlogin',
    loadChildren: () => import('./checkinmodule/searchlogin/searchlogin.module').then( m => m.SearchloginPageModule)
  },
  {
    path: 'checkinapptdetails',
    loadChildren: () => import('./checkinmodule/checkinapptdetails/checkinapptdetails.module').then( m => m.CheckinapptdetailsPageModule)
  },
  {
    path: 'checkinconfirmation',
    loadChildren: () => import('./checkinmodule/checkinconfirmation/checkinconfirmation.module').then( m => m.CheckinconfirmationPageModule)
  },
  {
    path: 'checkoutticketlogin',
    loadChildren: () => import('./checkoutmodule/checkoutticketlogin/checkoutticketlogin.module').then( m => m.CheckoutticketloginPageModule)
  },
  {
    path: 'checkoutticketverify',
    loadChildren: () => import('./checkoutmodule/checkoutticketverify/checkoutticketverify.module').then( m => m.CheckoutticketverifyPageModule)
  },
  {
    path: 'checkoutapptstatus',
    loadChildren: () => import('./checkoutmodule/checkoutapptstatus/checkoutapptstatus.module').then( m => m.CheckoutapptstatusPageModule)
  },
  {
    path: 'surveyforms',
    loadChildren: () => import('./formsmodule/surveyforms/surveyforms.module').then( m => m.SurveyformsPageModule)
  },
  {
    path: 'customerlogin',
    loadChildren: () => import('./docscanmodule/customerlogin/customerlogin.module').then( m => m.CustomerloginPageModule)
  },
  {
    path: 'scandocument',
    loadChildren: () => import('./docscanmodule/scandocument/scandocument.module').then( m => m.ScandocumentPageModule)
  },
  {
    path: 'showscanimage',
    loadChildren: () => import('./docscanmodule/showscanimage/showscanimage.module').then( m => m.ShowscanimagePageModule)
  },
  {
    path: 'surveylogin',
    loadChildren: () => import('./formsmodule/surveylogin/surveylogin.module').then( m => m.SurveyloginPageModule)
  },
  // {
  //   path: 'landing',
  //   loadChildren: () => import('./schedulermodule/landing/landing.module').then( m => m.LandingPageModule)
  // },
  // {
  //   path: 'scheduleclose',
  //   loadChildren: () => import('./schedulermodule/scheduleclose/scheduleclose.module').then( m => m.ScheduleclosePageModule)
  // },
  // {
  //   path: 'services',
  //   loadChildren: () => import('./schedulermodule/services/services.module').then( m => m.ServicesPageModule)
  // },
  // {
  //   path: 'datetimeselection',
  //   loadChildren: () => import('./schedulermodule/bookapptscreens/datetimeselection/datetimeselection.module').then( m => m.DatetimeselectionPageModule)
  // },
  // {
  //   path: 'userinformation',
  //   loadChildren: () => import('./schedulermodule/bookapptscreens/userinformation/userinformation.module').then( m => m.UserinformationPageModule)
  // },
  // {
  //   path: 'verification',
  //   loadChildren: () => import('./schedulermodule/bookapptscreens/verification/verification.module').then( m => m.VerificationPageModule)
  // },
  // {
  //   path: 'confirmation',
  //   loadChildren: () => import('./schedulermodule/bookapptscreens/confirmation/confirmation.module').then( m => m.ConfirmationPageModule)
  // },
  {
    path: 'companylist',
    loadChildren: () => import('./walkinmodule/listscreens/companylist/companylist.module').then( m => m.CompanylistPageModule)
  },
  {
    path: 'procedurelist',
    loadChildren: () => import('./walkinmodule/listscreens/procedurelist/procedurelist.module').then( m => m.ProcedurelistPageModule)
  },
  {
    path: 'locationlist',
    loadChildren: () => import('./walkinmodule/listscreens/locationlist/locationlist.module').then( m => m.LocationlistPageModule)
  },
  {
    path: 'departmentlist',
    loadChildren: () => import('./walkinmodule/listscreens/departmentlist/departmentlist.module').then( m => m.DepartmentlistPageModule)
  },
  {
    path: 'resourcelist',
    loadChildren: () => import('./walkinmodule/listscreens/resourcelist/resourcelist.module').then( m => m.ResourcelistPageModule)
  },
  {
    path: 'servicelist',
    loadChildren: () => import('./walkinmodule/listscreens/servicelist/servicelist.module').then( m => m.ServicelistPageModule)
  },
  // {
  //   path: 'locationtab',
  //   loadChildren: () => import('./schedulermodule/footerscreens/locationtab/locationtab.module').then( m => m.LocationtabPageModule)
  // },
  // {
  //   path: 'messagestab',
  //   loadChildren: () => import('./schedulermodule/footerscreens/messagestab/messagestab.module').then( m => m.MessagestabPageModule)
  // },
  // {
  //   path: 'docstobringtab',
  //   loadChildren: () => import('./schedulermodule/footerscreens/docstobringtab/docstobringtab.module').then( m => m.DocstobringtabPageModule)
  // },
  {
    path: 'intakeforms',
    loadChildren: () => import('./formsmodule/intakeforms/intakeforms.module').then( m => m.IntakeformsPageModule)
  },
  // {
  //   path: 'checktokenstatus',
  //   loadChildren: () => import('./tokenmodule/checktokenstatus/checktokenstatus.module').then( m => m.ChecktokenstatusPageModule)
  // },
  // {
  //   path: 'tokenstatus',
  //   loadChildren: () => import('./tokenmodule/tokenstatus/tokenstatus.module').then( m => m.TokenstatusPageModule)
  // },
  // {
  //   path: 'tokenconfirmation',
  //   loadChildren: () => import('./tokenmodule/tokenconfirmation/tokenconfirmation.module').then( m => m.TokenconfirmationPageModule)
  // },
  // {
  //   path: 'token-auth-login',
  //   loadChildren: () => import('./tokenmodule/token-auth-login/token-auth-login.module').then( m => m.TokenAuthLoginPageModule)
  // },
  {
    path: 'instructions',
    loadChildren: () => import('./docscanmodule/instructions/instructions.module').then( m => m.InstructionsPageModule)
  },
  {
    path: 'advsettings',
    loadChildren: () => import('./dashboard/advsettings/advsettings.module').then( m => m.AdvsettingsPageModule)
  },
  {
    path: 'walk-in-service',
    loadChildren: () => import('./walkinmodule/walk-in-service/walk-in-service.module').then( m => m.WalkInServicePageModule)
  },
  {
    path: 'walk-in-personal-info',
    loadChildren: () => import('./walkinmodule/walk-in-personal-info/walk-in-personal-info.module').then( m => m.WalkInPersonalInfoPageModule)
  },
  {
    path: 'walk-in-confirmation',
    loadChildren: () => import('./walkinmodule/walk-in-confirmation/walk-in-confirmation.module').then( m => m.WalkInConfirmationPageModule)
  },
  {
    path: 'walk-in-landing',
    loadChildren: () => import('./walkinmodule/walk-in-landing/walk-in-landing.module').then( m => m.WalkInLandingPageModule)
  },
  {
    path: 'walk-in-verification',
    loadChildren: () => import('./walkinmodule/walk-in-verification/walk-in-verification.module').then( m => m.WalkInVerificationPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
