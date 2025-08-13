import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'error',
    loadComponent: () => import('./demo/pages/maintenance/mainten-error/mainten-error').then(m => m.MaintenError)
  },
  {
    path: 'maintenance',
    loadComponent: () => import('./demo/pages/maintenance/mainten-coming-soon/mainten-coming-soon').then(m => m.MaintenComingSoon)
  },
  {
    path: '',
    loadComponent: () => import('./demo/pages/page-loader/page-loader').then(m => m.PageLoader),
    pathMatch: 'full'
  },
  {
    path: '',
    loadComponent: () => import('./theme/layout/admin/admin').then(m => m.Admin),
    children: [
      {
        path: '',
        redirectTo: 'dashboard/manager',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        children: [
          {
            path: '',
            loadComponent: () => import('./demo/dashboard/index/index').then(m => m.Index)
          },
          {
            path: 'manager',
            loadComponent: () => import('./demo/dashboard/dash-analytics/dash-analytics').then(m => m.DashAnalytics)
          },
          {
            path: 'traceability',
            loadComponent: () => import('./demo/dashboard/dashboard-traceability/dashboard-traceability').then(m => m.DashboardTraceability)
          },
          {
            path: 'add-new-admin',
            loadComponent: () => import('./demo/dashboard/add-new-admin/add-new-admin').then(m => m.AddNewAdmin)
          },
          {
            path: 'profile',
            loadComponent: () => import('./demo/dashboard/admin-profile/admin-profile').then(m => m.AdminProfile)
          },
          {
            path: 'admins-list',
            loadComponent: () => import('./demo/dashboard/admins-list/admins-list').then(m => m.AdminsList)
          },
          {
            path: 'consult-demandes',
            loadComponent: () => import('./demo/dashboard/consulter-demandes/consulter-demandes').then(m => m.ConsulterDemandes)
          },
          {
            path: 'consult-users',
            loadComponent: () => import('./demo/dashboard/consulter-users/consulter-users').then(m => m.ConsulterUsers)
          },
          {
            path: 'consult-ticket',
            loadComponent: () => import('./demo/dashboard/consulter-ticket/consulter-ticket').then(m => m.ConsulterTicket)
          },
          {
            path: 'consult-sms',
            loadComponent: () => import('./demo/dashboard/consulter-sms/consulter-sms').then(m => m.ConsulterSMS)
          },
          {
            path: 'consult-paiement',
            loadComponent: () => import('./demo/dashboard/consulter-paiement/consulter-paiement').then(m => m.ConsulterPaiement)
          },
          {
            path: 'consult-paiementerr',
            loadComponent: () => import('./demo/dashboard/consulter-paiementErr/consulter-paiement').then(m => m.ConsulterPaiementErr)
          },
          {
            path: 'consult-paiementencrs',
            loadComponent: () => import('./demo/dashboard/consulter-paiementEncrs/consulter-paiement').then(m => m.ConsulterPaiementEncrs)
          },
          {
            path: 'consult-claims',
            loadComponent: () => import('./demo/dashboard/consulter-claims/consulter-claims').then(m => m.ConsulterClaims)
          },
          {
            path: 'create-notif',
            loadComponent: () => import('./demo/dashboard/create-campaign-notif/add-new-notif').then(m => m.CreateNotif)
          },
          {
            path: 'consult-administrations',
            loadComponent: () => import('./demo/dashboard/consulter-administrations/consulter-administrations').then(m => m.ConsulterAdministrations)
          },
          {
            path: 'consult-categorie',
            loadComponent: () => import('./demo/dashboard/consulter-categorie/consulter-categorie').then(m => m.ConsulterCategorie)
          },
          {
            path: 'consult-tags',
            loadComponent: () => import('./demo/dashboard/consulter-tags/consulter-tags').then(m => m.ConsulterTags)
          },
          {
            path: 'consult-claimsArch',
            loadComponent: () => import('./demo/dashboard/consulter-claimsArch/consulter-claims-arch').then(m => m.ConsulterClaimsArch)
          },
          {
            path: 'consult-agree',
            loadComponent: () => import('./demo/dashboard/map-agree/mapAgree').then(m => m.MapAgree)
          },
          {
            path: 'add-new-administration',
            loadComponent: () => import('./demo/dashboard/add-new-adminstrations/add-new-adminstration').then(m => m.AddNewAdminstration)
          }
        ]
      }
    ]
  },
  {
    path: '',
    loadComponent: () => import('./theme/layout/auth/auth').then(m => m.Auth),
    children: [
      {
        path: 'auth',
        loadComponent: () => import('./demo/pages/authentication/authentication').then(m => m.Authentication)
      },
      {
        path: 'maintenance',
        loadComponent: () => import('./demo/pages/maintenance/maintenance').then(m => m.Maintenance)
      }
    ]
  }
];