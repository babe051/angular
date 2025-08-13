import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddNewAdminstrationModule } from './add-new-adminstrations/add-new-adminstration.module';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadChildren: () => import('./index/index.module').then(module => module.IndexModule)
      },
      {
        path: 'manager',
        loadChildren: () => import('./dash-analytics/dash-analytics.module').then(module => module.DashAnalyticsModule)
      },
      {
        path: 'traceability',
        loadChildren: () => import('./dashboard-traceability/dashboard-traceability.module').then(module => module.DashboardTraceabilityModule)
      },
      {
        path: 'add-new-admin',
        loadChildren: () => import('./add-new-admin/add-new-admin.module').then(module => module.AddNewAdminModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('./admin-profile/admin-profile.module').then(module => module.AdminProfileModule)
      },
      {
        path: 'admins-list',
        loadChildren: () => import('./admins-list/admins-list.module').then(module => module.AdminsListModule)
      },
      {
        path: 'consult-demandes',
        loadChildren: () => import('./consulter-demandes/consulter-demandes.module').then(module => module.ConsulterDemandesModule)
      },

      {
        path: 'consult-users',
        loadChildren: () => import('./consulter-users/consulter-users.module').then(module => module.ConsulterUsersModule)
      },

      {
        path: 'consult-ticket',
        loadChildren: () => import('./consulter-ticket/consulter-ticket.module').then(module => module.ConsulterTicketModule)
      },

      {
        path: 'consult-sms',
        loadChildren: () => import('./consulter-sms/consulter-sms.module').then(module => module.ConsulterSMSModule)
      },
      {
        path: 'consult-paiement',
        loadChildren: () => import('./consulter-paiement/consulter-paiement.module').then(module => module.ConsulterPaiementService)
      },
      {
        path: 'consult-paiementerr',
        loadChildren: () => import('./consulter-paiementErr/consulter-paiement.module').then(module => module.ConsulterPaiementErrService)
      },
      {
        path: 'consult-paiementencrs',
        loadChildren: () => import('./consulter-paiementEncrs/consulter-paiement.module').then(module => module.ConsulterPaiementEncrsService)
      },
      {
        path: 'consult-claims',
        loadChildren: () => import('./consulter-claims/consulter-claims.module').then(module => module.ConsulterClaimsModule)
      },
      {
        path: 'create-notif',
        loadChildren: () => import('./create-campaign-notif/add-new-notif.module').then(module => module.CreateNNotifModule)
      },
      {
        path: 'consult-administrations',
        loadChildren: () => import('./consulter-administrations/consulter-administrations.module').then(module => module.ConsulterAdminstrationModule)
      },
      {
        path: 'consult-categorie',
        loadChildren: () => import('./consulter-categorie/consulter-categorie.module').then(module => module.ConsulterCategorieModule)
      },
      {
        path: 'consult-tags',
        loadChildren: () => import('./consulter-tags/consulter-tags.module').then(module => module.ConsulterTagsModule)
      },
      {
        path: 'consult-claimsArch',
        loadChildren: () => import('./consulter-claimsArch/consulter-claims-arch.module').then(module => module.ConsulterClaimsArchModule)
      },
      {
        path: 'consult-agree',
        loadChildren: () => import('./map-agree/mapAgree.module').then(module => module.MapAgreeModule)
      },
      {
        path:'add-new-administration',
        loadChildren:()=>import('./add-new-adminstrations/add-new-adminstration-routing.module').then(module=>AddNewAdminstrationModule)
      }
     
     


    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
