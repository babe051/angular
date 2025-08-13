
export class ContributionsModel {
    
    Adminnom?:string;
    date?: number;
    idAdministration?:string;
    positionUser?: Positionn;
    position?:Positionn;
    numero?: string;
    satisfaction?: number;
    status?: number;
    url?:string;
    comment?:string;
    tags?:string[];
    token?:string;
    idClaim?:string;
    idUser?:string;

   
}

export class Positionn {
    lat?: string;
    lon?: string;
   
}