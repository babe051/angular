import { Component, OnInit } from '@angular/core';
import { Notification } from 'src/Models/notification';
import { ConsulterNotificationService } from './ConsulterNotificationService';


@Component({
  selector: 'app-consulter-notifications',
  templateUrl: './consulter-notifications.component.html',
  styleUrls: ['./consulter-notifications.component.scss']
})
export class ConsultNotificationsComponent implements OnInit {
  window = window;
  notificationType = ["Information", "Opération", "Systéme", "Utilisateur"];

  notificationTemplate = ["Paiement", "Paiment Récéption", "Solde", "Demande de Paiement", "Code de Validation", "Information", "Facturation", "Système", "Portfeuille",
    "Récéption de la Demande de Paiement", "Demande de Paiment", "Validation de la Demande", "Validation de la Réception de la Demande de Paiement", "Échec"];

  clickedIndex = -1;
  clickedNotification: Notification = new Notification();
  notificationStatus = ["type1", "type2", "type3", "type4", "type5"]
  constructor() { }


  ngOnInit() {
    ConsulterNotificationService.getData().subscribe(item => {
      if (item.notification) {
        this.clickNotif(item.notification)
      }
    })
  }



  clickNotif(clickedNotification) {
    this.clickedNotification = clickedNotification
    this.clickedNotification.notificationParam = this.clickedNotification.notificationParam ? Object.values(this.clickedNotification.notificationParam) : [];
    this.clickedIndex = 0;
  }



  timestampToDate(timestamp) {
    let date = new Date(timestamp);
    return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
  }

  valueOf(i: number): string {
    if (i < 10) {
      return "0" + i
    }
    return i.toString();
  }


  ngAfterViewInit() { }

}
