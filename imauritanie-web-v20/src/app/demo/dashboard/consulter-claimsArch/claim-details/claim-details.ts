import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { Reclamation } from 'src/Models/reclamation';
import { ClaimService } from '../claims.service';
import { Constants, RolesId } from 'src/Constants/Constants';
import { Justification } from 'src/Models/Justification';
import { Service } from 'src/Services/Service';

// Import shared components
import { Card } from '../../../../theme/shared/components/card/card';

@Component({
  selector: 'app-claim-details',
  standalone: true,
  imports: [
    CommonModule,
    Card
  ],
  templateUrl: './claim-details.html',
  styleUrls: ['./claim-details.scss']
})
export class ClaimDetails implements OnInit {
  private http = inject(HttpClient);

  window = window;
  clickedReclamation: Reclamation = new Reclamation();
  clickedIndex = -1;
  isDisabled = false
  claimsType = [
    "erreur de notification", "demande de paiment bloquée", "operation de paiement bloquée", "delai de la transaction", "echec agrégé",
    "echec connection", "impossible d'accéder aux informations personnelles", "echec de reçu message de verification",
    "echec operation de transaction"
  ];
  adminCanTraitClaim = false;

  constructor() {
    if (Constants.admin.rolesGroupe.indexOf(RolesId.Rec_Traitement) !== -1) {
      this.adminCanTraitClaim = true;
      this.isDisabled = true
    }
  }

  ngOnInit() {
    ClaimService.getData().subscribe(item => {
      if (item.claim) {
        this.clickedReclamation = item.claim
        this.clickedIndex = item.index;
      }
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

  async confirmeClaims() {
    ClaimService.processClaim(this.clickedIndex);
    this.clickedReclamation.status = 1;
    this.clickedIndex = -1;
    let time = new Date().getTime();
    let data = {
      "status": 1,
      "traitedBy": Constants.admin.id,
      "updated": time,
    }
    let result = await ClaimService.confirmeClaim(this.clickedReclamation.idUser, this.clickedReclamation.id, data);
    if (result.status) {
      let justification: Justification = new Justification();
      justification.ipAdresse = await Service.getIPAddress(this.http);

      justification.type = "Trace";
      justification.description = "Traiter une réclamation";
      justification.interface = "Détails de la Demande"
      justification.object.id = this.clickedReclamation.id;
      justification.object.idUser = this.clickedReclamation.idUser;
      await Service.sendJustification(this.http, justification);
    }
    this.clickedIndex = -1;
    this.clickedReclamation = new Reclamation();
    alert("Réclamation traitée")
  }
}