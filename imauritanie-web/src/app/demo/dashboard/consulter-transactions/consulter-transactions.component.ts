import { Component, OnInit } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/database';
import { Transaction } from 'src/Models/transaction';
import { Justification } from 'src/Models/Justification';
import { ActivatedRoute } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { ConsulterTransactionsService } from './ConsulterTransactionServices';
import { Service } from 'src/Services/Service';



@Component({
  selector: 'app-consulter-transactions',
  templateUrl: './consulter-transactions.component.html',
  styleUrls: ['./consulter-transactions.component.scss']
})

export class ConsulterTransactionsComponent implements OnInit {
  transactionsColor: string[][] = [[], [], []];

  propertie: any;

  window = window;
  clickedTransaction: Transaction = new Transaction();
  clickedDisplayTransaction: Transaction = new Transaction();

  operationType = ["Paiement ", "Demande de Paiement", "Réception de Paiement", "Réception de Demande de Paiement", "Service"];
  transactionStatus = ["Transaction en Attente", "Transaction Envoyée", "Transaction Délivrée", "Transaction Validée", "Transaction Validée"];
  transactionReason = ["Transaction avec succees", "Transaction En Cours", "Echec transaction solde", "Echec portefeuille", "Code Entré faux", "Code Entré faux. Tentative 1/3", "Code Entré faux. Tentative 2/3", "Code Entré faux. Tentative 3/3", "Erreur System"]

  justifyingImage;
  constructor(
    private http?: HttpClient,
  ) {
    //verify role
  }


  async ngOnInit() {
    //this.firebase.list("transactions").snapshotChanges().subscribe(async () => {
    await this.initializeTransaction();
    //})
  }
  async initializeTransaction() {
    ConsulterTransactionsService.getTransaction().subscribe(item => {
      this.clickedDisplayTransaction = this.createNewBlankTransaction(item.displayTransaction)
      this.clickedTransaction = item.transaction
    })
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

  createNewBlankTransaction(transaction: Transaction): Transaction {
    let trans = new Transaction();
    trans = transaction;
    if (trans) {
      if (trans.code)
        trans.code = "***************"
      //   //  trans.sender = "***************";
      //   //   trans.source = "***************"

    }
    return trans
  }
  justifying(propertie: string, justificationModal, justification, justifyingImage) {
    if ((<string>justifyingImage.src).indexOf("showInfo.png") !== -1) {
      justification.value = "";
      justificationModal.show()
      this.propertie = propertie;
      this.justifyingImage = justifyingImage;
    }
  }
  async justify(justificationModal, justify) {
    if (justify.value !== "") {
      justificationModal.hide();
      this.justifyingImage.src = "assets/images/loading.gif";
      let justification: Justification = new Justification();
      justification.ipAdresse = await Service.getIPAddress(this.http);
      justification.description = justify.value;
      justification.interface = "Les Utilisateurs"
      justification.fromCollection = "transactions";
      justification.description = "Voir une donnée cachée"
      justification.justification = justify.value;
      justification.type = "Justification";
      justification.object.id = this.clickedTransaction.id
      justification.object.idUser = this.clickedTransaction.user
      justification.object.attribute = this.propertie;
      Service.sendJustification(this.http, justification).then(result => {
        if (result.status) {
          this.clickedDisplayTransaction[this.propertie] = this.clickedTransaction[this.propertie];
          this.justifyingImage.remove();
        }
      }).catch(() => {
        this.justifyingImage.src = "assets/images/showInfo.png";
      })

    }
  }
}
