import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SettingsComponent } from './components/settings/settings.component';
import { ListForfaitMobileComponent } from './components/Forfaitmobile/list-forfait-mobile/list-forfait-mobile.component';
import { LoginComponent } from './components/login/login.component';
import { UpdateForfaitMobileComponent } from './components/Forfaitmobile/update-forfait-mobile/update-forfait-mobile.component';
import { ListForfaitInternetComponent } from './components/Forfaitinternet/list-forfait-internet/list-forfait-internet.component';
import { ListOperateurComponent } from './components/operateur/list-operateur/list-operateur.component';
import { AddForfaitMobileComponent } from './components/Forfaitmobile/add-forfait-mobile/add-forfait-mobile.component';
import { AddForfaitInternetComponent } from './components/Forfaitinternet/add-forfait-internet/add-forfait-internet.component';
import { UpdateForfaitInternetComponent } from './components/Forfaitinternet/update-forfait-internet/update-forfait-internet.component';
import { UpdateOperateurComponent } from './components/operateur/update-operateur/update-operateur.component';
import { ListNewOffersComponent } from './components/newoffers/list-new-offers/list-new-offers.component';
import { ListNewOffersEnergyComponent } from './components/newoffers/list-new-offers-energy/list-new-offers-energy.component';
import { ListForfaitGazComponent } from './components/ForfaitGaz/list-forfait-gaz/list-forfait-gaz.component';
import { ListForfaitElectriciteComponent } from './components/ForfaitElectricite/list-forfait-electricite/list-forfait-electricite.component';
import { ListFournisseurComponent } from './components/Fournisseur/list-fournisseur/list-fournisseur.component';
import { AddForfaitElectriciteComponent } from './components/ForfaitElectricite/add-forfait-electricite/add-forfait-electricite.component';
import { AddForfaitGazComponent } from './components/ForfaitGaz/add-forfait-gaz/add-forfait-gaz.component';
import { UpdateFournisseurComponent } from './components/Fournisseur/update-fournisseur/update-fournisseur.component';
import { AddFournisseurComponent } from './components/Fournisseur/add-fournisseur/add-fournisseur.component';
import { AddOperateurComponent } from './components/operateur/add-operateur/add-operateur.component';
import { UpdateForfaitGazComponent } from './components/ForfaitGaz/update-forfait-gaz/update-forfait-gaz.component';
import { UpdateForfaitElectriciteComponent } from './components/ForfaitElectricite/update-forfait-electricite/update-forfait-electricite.component';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent},
  {
     path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'settings', component: SettingsComponent },
      { 
        path: 'ForfaitMobile/edit/:id', 
        component: UpdateForfaitMobileComponent,
        data: { title: 'Édition forfait mobile' }
      },     
      { path: 'add-forfait-mobile', component: AddForfaitMobileComponent },
      { path: 'ForfaitMobile', component: ListForfaitMobileComponent },
      { path: 'ForfaitInternet', component: ListForfaitInternetComponent },
      { path: 'add-forfait-internet', component: AddForfaitInternetComponent },
      { path: 'update-forfait-internet/:id', component: UpdateForfaitInternetComponent },
      { path: 'operateur', component: ListOperateurComponent },
      { path: 'add-operator', component: AddOperateurComponent },
      { path: 'update-operator/:id', component: UpdateOperateurComponent },
      { path: 'nouveauforfait', component: ListNewOffersComponent },
      { path: 'nouveauforfaitEnergie', component: ListNewOffersEnergyComponent },
      { path: 'ForfaitGaz', component: ListForfaitGazComponent },
      { path: 'add-forfait-gaz', component: AddForfaitGazComponent },
      { path: 'update-forfait-gaz/:id', component: UpdateForfaitGazComponent },
      { path: 'ForfaitElectricite', component: ListForfaitElectriciteComponent },
      { path: 'add-forfait-electricite', component: AddForfaitElectriciteComponent },
      { path: 'update-forfait-electricite/:id', component: UpdateForfaitElectriciteComponent },
      { path: 'Fournisseur', component: ListFournisseurComponent },
      { path: 'add-fournisseur', component: AddFournisseurComponent },
      { path: 'update-fournisseur/:id', component: UpdateFournisseurComponent },

      { path: '**', redirectTo: 'dashboard' }, 

    ],
  },
];
