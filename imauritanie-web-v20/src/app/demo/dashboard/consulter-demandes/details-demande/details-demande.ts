// details-demande.component.ts
import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Subject, takeUntil, Observable, BehaviorSubject } from 'rxjs';
import { map, filter, switchMap } from 'rxjs/operators';

import { Demande } from 'src/Models/demande';
import { Justification } from 'src/Models/Justification';
import { Agree } from 'src/Models/Agree';
import { ConsulterDemandesServices } from '../Consulter-Demandes.Service';
import { MapServices } from '../../map/MapServices';
import { MapAgreeService } from '../../map-agree/MapAgreeService';
import { Service } from 'src/Services/Service';
import { DemandeTraited, Constants, RolesId } from 'src/Constants/Constants';

interface DemandeDetails {
  demande: Demande;
  index: number;
  canTraite: boolean;
}

interface JustificationRequest {
  property: string;
  modal: any;
  justification: any;
  image: HTMLImageElement;
}

@Component({
  selector: 'app-details-demande',
  templateUrl: './details-demande.component.html',
  styleUrls: ['./details-demande.component.scss']
})
export class DetailsDemandeComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  // Reactive signals for state management
  readonly clickedDemande = signal<Demande>(new Demande());
  readonly clickedIndex = signal<number>(-1);
  readonly canTraite = signal<boolean>(false);
  readonly isLoading = signal<boolean>(false);
  readonly currentJustificationRequest = signal<JustificationRequest | null>(null);

  // Computed properties
  readonly demandeTypeSelected = computed(() => {
    const demande = this.clickedDemande();
    return [
      demande.typeDemande === 0,
      demande.typeDemande === 1,
      demande.typeDemande === 2
    ];
  });

  readonly isProcessed = computed(() => {
    const status = this.clickedDemande().status;
    return status === 1 || status === 2;
  });

  readonly canShowActionButtons = computed(() => {
    const demande = this.clickedDemande();
    return this.clickedIndex() !== -1 && 
           !this.isProcessed() && 
           demande.typeDemande !== 3 &&
           this.adminCanTraitDemande;
  });

  readonly decisionText = computed(() => {
    const status = this.clickedDemande().status;
    return status === 1 ? 'Acceptée' : status === 2 ? 'Refusée' : 'Error';
  });

  readonly isTraited = computed(() => {
    const status = this.clickedDemande().status;
    return (status === 1 || status === 2) ? 'Oui' : 'Non';
  });

  // Form controls
  readonly justificationForm: FormGroup;
  readonly refuseJustificationForm: FormGroup;

  // Constants
  readonly window = window;
  readonly urlCin = "https://firebasestorage.googleapis.com/v0/b/selampayproto.appspot.com/o/Admins%2Fcin.png?alt=media&token=eaa2dde2-6a43-4c81-bb1c-bfcb180385d2";
  readonly icon1Url = "assets/images/markers/blue.png";
  readonly walletType = ["Without App", "Classique", "Pending Argent", "Argent", "Pending Or", "Or", "Pending Platinuim", "Platinuim"];
  readonly adminCanTraitDemande: boolean;

  constructor() {
    this.adminCanTraitDemande = Constants.admin.rolesGroupe.indexOf(RolesId.Dem_Traitement) !== -1;
    
    this.justificationForm = this.fb.group({
      justification: ['', [Validators.required, Validators.minLength(3)]]
    });

    this.refuseJustificationForm = this.fb.group({
      refuseJustification: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit(): void {
    this.subscribeToDemandeData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private subscribeToDemandeData(): void {
    ConsulterDemandesServices.getData()
      .pipe(
        takeUntil(this.destroy$),
        filter(item => !!item.demande)
      )
      .subscribe((item: DemandeDetails) => {
        this.clickedDemande.set(item.demande);
        this.clickedIndex.set(item.index);
        this.canTraite.set(item.cantraite);
      });
  }

  async consultAgree(modal: any): Promise<void> {
    try {
      this.isLoading.set(true);
      modal.show();

      const demande = this.clickedDemande();
      const justification = await this.createJustification(
        "Cliquer sur le boutton pour voir la position et la photo de l'agrée",
        "Trace"
      );

      // Add marker to map
      MapServices.addMarker(
        [demande.parametreDemande.ag_latitude, demande.parametreDemande.ag_longitude],
        [0],
        demande.id,
        true,
        -1,
        0,
        this.icon1Url
      );

      // Set up agree details
      const clickedAgree = this.createAgreeFromDemande(demande);
      setTimeout(() => MapAgreeService.setAgree(clickedAgree), 200);
      setTimeout(() => MapServices.resize(), 200);

      await Service.sendJustification(this.http, justification);
    } catch (error) {
      console.error('Error consulting agree:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  consultPhoto(): void {
    this.createJustification(
      "Cliquer sur le boutton pour voir la photo de vérification",
      "Trace"
    ).then(justification => {
      Service.sendJustification(this.http, justification);
    });
  }

  removeAllMarkers(): void {
    MapServices.removeAllMarkers();
  }

  showJustificationModal(property: string, modal: any, justificationInput: any, image: HTMLImageElement): void {
    if (image.src.includes("showInfo.png")) {
      this.justificationForm.patchValue({ justification: '' });
      this.currentJustificationRequest.set({
        property,
        modal,
        justification: justificationInput,
        image
      });
      modal.show();
    }
  }

  async submitJustification(): Promise<void> {
    if (!this.justificationForm.valid) {
      this.markFormGroupTouched(this.justificationForm);
      return;
    }

    const request = this.currentJustificationRequest();
    if (!request) return;

    try {
      this.isLoading.set(true);
      request.modal.hide();
      request.image.src = "assets/images/loading.gif";

      const justificationValue = this.justificationForm.get('justification')?.value;
      const justification = await this.createJustification(
        "Voir une donnée cachée",
        "Justification",
        justificationValue
      );

      justification.fromCollection = "demandes";
      justification.object.attribute = request.property;

      const result = await Service.sendJustification(this.http, justification);
      
      if (result.status) {
        await this.fetchHiddenData(request.property, request.image);
      } else {
        request.image.src = "assets/images/showInfo.png";
      }
    } catch (error) {
      console.error('Error submitting justification:', error);
      const request = this.currentJustificationRequest();
      if (request) {
        request.image.src = "assets/images/showInfo.png";
      }
    } finally {
      this.isLoading.set(false);
      this.currentJustificationRequest.set(null);
    }
  }

  async confirmDemande(): Promise<void> {
    try {
      this.isLoading.set(true);
      const demande = this.clickedDemande();
      const index = this.clickedIndex();

      ConsulterDemandesServices.processDemande(index);
      this.clickedIndex.set(-1);

      const updatedTime = new Date().getTime();
      const { dataUser, dataDemande } = this.prepareConfirmationData(demande, updatedTime);

      await ConsulterDemandesServices.confirmeDemande(
        this.http,
        demande.idUser,
        dataUser,
        demande.id,
        dataDemande
      );

      const justification = await this.createJustification(
        "Accepter une demande",
        "Trace"
      );

      await Service.sendJustification(this.http, justification);
      this.clickedDemande.set(new Demande());
      alert("Demande acceptée");
    } catch (error) {
      console.error('Error confirming demande:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  async submitRefusalJustification(): Promise<void> {
    if (!this.refuseJustificationForm.valid) {
      this.markFormGroupTouched(this.refuseJustificationForm);
      return;
    }

    try {
      this.isLoading.set(true);
      const justificationValue = this.refuseJustificationForm.get('refuseJustification')?.value;
      const index = this.clickedIndex();

      ConsulterDemandesServices.processDemande(index);
      this.clickedIndex.set(-1);

      await this.rejectDemande(justificationValue);
      alert("Demande refusée");
    } catch (error) {
      console.error('Error rejecting demande:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  timestampToDate(timestamp: number): string {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return `${this.padZero(date.getDate())}/${this.padZero(date.getMonth() + 1)}/${date.getFullYear()} - ${this.padZero(date.getHours())}:${this.padZero(date.getMinutes())}:${this.padZero(date.getSeconds())}`;
  }

  private async createJustification(description: string, type: string, justificationText?: string): Promise<Justification> {
    const justification = new Justification();
    const demande = this.clickedDemande();
    
    justification.ipAdresse = await Service.getIPAddress(this.http);
    justification.type = type;
    justification.description = description;
    justification.interface = "Détails de la Demande";
    justification.object.id = demande.id;
    justification.object.idUser = demande.idUser;
    
    if (justificationText) {
      justification.justification = justificationText;
    }
    
    return justification;
  }

  private createAgreeFromDemande(demande: Demande): Agree {
    const agree = new Agree();
    agree.id = demande.parametreDemande.id;
    agree.activity = demande.parametreDemande.activity;
    agree.phoneNumber = demande.parametreDemande.phoneNumber;
    agree.updated = demande.parametreDemande.updated;
    return agree;
  }

  private async fetchHiddenData(property: string, image: HTMLImageElement): Promise<void> {
    const demande = this.clickedDemande();
    const children = property !== "traitedBy" 
      ? [demande.idUser, demande.id, "parametreDemande"]
      : [demande.idUser, demande.id];

    const response = await Service.getHiddenData(this.http, {
      database: "demandes",
      ref: "demandes",
      children,
      value: property
    });

    if (response.status) {
      const updatedDemande = { ...demande };
      if (property !== "traitedBy") {
        updatedDemande.parametreDemande[property] = response.data;
      } else {
        updatedDemande[property] = response.data;
      }
      this.clickedDemande.set(updatedDemande);
      image.remove();
    } else {
      image.src = "assets/images/showInfo.png";
    }
  }

  private prepareConfirmationData(demande: Demande, updatedTime: number): { dataUser: any, dataDemande: any } {
    const demandeType = this.demandeTypeSelected();
    let dataUser = {};

    if (demandeType[0]) {
      dataUser = { approved: 2, updated: updatedTime };
    } else if (demandeType[1]) {
      dataUser = { approved: 1, updated: updatedTime };
    } else if (demandeType[2]) {
      dataUser = {
        wallet: { type: demande.parametreDemande.type + 1 },
        updated: updatedTime
      };
    }

    const dataDemande = {
      status: DemandeTraited.DEMANDE_ACCEPTED,
      traitedBy: Constants.admin.id,
      updated: updatedTime,
      traitedTime: updatedTime,
    };

    return { dataUser, dataDemande };
  }

  private async rejectDemande(reason: string): Promise<void> {
    const demande = this.clickedDemande();
    const updatedTime = new Date().getTime();
    
    const dataDemande = {
      status: DemandeTraited.DEMANDE_REJECTED,
      traitedBy: Constants.admin.id,
      updated: updatedTime,
      raison: reason,
      traitedTime: updatedTime,
    };

    await ConsulterDemandesServices.rejectDemande(this.http, demande.idUser, demande.id, dataDemande);
    
    const justification = await this.createJustification(
      "Rejeter une demande",
      "Trace",
      reason
    );
    
    await Service.sendJustification(this.http, justification);
    this.clickedDemande.set(new Demande());
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  private padZero(value: number): string {
    return value < 10 ? `0${value}` : value.toString();
  }

  // Getters for template access
  get justificationControl() {
    return this.justificationForm.get('justification');
  }

  get refuseJustificationControl() {
    return this.refuseJustificationForm.get('refuseJustification');
  }
}