(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["consulter-administrations-consulter-administrations-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.html":
/*!*****************************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.html ***!
  \*****************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"row\" style=\"margin-left: -15px;\">\n    <div class=\"col-sm-12 m-b-15\">\n        <div id=\"main-search\" class=\"main-search open\">\n            <!-- <div class=\"input-group\">\n                <input type=\"text\" id=\"m-search\" class=\"form-control\" #searchInput placeholder=\"Chercher une réclamation par le numéro de téléphone de l'utilisateur\" autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n                document.getElementById('click-search').click()\"> -->\n\n<div class=\"input-group\">\n    <input \n    type=\"text\" \n    id=\"searchInput\" \n    class=\"form-control\" \n    [formControl]=\"searchInput\" \n    placeholder=\"Chercher une administration par son nom\" \n    autocomplete=\"true\"\n  >\n\n\n                <!-- (keyup)=\"verifyingSearch($event)\"  -->\n                <!-- <input type=\"date\" id=\"createdDate\" #searchInputdate required=\"required\"> -->\n                <!-- <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\" (click)=\"GetClaimsBynum(searchInput.value)\" >\n                </span>\n                <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\" [hidden]=\"isSearching\" (click)=\"endSearch()\">\n                    <span aria-hidden=\"true\">×</span>\n                </span> -->\n            </div>\n        </div>\n        <div *ngIf=\"nexitticket\">\n            <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                <h6>Aucune résultat trouvée</h6>\n            </app-alert>\n        </div>\n        \n    </div>\n    <div class=\"col-md-4\">\n        <app-card [options]=\"false\" cardTitle=\"Liste Des Administrations\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div class=\"text-center\" *ngIf=\"initClaims\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n\n                <ng-container *ngFor=\"let admin of filtredadministrations;let claimsindex=index\">\n                    <app-alert (mouseenter)=\"hoverOn(claimsindex)\" (mouseleave)=\"hoverOff(claimsindex)\" (click)=\"clickRec(admin)\" style=\"cursor: pointer;\" [type]=\"reclamationColor[claimsindex]\">\n                     \n                            <i class=\"col-md-6\"> {{admin.nomfr}}</i>\n                   \n                    </app-alert>\n                </ng-container>\n            </perfect-scrollbar>\n        </app-card>\n    </div>\n \n    <div class=\"col-md-8\" *ngIf=\"clickedAdmin.id\">\n        <app-card [options]=\"false\" cardTitle=\"Details de l'administration\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-380)+'px'\" [style.min-height]=\"(window.innerHeight-380)+'px'\">\n\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedAdmin.id\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de l'administration</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedAdmin.id}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedAdmin.nomfr\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Nomfr</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedAdmin.nomfr}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedAdminCatego\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Catégorie</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedAdminCatego}}</i></app-alert>\n                    </div>\n                  \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedAdmin.nomar\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Nom ar</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedAdmin.nomar}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedAdmin.tagsguidear\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Guide tags ar</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedAdmin.tagsguidear}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedAdmin.tagsguidefr\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Guide tags fr</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedAdmin.tagsguidefr}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedAdmin.maxselec\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i> Max tags </i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedAdmin.maxselec}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n\n                <div class=\"row\" style=\"width: 100%\"  >\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i> Link </i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{deeplink}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                \n                    <div class=\"row \" style=\"width: 100%\">\n                            <div class=\"custom-control custom-switch mb-3\" *ngFor=\"let flag of flags;let index=index;\">\n                            <input type=\"checkbox\" class=\"custom-control-input\" id=\"{{flags[index]}}\"   [checked]=\"roleCheck(flag)\" disabled>\n                            <label class=\"custom-control-label\" for=\"{{flag}}\">\n                                {{flag}}</label>\n                                &nbsp; &nbsp; &nbsp;\n                              \n                        </div>\n                    </div>\n\n                    <div class=\"tag-grid\">\n                        <div *ngFor=\"let tag of ClickAdadminTags\" \n                             class=\"tag-item\" \n                             (click)=\"onTagSelected(tag)\"\n                             >\n                          <img [src]=\"tag.urlt\" alt=\"{{ tag.libell }}\">\n                          <span>{{ tag.libell }}</span>\n                        </div>\n                      </div>\n                      <div class=\"row \" style=\"width: 100%\">\n\n            </div>\n            </perfect-scrollbar>\n            <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedAdmin.maxselec\">\n                <div class=\"col-md-5\">\n                    <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" id=\"closeAdd\" (click)=\"ShowModifyAdministration();ModifyAdministration.show()\">Modifier</button>\n                </div>\n                <div class=\"col-md-5\">\n                    <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" id=\"closeAdd\" (click)=\"CreateQrCode.show()\">Genérer Qrcode</button>\n                </div>\n              \n                \n            </div>\n\n\n\n        </app-card>\n    </div>\n\n</div>\n\n\n<app-ui-modal #ModifyAdministration [dialogClass]=\"'modal-lg'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                <form autocomplete=\"off\" [formGroup]=\"ModifyForm\">\n                 \n                          \n                                            <label for=\"exampleInputEmail1\">Nom fr</label>\n                                            <input type=\"text\" class=\"search-input\" formControlName=\"nomfr\" required\n                                               >\n                              \n                                            <label style=\"font: bold;\">Nom ar</label>\n                                            <input type=\"text\" class=\"search-input\" formControlName=\"nomar\" required\n                                                >\n                   \n                                            <label for=\"exampleInputNom1\">mail</label>\n                                            <input type=\"email\" class=\"search-input\" formControlName=\"mail\" required\n                                                >\n                                      \n                              \n                                            <label for=\"exampleInputNumTel1\">Numéro Téléphone</label>\n                                            <input type=\"tel\" class=\"search-input\" formControlName=\"phoneNumber\" required\n                                               >\n                                 \n                                            <label for=\"exampleInputNumTel1\">Guide sélection ar</label>\n                                            <input type=\"tel\" class=\"search-input\" formControlName=\"guidear\" required\n                                               >\n                                     \n                                            <label for=\"exampleInputNumTel1\">Guide sélection fr</label>\n                                            <input type=\"tel\" class=\"search-input\" formControlName=\"guidefr\" required\n                                               >\n                                      \n                                            <label for=\"exampleInputNumTel1\">Latitude</label>\n                                            <input type=\"tel\" class=\"search-input\" formControlName=\"latitude\" required\n                                              >\n                                   \n                                            <label for=\"exampleInputNumTel1\">Longititude</label>\n                                            <input type=\"tel\" class=\"search-input\" formControlName=\"longitutide\" required\n                                               >\n                                \n                                            <label for=\"exampleInputNumTel1\">Max de tags sélectionnables</label>\n                                            <input type=\"tel\" class=\"search-input\" formControlName=\"maxselec\" required\n                                               >\n                                              \n                        \n</form>  \n\n<div class=\"custom-control custom-switch mb-3\" *ngFor=\"let flag of flags;let index=index;\">\n    <input type=\"checkbox\" class=\"custom-control-input\" id=\"{{flags[index].substr(1)}}\"  (change)=\"updateSelectedFlags(flag)\"  [checked]=\"roleCheck(flag)\" >\n    <label class=\"custom-control-label\" for=\"{{flag.substr(1)}}\">\n        {{flag}}</label>\n        &nbsp; &nbsp; &nbsp;\n</div>\n<div class=\"search-container\">\n    <input type=\"text\" [(ngModel)]=\"searchText\" (input)=\"filterTags()\" class=\"search-input\" placeholder=\"Search tags\">\n  </div>\n<div class=\"tag-grid\">\n    <div *ngFor=\"let tag of filteredTags\" \n         class=\"tag-item\" \n         (click)=\"onTagSelected(tag)\"\n         [class.selected]=\"isSelected(tag)\">\n      <img [src]=\"tag.urlt\" alt=\"{{ tag.libell }}\">\n      <span>{{ tag.libell }}</span>\n    </div>\n  </div>\n\n            </perfect-scrollbar>\n        \n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" id=\"closeModify\" (click)=\"ModifyAdministration.hide()\">Fermer</button>\n        <button class=\"btn btn-primary\" type=\"button\" (click)=\"ModifyAdministrations()\"\n        [disabled]=\"isSubmitted\">Modifier</button>\n    </div>\n</app-ui-modal>\n\n\n\n<app-ui-modal #CreateQrCode [dialogClass]=\"'modal-lg'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                    <div class=\"custom-control custom-switch mb-3\">\n                        <input type=\"checkbox\" class=\"custom-control-input\" id=\"isExpire\" [disabled]=\"isSubmitted\"\n                            [checked]=\"isExpire\" (change)=\"Expire()\">\n                        <label class=\"custom-control-label\" for=\"isExpire\">\n                           Expire</label>\n                    </div>\n                        <input type=\"date\" class=\"form-control\" [(ngModel)]=\"selectedDate\" (change)=\"convertToTimestamp()\"  *ngIf=\"isExpire\">\n                     \n                        <img *ngIf=\"initQrcode\" src=\"http://api.qrserver.com/v1/create-qr-code/?data={{MakeQrcode(isExpire?2:1,timestamp)}}&size=200x200&color=006400\"  style=\"max-width: 100%;\" title=\"\" />\n\n                          \n                              \n                                           \n                                              \n                        \n\n\n\n            </perfect-scrollbar>\n        \n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" id=\"closeModify\" (click)=\"CreateQrCode.hide()\">Fermer</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\n        <button class=\"btn btn-primary\" type=\"button\" (click)=\"initQr()\"\n        [disabled]=\"isSubmitted\">Genérer</button>\n    </div>\n</app-ui-modal>\n\n");

/***/ }),

/***/ "./src/Models/Administrations.ts":
/*!***************************************!*\
  !*** ./src/Models/Administrations.ts ***!
  \***************************************/
/*! exports provided: Administrations, PositionAdm */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Administrations", function() { return Administrations; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PositionAdm", function() { return PositionAdm; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Administrations = /** @class */ (function () {
    function Administrations() {
    }
    return Administrations;
}());

var PositionAdm = /** @class */ (function () {
    function PositionAdm() {
    }
    return PositionAdm;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-administrations/AdminService.ts":
/*!**************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-administrations/AdminService.ts ***!
  \**************************************************************************/
/*! exports provided: AdministrationsService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdministrationsService", function() { return AdministrationsService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");




var AdministrationsService = /** @class */ (function () {
    function AdministrationsService() {
    }
    AdministrationsService.setClaim = function (claim) {
        this.fire.emit({ claim: claim });
    };
    AdministrationsService.setIsExpire = function (isExpire) {
        this.fire.emit({ 'isExpire': isExpire });
    };
    AdministrationsService.initQr = function (initQrcode) {
        this.fire.emit({ 'initQrcode': initQrcode });
    };
    AdministrationsService.processClaim = function (index) {
        this.fire.emit({ process: true, index: index });
    };
    AdministrationsService.getData = function () {
        return this.fire;
    };
    AdministrationsService.getAllAdministration = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getAlladminstartion, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AdministrationsService.getCategoriebyid = function (http, id) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getcategoriebyid, {
                                "id": id,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AdministrationsService.getTagsbyid = function (http, id) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].gettagsbyid, {
                                "ids": id,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AdministrationsService.getAllTags = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getAllTags, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AdministrationsService.ModifyAdministartion = function (http, admin) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].ModifyAdministartion, {
                                "admins": admin,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AdministrationsService.fire = new _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"]();
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Output"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"])
    ], AdministrationsService, "fire", void 0);
    AdministrationsService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Injectable"])()
    ], AdministrationsService);
    return AdministrationsService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-administrations/consulter-administrations-routing.module.ts":
/*!******************************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-administrations/consulter-administrations-routing.module.ts ***!
  \******************************************************************************************************/
/*! exports provided: ConsulterAdminstrationRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterAdminstrationRoutingModule", function() { return ConsulterAdminstrationRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _consulter_administrations_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./consulter-administrations.component */ "./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.ts");




var routes = [
    {
        path: '',
        component: _consulter_administrations_component__WEBPACK_IMPORTED_MODULE_3__["ConsulterAdminstrationComponent"]
    }
];
var ConsulterAdminstrationRoutingModule = /** @class */ (function () {
    function ConsulterAdminstrationRoutingModule() {
    }
    ConsulterAdminstrationRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], ConsulterAdminstrationRoutingModule);
    return ConsulterAdminstrationRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.scss":
/*!***************************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.scss ***!
  \***************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n/* ==================== autocomplete ================*/\n\n.dropdown {\n  position: relative;\n  display: inline-block;\n  margin-left: 0.5%;\n}\n\n/*\n.dropdown-content {\n    display: none;\n    position: relative;\n    background-color: #f6f6f6;\n    min-width: 230px;\n    overflow: auto;\n    border: 1px solid #ddd;\n    z-index: 1;\n}*/\n\n/*\n#newsearch {\n    width: 1002px;\n    box-sizing: border-box;\n    background-position: 14px 12px;\n    background-repeat: no-repeat;\n    font-size: 16px;\n    //border-radius: 5px;\n    //border-bottom: 1px solid #ddd;\n    padding-bottom: 10px;\n    border: 2px solid #bbbbbb;\n    border-radius: 8px;\n    font-family: Georgia, 'Times New Roman', Times, serif;\n    margin-bottom: 10px;\n    //padding: 14px 770px 12px 45px;\n}*/\n\n.dropdown-content {\n  background-color: #ddd;\n  display: none;\n  position: absolute;\n  background-color: #f6f6f6;\n  margin-left: 10px;\n  margin-top: -10px;\n  overflow: auto;\n  border: 2px solid #bbbbbb;\n  border-radius: 8px;\n  z-index: 1;\n}\n\n.dropdown-content dt {\n  color: black;\n  text-decoration: none;\n  display: block;\n}\n\n.dropdown dt:hover {\n  background-color: #ddd;\n}\n\n.show {\n  display: block;\n}\n\n.search-filter {\n  display: -webkit-box;\n  display: flex;\n  flex-wrap: wrap;\n  -webkit-box-align: center;\n          align-items: center;\n  padding: 8px;\n  background-color: #fff;\n  border-radius: 16px;\n}\n\n.filter-chip {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-align: center;\n          align-items: center;\n  margin: 4px;\n  padding: 8px;\n  background-color: #e0e0e0;\n  border-radius: 16px;\n  cursor: pointer;\n  /* Changed to row to align children horizontally */\n  -webkit-box-orient: horizontal;\n  -webkit-box-direction: normal;\n          flex-direction: row;\n  /* Add wrap in case the contents do not fit in a single row */\n  flex-wrap: wrap;\n}\n\n.description {\n  font-size: 0.9rem;\n  color: #666;\n  margin-left: 8px;\n  /* Add some spacing between the description and preceding content */\n}\n\n.stars {\n  color: #d2b300;\n  margin-left: 8px;\n  /* Add some spacing between the stars and preceding content */\n}\n\n.close-btn {\n  margin-left: 8px;\n  font-weight: bold;\n  cursor: pointer;\n}\n\ninput {\n  border: none;\n  outline: none;\n  padding: 8px;\n  margin: 4px;\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n}\n\ninput::-webkit-input-placeholder {\n  color: #9e9e9e;\n}\n\ninput::-moz-placeholder {\n  color: #9e9e9e;\n}\n\ninput::-ms-input-placeholder {\n  color: #9e9e9e;\n}\n\ninput::placeholder {\n  color: #9e9e9e;\n}\n\n/* tag-grid.component.css */\n\n.tag-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  gap: 10px;\n}\n\n.tag-item {\n  text-align: center;\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-orient: vertical;\n  -webkit-box-direction: normal;\n          flex-direction: column;\n  -webkit-box-align: center;\n          align-items: center;\n  cursor: pointer;\n  -webkit-transition: background-color 0.3s, -webkit-transform 0.2s;\n  transition: background-color 0.3s, -webkit-transform 0.2s;\n  transition: background-color 0.3s, transform 0.2s;\n  transition: background-color 0.3s, transform 0.2s, -webkit-transform 0.2s;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  overflow: hidden;\n  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);\n}\n\n.tag-item img {\n  max-width: 100%;\n  max-height: 100px;\n  margin-bottom: 5px;\n  margin-top: 5px;\n  padding: 5px;\n}\n\n.tag-item span {\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n  padding: 8px;\n}\n\n.tag-item.selected {\n  background-color: #006508;\n  /* Selected tag background color */\n  color: #fff;\n  /* Text color for selected tags */\n  -webkit-transform: scale(1.05);\n          transform: scale(1.05);\n  /* Slightly scale up on hover */\n}\n\nselect[multiple] {\n  width: 200px;\n  height: 100px;\n  padding: 5px;\n}\n\nbutton {\n  margin-top: 10px;\n  padding: 5px 10px;\n  background-color: #4CAF50;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}\n\nbutton:hover {\n  background-color: #45a049;\n}\n\n.search-container {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-align: center;\n          align-items: center;\n  margin-bottom: 20px;\n  /* Adjust as needed */\n}\n\n.plus-icon {\n  width: 20px;\n  cursor: pointer;\n  margin-right: 10px;\n  /* Adjust as needed */\n}\n\n.search-input {\n  padding: 8px;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  outline: none;\n  font-size: 14px;\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n  /* Allow input to grow and take remaining space */\n}\n\n/* Optional: Add hover effect to the plus icon */\n\n.plus-icon:hover {\n  opacity: 0.8;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLWFkbWluaXN0cmF0aW9ucy9jb25zdWx0ZXItYWRtaW5pc3RyYXRpb25zLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItYWRtaW5pc3RyYXRpb25zL2NvbnN1bHRlci1hZG1pbmlzdHJhdGlvbnMuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQ0NKOztBREdJO0VBQ0ksWUFBQTtBQ0FSOztBRElBO0VBRUksZUFBQTtBQ0ZKOztBREtBO0VBQ0ksV0FBQTtBQ0ZKOztBRE1BLHNEQUFBOztBQUVBO0VBQ0ksa0JBQUE7RUFDQSxxQkFBQTtFQUNBLGlCQUFBO0FDSko7O0FEUUE7Ozs7Ozs7OztFQUFBOztBQVlBOzs7Ozs7Ozs7Ozs7Ozs7RUFBQTs7QUFpQkE7RUFDSSxzQkFBQTtFQUNBLGFBQUE7RUFDQSxrQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUJBQUE7RUFDQSxpQkFBQTtFQUNBLGNBQUE7RUFDQSx5QkFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQ1JKOztBRFdBO0VBQ0ksWUFBQTtFQUVBLHFCQUFBO0VBQ0EsY0FBQTtBQ1RKOztBRFlBO0VBQ0ksc0JBQUE7QUNUSjs7QURZQTtFQUNJLGNBQUE7QUNUSjs7QURZQTtFQUNJLG9CQUFBO0VBQUEsYUFBQTtFQUNBLGVBQUE7RUFDQSx5QkFBQTtVQUFBLG1CQUFBO0VBQ0EsWUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7QUNUSjs7QURZRTtFQUNFLG9CQUFBO0VBQUEsYUFBQTtFQUNBLHlCQUFBO1VBQUEsbUJBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLHlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0VBQ0Esa0RBQUE7RUFDQSw4QkFBQTtFQUFBLDZCQUFBO1VBQUEsbUJBQUE7RUFDQSw2REFBQTtFQUNBLGVBQUE7QUNUSjs7QURZRTtFQUNFLGlCQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0VBQWtCLG1FQUFBO0FDUnRCOztBRFdFO0VBQ0UsY0FBQTtFQUNBLGdCQUFBO0VBQWtCLDZEQUFBO0FDUHRCOztBRFdFO0VBQ0UsZ0JBQUE7RUFDQSxpQkFBQTtFQUNBLGVBQUE7QUNSSjs7QURXRTtFQUNFLFlBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtFQUNBLFdBQUE7RUFDQSxtQkFBQTtVQUFBLFlBQUE7QUNSSjs7QURXRTtFQUNFLGNBQUE7QUNSSjs7QURPRTtFQUNFLGNBQUE7QUNSSjs7QURPRTtFQUNFLGNBQUE7QUNSSjs7QURPRTtFQUNFLGNBQUE7QUNSSjs7QURXRSwyQkFBQTs7QUFDRjtFQUNFLGFBQUE7RUFDQSw0REFBQTtFQUNBLFNBQUE7QUNSRjs7QURXQTtFQUNFLGtCQUFBO0VBQ0Esb0JBQUE7RUFBQSxhQUFBO0VBQ0EsNEJBQUE7RUFBQSw2QkFBQTtVQUFBLHNCQUFBO0VBQ0EseUJBQUE7VUFBQSxtQkFBQTtFQUNBLGVBQUE7RUFDQSxpRUFBQTtFQUFBLHlEQUFBO0VBQUEsaURBQUE7RUFBQSx5RUFBQTtFQUNBLHNCQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLHdDQUFBO0FDUkY7O0FEV0E7RUFDRSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxZQUFBO0FDUkY7O0FEV0E7RUFDRSxtQkFBQTtVQUFBLFlBQUE7RUFDQSxZQUFBO0FDUkY7O0FEV0E7RUFDRSx5QkFBQTtFQUFrQyxrQ0FBQTtFQUNsQyxXQUFBO0VBQWEsaUNBQUE7RUFDYiw4QkFBQTtVQUFBLHNCQUFBO0VBQXdCLCtCQUFBO0FDTDFCOztBRFNBO0VBQ0UsWUFBQTtFQUNBLGFBQUE7RUFDQSxZQUFBO0FDTkY7O0FEU0E7RUFDRSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0EseUJBQUE7RUFDQSxZQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtBQ05GOztBRFNBO0VBQ0UseUJBQUE7QUNORjs7QURRQTtFQUNFLG9CQUFBO0VBQUEsYUFBQTtFQUNBLHlCQUFBO1VBQUEsbUJBQUE7RUFDQSxtQkFBQTtFQUFxQixxQkFBQTtBQ0p2Qjs7QURPQTtFQUNFLFdBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7RUFBb0IscUJBQUE7QUNIdEI7O0FETUE7RUFDRSxZQUFBO0VBQ0Esc0JBQUE7RUFDQSxrQkFBQTtFQUNBLGFBQUE7RUFDQSxlQUFBO0VBQ0EsbUJBQUE7VUFBQSxZQUFBO0VBQWMsaURBQUE7QUNGaEI7O0FES0EsZ0RBQUE7O0FBQ0E7RUFDRSxZQUFBO0FDRkYiLCJmaWxlIjoic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItYWRtaW5pc3RyYXRpb25zL2NvbnN1bHRlci1hZG1pbmlzdHJhdGlvbnMuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJpIHtcbiAgICBjb2xvcjogYmxhY2s7XG4gICAgZm9udC1zdHlsZTogbm9ybWFsO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uYXBwLWFsZXJ0IHtcbiAgICAmLmFsZXJ0IHtcbiAgICAgICAgY29sb3I6IGJsYWNrO1xuICAgIH1cbn1cblxuaW1nIHtcbiAgICBcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICAgIG1hcmdpbjogMHB4O1xufVxuXG5cbi8qID09PT09PT09PT09PT09PT09PT09IGF1dG9jb21wbGV0ZSA9PT09PT09PT09PT09PT09Ki9cblxuLmRyb3Bkb3duIHtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICAgIG1hcmdpbi1sZWZ0OiAwLjUlO1xufVxuXG5cbi8qXG4uZHJvcGRvd24tY29udGVudCB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgICBtaW4td2lkdGg6IDIzMHB4O1xuICAgIG92ZXJmbG93OiBhdXRvO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNkZGQ7XG4gICAgei1pbmRleDogMTtcbn0qL1xuXG5cbi8qXG4jbmV3c2VhcmNoIHtcbiAgICB3aWR0aDogMTAwMnB4O1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgYmFja2dyb3VuZC1wb3NpdGlvbjogMTRweCAxMnB4O1xuICAgIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gICAgZm9udC1zaXplOiAxNnB4O1xuICAgIC8vYm9yZGVyLXJhZGl1czogNXB4O1xuICAgIC8vYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNkZGQ7XG4gICAgcGFkZGluZy1ib3R0b206IDEwcHg7XG4gICAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgZm9udC1mYW1pbHk6IEdlb3JnaWEsICdUaW1lcyBOZXcgUm9tYW4nLCBUaW1lcywgc2VyaWY7XG4gICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICAvL3BhZGRpbmc6IDE0cHggNzcwcHggMTJweCA0NXB4O1xufSovXG5cbi5kcm9wZG93bi1jb250ZW50IHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmNmY2ZjY7XG4gICAgbWFyZ2luLWxlZnQ6IDEwcHg7XG4gICAgbWFyZ2luLXRvcDogLTEwcHg7XG4gICAgb3ZlcmZsb3c6IGF1dG87XG4gICAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgei1pbmRleDogMTtcbn1cblxuLmRyb3Bkb3duLWNvbnRlbnQgZHQge1xuICAgIGNvbG9yOiBibGFjaztcbiAgICAvL3BhZGRpbmc6IDEycHggMTZweDtcbiAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5kcm9wZG93biBkdDpob3ZlciB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2RkZDtcbn1cblxuLnNob3cge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xufVxuXG4uc2VhcmNoLWZpbHRlciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LXdyYXA6IHdyYXA7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBwYWRkaW5nOiA4cHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZjtcbiAgICBib3JkZXItcmFkaXVzOiAxNnB4O1xuICB9XG4gIFxuICAuZmlsdGVyLWNoaXAge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBtYXJnaW46IDRweDtcbiAgICBwYWRkaW5nOiA4cHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2UwZTBlMDtcbiAgICBib3JkZXItcmFkaXVzOiAxNnB4O1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAvKiBDaGFuZ2VkIHRvIHJvdyB0byBhbGlnbiBjaGlsZHJlbiBob3Jpem9udGFsbHkgKi9cbiAgICBmbGV4LWRpcmVjdGlvbjogcm93OyBcbiAgICAvKiBBZGQgd3JhcCBpbiBjYXNlIHRoZSBjb250ZW50cyBkbyBub3QgZml0IGluIGEgc2luZ2xlIHJvdyAqL1xuICAgIGZsZXgtd3JhcDogd3JhcDsgXG4gIH1cbiAgXG4gIC5kZXNjcmlwdGlvbiB7XG4gICAgZm9udC1zaXplOiAwLjlyZW07XG4gICAgY29sb3I6ICM2NjY7XG4gICAgbWFyZ2luLWxlZnQ6IDhweDsgLyogQWRkIHNvbWUgc3BhY2luZyBiZXR3ZWVuIHRoZSBkZXNjcmlwdGlvbiBhbmQgcHJlY2VkaW5nIGNvbnRlbnQgKi9cbiAgfVxuICBcbiAgLnN0YXJzIHtcbiAgICBjb2xvcjogI2QyYjMwMDtcbiAgICBtYXJnaW4tbGVmdDogOHB4OyAvKiBBZGQgc29tZSBzcGFjaW5nIGJldHdlZW4gdGhlIHN0YXJzIGFuZCBwcmVjZWRpbmcgY29udGVudCAqL1xuICB9XG4gIFxuICBcbiAgLmNsb3NlLWJ0biB7XG4gICAgbWFyZ2luLWxlZnQ6IDhweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gIH1cbiAgXG4gIGlucHV0IHtcbiAgICBib3JkZXI6IG5vbmU7XG4gICAgb3V0bGluZTogbm9uZTtcbiAgICBwYWRkaW5nOiA4cHg7XG4gICAgbWFyZ2luOiA0cHg7XG4gICAgZmxleC1ncm93OiAxO1xuICB9XG4gIFxuICBpbnB1dDo6cGxhY2Vob2xkZXIge1xuICAgIGNvbG9yOiAjOWU5ZTllO1xuICB9XG5cbiAgLyogdGFnLWdyaWQuY29tcG9uZW50LmNzcyAqL1xuLnRhZy1ncmlkIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoYXV0by1maWxsLCBtaW5tYXgoMTUwcHgsIDFmcikpO1xuICBnYXA6IDEwcHg7XG59XG5cbi50YWctaXRlbSB7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MsIHRyYW5zZm9ybSAwLjJzO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGJveC1zaGFkb3c6IDAgNHB4IDhweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbi50YWctaXRlbSBpbWcge1xuICBtYXgtd2lkdGg6IDEwMCU7XG4gIG1heC1oZWlnaHQ6IDEwMHB4O1xuICBtYXJnaW4tYm90dG9tOiA1cHg7XG4gIG1hcmdpbi10b3A6IDVweDtcbiAgcGFkZGluZzogNXB4O1xufVxuXG4udGFnLWl0ZW0gc3BhbiB7XG4gIGZsZXgtZ3JvdzogMTtcbiAgcGFkZGluZzogOHB4O1xufVxuXG4udGFnLWl0ZW0uc2VsZWN0ZWQge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2IoMCwgMTAxLCA4KTsgLyogU2VsZWN0ZWQgdGFnIGJhY2tncm91bmQgY29sb3IgKi9cbiAgY29sb3I6ICNmZmY7IC8qIFRleHQgY29sb3IgZm9yIHNlbGVjdGVkIHRhZ3MgKi9cbiAgdHJhbnNmb3JtOiBzY2FsZSgxLjA1KTsgLyogU2xpZ2h0bHkgc2NhbGUgdXAgb24gaG92ZXIgKi9cbn1cblxuXG5zZWxlY3RbbXVsdGlwbGVdIHtcbiAgd2lkdGg6IDIwMHB4O1xuICBoZWlnaHQ6IDEwMHB4O1xuICBwYWRkaW5nOiA1cHg7XG59XG5cbmJ1dHRvbiB7XG4gIG1hcmdpbi10b3A6IDEwcHg7XG4gIHBhZGRpbmc6IDVweCAxMHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNENBRjUwO1xuICBjb2xvcjogd2hpdGU7XG4gIGJvcmRlcjogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbmJ1dHRvbjpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICM0NWEwNDk7XG59XG4uc2VhcmNoLWNvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1ib3R0b206IDIwcHg7IC8qIEFkanVzdCBhcyBuZWVkZWQgKi9cbn1cblxuLnBsdXMtaWNvbiB7XG4gIHdpZHRoOiAyMHB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIG1hcmdpbi1yaWdodDogMTBweDsgLyogQWRqdXN0IGFzIG5lZWRlZCAqL1xufVxuXG4uc2VhcmNoLWlucHV0IHtcbiAgcGFkZGluZzogOHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG4gIG91dGxpbmU6IG5vbmU7XG4gIGZvbnQtc2l6ZTogMTRweDtcbiAgZmxleC1ncm93OiAxOyAvKiBBbGxvdyBpbnB1dCB0byBncm93IGFuZCB0YWtlIHJlbWFpbmluZyBzcGFjZSAqL1xufVxuXG4vKiBPcHRpb25hbDogQWRkIGhvdmVyIGVmZmVjdCB0byB0aGUgcGx1cyBpY29uICovXG4ucGx1cy1pY29uOmhvdmVyIHtcbiAgb3BhY2l0eTogMC44O1xufVxuXG5cbiIsImkge1xuICBjb2xvcjogYmxhY2s7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5hcHAtYWxlcnQuYWxlcnQge1xuICBjb2xvcjogYmxhY2s7XG59XG5cbmltZyB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnJvdyB7XG4gIG1hcmdpbjogMHB4O1xufVxuXG4vKiA9PT09PT09PT09PT09PT09PT09PSBhdXRvY29tcGxldGUgPT09PT09PT09PT09PT09PSovXG4uZHJvcGRvd24ge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgbWFyZ2luLWxlZnQ6IDAuNSU7XG59XG5cbi8qXG4uZHJvcGRvd24tY29udGVudCB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgICBtaW4td2lkdGg6IDIzMHB4O1xuICAgIG92ZXJmbG93OiBhdXRvO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNkZGQ7XG4gICAgei1pbmRleDogMTtcbn0qL1xuLypcbiNuZXdzZWFyY2gge1xuICAgIHdpZHRoOiAxMDAycHg7XG4gICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAxNHB4IDEycHg7XG4gICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgLy9ib3JkZXItcmFkaXVzOiA1cHg7XG4gICAgLy9ib3JkZXItYm90dG9tOiAxcHggc29saWQgI2RkZDtcbiAgICBwYWRkaW5nLWJvdHRvbTogMTBweDtcbiAgICBib3JkZXI6IDJweCBzb2xpZCAjYmJiYmJiO1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBmb250LWZhbWlseTogR2VvcmdpYSwgJ1RpbWVzIE5ldyBSb21hbicsIFRpbWVzLCBzZXJpZjtcbiAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuICAgIC8vcGFkZGluZzogMTRweCA3NzBweCAxMnB4IDQ1cHg7XG59Ki9cbi5kcm9wZG93bi1jb250ZW50IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2RkZDtcbiAgZGlzcGxheTogbm9uZTtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjZmNmY2O1xuICBtYXJnaW4tbGVmdDogMTBweDtcbiAgbWFyZ2luLXRvcDogLTEwcHg7XG4gIG92ZXJmbG93OiBhdXRvO1xuICBib3JkZXI6IDJweCBzb2xpZCAjYmJiYmJiO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIHotaW5kZXg6IDE7XG59XG5cbi5kcm9wZG93bi1jb250ZW50IGR0IHtcbiAgY29sb3I6IGJsYWNrO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gIGRpc3BsYXk6IGJsb2NrO1xufVxuXG4uZHJvcGRvd24gZHQ6aG92ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xufVxuXG4uc2hvdyB7XG4gIGRpc3BsYXk6IGJsb2NrO1xufVxuXG4uc2VhcmNoLWZpbHRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgcGFkZGluZzogOHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmO1xuICBib3JkZXItcmFkaXVzOiAxNnB4O1xufVxuXG4uZmlsdGVyLWNoaXAge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBtYXJnaW46IDRweDtcbiAgcGFkZGluZzogOHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZTBlMGUwO1xuICBib3JkZXItcmFkaXVzOiAxNnB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIC8qIENoYW5nZWQgdG8gcm93IHRvIGFsaWduIGNoaWxkcmVuIGhvcml6b250YWxseSAqL1xuICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAvKiBBZGQgd3JhcCBpbiBjYXNlIHRoZSBjb250ZW50cyBkbyBub3QgZml0IGluIGEgc2luZ2xlIHJvdyAqL1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5cbi5kZXNjcmlwdGlvbiB7XG4gIGZvbnQtc2l6ZTogMC45cmVtO1xuICBjb2xvcjogIzY2NjtcbiAgbWFyZ2luLWxlZnQ6IDhweDtcbiAgLyogQWRkIHNvbWUgc3BhY2luZyBiZXR3ZWVuIHRoZSBkZXNjcmlwdGlvbiBhbmQgcHJlY2VkaW5nIGNvbnRlbnQgKi9cbn1cblxuLnN0YXJzIHtcbiAgY29sb3I6ICNkMmIzMDA7XG4gIG1hcmdpbi1sZWZ0OiA4cHg7XG4gIC8qIEFkZCBzb21lIHNwYWNpbmcgYmV0d2VlbiB0aGUgc3RhcnMgYW5kIHByZWNlZGluZyBjb250ZW50ICovXG59XG5cbi5jbG9zZS1idG4ge1xuICBtYXJnaW4tbGVmdDogOHB4O1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG5pbnB1dCB7XG4gIGJvcmRlcjogbm9uZTtcbiAgb3V0bGluZTogbm9uZTtcbiAgcGFkZGluZzogOHB4O1xuICBtYXJnaW46IDRweDtcbiAgZmxleC1ncm93OiAxO1xufVxuXG5pbnB1dDo6cGxhY2Vob2xkZXIge1xuICBjb2xvcjogIzllOWU5ZTtcbn1cblxuLyogdGFnLWdyaWQuY29tcG9uZW50LmNzcyAqL1xuLnRhZy1ncmlkIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoYXV0by1maWxsLCBtaW5tYXgoMTUwcHgsIDFmcikpO1xuICBnYXA6IDEwcHg7XG59XG5cbi50YWctaXRlbSB7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MsIHRyYW5zZm9ybSAwLjJzO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGJveC1zaGFkb3c6IDAgNHB4IDhweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbi50YWctaXRlbSBpbWcge1xuICBtYXgtd2lkdGg6IDEwMCU7XG4gIG1heC1oZWlnaHQ6IDEwMHB4O1xuICBtYXJnaW4tYm90dG9tOiA1cHg7XG4gIG1hcmdpbi10b3A6IDVweDtcbiAgcGFkZGluZzogNXB4O1xufVxuXG4udGFnLWl0ZW0gc3BhbiB7XG4gIGZsZXgtZ3JvdzogMTtcbiAgcGFkZGluZzogOHB4O1xufVxuXG4udGFnLWl0ZW0uc2VsZWN0ZWQge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMDA2NTA4O1xuICAvKiBTZWxlY3RlZCB0YWcgYmFja2dyb3VuZCBjb2xvciAqL1xuICBjb2xvcjogI2ZmZjtcbiAgLyogVGV4dCBjb2xvciBmb3Igc2VsZWN0ZWQgdGFncyAqL1xuICB0cmFuc2Zvcm06IHNjYWxlKDEuMDUpO1xuICAvKiBTbGlnaHRseSBzY2FsZSB1cCBvbiBob3ZlciAqL1xufVxuXG5zZWxlY3RbbXVsdGlwbGVdIHtcbiAgd2lkdGg6IDIwMHB4O1xuICBoZWlnaHQ6IDEwMHB4O1xuICBwYWRkaW5nOiA1cHg7XG59XG5cbmJ1dHRvbiB7XG4gIG1hcmdpbi10b3A6IDEwcHg7XG4gIHBhZGRpbmc6IDVweCAxMHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNENBRjUwO1xuICBjb2xvcjogd2hpdGU7XG4gIGJvcmRlcjogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbmJ1dHRvbjpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICM0NWEwNDk7XG59XG5cbi5zZWFyY2gtY29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgLyogQWRqdXN0IGFzIG5lZWRlZCAqL1xufVxuXG4ucGx1cy1pY29uIHtcbiAgd2lkdGg6IDIwcHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgbWFyZ2luLXJpZ2h0OiAxMHB4O1xuICAvKiBBZGp1c3QgYXMgbmVlZGVkICovXG59XG5cbi5zZWFyY2gtaW5wdXQge1xuICBwYWRkaW5nOiA4cHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG4gIGJvcmRlci1yYWRpdXM6IDVweDtcbiAgb3V0bGluZTogbm9uZTtcbiAgZm9udC1zaXplOiAxNHB4O1xuICBmbGV4LWdyb3c6IDE7XG4gIC8qIEFsbG93IGlucHV0IHRvIGdyb3cgYW5kIHRha2UgcmVtYWluaW5nIHNwYWNlICovXG59XG5cbi8qIE9wdGlvbmFsOiBBZGQgaG92ZXIgZWZmZWN0IHRvIHRoZSBwbHVzIGljb24gKi9cbi5wbHVzLWljb246aG92ZXIge1xuICBvcGFjaXR5OiAwLjg7XG59Il19 */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.ts":
/*!*************************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.ts ***!
  \*************************************************************************************************/
/*! exports provided: ConsulterAdminstrationComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterAdminstrationComponent", function() { return ConsulterAdminstrationComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Models_Administrations__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/Models/Administrations */ "./src/Models/Administrations.ts");
/* harmony import */ var _AdminService__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./AdminService */ "./src/app/demo/dashboard/consulter-administrations/AdminService.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");









var ConsulterAdminstrationComponent = /** @class */ (function () {
    function ConsulterAdminstrationComponent(http, titleService, formBuilder) {
        this.http = http;
        this.titleService = titleService;
        this.formBuilder = formBuilder;
        this.administrations = [];
        this.filtredadministrations = [];
        this.listeClaimBytype = [];
        this.listeType = [];
        this.ClaimBytype = [];
        this.DemandeBytype = [];
        this.window = window;
        this.type = '';
        this.alertText = '';
        this.ValueCalim = '';
        this.reclamationColor = [];
        this.clickedIndex = -1;
        this.searching = false;
        this.typeExiste = false;
        this.clickedAdmin = new src_Models_Administrations__WEBPACK_IMPORTED_MODULE_5__["Administrations"]();
        this.deeplink = '';
        this.initClaims = false;
        this.isModerateur = false;
        this.isSearching = false;
        this.isExpire = false;
        this.initQrcode = false;
        this.timestamp = 134555455; // This will hold the value of the date input
        this.selectedDate = '';
        this.mycontributions = [];
        this.ClickedClaimUrl = "";
        this.ClickedClaimPosUrl = "";
        this.TagsClaim = [];
        this.isloading = false;
        this.adminGotTheRoleofTrait = false;
        this.searchInput = new _angular_forms__WEBPACK_IMPORTED_MODULE_7__["FormControl"]('');
        this.filteredTags = [];
        this.searchText = '';
        this.flags = ["Tags rectangulaires", "Tags Ordonnées", "CheckList", "Tags Évaluables", "Tags avec plus d'info", "Affiché sur le map", "Accessible via Qrcode", "Dans my location", "Ses tags  sont Évaluables"];
        this.selectedFlags = [];
        this.Flagsbin = {
            "Tags rectangulaires": 1,
            "Tags Ordonnées": 2,
            "CheckList": 4,
            "Tags Évaluables": 8,
            "Tags avec plus d'info": 16,
            "Affiché sur le map": 32,
            "Accessible via Qrcode": 64,
            "Dans my location": 128,
            "Ses tags  sont Évaluables": 256,
        };
        this.ClickAdadminTags = [];
        this.tags = [];
        this.Flagsbinary = {
            "Tags rectangulaires": 1,
            "Tags Ordonnées": 10,
            "CheckList": 100,
            "Tags Évaluables": 1000,
            "Tags avec plus d'info": 10000,
            "Affiché sur le map": 100000,
            "Accessible via Qrcode": 1000000,
            "Dans my location": 10000000,
            "Ses tags  sont Évaluables": 100000000,
        };
    }
    ConsulterAdminstrationComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.titleService.setTitle('Consulter les Réclamations');
        this.initilaseAdministrations();
        this.initilaseTags();
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["RolesId"].Rec_Traitement)) {
            this.adminGotTheRoleofTrait = true;
        }
        else {
            this.adminGotTheRoleofTrait = false;
        }
        this.ModifyForm = this.formBuilder.group({
            nomfr: ['',],
            nomar: [''],
            mail: [''],
            phoneNumber: [''],
            guidear: [''],
            guidefr: [''],
            latitude: [''],
            longitutide: [''],
            maxselec: [''],
            selectedOption: ['']
        });
        // ClaimService.getData().subscribe(item => {
        //   if (item.initClaims) {
        //     this.initilaseAdministrations();
        //   } else if (item.process) {
        //     this.administrations.splice(item.index, 1);
        //     this.reclamationColor.fill('light');
        //     this.clickedIndex = -1;
        //   }
        // });
        this.searchInput.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_8__["debounceTime"])(100), // Add debounce time to avoid too many calls
        Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_8__["distinctUntilChanged"])()).subscribe(function (value) {
            _this.filteradminstration(value);
        });
    };
    ConsulterAdminstrationComponent.prototype.filteradminstration = function (query) {
        console.log("filteeer");
        if (!query) {
            this.filtredadministrations = this.administrations;
        }
        else {
            this.administrations;
            console.log("filtred " + this.filtredadministrations.length);
            var lowerCaseQuery_1 = query.toLowerCase();
            this.filtredadministrations = this.administrations.filter(function (admin) {
                return admin.frnomapp && admin.frnomapp.toString().toLowerCase().includes(lowerCaseQuery_1);
            });
        }
    };
    /*async initilaseAdministrations() {
      this.initClaims = true;
      let result = (await ClaimService.getClaims(this.http))
      if (result.status) {
        this.reclamationColor = [];
        this.administrations = result.claims;
        //console.log("claim: "+this.administrations);
        this.clickedIndex = -1;
        for(let i=0;i<this.administrations.length;i++){
          if(this.administrations[i].type ==1){
            console.log(this.administrations[i]);
  
          }
  
        }
        console.log(this.administrations.find(c => c.type ==1));
  
  
      }
  
      this.initClaims = false
    }*/
    ConsulterAdminstrationComponent.prototype.convertToTimestamp = function () {
        if (this.selectedDate) {
            var date = new Date(this.selectedDate);
            this.timestamp = date.getTime();
        }
        else {
            this.timestamp = null;
        }
    };
    ConsulterAdminstrationComponent.prototype.updateSelectedFlags = function (flag) {
        var index = this.selectedFlags.indexOf(flag);
        if (index === -1) {
            // Flag not in the list, add it
            this.selectedFlags.push(flag);
        }
        else {
            // Flag already in the list, remove it
            this.selectedFlags.splice(index, 1);
        }
    };
    ConsulterAdminstrationComponent.prototype.Expire = function () {
        this.isExpire = !this.isExpire;
        _AdminService__WEBPACK_IMPORTED_MODULE_6__["AdministrationsService"].setIsExpire(this.isExpire);
    };
    ConsulterAdminstrationComponent.prototype.GetAdminBynom = function (nom) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.isSearching = true;
                this.isSearching;
                this.initClaims = true;
                this.administrations = this.administrations.filter(function (admins) { return admins.nomfr.includes(nom); });
                // let administration=Constants.admin.administration;
                // for(let i=0; i<administration.length ;i++){
                // const result = (await ClaimService.getClaimsByNum(this.http,administration[i],"+222"+numero));
                // console.log("res "+result)
                // this.ClaimBytype = (result.contributions ? Object.values(result.contributions) : []).concat(this.ClaimBytype);
                // }
                // this.reclamations = this.ClaimBytype;
                //console.log(this.ClaimBytype);
                this.typeExiste = true; // affiche les details
                // this.reclamations = this.ClaimBytype.reverse();
                this.initClaims = false;
                console.log("totaaal " + this.administrations.length);
                this.isSearching = false;
                return [2 /*return*/];
            });
        });
    };
    ConsulterAdminstrationComponent.prototype.urlShort = function (longUrl) {
        console.log("urlShort start");
        var apiKey = "AIzaSyAUN37wRaUKPUaa7iTGu1p03_uIMr5W6o0";
        var url = "https://firebasedynamiclinks.googleapis.com/v1/shortLinks?key=" + apiKey;
        var postData = {
            "longDynamicLink": "https://tselampay.page.link/?link=" + longUrl,
            "suffix": { "option": "SHORT" }
        };
        return this.http.post(url, postData).toPromise().then(function (response) {
            console.log("Response received:", response);
            return response.shortLink;
        }).catch(function (error) {
            console.error("Error in URL shortening:", error);
            throw error;
        });
    };
    ConsulterAdminstrationComponent.prototype.onTagSelected = function (tag) {
        // Check if the tag is already selected
        var index = this.ClickAdadminTags.findIndex(function (selectedTag) { return selectedTag.id === tag.id; });
        if (index === -1) {
            // Tag not selected, add it to the list
            this.ClickAdadminTags.push(tag);
        }
        else {
            // Tag already selected, remove it from the list
            this.ClickAdadminTags.splice(index, 1);
        }
        console.log("leeeen " + this.ClickAdadminTags.length);
    };
    ConsulterAdminstrationComponent.prototype.isSelected = function (tag) {
        return this.ClickAdadminTags.some(function (selectedTag) { return selectedTag.id === tag.id; });
    };
    ConsulterAdminstrationComponent.prototype.myFunction = function () {
        document.getElementById('myDropdown').classList.toggle('show');
        var x = document.getElementById('contenuUtlisateur');
        if (x.style.display === 'none') {
            x.style.display = 'block';
        }
        else {
            x.style.display = 'none';
        }
    };
    ConsulterAdminstrationComponent.prototype.initilaseTags = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _AdminService__WEBPACK_IMPORTED_MODULE_6__["AdministrationsService"].getAllTags(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.tags = (result.tags ? Object.values(result.tags) : []);
                        this.filteredTags = this.tags;
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterAdminstrationComponent.prototype.endSearch = function () {
        this.isSearching = false;
        this.administrations = this.filtredadministrations;
    };
    ConsulterAdminstrationComponent.prototype.getStars = function (starCount) {
        return new Array(starCount);
    };
    ConsulterAdminstrationComponent.prototype.getStatus = function (status) {
        var st = "Non traitée ";
        if (status == 1) {
            st = "En Cours";
        }
        else if (status == 2) {
            st = "traitée";
        }
        return st;
    };
    ConsulterAdminstrationComponent.prototype.clickRec = function (claim) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var binaryFlags, key, binaryValue, flagSet, result, data, res, _a;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.deeplink = "";
                        this.selectedFlags = [];
                        this.clickedAdmin = null;
                        this.reclamationColor.fill('light');
                        this.clickedAdminCatego = '';
                        this.ClickAdadminTags = [];
                        this.clickedAdmin = claim;
                        binaryFlags = this.clickedAdmin.flags.toString(2);
                        console.log(" flaaaaags " + binaryFlags);
                        for (key in this.Flagsbinary) {
                            if (this.Flagsbinary.hasOwnProperty(key)) {
                                binaryValue = this.Flagsbinary[key];
                                console.log("bin val " + binaryValue + "  ");
                                flagSet = this.bitwiseAndBinary(binaryFlags.toString(), binaryValue.toString()) == binaryValue.toString();
                                if (flagSet) {
                                    console.log("trrrrue " + key);
                                    this.selectedFlags.push(key);
                                }
                            }
                        }
                        return [4 /*yield*/, _AdminService__WEBPACK_IMPORTED_MODULE_6__["AdministrationsService"].getCategoriebyid(this.http, this.clickedAdmin.categorie)];
                    case 1:
                        result = (_b.sent());
                        data = result.categories;
                        this.clickedAdminCatego = data["nomfr"];
                        if (!this.clickedAdmin.tags) return [3 /*break*/, 3];
                        console.log(this.clickedAdmin.tags);
                        return [4 /*yield*/, _AdminService__WEBPACK_IMPORTED_MODULE_6__["AdministrationsService"].getTagsbyid(this.http, this.clickedAdmin.tags)];
                    case 2:
                        res = (_b.sent());
                        //@ts-ignore
                        this.ClickAdadminTags = (res.tags ? Object.values(res.tags) : []);
                        this.ClickAdadminTags = this.ClickAdadminTags.sort(function (a, b) {
                            return _this.clickedAdmin.tags.indexOf(a.id) - _this.clickedAdmin.tags.indexOf(b.id);
                        });
                        console.log(this.clickedAdmin.tags);
                        //@ts-ignore
                        console.log("leeeeeen " + this.ClickAdadminTags.length);
                        _b.label = 3;
                    case 3:
                        _a = this;
                        return [4 /*yield*/, this.urlShort("https://imauritanie.com/claimdp/" + this.MakeQrcodedata(1, null))];
                    case 4:
                        _a.deeplink = _b.sent();
                        _AdminService__WEBPACK_IMPORTED_MODULE_6__["AdministrationsService"].setClaim(this.clickedAdmin);
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterAdminstrationComponent.prototype.roleCheck = function (flag) {
        return this.selectedFlags.includes(flag);
    };
    ConsulterAdminstrationComponent.prototype.objectToBase64String = function (obj) {
        // Step 1: Convert the JavaScript object to a JSON string
        var jsonString = JSON.stringify(obj);
        // Step 2: Encode the JSON string to Base64
        var base64String = btoa(jsonString);
        return base64String;
    };
    ConsulterAdminstrationComponent.prototype.initQr = function () {
        this.initQrcode = true;
        _AdminService__WEBPACK_IMPORTED_MODULE_6__["AdministrationsService"].initQr(this.initQrcode);
    };
    ConsulterAdminstrationComponent.prototype.MakeQrcodedata = function (version, exp) {
        console.log("verrrrrrrr " + version);
        console.log("expppppp " + exp);
        var str = {
            "c": this.clickedAdmin.categorie,
            "s": this.clickedAdmin.id,
            "a": this.clickedAdmin.frnomapp,
            "v": version,
            "h": exp
        };
        var result = this.objectToBase64String(str);
        return result;
    };
    ConsulterAdminstrationComponent.prototype.MakeQrcode = function (version, exp) {
        var qrdata = "https://imauritanie.com/claimdp/" + this.MakeQrcodedata(version, exp);
        return qrdata;
    };
    ConsulterAdminstrationComponent.prototype.bitwiseAndBinary = function (binary1, binary2) {
        var maxLength = Math.max(binary1.length, binary2.length);
        binary1 = binary1.padStart(maxLength, '0');
        binary2 = binary2.padStart(maxLength, '0');
        var result = '';
        for (var i = 0; i < maxLength; i++) {
            var bit1 = parseInt(binary1[i]);
            var bit2 = parseInt(binary2[i]);
            var resultBit = bit1 & bit2;
            result += resultBit.toString();
        }
        var withoutLeadingZeros = result.replace(/^0+/, '');
        console.log("res " + withoutLeadingZeros + "  ");
        return withoutLeadingZeros;
    };
    ConsulterAdminstrationComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + '/' + this.valueOf(date.getMonth().valueOf() + 1) + '/' + date.getFullYear() + ' - ' + this.valueOf(date.getHours()) + ':' + this.valueOf(date.getMinutes()) + ':' + this.valueOf(date.getSeconds());
    };
    ConsulterAdminstrationComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return '0' + i;
        }
        return i.toString();
    };
    ConsulterAdminstrationComponent.prototype.hoverOn = function (claimIndex) {
        this.reclamationColor[claimIndex] = 'dark';
    };
    ConsulterAdminstrationComponent.prototype.hoverOff = function (claimIndex) {
        if (claimIndex === this.clickedIndex) {
            this.reclamationColor[claimIndex] = 'primary';
        }
        else {
            this.reclamationColor[claimIndex] = 'light';
        }
    };
    ConsulterAdminstrationComponent.prototype.filterFunction = function () {
        var input, output, filter, ul, li, a, i, administrations, j;
        input = document.getElementById('newsearch');
        // output=document.getElementById("choix");
        filter = input.value.toUpperCase();
        var div = document.getElementById('myDropdown');
        i = div.getElementsByTagName('dt');
        for (j = 0; j < i.length; j++) {
            var txtValue = i[j].textContent || i[j].innerText;
            if (txtValue.toUpperCase().indexOf(filter) > -1) {
                i[j].style.display = '';
                // output=i[j]
            }
            else {
                i[j].style.display = 'none';
                // output=i[j]
            }
        }
    };
    ConsulterAdminstrationComponent.prototype.initilaseAdministrations = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initClaims = true;
                        return [4 /*yield*/, _AdminService__WEBPACK_IMPORTED_MODULE_6__["AdministrationsService"].getAllAdministration(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.ClaimBytype = (result.administration ? Object.values(result.administration) : []);
                        //console.log(this.ClaimBytype);
                        this.typeExiste = true; // affiche les details
                        this.administrations = this.ClaimBytype.reverse();
                        this.filtredadministrations = this.administrations;
                        this.initClaims = false;
                        console.log("totaaal " + this.administrations.length);
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterAdminstrationComponent.prototype.ShowModifyAdministration = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.ModifyForm.get('nomfr').setValue(this.clickedAdmin.nomfr);
                this.ModifyForm.get('nomar').setValue(this.clickedAdmin.nomar);
                this.ModifyForm.get('mail').setValue(this.clickedAdmin.mail);
                this.ModifyForm.get('phoneNumber').setValue(this.clickedAdmin.tel);
                this.ModifyForm.get('guidear').setValue(this.clickedAdmin.tagsguidear);
                this.ModifyForm.get('guidefr').setValue(this.clickedAdmin.tagsguidefr);
                this.ModifyForm.get('latitude').setValue(this.clickedAdmin.Lat);
                this.ModifyForm.get('longitutide').setValue(this.clickedAdmin.Long);
                this.ModifyForm.get('maxselec').setValue(this.clickedAdmin.maxselec);
                return [2 /*return*/];
            });
        });
    };
    ConsulterAdminstrationComponent.prototype.filterTags = function () {
        var _this = this;
        if (!this.searchText) {
            console.log("111111");
            // If search text is empty, show all tags
            this.filteredTags = this.tags.slice();
        }
        else {
            console.log("222222");
            // Filter tags based on search text
            this.filteredTags = this.tags.filter(function (tag) {
                return tag.libell.toLowerCase().includes(_this.searchText.toLowerCase());
            });
        }
    };
    ConsulterAdminstrationComponent.prototype.ModifyAdministrations = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var flags, tagsList, Tagss, admin, requiredFields, result, binaryFlags, key, binaryValue, flagSet, e_1;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        console.log(this.ClickAdadminTags);
                        flags = this.selectedFlags.reduce(function (sum, flag) { return sum + _this.Flagsbin[flag]; }, 0);
                        tagsList = this.ClickAdadminTags.map(function (tag) { return tag.id; });
                        Tagss = tagsList.join(',');
                        console.log(Tagss);
                        admin = {
                            id: this.clickedAdmin.id,
                            nip: this.clickedAdmin.nip,
                            Lat: this.ModifyForm.value.latitude,
                            Long: this.ModifyForm.value.longitutide,
                            categorie: this.clickedAdmin.categorie,
                            frnomapp: this.ModifyForm.value.nomfr,
                            imagefacade: "",
                            mail: this.ModifyForm.value.mail,
                            nomar: this.ModifyForm.value.nomar,
                            nomfr: this.ModifyForm.value.nomfr,
                            positionAdm: {
                                lat: this.ModifyForm.value.latitude,
                                lon: this.ModifyForm.value.longitutide,
                            },
                            flags: flags,
                            tel: this.ModifyForm.value.phoneNumber,
                            maxselec: Number(this.ModifyForm.value.maxselec),
                            tags: Tagss,
                            tagsguidefr: this.ModifyForm.value.guidefr,
                            tagsguidear: this.ModifyForm.value.guidear,
                        };
                        requiredFields = [
                            admin.id, admin.Lat, admin.Long, admin.categorie,
                            admin.frnomapp, admin.mail, admin.nomar, admin.nomfr,
                            admin.tel, admin.maxselec, admin.tagsguidefr, admin.tagsguidear
                        ];
                        console.log("Required Fields:", requiredFields);
                        if (requiredFields.some(function (field) { return field === null || field === undefined || field === ""; })) {
                            this.showAlert("danger", "Tous les champs obligatoires doivent être remplis.");
                            return [2 /*return*/];
                        }
                        console.log("prenom : " + admin.tags);
                        console.log("prenom : " + admin.flags);
                        return [4 /*yield*/, _AdminService__WEBPACK_IMPORTED_MODULE_6__["AdministrationsService"].ModifyAdministartion(this.http, admin)];
                    case 1:
                        result = (_a.sent());
                        //@ts-ignore
                        if (result.status) {
                            document.getElementById("closeModify").click();
                            this.showAlert("success", "Administrateur ajouté!");
                            binaryFlags = flags.toString(2);
                            console.log(" flaaaaags " + binaryFlags);
                            for (key in this.Flagsbinary) {
                                if (this.Flagsbinary.hasOwnProperty(key)) {
                                    binaryValue = this.Flagsbinary[key];
                                    console.log("bin val " + binaryValue + "  ");
                                    console.log("binaryFlags val " + binaryFlags + "  ");
                                    flagSet = this.bitwiseAndBinary(binaryFlags.toString(), binaryValue.toString()) == binaryValue.toString();
                                    if (flagSet) {
                                        console.log("trrrrue " + key);
                                        this.selectedFlags.push(key);
                                    }
                                }
                            }
                            this.resetPage();
                        }
                        else {
                            document.getElementById("closeModify").click();
                            this.showAlert("danger", "Administrateur n'est pas ajouté");
                        }
                        return [3 /*break*/, 3];
                    case 2:
                        e_1 = _a.sent();
                        console.log("erooor " + e_1);
                        document.getElementById("closeModify").click();
                        this.showAlert("danger", "Une ereur est survenue");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterAdminstrationComponent.prototype.showAlert = function (type, text) {
        this.type = type;
        this.alertText = text;
        if (document.getElementById("alert"))
            document.getElementById("alert").hidden = false;
    };
    ConsulterAdminstrationComponent.prototype.resetPage = function () {
        this.ModifyForm.reset();
    };
    ConsulterAdminstrationComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["Title"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_7__["FormBuilder"] }
    ]; };
    ConsulterAdminstrationComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-consulter-administrations',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./consulter-administrations.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./consulter-administrations.component.scss */ "./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["Title"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_7__["FormBuilder"]])
    ], ConsulterAdminstrationComponent);
    return ConsulterAdminstrationComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-administrations/consulter-administrations.module.ts":
/*!**********************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-administrations/consulter-administrations.module.ts ***!
  \**********************************************************************************************/
/*! exports provided: ConsulterAdminstrationModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterAdminstrationModule", function() { return ConsulterAdminstrationModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _consulter_administrations_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./consulter-administrations-routing.module */ "./src/app/demo/dashboard/consulter-administrations/consulter-administrations-routing.module.ts");
/* harmony import */ var _consulter_administrations_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./consulter-administrations.component */ "./src/app/demo/dashboard/consulter-administrations/consulter-administrations.component.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");









var ConsulterAdminstrationModule = /** @class */ (function () {
    function ConsulterAdminstrationModule() {
    }
    ConsulterAdminstrationModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _consulter_administrations_routing_module__WEBPACK_IMPORTED_MODULE_6__["ConsulterAdminstrationRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_8__["HttpClientModule"],
            ],
            declarations: [
                _consulter_administrations_component__WEBPACK_IMPORTED_MODULE_7__["ConsulterAdminstrationComponent"],
            ],
            providers: [],
        })
    ], ConsulterAdminstrationModule);
    return ConsulterAdminstrationModule;
}());



/***/ })

}]);
//# sourceMappingURL=consulter-administrations-consulter-administrations-module.js.map