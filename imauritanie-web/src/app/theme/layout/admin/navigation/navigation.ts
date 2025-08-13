import { Injectable } from '@angular/core';
import { Constants } from 'src/Constants/Constants';

export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  function?: any;
  badge?: {
    title?: string;
    type?: string;
  };
  children?: Navigation[];
}

export interface Navigation extends NavigationItem {
  children?: NavigationItem[];
}

const NavigationItems = [
  {
    id: 'dashboard',
    title: 'Tableau de bord et statistiques',
    type: 'group',
    icon: 'feather icon-monitor',
    children: [
      {
        id: 'dashboard-manager',
        title: 'Tableau de bord',
        type: 'item',
        url: '/dashboard/manager',
        icon: 'feather icon-monitor',
        icon2: 'feather icon-refresh-ccw',
      },

    ]
  },
  {
    id: "admin-space",
    title: 'Espace Admininstrateur',
    type: 'group',
    icon: 'feather icon-monitor',
    children: [
      {
        id: 'profile-admin',
        title: 'Mon Profil',
        type: 'item',
        url: '/dashboard/profile',
        icon: 'feather icon-user'
      }
    ]
  },
  {
    id: 'consultation',
    title: 'Consultation et Traitement',
    type: 'group',
    icon: 'feather icon-monitor',
    children: [
      {
        id: 'consulter-ticket',
        title: 'Les Tickets',
        type: 'item',
        url: '/dashboard/consult-ticket',
        icon: 'feather icon-file-text'
      },
      {
        id: 'consulter-sms',
        title: 'Les SMS',
        type: 'item',
        url: '/dashboard/consult-sms',
        icon: 'feather icon-message-square'
      },
      {
        id: 'consulter-paiement',
        title: 'Les paiements',
        type: 'item',
        url: '/dashboard/consult-paiement',
        icon: 'feather icon-credit-card'
      },
      {
        id: 'consulter-paiementencrs',
        title: 'Les paiements Encours',
        type: 'item',
        url: '/dashboard/consult-paiementencrs',
        icon: 'feather icon-credit-card'
      },
      {
        id: 'consulter-paiementerr',
        title: 'Les paiements Erronés',
        type: 'item',
        url: '/dashboard/consult-paiementerr',
        icon: 'feather icon-credit-card'
      },
      {
        id: 'consulter-agree',
        title: 'Les Machines',
        type: 'item',
        url: '/dashboard/consult-agree',
        icon: 'feather icon-map-pin'
      },
      {
        id: 'consulter-demandes',
        title: 'Les Demandes',
        type: 'item',
        url: '/dashboard/consult-demandes',
        icon: 'feather icon-file-text'
      },
      {
        id: 'consulter-claims',
        title: 'Les Réclamations',
        type: 'item',
        url: '/dashboard/consult-claims',
        icon: 'feather icon-alert-triangle'
      },
    
      {
        id: 'RecArchiv-Consultation',
        title: 'Les Réclamations Archivées',
        type: 'item',
        url: '/dashboard/consult-claimsArch',
        icon: 'feather icon-clock'
      },
      {
        id: 'Admins-Consultation',
        title: 'Les Administrations',
        type: 'item',
        url: '/dashboard/consult-administrations',
        icon: 'feather icon-monitor'
      },
      {
        id: 'Categorie-Consultations',
        title: 'Les Catégories',
        type: 'item',
        url: '/dashboard/consult-categorie',
        icon: 'feather icon-copy'
      },
      {
        id: 'Tags-Consultations',
        title: 'Les Tags',
        type: 'item',
        url: '/dashboard/consult-tags',
        icon: 'feather icon-pocket'
      },
      {
        id: 'Campaign-Notifications',
        title: 'Envoyer Notifications',
        type: 'item',
        url: '/dashboard/create-notif',
        icon: 'feather icon-bell'
      },
      {
        id: 'consulter-users',
        title: 'Les Utilisateurs',
        type: 'item',
        url: '/dashboard/consult-users',
        icon: 'feather icon-users'
      },
      {
        id: 'Add-Administration',
        title: 'Ajouter une Administration',
        type: 'item',
        url: '/dashboard/add-new-administration',
        icon: 'feather icon-plus-circle'
      },
    ]
  },
  {
    id: 'Admin-Manager',
    title: 'Gestion des Administrateurs',
    type: 'group',
    icon: 'feather icon-monitor',
    children: [
      {
        id: 'add-admin',
        title: 'Ajouter un nouvel Admin',
        type: 'item',
        url: '/dashboard/add-new-admin',
        icon: 'feather icon-user-plus'
      },
      {
        id: 'admin-Consultation',
        title: 'Les Administrateurs',
        type: 'item',
        url: '/dashboard/admins-list',
        icon: 'feather icon-users'
      }
    ]
  },
  {
    id: 'traceability',
    title: 'Traçabilité et journaux',
    type: 'group',
    icon: 'feather icon-monitor',
    children: [
      

      {
        id: 'dashboard-traceability',
        title: 'Traçabilité et journaux',
        type: 'item',
        url: '/dashboard/traceability',
        icon: 'feather icon-file-text'
      }
    ]
  },
  


];

export class child {
  id: string;
  title: string;
  type: string;
  url: string;
  icon: string;
}

export class role {
  id: string;
  title: string;
  type: string;
  icon?: string;
  children: child[]
  constructor() {
    this.id = "";
    this.title = "";
    this.type = "";
    this.icon = "";
    this.children = []
  }
}

@Injectable()
export class NavigationItem {
  public get() {
    let adminAllRoles: role[] = []

    //admin-space
    adminAllRoles[adminAllRoles.length] = NavigationItems[0];
    //adminAllRoles[adminAllRoles.length] = NavigationItems[1];
    if (Constants.admin.rolesGroupe) {
      let adminRole: role;
      for (let i = 1; i < NavigationItems.length; i++) {
        adminRole = new role();
        adminRole.id = NavigationItems[i].id;
        adminRole.title = NavigationItems[i].title;
        adminRole.type = NavigationItems[i].type;
        adminRole.icon = NavigationItems[i].icon;
        for (let j = 0; j < NavigationItems[i].children.length; j++) {
          if (Constants.admin.rolesGroupe.indexOf(NavigationItems[i].children[j].id) !== -1) {
            adminRole.children[adminRole.children.length] = NavigationItems[i].children[j];
          }
        }
        if (adminRole.children.length !== 0) {
          adminAllRoles[adminAllRoles.length] = adminRole
        }
      }
    }
    return adminAllRoles;
  }
}
