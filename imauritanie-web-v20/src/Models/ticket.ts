export class Ticket {
   created?: number;
   updated?: number;
   dateExp?: number;
   acheteur?: string;
   tel?: string;
   idd?: string;
   id?: string;
   nif?: string;
   cinBeneficiaire?: string;
   beneficiaire?: string;
   consommateur?: string;
   payeur?: string;
   montant? : number
   idTrans?: string
   idTransSelamPay?: string
   idTransMasrvi?: string
   idTransBankily?: string
   type?: number
   ref?: string
   validite?: number
   qrSelamPay?:string
   lienQrSelamPay?:string
   status?: number;

  public isEqual(obj: Ticket) : boolean{
     var isEqual = false
     if(this.idd == obj.idd && this.tel == obj.tel && this.montant == obj.montant && this.acheteur == obj.acheteur && this.beneficiaire == obj.beneficiaire && this.cinBeneficiaire == obj.cinBeneficiaire
      && this.idTrans == obj.idTrans && this.idTransSelamPay == obj.idTransSelamPay && this.qrSelamPay == obj.qrSelamPay && this.lienQrSelamPay == obj.lienQrSelamPay && this.status == obj.status){
         isEqual = true;
      }
     return isEqual;
}
}