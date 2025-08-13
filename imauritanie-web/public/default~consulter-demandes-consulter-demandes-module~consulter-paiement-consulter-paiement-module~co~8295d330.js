(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.html":
/*!****************************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.html ***!
  \****************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<app-card [options]=\"false\" cardTitle=\"Détails de la Demande\">\n    <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n        <div>\n            <div class=\"row\" *ngIf=\"demandeTypeSelected[0]\">\n\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-10\">\n                        <app-alert type=\"light\"><i>Position sur Maps et Photo</i> </app-alert>\n                    </div>\n                    <div class=\"col-md-2\">\n                        <button type=\"button\" class=\"btn btn-primary\" (click)=\"consultAgree(MapsAndPhoto)\">Voir</button>\n                    </div>\n                </div>\n\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de la Demande</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.id}}</i></app-alert>\n                    </div>\n\n                </div>\n\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de l'Utilisateur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.idUser}}</i></app-alert>\n                    </div>\n\n                </div>\n\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedDemande.parametreDemande.email\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Email de l'Utilisateur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.parametreDemande.email}}</i></app-alert>\n                    </div>\n                    <div class=\"col-md-2\">\n                        <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justifyingImage1 (click)=\"justifying('email',justificationModal,justification,justifyingImage1)\">\n                        </app-alert>\n                    </div>\n                </div>\n\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Numéro de téléphone de l'Utilisateur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.parametreDemande.phoneNumber}}</i>\n                        </app-alert>\n                    </div>\n                    <div class=\"col-md-2\">\n                        <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justifyingImage2 (click)=\"justifying('phoneNumber',justificationModal,justification,justifyingImage2)\">\n                        </app-alert>\n                    </div>\n                </div>\n                <ng-container *ngIf=\"clickedDemande.status\">\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===1 || clickedDemande.status===2) ? \"Oui\" : \"Non\"}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité le </i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{timestampToDate(clickedDemande.traitedTime)}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Décision</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===1 ) ? \"Acceptée\" : (clickedDemande.status===2 ? \"Refusée\":\"Error\")}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedDemande.status===2\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Description</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===2) ? clickedDemande.raison : \"\"}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité par</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{clickedDemande.traitedBy}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-2\">\n                            <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justifyingImage3 (click)=\"justifying('traitedBy',justificationModal,justification,justifyingImage3)\">\n                            </app-alert>\n                        </div>\n                    </div>\n                </ng-container>\n            </div>\n            <div class=\"row\" *ngIf=\"demandeTypeSelected[1]\">\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-10\">\n                        <app-alert type=\"light\"><i>Photo de vérification</i> </app-alert>\n                    </div>\n                    <div class=\"col-md-2\">\n                        <button type=\"button\" class=\"btn btn-primary\" (click)=\"VerificationIdentity.show();consultPhoto()\">Voir</button>\n                    </div>\n                </div>\n\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de la Demande</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.id}}</i></app-alert>\n                    </div>\n                </div>\n\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de l'Utilisateur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.idUser}}</i></app-alert>\n                    </div>\n                </div>\n                <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedDemande.parametreDemande.email\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Email de l'Utilisateur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.parametreDemande.email}}</i></app-alert>\n                    </div>\n                    <div class=\"col-md-2\">\n                        <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justifyingImage4 (click)=\"justifying('email',justificationModal,justification,justifyingImage4)\">\n                        </app-alert>\n                    </div>\n                </div>\n\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Numéro de téléphone de l'Utilisateur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.parametreDemande.phoneNumber}}</i>\n                        </app-alert>\n                    </div>\n                    <div class=\"col-md-2\">\n                        <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justifyingImage5 (click)=\"justifying('phoneNumber',justificationModal,justification,justifyingImage5)\">\n                        </app-alert>\n                    </div>\n                </div>\n                <ng-container *ngIf=\"clickedDemande.status\">\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===1 || clickedDemande.status===2) ? \"Oui\" : \"Non\"}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité le </i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{timestampToDate(clickedDemande.traitedTime)}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Décision</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===1 ) ? \"Acceptée\" : (clickedDemande.status===2 ? \"Refusée\":\"Error\")}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedDemande.status===2\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Description</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===2) ? clickedDemande.raison : \"\"}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité par</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{clickedDemande.traitedBy}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-2\">\n                            <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justifyingImage6 (click)=\"justifying('traitedBy',justificationModal,justification,justifyingImage6)\">\n                            </app-alert>\n                        </div>\n                    </div>\n                </ng-container>\n            </div>\n            <div class=\"row\" *ngIf=\"demandeTypeSelected[2]\">\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de la Demande</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.id}}</i></app-alert>\n                    </div>\n                </div>\n\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de l'Utilisateur</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedDemande.idUser}}</i></app-alert>\n                    </div>\n                </div>\n                <div class=\"row\" style=\"width: 100%\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Type Portfeuille</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{walletType[clickedDemande.parametreDemande.type]}}</i>\n                        </app-alert>\n                    </div>\n                </div>\n                <perfect-scrollbar>\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i></i></app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>En Cours</i></app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>Limit</i></app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>Totals</i></app-alert>\n                        </div>\n                    </div>\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>Operation</i></app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.operation}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\">\n                                <i>{{this.clickedDemande.parametreDemande.operationLimit}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.operations}}</i>\n                            </app-alert>\n                        </div>\n\n                    </div>\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>Periode</i></app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.period}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.periodLimit}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.periods}}</i>\n                            </app-alert>\n                        </div>\n\n                    </div>\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>Transfer</i></app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.transfer}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\">\n                                <i>{{this.clickedDemande.parametreDemande.transferLimit}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.transfers}}</i>\n                            </app-alert>\n                        </div>\n\n                    </div>\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>Retrait</i></app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.withdrawal}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\">\n                                <i>{{this.clickedDemande.parametreDemande.withdrawalLimit}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-3\">\n                            <app-alert type=\"light\"><i>{{this.clickedDemande.parametreDemande.withdrawals}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n                </perfect-scrollbar>\n                <ng-container *ngIf=\"this.clickedDemande.status\">\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité le </i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{timestampToDate(clickedDemande.traitedTime)}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===1 || clickedDemande.status===2) ? \"Oui\" : \"Non\"}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Décision</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===1 ) ? \"Acceptée\" : (clickedDemande.status===2 ? \"Refusée\":\"Error\")}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\" *ngIf=\"clickedDemande.status===2\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Description</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{(clickedDemande.status===2) ? clickedDemande.raison : \"\"}}</i>\n                            </app-alert>\n                        </div>\n                    </div>\n\n                    <div class=\"row\" style=\"width: 100%\">\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\"><i>Traité par</i></app-alert>\n                        </div>\n                        <div class=\"col-md-5\">\n                            <app-alert type=\"light\">\n                                <i>{{clickedDemande.traitedBy}}</i>\n                            </app-alert>\n                        </div>\n                        <div class=\"col-md-2\">\n                            <app-alert type=\"light\"><img src=\"assets/images/showInfo.png\" #justifyingImage6 (click)=\"justifying('traitedBy',justificationModal,justification,justifyingImage6)\">\n                            </app-alert>\n                        </div>\n                    </div>\n                </ng-container>\n\n            </div>\n        </div>\n    </perfect-scrollbar>\n    <div class=\"row\">\n        <div class=\"col-md-12 text-center\">\n            <!--  -->\n            <div *ngIf=\"clickedIndex!==-1 && clickedDemande.status !== 1 && clickedDemande.status !== 2 && clickedDemande.typeDemande !== 3\">\n                <button type=\"button\" id=\"confirm\" class=\"btn btn-success\" (click)=\"confirmeDemande()\" [disabled]='!isDisabled'>Confirmer</button>\n                <button type=\"button\" id=\"reject\" class=\"btn btn-danger\" (click)=\"justificationRefuseModal.show()\" [disabled]='!isDisabled'>Rejeter</button>\n            </div>\n\n        </div>\n    </div>\n\n</app-card>\n\n\n\n<app-ui-modal #MapsAndPhoto [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n    <div class=\"app-modal-header\">\n        <h5 class=\"modal-title\">Position et Photo de l'agréé</h5>\n    </div>\n    <div class=\"app-modal-body\">\n        <div class=\"row\">\n            <div class=\"col-md-6\">\n                <app-map></app-map>\n            </div>\n            <div class=\"col-md-6\">\n                <app-agree-details></app-agree-details>\n            </div>\n        </div>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"MapsAndPhoto.hide();removeAllMarkers()\">Fermer</button>\n    </div>\n</app-ui-modal>\n\n<app-ui-modal #VerificationIdentity [containerClick]=\"false\">\n    <div class=\"app-modal-header\">\n        <h5 class=\"modal-title\">Photo de vérification</h5>\n    </div>\n    <div class=\"app-modal-body\">\n        <div class=\"row\">\n            <div class=\"col-md-12\">\n                <img src=\"{{urlCin}}\" style=\"width: 100%;\" alt=\"Photo de vérification\">\n                <hr>\n            </div>\n        </div>\n        <div class=\"row\" *ngIf=\"clickedDemande.parametreDemande\">\n            <div class=\"col-md-12\">\n                Cin : <i>{{clickedDemande.parametreDemande.cin}}</i>\n            </div>\n            <div class=\"col-md-12\">\n                Nom et Prénom : <i>{{clickedDemande.parametreDemande.fullName}}</i>\n            </div>\n            <div class=\"col-md-12\">\n                Date de naissance : <i>{{clickedDemande.parametreDemande.birthDate}}</i>\n            </div>\n        </div>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"VerificationIdentity.hide()\">Fermer</button>\n    </div>\n</app-ui-modal>\n\n<app-ui-modal #justificationModal [containerClick]=\"false\">\n    <div class=\"app-modal-header\">\n        <h5 class=\"modal-title\">Justification pour voir la donnée cachée </h5>\n        <button type=\"button\" class=\"close basic-close\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" aria-label=\"Close\" (click)=\"justificationModal.hide()\"><span aria-hidden=\"true\">&times;</span></button>\n    </div>\n    <div class=\"app-modal-body\">\n        <div class=\"col-md-12\">\n            <input type=\"text\" class=\"form-control\" #justification placeholder=\"Justification\">\n        </div>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"justificationModal.hide();justification.value=''\">Fermer</button>\n        <button type=\"button\" class=\"btn btn-primary\" (click)=\"justify(justificationModal,justification)\">Justifier</button>\n    </div>\n</app-ui-modal>\n\n<app-ui-modal #justificationRefuseModal [containerClick]=\"false\">\n    <div class=\"app-modal-header\">\n        <h5 class=\"modal-title\">Justification pour Refuser la demande </h5>\n        <button type=\"button\" class=\"close basic-close\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" aria-label=\"Close\" (click)=\"justificationRefuseModal.hide()\"><span>&times;</span></button>\n    </div>\n    <div class=\"app-modal-body\">\n        <div class=\"col-md-12\">\n            <input type=\"text\" class=\"form-control\" #refuseJustification placeholder=\"Justification\">\n        </div>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"justificationRefuseModal.hide();justification.value=''\">Fermer</button>\n        <button type=\"button\" class=\"btn btn-danger\" (click)=\"justifyRefusing(justificationRefuseModal,refuseJustification)\">Rejeter</button>\n    </div>\n</app-ui-modal>");

/***/ }),

/***/ "./src/Models/demande.ts":
/*!*******************************!*\
  !*** ./src/Models/demande.ts ***!
  \*******************************/
/*! exports provided: Demande */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Demande", function() { return Demande; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Demande = /** @class */ (function () {
    function Demande() {
        this.id = "";
        this.idUser = "";
        this.created = 0;
        this.typeDemande = 0;
        this.updated = 0;
    }
    return Demande;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-demandes/Consulter-Demandes.Service.ts":
/*!*********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-demandes/Consulter-Demandes.Service.ts ***!
  \*********************************************************************************/
/*! exports provided: ConsulterDemandesServices */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterDemandesServices", function() { return ConsulterDemandesServices; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");




var ConsulterDemandesServices = /** @class */ (function () {
    function ConsulterDemandesServices() {
    }
    ConsulterDemandesServices.setDemande = function (demande, index, cantraite) {
        this.fire.emit({ demande: demande, index: index, cantraite: cantraite });
    };
    ConsulterDemandesServices.getData = function () {
        return this.fire;
    };
    ConsulterDemandesServices.processDemande = function (index) {
        this.fire.emit({ process: true, index: index });
    };
    ConsulterDemandesServices.getDemandes = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getDemandes, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterDemandesServices.confirmeDemande = function (http, idUser, dataUser, idDemande, dataDemande) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].confirmeDemande, {
                                idUser: idUser,
                                dataUser: dataUser,
                                idDemande: idDemande,
                                dataDemande: dataDemande,
                            }, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterDemandesServices.rejectDemande = function (http, idUser, idDemande, dataDemande) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].rejectDemande, {
                                idUser: idUser,
                                idDemande: idDemande,
                                dataDemande: dataDemande,
                            }, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterDemandesServices.getUserIndicator = function (http, search) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getUserIndicator, { search: search }, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterDemandesServices.getTypeDemande = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].gettypeDemande, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterDemandesServices.getTypeClaims = function (http, type) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].gettypecalaim, { type: type }, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ConsulterDemandesServices.fire = new _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"]();
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Output"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"])
    ], ConsulterDemandesServices, "fire", void 0);
    ConsulterDemandesServices = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Injectable"])()
    ], ConsulterDemandesServices);
    return ConsulterDemandesServices;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.scss":
/*!**************************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.scss ***!
  \**************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  width: 25px;\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLWRlbWFuZGVzL2RldGFpbHMtZGVtYW5kZS9kZXRhaWxzLWRlbWFuZGUuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2NvbnN1bHRlci1kZW1hbmRlcy9kZXRhaWxzLWRlbWFuZGUvZGV0YWlscy1kZW1hbmRlLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksWUFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7QUNDSjs7QURFSTtFQUNJLFlBQUE7QUNDUjs7QURFQTtFQUNHLFdBQUE7RUFDQSxlQUFBO0FDQ0g7O0FEQ0E7RUFDSSxXQUFBO0FDRUoiLCJmaWxlIjoic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItZGVtYW5kZXMvZGV0YWlscy1kZW1hbmRlL2RldGFpbHMtZGVtYW5kZS5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIml7XG4gICAgY29sb3I6YmxhY2s7XG4gICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuLmFwcC1hbGVydHtcbiAgICAmLmFsZXJ0e1xuICAgICAgICBjb2xvcjpibGFjaztcbiAgICB9XG59XG5pbWcge1xuICAgd2lkdGg6MjVweDsgXG4gICBjdXJzb3I6IHBvaW50ZXI7XG59XG4ucm93e1xuICAgIG1hcmdpbjogMHB4O1xufSIsImkge1xuICBjb2xvcjogYmxhY2s7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5hcHAtYWxlcnQuYWxlcnQge1xuICBjb2xvcjogYmxhY2s7XG59XG5cbmltZyB7XG4gIHdpZHRoOiAyNXB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICBtYXJnaW46IDBweDtcbn0iXX0= */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.ts":
/*!************************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.ts ***!
  \************************************************************************************************/
/*! exports provided: DetailsDemandeComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DetailsDemandeComponent", function() { return DetailsDemandeComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var src_Models_demande__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Models/demande */ "./src/Models/demande.ts");
/* harmony import */ var _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Consulter-Demandes.Service */ "./src/app/demo/dashboard/consulter-demandes/Consulter-Demandes.Service.ts");
/* harmony import */ var src_Models_Justification__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/Models/Justification */ "./src/Models/Justification.ts");
/* harmony import */ var _map_MapServices__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../map/MapServices */ "./src/app/demo/dashboard/map/MapServices.ts");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Models_Agree__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/Models/Agree */ "./src/Models/Agree.ts");
/* harmony import */ var _map_agree_MapAgreeService__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../map-agree/MapAgreeService */ "./src/app/demo/dashboard/map-agree/MapAgreeService.ts");











var DetailsDemandeComponent = /** @class */ (function () {
    function DetailsDemandeComponent(http) {
        this.http = http;
        this.url = "https://firebasestorage.googleapis.com/v0/b/webadmin-20dc7.appspot.com/o/Agrees%2Fimages%2Fd16fbd07-c0af-4931-90d7-52b7a5786d34.jpg?alt=media&token=05819b98-19a5-49c9-a80c-7fdc9c2e8ba3";
        this.urlCin = "https://firebasestorage.googleapis.com/v0/b/selampayproto.appspot.com/o/Admins%2Fcin.png?alt=media&token=eaa2dde2-6a43-4c81-bb1c-bfcb180385d2";
        this.window = window;
        this.demandeTypeSelected = [false, false, false];
        this.clickedDemande = new src_Models_demande__WEBPACK_IMPORTED_MODULE_2__["Demande"]();
        this.isDisabled = false;
        this.icon1Url = "assets/images/markers/blue.png";
        this.clickedIndex = -1;
        this.cantraite = false;
        this.walletType = ["Without App", "Classique", "Pending Argent", "Argent", "Pending Or", "Or", "Pending Platinuim", "Platinuim"];
        this.adminCanTraitDemande = false;
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_8__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_8__["RolesId"].Dem_Traitement) !== -1) {
            this.adminCanTraitDemande = true;
            //this.disableButton()
            this.isDisabled = true;
        }
        // this.isDisabled=false
    }
    DetailsDemandeComponent.prototype.ngOnInit = function () {
        var _this = this;
        _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_3__["ConsulterDemandesServices"].getData().subscribe(function (item) {
            if (item.demande) {
                _this.clickedDemande = item.demande;
                _this.demandeTypeSelected.fill(false);
                _this.demandeTypeSelected[_this.clickedDemande.typeDemande] = true;
                _this.clickedIndex = item.index;
                _this.cantraite = item.cantraite;
                if (_this.cantraite) {
                    //this.disableButton()
                    //this.hello()
                }
            }
        });
        //this.disableButton()
    };
    DetailsDemandeComponent.prototype.hello = function () { alert(this.cantraite); };
    DetailsDemandeComponent.prototype.disableButton = function () {
        var x = document.getElementById("confirm");
        var x1 = document.getElementById("reject");
        x.style.visibility = 'hidden';
        //x.disabled=true
        //x1.disabled=true
    };
    DetailsDemandeComponent.prototype.consultAgree = function (MapsAndPhoto) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var justification, _a, clickedAgree, clickedDisplayAgree;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        MapsAndPhoto.show();
                        justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_4__["Justification"]();
                        _a = justification;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].getIPAddress(this.http)];
                    case 1:
                        _a.ipAdresse = _b.sent();
                        justification.description = "Cliquer sur le boutton pour voir la position et la photo de l'agréé";
                        justification.interface = "Détails de la Demande";
                        justification.type = "Trace";
                        justification.object.id = this.clickedDemande.id;
                        justification.object.idUser = this.clickedDemande.idUser;
                        _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].addMarker([
                            this.clickedDemande.parametreDemande.ag_latitude,
                            this.clickedDemande.parametreDemande.ag_longitude
                        ], [
                            0
                        ], this.clickedDemande.id, true, -1, 0, this.icon1Url);
                        clickedAgree = new src_Models_Agree__WEBPACK_IMPORTED_MODULE_9__["Agree"]();
                        clickedDisplayAgree = new src_Models_Agree__WEBPACK_IMPORTED_MODULE_9__["Agree"]();
                        clickedAgree.id = this.clickedDemande.parametreDemande.id;
                        clickedAgree.activity = this.clickedDemande.parametreDemande.activity;
                        clickedAgree.phoneNumber = this.clickedDemande.parametreDemande.phoneNumber;
                        clickedAgree.updated = this.clickedDemande.parametreDemande.updated;
                        clickedDisplayAgree.phoneNumber = "***************";
                        setTimeout(function () { _map_agree_MapAgreeService__WEBPACK_IMPORTED_MODULE_10__["MapAgreeService"].setAgree(clickedAgree); }, 200);
                        setTimeout(function () { _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].resize(); }, 200);
                        src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].sendJustification(this.http, justification);
                        return [2 /*return*/];
                }
            });
        });
    };
    DetailsDemandeComponent.prototype.removeAllMarkers = function () {
        _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].removeAllMarkers();
    };
    DetailsDemandeComponent.prototype.focusOnMarker = function () {
        _map_MapServices__WEBPACK_IMPORTED_MODULE_5__["MapServices"].focusMarker();
    };
    DetailsDemandeComponent.prototype.justifying = function (propertie, justificationModal, justification, justifyingImage) {
        if (justifyingImage.src.indexOf("showInfo.png") !== -1) {
            justification.value = "";
            justificationModal.show();
            this.propertie = propertie;
            this.justifyingImage = justifyingImage;
        }
    };
    DetailsDemandeComponent.prototype.justify = function (justificationModal, justify) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var justification, _a;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(justify.value !== "")) return [3 /*break*/, 2];
                        justificationModal.hide();
                        this.justifyingImage.src = "assets/images/loading.gif";
                        justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_4__["Justification"]();
                        _a = justification;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].getIPAddress(this.http)];
                    case 1:
                        _a.ipAdresse = _b.sent();
                        justification.type = "Justification";
                        justification.description = justify.value;
                        justification.interface = "Détails de la Demande";
                        justification.fromCollection = "demandes";
                        justification.description = "Voir une donnée cachée";
                        justification.justification = justify.value;
                        justification.object.id = this.clickedDemande.id;
                        justification.object.idUser = this.clickedDemande.idUser;
                        justification.object.attribute = this.propertie;
                        src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].sendJustification(this.http, justification).then(function (result) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                            var children, res;
                            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!result.status) return [3 /*break*/, 2];
                                        children = [];
                                        if (this.propertie !== "traitedBy") {
                                            children = [this.clickedDemande.idUser, this.clickedDemande.id, "parametreDemande"];
                                        }
                                        else {
                                            children = [this.clickedDemande.idUser, this.clickedDemande.id];
                                        }
                                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].getHiddenData(this.http, {
                                                database: "demandes",
                                                ref: "demandes",
                                                children: children,
                                                value: this.propertie
                                            })];
                                    case 1:
                                        res = _a.sent();
                                        if (res.status) {
                                            if (this.propertie !== "traitedBy") {
                                                this.clickedDemande.parametreDemande[this.propertie] = res.data;
                                            }
                                            else {
                                                this.clickedDemande[this.propertie] = res.data;
                                            }
                                            this.justifyingImage.remove();
                                        }
                                        else {
                                            this.justifyingImage.src = "assets/images/showInfo.png";
                                        }
                                        return [3 /*break*/, 3];
                                    case 2:
                                        this.justifyingImage.src = "assets/images/showInfo.png";
                                        _a.label = 3;
                                    case 3: return [2 /*return*/];
                                }
                            });
                        }); }).catch(function () {
                            _this.justifyingImage.src = "assets/images/showInfo.png";
                        });
                        _b.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    DetailsDemandeComponent.prototype.confirmeDemande = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var updatedTime, idUser, idDemande, dataUser, dataDemande, justification, _a;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_3__["ConsulterDemandesServices"].processDemande(this.clickedIndex);
                        this.clickedIndex = -1;
                        updatedTime = new Date().getTime();
                        idUser = this.clickedDemande.idUser;
                        idDemande = this.clickedDemande.id;
                        dataUser = {};
                        dataDemande = {};
                        if (this.demandeTypeSelected[0]) {
                            dataUser = {
                                approved: 2,
                                updated: updatedTime
                            };
                        }
                        else if (this.demandeTypeSelected[1]) {
                            dataUser = {
                                approved: 1,
                                updated: updatedTime
                            };
                        }
                        else if (this.demandeTypeSelected[2]) {
                            dataUser = {
                                wallet: {
                                    type: this.clickedDemande.parametreDemande.type + 1
                                },
                                updated: updatedTime
                            };
                        }
                        dataDemande = {
                            status: src_Constants_Constants__WEBPACK_IMPORTED_MODULE_8__["DemandeTraited"].DEMANDE_ACCEPTED,
                            traitedBy: src_Constants_Constants__WEBPACK_IMPORTED_MODULE_8__["Constants"].admin.id,
                            updated: updatedTime,
                            traitedTime: updatedTime,
                        };
                        this.demandeTypeSelected.fill(false);
                        return [4 /*yield*/, _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_3__["ConsulterDemandesServices"].confirmeDemande(this.http, idUser, dataUser, idDemande, dataDemande)];
                    case 1:
                        _b.sent();
                        justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_4__["Justification"]();
                        _a = justification;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].getIPAddress(this.http)];
                    case 2:
                        _a.ipAdresse = _b.sent();
                        justification.type = "Trace";
                        justification.description = "Accépter une demande";
                        justification.interface = "Détails de la Demande";
                        justification.object.id = this.clickedDemande.id;
                        justification.object.idUser = this.clickedDemande.idUser;
                        this.clickedDemande = new src_Models_demande__WEBPACK_IMPORTED_MODULE_2__["Demande"]();
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].sendJustification(this.http, justification)];
                    case 3:
                        _b.sent();
                        alert("Demande acceptée");
                        return [2 /*return*/];
                }
            });
        });
    };
    DetailsDemandeComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
    };
    DetailsDemandeComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return "0" + i;
        }
        return i.toString();
    };
    DetailsDemandeComponent.prototype.rejectDemande = function (raison) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var updatedTime, idUser, idDemande, dataDemande, justification, _a;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        updatedTime = new Date().getTime();
                        idUser = this.clickedDemande.idUser;
                        idDemande = this.clickedDemande.id;
                        dataDemande = {
                            status: src_Constants_Constants__WEBPACK_IMPORTED_MODULE_8__["DemandeTraited"].DEMANDE_REJECTED,
                            traitedBy: src_Constants_Constants__WEBPACK_IMPORTED_MODULE_8__["Constants"].admin.id,
                            updated: updatedTime,
                            raison: raison,
                            traitedTime: updatedTime,
                        };
                        this.demandeTypeSelected.fill(false);
                        return [4 /*yield*/, _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_3__["ConsulterDemandesServices"].rejectDemande(this.http, idUser, idDemande, dataDemande)];
                    case 1:
                        _b.sent();
                        justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_4__["Justification"]();
                        _a = justification;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].getIPAddress(this.http)];
                    case 2:
                        _a.ipAdresse = _b.sent();
                        justification.type = "Trace";
                        justification.description = "Rejeter une demande";
                        justification.justification = raison;
                        justification.interface = "Détails de la Demande";
                        justification.object.id = this.clickedDemande.id;
                        justification.object.idUser = this.clickedDemande.idUser;
                        this.clickedDemande = new src_Models_demande__WEBPACK_IMPORTED_MODULE_2__["Demande"]();
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].sendJustification(this.http, justification)];
                    case 3:
                        _b.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    DetailsDemandeComponent.prototype.justifyRefusing = function (justificationRefuseModal, refuseJustification) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(refuseJustification.value !== "")) return [3 /*break*/, 2];
                        _Consulter_Demandes_Service__WEBPACK_IMPORTED_MODULE_3__["ConsulterDemandesServices"].processDemande(this.clickedIndex);
                        justificationRefuseModal.hide();
                        this.clickedIndex = -1;
                        return [4 /*yield*/, this.rejectDemande(refuseJustification.value)];
                    case 1:
                        _a.sent();
                        alert("Demande refusée");
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    DetailsDemandeComponent.prototype.consultPhoto = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var justification, _a;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_4__["Justification"]();
                        _a = justification;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].getIPAddress(this.http)];
                    case 1:
                        _a.ipAdresse = _b.sent();
                        justification.description = "Cliquer sur le boutton pour voir la photo de vérification";
                        justification.interface = "Détails de la Demande";
                        justification.type = "Trace";
                        justification.object.id = this.clickedDemande.id;
                        justification.object.idUser = this.clickedDemande.idUser;
                        src_Services_Service__WEBPACK_IMPORTED_MODULE_6__["Service"].sendJustification(this.http, justification);
                        return [2 /*return*/];
                }
            });
        });
    };
    DetailsDemandeComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_7__["HttpClient"] }
    ]; };
    DetailsDemandeComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-details-demande',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./details-demande.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./details-demande.component.scss */ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_7__["HttpClient"]])
    ], DetailsDemandeComponent);
    return DetailsDemandeComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.module.ts":
/*!*********************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.module.ts ***!
  \*********************************************************************************************/
/*! exports provided: DetailsDemandeModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DetailsDemandeModule", function() { return DetailsDemandeModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _details_demande_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./details-demande.component */ "./src/app/demo/dashboard/consulter-demandes/details-demande/details-demande.component.ts");
/* harmony import */ var src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _map_map_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../map/map.module */ "./src/app/demo/dashboard/map/map.module.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _map_agree_agree_details_agree_details_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../map-agree/agree-details/agree-details.module */ "./src/app/demo/dashboard/map-agree/agree-details/agree-details.module.ts");











var DetailsDemandeModule = /** @class */ (function () {
    function DetailsDemandeModule() {
    }
    DetailsDemandeModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            declarations: [
                _details_demande_component__WEBPACK_IMPORTED_MODULE_3__["DetailsDemandeComponent"],
            ],
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_4__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_5__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__["NgbTabsetModule"],
                angular_webstorage_service__WEBPACK_IMPORTED_MODULE_7__["StorageServiceModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__["NgbCollapseModule"],
                _map_map_module__WEBPACK_IMPORTED_MODULE_8__["MapModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_9__["HttpClientModule"],
                _map_agree_agree_details_agree_details_module__WEBPACK_IMPORTED_MODULE_10__["AgreeDetailsModule"]
            ],
            exports: [
                _details_demande_component__WEBPACK_IMPORTED_MODULE_3__["DetailsDemandeComponent"],
            ]
        })
    ], DetailsDemandeModule);
    return DetailsDemandeModule;
}());



/***/ })

}]);
//# sourceMappingURL=default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330.js.map