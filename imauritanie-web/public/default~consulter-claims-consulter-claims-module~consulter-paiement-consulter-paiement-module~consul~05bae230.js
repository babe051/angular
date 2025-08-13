(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~05bae230"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.html":
/*!**********************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.html ***!
  \**********************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<app-card [options]=\"false\" cardTitle=\"Details de la Reclamation\">\n    <div style=\"height: 270px;\">\n        <perfect-scrollbar [style.max-height]=\"(window.innerHeight-400)+'px'\" [style.min-height]=\"(window.innerHeight-400)+'px'\">\n            <div class=\"table-responsive\" *ngIf=\"clickedIndex!=-1\">\n                <table class=\"table\">\n                    <thead>\n                    </thead>\n                    <tbody>\n                        <tr>\n                            <th>Id de la réclamation</th>\n                            <th>{{clickedReclamation.idClaim}}</th>\n                        </tr>\n                        <tr>\n                            <th>Numéro de l'utilisateur</th>\n                            <th>{{clickedReclamation.numero}}</th>\n                        </tr>\n                   \n\n                        <tr>\n                            <th>Sujet de la réclamation</th>\n                            <th>{{clickedReclamation.tags}}</th>\n\n                        </tr>\n                        <tr>\n                            <th>Commentaire</th>\n                            <th>{{clickedReclamation.comment}}</th>\n\n                        </tr>\n                        <tr>\n                            <th>Etat de la réclamation</th>\n                            <th>{{clickedReclamation.status == 0 ? 'Non traitée' : 'Traitée'}}</th>\n\n                        </tr>\n                        <tr>\n                            <th>Satisfication</th>\n                            <th>{{clickedReclamation.ssatisfaction}}</th>\n\n                        </tr>\n                        <tr>\n                            <th>Date de la création</th>\n                            <th>{{timestampToDate(clickedReclamation.date)}}</th>\n\n                        </tr>\n                    </tbody>\n                </table>\n            </div>\n        </perfect-scrollbar>\n\n\n        <div class=\"col-md-12 text-center\" *ngIf=\"clickedReclamation.status===0\">\n            <div>\n                <button type=\"button\" class=\"btn btn-success\" (click)=\"confirmeClaims()\" [disabled]='!isDisabled'>\n                    Fixer la reclamation</button>\n            </div>\n        </div>\n    </div>\n\n</app-card>\n\n");

/***/ }),

/***/ "./src/Models/Justification.ts":
/*!*************************************!*\
  !*** ./src/Models/Justification.ts ***!
  \*************************************/
/*! exports provided: JustificationObject, Justification */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "JustificationObject", function() { return JustificationObject; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Justification", function() { return Justification; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");


var JustificationObject = /** @class */ (function () {
    function JustificationObject() {
    }
    return JustificationObject;
}());

var Justification = /** @class */ (function () {
    function Justification() {
        var time = new Date().getTime();
        this.idAdmin = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["Constants"].admin.id;
        this.adminUserName = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["Constants"].admin.userName;
        this.id = "Trace_" + time;
        this.created = time;
        this.object = new JustificationObject();
    }
    return Justification;
}());



/***/ }),

/***/ "./src/Models/reclamation.ts":
/*!***********************************!*\
  !*** ./src/Models/reclamation.ts ***!
  \***********************************/
/*! exports provided: Reclamation */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Reclamation", function() { return Reclamation; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Reclamation = /** @class */ (function () {
    function Reclamation() {
    }
    return Reclamation;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-claims/ClaimsService.ts":
/*!******************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-claims/ClaimsService.ts ***!
  \******************************************************************/
/*! exports provided: ClaimService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ClaimService", function() { return ClaimService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");




var ClaimService = /** @class */ (function () {
    function ClaimService() {
    }
    ClaimService.setClaim = function (claim) {
        this.fire.emit({ claim: claim });
    };
    ClaimService.processClaim = function (index) {
        this.fire.emit({ process: true, index: index });
    };
    ClaimService.getData = function () {
        return this.fire;
    };
    ClaimService.initClaims = function () {
        this.fire.emit({ initClaims: true });
    };
    ClaimService.getClaims = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getClaims, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ClaimService.confirmeClaim = function (http, idUser, idClaim, dataClaim) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].confirmeClaim, { idUser: idUser, idClaim: idClaim, dataClaim: dataClaim }, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ClaimService.getTypeClaims = function (http, admin) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GET_ADMINREC + admin, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ClaimService.getAllClaims = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getAllRec, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ClaimService.getClaimsByNum = function (http, admin, number) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].GET_ADMINREC_BY_NUM + admin + "&" + number, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    // static async UpdateClaim(http: HttpClient,idUser:string,id:String,statut:number,nomadmin:String,datecl:String,PhoneUser:String) {
    //     const options = await Service.getHeadersWithIdToken();
    //     const result: any = (await http.get(URLS.UPDATE_CM+token+'&'+id+'&'+PhoneUser+'&'+statut+'&'+nomadmin+'&'+datecl+'&'+idUser, options).toPromise());
    //     return result;
    // }
    ClaimService.UpdateClaim = function (http, idUser, id, statut, nomadmin, datecl, PhoneUser) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].UPDATE_CM, {
                                "idUser": idUser,
                                "idClaim": id,
                                "statut": statut,
                                "nomadmin": nomadmin,
                                "datecl": datecl,
                                "PhoneUser": PhoneUser
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ClaimService.Archiver = function (http, claim) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].ArchiverClaim, {
                                "claim": claim,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    ClaimService.fire = new _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"]();
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Output"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"])
    ], ClaimService, "fire", void 0);
    ClaimService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Injectable"])()
    ], ClaimService);
    return ClaimService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.scss":
/*!********************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.scss ***!
  \********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("img {\n  width: 25px;\n  cursor: pointer;\n}\n\ni {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\n.row {\n  margin: 0px;\n}\n\nth {\n  width: 50%;\n  border: 0;\n  padding: 0.5rem;\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLWNsYWltcy9jbGFpbS1kZXRhaWxzL2NsYWltLWRldGFpbHMuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2NvbnN1bHRlci1jbGFpbXMvY2xhaW0tZGV0YWlscy9jbGFpbS1kZXRhaWxzLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksV0FBQTtFQUNBLGVBQUE7QUNDSjs7QURDQztFQUNHLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0FDRUo7O0FEQ0k7RUFDSSxZQUFBO0FDRVI7O0FEQ0E7RUFDSSxXQUFBO0FDRUo7O0FEQ0E7RUFDSSxVQUFBO0VBQ0EsU0FBQTtFQUNBLGVBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQ0VKIiwiZmlsZSI6InNyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLWNsYWltcy9jbGFpbS1kZXRhaWxzL2NsYWltLWRldGFpbHMuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJpbWcge1xuICAgIHdpZHRoOjI1cHg7IFxuICAgIGN1cnNvcjogcG9pbnRlcjtcbiB9XG4gaXtcbiAgICBjb2xvcjpibGFjaztcbiAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG4uYXBwLWFsZXJ0e1xuICAgICYuYWxlcnR7XG4gICAgICAgIGNvbG9yOmJsYWNrO1xuICAgIH1cbn1cbi5yb3d7XG4gICAgbWFyZ2luOiAwcHg7XG59XG5cbnRoe1xuICAgIHdpZHRoOiA1MCU7XG4gICAgYm9yZGVyOiAwO1xuICAgIHBhZGRpbmc6IDAuNXJlbTtcbiAgICBjb2xvcjpibGFjaztcbiAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59IiwiaW1nIHtcbiAgd2lkdGg6IDI1cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuaSB7XG4gIGNvbG9yOiBibGFjaztcbiAgZm9udC1zdHlsZTogbm9ybWFsO1xuICBmb250LXdlaWdodDogYm9sZDtcbn1cblxuLmFwcC1hbGVydC5hbGVydCB7XG4gIGNvbG9yOiBibGFjaztcbn1cblxuLnJvdyB7XG4gIG1hcmdpbjogMHB4O1xufVxuXG50aCB7XG4gIHdpZHRoOiA1MCU7XG4gIGJvcmRlcjogMDtcbiAgcGFkZGluZzogMC41cmVtO1xuICBjb2xvcjogYmxhY2s7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59Il19 */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.ts":
/*!******************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.ts ***!
  \******************************************************************************************/
/*! exports provided: ClaimDetailsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ClaimDetailsComponent", function() { return ClaimDetailsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var src_Models_reclamation__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Models/reclamation */ "./src/Models/reclamation.ts");
/* harmony import */ var _ClaimsService__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../ClaimsService */ "./src/app/demo/dashboard/consulter-claims/ClaimsService.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Models_Justification__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/Models/Justification */ "./src/Models/Justification.ts");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");








var ClaimDetailsComponent = /** @class */ (function () {
    function ClaimDetailsComponent(http) {
        this.http = http;
        this.window = window;
        this.clickedReclamation = new src_Models_reclamation__WEBPACK_IMPORTED_MODULE_2__["Reclamation"]();
        this.clickedIndex = -1;
        this.isDisabled = false;
        this.claimsType = [
            "erreur de notification", "demande de paiment bloquée", "operation de paiement bloquée", "delai de la transaction", "echec agréé",
            "echec connection", "impossible d'accéder aux informations personnelles", "echec de reçu message de verification",
            "echec operation de transaction"
        ];
        this.adminCanTraitClaim = false;
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["RolesId"].Rec_Traitement) !== -1) {
            this.adminCanTraitClaim = true;
            this.isDisabled = true;
        }
    }
    ClaimDetailsComponent.prototype.ngOnInit = function () {
        var _this = this;
        _ClaimsService__WEBPACK_IMPORTED_MODULE_3__["ClaimService"].getData().subscribe(function (item) {
            if (item.claim) {
                _this.clickedReclamation = item.claim;
                _this.clickedIndex = item.index;
            }
        });
    };
    ClaimDetailsComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
    };
    ClaimDetailsComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return "0" + i;
        }
        return i.toString();
    };
    ClaimDetailsComponent.prototype.confirmeClaims = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time, data, result, justification, _a;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _ClaimsService__WEBPACK_IMPORTED_MODULE_3__["ClaimService"].processClaim(this.clickedIndex);
                        this.clickedReclamation.status = 1;
                        this.clickedIndex = -1;
                        time = new Date().getTime();
                        data = {
                            "status": 1,
                            "traitedBy": src_Constants_Constants__WEBPACK_IMPORTED_MODULE_5__["Constants"].admin.id,
                            "updated": time,
                        };
                        return [4 /*yield*/, _ClaimsService__WEBPACK_IMPORTED_MODULE_3__["ClaimService"].confirmeClaim(this.http, this.clickedReclamation.idUser, this.clickedReclamation.id, data)];
                    case 1:
                        result = _b.sent();
                        if (!result.status) return [3 /*break*/, 4];
                        justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_6__["Justification"]();
                        _a = justification;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_7__["Service"].getIPAddress(this.http)];
                    case 2:
                        _a.ipAdresse = _b.sent();
                        justification.type = "Trace";
                        justification.description = "Traiter une réclamation";
                        justification.interface = "Détails de la Demande";
                        justification.object.id = this.clickedReclamation.id;
                        justification.object.idUser = this.clickedReclamation.idUser;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_7__["Service"].sendJustification(this.http, justification)];
                    case 3:
                        _b.sent();
                        _b.label = 4;
                    case 4:
                        this.clickedIndex = -1;
                        this.clickedReclamation = new src_Models_reclamation__WEBPACK_IMPORTED_MODULE_2__["Reclamation"]();
                        alert("Réclamation traitée");
                        return [2 /*return*/];
                }
            });
        });
    };
    ClaimDetailsComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"] }
    ]; };
    ClaimDetailsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-claim-details',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./claim-details.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./claim-details.component.scss */ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_4__["HttpClient"]])
    ], ClaimDetailsComponent);
    return ClaimDetailsComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.module.ts":
/*!***************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.module.ts ***!
  \***************************************************************************************/
/*! exports provided: ClaimDetailsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ClaimDetailsModule", function() { return ClaimDetailsModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _claim_details_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./claim-details.component */ "./src/app/demo/dashboard/consulter-claims/claim-details/claim-details.component.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");








var ClaimDetailsModule = /** @class */ (function () {
    function ClaimDetailsModule() {
    }
    ClaimDetailsModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            declarations: [_claim_details_component__WEBPACK_IMPORTED_MODULE_3__["ClaimDetailsComponent"]],
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__["SharedModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_7__["HttpClientModule"],
            ],
            exports: [
                _claim_details_component__WEBPACK_IMPORTED_MODULE_3__["ClaimDetailsComponent"],
            ]
        })
    ], ClaimDetailsModule);
    return ClaimDetailsModule;
}());



/***/ })

}]);
//# sourceMappingURL=default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~05bae230.js.map