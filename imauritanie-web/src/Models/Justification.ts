import { Constants } from 'src/Constants/Constants';
export class JustificationObject {
    id?: string;
    idUser?: string;
    attribute?: string;
    emailUser?: string;
    affectedRoles?: {
        role: string;
        status: string;
    }[];
}
export class Justification {
    id?: string;
    description?: string;
    justification?: string;
    idAdmin: string;
    adminUserName: string;
    interface?: string;
    created?: number;
    fromCollection?: string;
    type?: string;
    object?: JustificationObject;
    ipAdresse?: string;
    constructor() {
        let time = new Date().getTime();
        this.idAdmin = Constants.admin.id;
        this.adminUserName = Constants.admin.userName
        this.id = "Trace_" + time
        this.created = time;
        this.object = new JustificationObject()
    }
}