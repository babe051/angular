(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["demo-dashboard-dashboard-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.html":
/*!**********************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.html ***!
  \**********************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<!-- <div *ngIf=\"!adminGotTheRole\" class=\"col-sm-12\">\n    <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\">\n        <h3>Vous ne posséde pas la permission d'ajouter un administrateur!<br>\n            Veuillez contacter votre administrateur pour cette permission</h3>\n    </app-alert>\n</div> -->\n<app-alert type=\"{{type}}\" dismiss=\"true\" class=\"alert\" id=\"alert\" hidden>{{alertText}}</app-alert>\n<div *ngIf=\"adminGotTheRole\" class=\"row\">\n    <div class=\"col-sm-12\">\n        <app-card [options]=\"false\" cardTitle=\"Informations de l'administration\">\n            <form autocomplete=\"off\" [formGroup]=\"AddForm\">\n                <!-- <div class=\"custom-control custom-switch mb-3\">\n                    <input type=\"checkbox\" class=\"custom-control-input\" id=\"isMaster\" [disabled]=\"isSubmitted\"\n                        [checked]=\"isMaster\" (change)=\"master()\">\n                    <label class=\"custom-control-label\" for=\"isMaster\">\n                        Administrateur supérieur</label>\n                </div> -->\n                <div class=\"row\">\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputEmail1\">Nom fr</label>\n                            <input type=\"text\" class=\"form-control\" formControlName=\"nomfr\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label style=\"font: bold;\">Nom ar</label>\n                            <input type=\"text\" class=\"form-control\" formControlName=\"nomar\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3\">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNom1\">mail</label>\n                            <input type=\"email\" class=\"form-control\" formControlName=\"mail\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Numéro Téléphone</label>\n                            <input type=\"tel\" class=\"form-control\" formControlName=\"phoneNumber\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Guide sélection ar</label>\n                            <input type=\"tel\" class=\"form-control\" formControlName=\"guidear\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Guide sélection fr</label>\n                            <input type=\"tel\" class=\"form-control\" formControlName=\"guidefr\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Latitude</label>\n                            <input type=\"tel\" class=\"form-control\" formControlName=\"latitude\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Longititude</label>\n                            <input type=\"tel\" class=\"form-control\" formControlName=\"longitutide\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Max de tags sélectionnables</label>\n                            <input type=\"tel\" class=\"form-control\" formControlName=\"maxselec\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3\">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Catégorie</label>\n                            <select class=\"form-control\" formControlName=\"selectedOption\" required [disabled]=\"isSubmitted\">\n                                <option *ngFor=\"let option of options\" [value]=\"option.value\">{{ option.label }}</option>\n                            </select>\n                        </div>\n                    </div>\n               \n                \n\n                    <img src=\"assets/images/plus-square.svg\" style=\"width: 20px;\" (click)=\"AddCategorie.show()\">\n\n                   \n                      \n               \n                    \n                </div>\n\n            </form>\n\n        </app-card>\n    </div>\n\n    <div class=\"col-sm-12\" style=\"margin-bottom: 20px;\">\n        <div >\n            <app-card [options]=\"false\" cardClass=\"tab-card\" cardTitle=\"Spécifications\">\n                <div class=\"container\">\n                    <div class=\"row\">\n                        <ng-container class=\"col\" >\n                            <div class=\"custom-control custom-switch mb-3\" *ngFor=\"let flag of flags;let index=index;\">\n                            <input type=\"checkbox\" class=\"custom-control-input\" id=\"{{flags[index]}}\"  (change)=\"updateSelectedFlags(flag)\"  [checked]=\"roleCheck(flag)\" >\n                            <label class=\"custom-control-label\" for=\"{{flag}}\">\n                                {{flag}}</label>\n                                &nbsp; &nbsp; &nbsp;\n                        </div>\n                    \n                     \n                       \n                            </ng-container>\n                            </div>\n                            </div>\n                </app-card>\n        </div>\n        <div >\n            <app-card [options]=\"false\" cardClass=\"tab-card\" cardTitle=\"Tags\">\n                <img src=\"assets/images/plus-square.svg\" style=\"width: 20px;\" (click)=\"AddTags.show()\">\n\n<div class=\"tag-grid\">\n    <div *ngFor=\"let tag of tags\" \n         class=\"tag-item\" \n         (click)=\"onTagSelected(tag)\"\n         [class.selected]=\"isSelected(tag)\">\n      <img [src]=\"tag.urlt\" alt=\"{{ tag.libell }}\">\n      <span>{{ tag.libell }}</span>\n    </div>\n  </div>\n  \n  \n  \n                </app-card>\n        </div>\n\n        <div style=\"float: right;\">\n           \n            <button class=\"btn btn-secondary\" style=\"margin-right: 5px;\" [disabled]=\"isSubmitted\" (click)=\"resetPage()\">Réinitialiser la page</button>\n            <button class=\"btn btn-primary\" (click)=\"addAdministrations()\" type=\"button\"\n                [disabled]=\"isSubmitted\">Ajouter Administration</button>\n            \n        </div>\n    </div>\n\n    <!-- <div class=\"col-sm-12\" *ngIf=\"!adminCanSeeRoles\">\n        <app-alert type=\"info\" dismiss=\"true\">\n            <h3>Vous ne posséde pas la permission d'affecter les rôles au administrateur!<br>\n                Vous pouvez que ajouter des administrateurs sans leurs rôles<br>\n                Veuillez contacter votre administrateur pour cette permission<br>\n\n            </h3>\n        </app-alert>\n    </div> -->\n</div>\n\n<app-ui-modal #AddCategorie [dialogClass]=\"'modal-lg'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                <form autocomplete=\"off\" [formGroup]=\"AddCatForm\">\n                    <label for=\"isShow\">Visible dans my location</label>   &nbsp; &nbsp; &nbsp;   &nbsp; &nbsp; &nbsp;\n                    <input type=\"checkbox\" id=\"isShow\" [(ngModel)]=\"isShow\" (change)=\"updateIsShow()\">&nbsp; &nbsp; &nbsp;   &nbsp; &nbsp; &nbsp;\n                    <label for=\"isdefault\">Utiliser default pin </label>   &nbsp; &nbsp; &nbsp;   &nbsp; &nbsp; &nbsp;\n                    <input type=\"checkbox\" id=\"isdefault\" [(ngModel)]=\"isdefault\" (change)=\"updateIsDefaultPin()\">\n                <div >\n                 \n                        <label for=\"exampleInputEmail1\">Nom fr</label>\n                        <textarea  class=\"form-control\" formControlName=\"nomfr\" required\n                            [readonly]=\"isSubmitted\"></textarea>\n              \n                </div>\n                <div >\n                 \n                        <label style=\"font: bold;\">Nom ar</label>\n                        <textarea class=\"form-control\" formControlName=\"nomar\" required\n                            [readonly]=\"isSubmitted\"></textarea>\n                </div>\n                <br><br>\n     \n\n                <input *ngIf=\"!isDefaultpin\" type=\"file\" (change)=\"uploadImage($event)\">\n\n\n             <br>\n             <br>\n             <p>Tags : </p>\n               \n                 <div class=\"tag-grid\">\n                    <div *ngFor=\"let tag of tags\" \n                         class=\"tag-item\" \n                         (click)=\"onTagCatSelected(tag)\"\n                         [class.selected]=\"isTagSelected(tag)\">\n                      <img [src]=\"tag.urlt\" alt=\"{{ tag.libell }}\">\n                      <span>{{ tag.libell }}</span>\n                    </div>\n                  </div>\n\n\n\n\n                \n\n        </form>\n\n            </perfect-scrollbar>\n        \n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\" id=\"closeAdd\" (click)=\"AddCategorie.hide()\">Fermer</button>&nbsp;&nbsp;\n        <button class=\"btn btn-primary\" (click)=\"addCategorie()\" type=\"button\"\n        [disabled]=\"isSubmitted\">Ajouter Catégorie</button>\n    </div>\n</app-ui-modal>\n\n<app-ui-modal #AddTags [dialogClass]=\"'modal-lg'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                <form autocomplete=\"off\" [formGroup]=\"AddTagsForm\">\n                <div >\n                 \n                        <label for=\"exampleInputEmail1\">Nom fr</label>\n                        <textarea  class=\"form-control\" formControlName=\"nomfr\" required\n                            [readonly]=\"isSubmitted\"></textarea>\n              \n                </div>\n                <div >\n                 \n                        <label style=\"font: bold;\">Nom ar</label>\n                        <textarea class=\"form-control\" formControlName=\"nomar\" required\n                            [readonly]=\"isSubmitted\"></textarea>\n                </div>\n                <div >\n                 \n                    <label style=\"font: bold;\">Maximum character</label>\n                    <textarea class=\"form-control\" formControlName=\"maxchar\" required\n                        [readonly]=\"isSubmitted\"></textarea>\n            </div>\n            <div >\n                 \n                <label style=\"font: bold;\">Commentaire (afficher si le tags open)</label>\n                <textarea class=\"form-control\" formControlName=\"commentaire\" required\n                    [readonly]=\"isSubmitted\"></textarea>\n        </div>\n        <div class=\"col-md-3\">\n            <div class=\"form-group\">\n                <label for=\"exampleInputNumTel1\">Type de tags</label>\n                <select class=\"form-control\" formControlName=\"selectedOption\" required [disabled]=\"isSubmitted\">\n                    <option *ngFor=\"let option of tagsOptionInput\" [value]=\"option.value\">{{ option.label }}</option>\n                </select>\n            </div>\n        </div>\n                <br><br>\n     \n\n                <input  type=\"file\" (change)=\"uploadImage($event)\">\n\n\n             <br>\n             <br>\n             <div class=\"row\" style=\"padding: 20px\">\n                    <div class=\"custom-control custom-switch mb-3\" *ngFor=\"let flag of flagsTags;let index=index;\">\n                    <input type=\"checkbox\" class=\"custom-control-input\" id=\"{{flagsTags[index]}}\"  (change)=\"updateSelectedTgsFlags(flag)\"  [checked]=\"CheckTgsFlgs(flag)\" >\n                    <label class=\"custom-control-label\" for=\"{{flag}}\">\n                        {{flag}}</label>\n                        &nbsp; &nbsp; &nbsp;\n                </div>\n            \n             \n               \n                    </div>\n\n\n\n\n                \n\n        </form>\n\n            </perfect-scrollbar>\n        \n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\" id=\"closeAddTgs\" (click)=\"AddTags.hide()\">Fermer</button>&nbsp;&nbsp;\n        <button class=\"btn btn-primary\" (click)=\"addTags()\" type=\"button\"\n        [disabled]=\"isSubmitted\">Ajouter Tags</button>\n    </div>\n</app-ui-modal>");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/roles/roles.component.html":
/*!*************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/roles/roles.component.html ***!
  \*************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div>\n    <app-card [options]=\"false\" cardClass=\"tab-card\" cardTitle=\"Rôles\">\n        <div class=\"text-center\" *ngIf=\"!isLoaded\">\n            <div class=\"spinner-border\" role=\"status\">\n                <span class=\"sr-only\">Loading...</span>\n            </div>\n        </div>\n        <div class=\"container\">\n            <div class=\"row\">\n                <ng-container class=\"col\" *ngFor=\"let roleGroup of rolesGroupKeys;let roleGroupIndex=index;\">\n                    <div *ngIf=\"rolesGroupIds[roleGroupIndex]=='admin-manager' && isMaster \" class=\"col\" title=\"{{roleGroup}}\" id=\"{{roleGroup}}\">\n\n                        <app-card cardTitle=\"{{roleGroup}}\" [options]=\"false\" #conditionResult>\n                            <div *ngFor=\"let roles of rolesGroupe[roleGroupIndex];let rolesIndex=index;\">\n                                <div class=\"custom-control custom-switch mb-3\">\n                                    <input type=\"checkbox\" class=\"custom-control-input\" id=\"{{roles[1]}}\" (change)=\"roleClick(roleGroupIndex,rolesIndex)\" [checked]=\"roleCheck(roleGroupIndex, rolesIndex)\" [disabled]=\"isSubmitted\">\n                                    <label class=\"custom-control-label\" for=\"{{roles[1]}}\">\n                                        {{roles[0]}}</label>\n                                </div>\n                            </div>\n                        </app-card>\n                    </div>\n\n                    <div *ngIf=\"rolesGroupIds[roleGroupIndex]!=='admin-manager' \" class=\"col\" title=\"{{roleGroup}}\" id=\"{{roleGroup}}\">\n\n                        <app-card cardTitle=\"{{roleGroup}}\" [options]=\"false\" #conditionResult>\n                            <div *ngFor=\"let roles of rolesGroupe[roleGroupIndex];let rolesIndex=index;\">\n                                <div class=\"custom-control custom-switch mb-3\">\n                                    <input type=\"checkbox\" class=\"custom-control-input\" id=\"{{roles[1]}}\" (change)=\"roleClick(roleGroupIndex,rolesIndex)\" [checked]=\"roleCheck(roleGroupIndex, rolesIndex)\" [disabled]=\"isSubmitted\">\n                                    <label class=\"custom-control-label\" for=\"{{roles[1]}}\">\n                                        {{roles[0]}}</label>\n                                </div>\n                            </div>\n                        </app-card>\n                    </div>\n                </ng-container>\n\n\n            </div>\n\n        </div>\n    </app-card>\n\n</div>");

/***/ }),

/***/ "./src/app/demo/dashboard/add-new-adminstrations/Add-New-Admin-Service.ts":
/*!********************************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-adminstrations/Add-New-Admin-Service.ts ***!
  \********************************************************************************/
/*! exports provided: AddNewAdministrationService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddNewAdministrationService", function() { return AddNewAdministrationService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");



var AddNewAdministrationService = /** @class */ (function () {
    function AddNewAdministrationService() {
    }
    AddNewAdministrationService.createNewAdministartion = function (http, admin) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].AddNewAdministrations, {
                                "admins": admin,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AddNewAdministrationService.createNewTags = function (http, tags) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].AddNewTags, {
                                "tags": tags,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AddNewAdministrationService.createNewCategorie = function (http, categorie) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].AddnewCategorie, {
                                "categorie": categorie,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AddNewAdministrationService.getAllcategories = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].getAllcategories, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AddNewAdministrationService.getAllTags = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].getAllTags, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return AddNewAdministrationService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration-routing.module.ts":
/*!***********************************************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration-routing.module.ts ***!
  \***********************************************************************************************/
/*! exports provided: AddNewAdminstrationRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddNewAdminstrationRoutingModule", function() { return AddNewAdminstrationRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _add_new_adminstration_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./add-new-adminstration.component */ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.ts");




var routes = [
    {
        path: '',
        component: _add_new_adminstration_component__WEBPACK_IMPORTED_MODULE_3__["AddNewAdministrationComponent"]
    }
];
var AddNewAdminstrationRoutingModule = /** @class */ (function () {
    function AddNewAdminstrationRoutingModule() {
    }
    AddNewAdminstrationRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], AddNewAdminstrationRoutingModule);
    return AddNewAdminstrationRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.scss":
/*!********************************************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.scss ***!
  \********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/* tag-grid.component.css */\n.tag-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  gap: 10px;\n}\n.tag-item {\n  text-align: center;\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-orient: vertical;\n  -webkit-box-direction: normal;\n          flex-direction: column;\n  -webkit-box-align: center;\n          align-items: center;\n  cursor: pointer;\n  -webkit-transition: background-color 0.3s, -webkit-transform 0.2s;\n  transition: background-color 0.3s, -webkit-transform 0.2s;\n  transition: background-color 0.3s, transform 0.2s;\n  transition: background-color 0.3s, transform 0.2s, -webkit-transform 0.2s;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  overflow: hidden;\n  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);\n}\n.tag-item img {\n  max-width: 100%;\n  max-height: 50px;\n  margin-bottom: 5px;\n  margin-top: 5px;\n  padding: 5px;\n}\n.tag-item span {\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n  padding: 8px;\n}\n.tag-item.selected {\n  background-color: #006508;\n  /* Selected tag background color */\n  color: #fff;\n  /* Text color for selected tags */\n  -webkit-transform: scale(1.05);\n          transform: scale(1.05);\n  /* Slightly scale up on hover */\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvYWRkLW5ldy1hZG1pbnN0cmF0aW9ucy9hZGQtbmV3LWFkbWluc3RyYXRpb24uY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2FkZC1uZXctYWRtaW5zdHJhdGlvbnMvYWRkLW5ldy1hZG1pbnN0cmF0aW9uLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLDJCQUFBO0FBQ0E7RUFDSSxhQUFBO0VBQ0EsNERBQUE7RUFDQSxTQUFBO0FDQ0o7QURFRTtFQUNFLGtCQUFBO0VBQ0Esb0JBQUE7RUFBQSxhQUFBO0VBQ0EsNEJBQUE7RUFBQSw2QkFBQTtVQUFBLHNCQUFBO0VBQ0EseUJBQUE7VUFBQSxtQkFBQTtFQUNBLGVBQUE7RUFDQSxpRUFBQTtFQUFBLHlEQUFBO0VBQUEsaURBQUE7RUFBQSx5RUFBQTtFQUNBLHNCQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLHdDQUFBO0FDQ0o7QURFRTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLFlBQUE7QUNDSjtBREVFO0VBQ0UsbUJBQUE7VUFBQSxZQUFBO0VBQ0EsWUFBQTtBQ0NKO0FERUU7RUFDRSx5QkFBQTtFQUFrQyxrQ0FBQTtFQUNsQyxXQUFBO0VBQWEsaUNBQUE7RUFDYiw4QkFBQTtVQUFBLHNCQUFBO0VBQXdCLCtCQUFBO0FDSTVCIiwiZmlsZSI6InNyYy9hcHAvZGVtby9kYXNoYm9hcmQvYWRkLW5ldy1hZG1pbnN0cmF0aW9ucy9hZGQtbmV3LWFkbWluc3RyYXRpb24uY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIvKiB0YWctZ3JpZC5jb21wb25lbnQuY3NzICovXG4udGFnLWdyaWQge1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoYXV0by1maWxsLCBtaW5tYXgoMTUwcHgsIDFmcikpO1xuICAgIGdhcDogMTBweDtcbiAgfVxuICBcbiAgLnRhZy1pdGVtIHtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcywgdHJhbnNmb3JtIDAuMnM7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICBib3gtc2hhZG93OiAwIDRweCA4cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xuICB9XG4gIFxuICAudGFnLWl0ZW0gaW1nIHtcbiAgICBtYXgtd2lkdGg6IDEwMCU7XG4gICAgbWF4LWhlaWdodDogNTBweDtcbiAgICBtYXJnaW4tYm90dG9tOiA1cHg7XG4gICAgbWFyZ2luLXRvcDogNXB4O1xuICAgIHBhZGRpbmc6IDVweDtcbiAgfVxuICBcbiAgLnRhZy1pdGVtIHNwYW4ge1xuICAgIGZsZXgtZ3JvdzogMTtcbiAgICBwYWRkaW5nOiA4cHg7XG4gIH1cbiAgXG4gIC50YWctaXRlbS5zZWxlY3RlZCB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogcmdiKDAsIDEwMSwgOCk7IC8qIFNlbGVjdGVkIHRhZyBiYWNrZ3JvdW5kIGNvbG9yICovXG4gICAgY29sb3I6ICNmZmY7IC8qIFRleHQgY29sb3IgZm9yIHNlbGVjdGVkIHRhZ3MgKi9cbiAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMDUpOyAvKiBTbGlnaHRseSBzY2FsZSB1cCBvbiBob3ZlciAqL1xuICB9XG4gIFxuXG4gICIsIi8qIHRhZy1ncmlkLmNvbXBvbmVudC5jc3MgKi9cbi50YWctZ3JpZCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KGF1dG8tZmlsbCwgbWlubWF4KDE1MHB4LCAxZnIpKTtcbiAgZ2FwOiAxMHB4O1xufVxuXG4udGFnLWl0ZW0ge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzLCB0cmFuc2Zvcm0gMC4ycztcbiAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBib3gtc2hhZG93OiAwIDRweCA4cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xufVxuXG4udGFnLWl0ZW0gaW1nIHtcbiAgbWF4LXdpZHRoOiAxMDAlO1xuICBtYXgtaGVpZ2h0OiA1MHB4O1xuICBtYXJnaW4tYm90dG9tOiA1cHg7XG4gIG1hcmdpbi10b3A6IDVweDtcbiAgcGFkZGluZzogNXB4O1xufVxuXG4udGFnLWl0ZW0gc3BhbiB7XG4gIGZsZXgtZ3JvdzogMTtcbiAgcGFkZGluZzogOHB4O1xufVxuXG4udGFnLWl0ZW0uc2VsZWN0ZWQge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMDA2NTA4O1xuICAvKiBTZWxlY3RlZCB0YWcgYmFja2dyb3VuZCBjb2xvciAqL1xuICBjb2xvcjogI2ZmZjtcbiAgLyogVGV4dCBjb2xvciBmb3Igc2VsZWN0ZWQgdGFncyAqL1xuICB0cmFuc2Zvcm06IHNjYWxlKDEuMDUpO1xuICAvKiBTbGlnaHRseSBzY2FsZSB1cCBvbiBob3ZlciAqL1xufSJdfQ== */");

/***/ }),

/***/ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.ts":
/*!******************************************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.ts ***!
  \******************************************************************************************/
/*! exports provided: AddNewAdministrationComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddNewAdministrationComponent", function() { return AddNewAdministrationComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/fire/auth */ "./node_modules/@angular/fire/auth/index.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Add-New-Admin-Service */ "./src/app/demo/dashboard/add-new-adminstrations/Add-New-Admin-Service.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../roles/RoleService */ "./src/app/demo/dashboard/roles/RoleService.ts");
/* harmony import */ var _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/fire/storage */ "./node_modules/@angular/fire/storage/index.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");










var AddNewAdministrationComponent = /** @class */ (function () {
    function AddNewAdministrationComponent(AUTH, formBuilder, catformBuilder, tgsformBuilder, http, storage) {
        this.AUTH = AUTH;
        this.formBuilder = formBuilder;
        this.catformBuilder = catformBuilder;
        this.tgsformBuilder = tgsformBuilder;
        this.http = http;
        this.storage = storage;
        this.window = window;
        this.type = "";
        this.alertText = "";
        this.adminRoles = [];
        this.isMaster = false;
        this.isSubmitted = false;
        this.adminGotTheRole = false;
        this.adminCanSeeRoles = false;
        this.categories = [];
        this.tags = [];
        this.isShow = false;
        this.isDefaultpin = false;
        this.options = [];
        this.tagsOptionInput = [
            { value: 1, label: 'Text' },
            { value: 2, label: 'Numero' },
            { value: 3, label: 'Date' },
            { value: 4, label: 'Commentaire ' },
            { value: 5, label: 'Image' }
        ];
        this.selectedTags = [];
        this.selectedcatTags = [];
        this.flags = ["Tags rectangulaires", "Tags Ordonnées", "CheckList", "Tags Évaluables", "Tags avec plus d'info", "Affiché sur le map", "Accessible via Qrcode", "Dans my location", "Ses tags  sont Évaluables"];
        this.flagsTags = ["est un CheckList", "est un Tag Évaluable", "est un Tag avec plus d'info"];
        this.selectedFlags = [];
        this.selectedTgsFlags = [];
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
            "est un CheckList": 4,
            "est un Tag Évaluable": 8,
            "est un Tag avec plus d'info": 16
        };
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["RolesId"].add_admin) !== -1) {
            this.adminGotTheRole = true;
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["RolesId"].Affect_Role_To_Admin) !== -1) {
                this.adminCanSeeRoles = true;
            }
        }
    }
    AddNewAdministrationComponent.prototype.ngOnInit = function () {
        this.AddForm = this.formBuilder.group({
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
        this.AddCatForm = this.catformBuilder.group({
            nomfr: ['',],
            nomar: ['']
        });
        this.AddTagsForm = this.tgsformBuilder.group({
            nomfr: ['',],
            nomar: [''],
            maxchar: [''],
            commentaire: [''],
            selectedOption: ['']
        });
        this.initilaseCategories();
        this.initilaseTags();
    };
    AddNewAdministrationComponent.prototype.ngAfterViewInit = function () {
    };
    AddNewAdministrationComponent.prototype.CheckisCheked = function () {
        return this.isShow;
    };
    AddNewAdministrationComponent.prototype.updateIsShow = function () {
        this.isShow = !this.isShow;
        // Your logic here when the checkbox state changes
        console.log('Checkbox state changed. New value:', this.isShow);
    };
    AddNewAdministrationComponent.prototype.updateIsDefaultPin = function () {
        this.isDefaultpin = !this.isDefaultpin;
    };
    AddNewAdministrationComponent.prototype.uploadImage = function (event) {
        this.file = event.target.files[0];
    };
    AddNewAdministrationComponent.prototype.updateSelectedTgsFlags = function (flag) {
        var index = this.selectedTgsFlags.indexOf(flag);
        if (index === -1) {
            // Flag not in the list, add it
            this.selectedTgsFlags.push(flag);
        }
        else {
            // Flag already in the list, remove it
            this.selectedTgsFlags.splice(index, 1);
        }
    };
    AddNewAdministrationComponent.prototype.CheckTgsFlgs = function (flag) {
        return this.selectedTgsFlags.includes(flag);
    };
    AddNewAdministrationComponent.prototype.updateSelectedFlags = function (flag) {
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
    AddNewAdministrationComponent.prototype.roleCheck = function (flag) {
        return this.selectedFlags.includes(flag);
    };
    // tag categorie
    AddNewAdministrationComponent.prototype.onTagCatSelected = function (tag) {
        // Check if the tag is already selected
        var index = this.selectedcatTags.findIndex(function (selectedTag) { return selectedTag.id === tag.id; });
        if (index === -1) {
            // Tag not selected, add it to the list
            this.selectedcatTags.push(tag);
        }
        else {
            // Tag already selected, remove it from the list
            this.selectedcatTags.splice(index, 1);
        }
        console.log("leeeen " + this.selectedcatTags.length);
    };
    AddNewAdministrationComponent.prototype.isTagSelected = function (tag) {
        return this.selectedcatTags.some(function (selectedTag) { return selectedTag.id === tag.id; });
    };
    // tag admin
    AddNewAdministrationComponent.prototype.onTagSelected = function (tag) {
        // Check if the tag is already selected
        var index = this.selectedTags.findIndex(function (selectedTag) { return selectedTag.id === tag.id; });
        if (index === -1) {
            // Tag not selected, add it to the list
            this.selectedTags.push(tag);
        }
        else {
            // Tag already selected, remove it from the list
            this.selectedTags.splice(index, 1);
        }
        console.log("leeeen " + this.selectedTags.length);
    };
    AddNewAdministrationComponent.prototype.isSelected = function (tag) {
        return this.selectedTags.some(function (selectedTag) { return selectedTag.id === tag.id; });
    };
    AddNewAdministrationComponent.prototype.initilaseCategories = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__["AddNewAdministrationService"].getAllcategories(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.categories = (result.categories ? Object.values(result.categories) : []);
                        this.options = this.categories.map(function (admin) { return ({
                            value: admin.id,
                            label: admin.nomfr,
                        }); });
                        return [2 /*return*/];
                }
            });
        });
    };
    AddNewAdministrationComponent.prototype.initilaseTags = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__["AddNewAdministrationService"].getAllTags(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.tags = (result.tags ? Object.values(result.tags) : []);
                        return [2 /*return*/];
                }
            });
        });
    };
    AddNewAdministrationComponent.prototype.addAdministrations = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var flags, tagsList, Tagss, admin, result, e_1;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        this.showAlert("info", "Ajout de l'administration . . .");
                        flags = this.selectedFlags.reduce(function (sum, flag) { return sum + _this.Flagsbin[flag]; }, 0);
                        tagsList = this.selectedTags.map(function (tag) { return tag.id; });
                        this.isSubmitted = true;
                        Tagss = tagsList.join(',');
                        admin = {
                            Lat: this.AddForm.value.latitude,
                            Long: this.AddForm.value.longitutide,
                            categorie: this.AddForm.value.selectedOption,
                            frnomapp: this.AddForm.value.nomfr,
                            imagefacade: "",
                            mail: this.AddForm.value.mail,
                            nomar: this.AddForm.value.nomar,
                            nomfr: this.AddForm.value.nomfr,
                            positionAdm: {
                                lat: this.AddForm.value.latitude,
                                lon: this.AddForm.value.longitutide,
                            },
                            flags: flags,
                            tel: this.AddForm.value.phoneNumber,
                            maxselec: this.AddForm.value.maxselec,
                            tags: Tagss,
                            tagsguidefr: this.AddForm.value.guidefr,
                            tagsguidear: this.AddForm.value.guidear,
                        };
                        console.log("prenom : " + admin.tags);
                        console.log("prenom : " + admin.flags);
                        return [4 /*yield*/, _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__["AddNewAdministrationService"].createNewAdministartion(this.http, admin)];
                    case 1:
                        result = (_a.sent());
                        //@ts-ignore
                        if (result.status) {
                            this.showAlert("success", "Administrateur ajouté!");
                            this.resetPage();
                        }
                        else {
                            //@ts-ignore
                            this.showAlert("danger", "Administrateur n'est pas ajouté");
                        }
                        this.isSubmitted = false;
                        return [3 /*break*/, 3];
                    case 2:
                        e_1 = _a.sent();
                        console.log("erooor " + e_1);
                        this.showAlert("danger", "Une ereur est survenue");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    AddNewAdministrationComponent.prototype.addCategorie = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var pinurl, pinnom, path, filePath, storageRef_1, uploadTask, tagsList, categorie, result, e_2;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        pinurl = "";
                        pinnom = "logoIM";
                        if (!!this.isDefaultpin) return [3 /*break*/, 1];
                        pinnom = this.file.name.split('.').slice(0, -1).join('.');
                        path = 'categorie-pin';
                        filePath = path + "/" + this.file.name;
                        storageRef_1 = this.storage.ref(filePath);
                        uploadTask = this.storage.upload(filePath, this.file);
                        uploadTask.snapshotChanges().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_9__["finalize"])(function () {
                            storageRef_1.getDownloadURL().subscribe(function (downloadURL) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                                var tagsList, categorie, result, e_3;
                                return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            console.log('Image uploaded. Download URL:', downloadURL);
                                            pinurl = downloadURL;
                                            tagsList = this.selectedcatTags.map(function (tag) { return tag.id; });
                                            categorie = {
                                                nomar: this.AddCatForm.value.nomar,
                                                nomfr: this.AddCatForm.value.nomfr,
                                                pin: pinnom,
                                                isShow: this.isShow ? 1 : 0,
                                                tags: tagsList,
                                                urlc: downloadURL
                                            };
                                            console.log(categorie.nomar);
                                            console.log(categorie.nomfr);
                                            console.log(categorie.pin);
                                            console.log(categorie.tags);
                                            console.log(categorie.urlc);
                                            _a.label = 1;
                                        case 1:
                                            _a.trys.push([1, 3, , 4]);
                                            return [4 /*yield*/, _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__["AddNewAdministrationService"].createNewCategorie(this.http, categorie)];
                                        case 2:
                                            result = (_a.sent());
                                            //@ts-ignore
                                            if (result.status) {
                                                this.showAlert("success", "Categorie ajouté!");
                                                document.getElementById("closeAdd").click();
                                                this.resetPage();
                                            }
                                            else {
                                                //@ts-ignore
                                                this.showAlert("danger", "Categorie n'est pas ajouté");
                                                document.getElementById("closeAdd").click();
                                            }
                                            this.isSubmitted = false;
                                            return [3 /*break*/, 4];
                                        case 3:
                                            e_3 = _a.sent();
                                            console.log("erooor " + e_3);
                                            this.showAlert("danger", "Une ereur est survenue");
                                            document.getElementById("closeAdd").click();
                                            return [3 /*break*/, 4];
                                        case 4: return [2 /*return*/];
                                    }
                                });
                            }); });
                        })).subscribe();
                        return [3 /*break*/, 5];
                    case 1:
                        tagsList = this.selectedcatTags.map(function (tag) { return tag.id; });
                        categorie = {
                            nomar: this.AddCatForm.value.nomar,
                            nomfr: this.AddCatForm.value.nomfr,
                            pin: pinnom,
                            isShow: this.isShow ? 1 : 0,
                            tags: tagsList,
                            urlc: pinurl
                        };
                        console.log(categorie.nomar);
                        console.log(categorie.nomfr);
                        console.log(categorie.pin);
                        console.log(categorie.tags);
                        console.log(categorie.urlc);
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__["AddNewAdministrationService"].createNewCategorie(this.http, categorie)];
                    case 3:
                        result = (_a.sent());
                        //@ts-ignore
                        if (result.status) {
                            this.showAlert("success", "Categorie ajouté!");
                            document.getElementById("closeAdd").click();
                            this.resetPage();
                        }
                        else {
                            //@ts-ignore
                            this.showAlert("danger", "Categorie n'est pas ajouté");
                            document.getElementById("closeAdd").click();
                        }
                        this.isSubmitted = false;
                        return [3 /*break*/, 5];
                    case 4:
                        e_2 = _a.sent();
                        console.log("erooor " + e_2);
                        this.showAlert("danger", "Une ereur est survenue");
                        document.getElementById("closeAdd").click();
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    AddNewAdministrationComponent.prototype.addTags = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var flags, path, filePath, fileNameWithoutExtension, storageRef, uploadTask;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                flags = this.selectedTgsFlags.reduce(function (sum, flag) { return sum + _this.Flagsbin[flag]; }, 0);
                path = 'tags-path';
                filePath = path + "/" + this.file.name;
                fileNameWithoutExtension = this.file.name.split('.').slice(0, -1).join('.');
                storageRef = this.storage.ref(filePath);
                uploadTask = this.storage.upload(filePath, this.file);
                uploadTask.snapshotChanges().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_9__["finalize"])(function () {
                    storageRef.getDownloadURL().subscribe(function (downloadURL) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                        var tags, result, e_4;
                        return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    console.log('Image uploaded. Download URL:', downloadURL);
                                    tags = {
                                        icon: fileNameWithoutExtension,
                                        libell: this.AddTagsForm.value.nomfr,
                                        libellAr: this.AddTagsForm.value.nomar,
                                        urlt: downloadURL,
                                        flags: flags,
                                        inPutType: Number(this.AddTagsForm.value.selectedOption),
                                        comment: this.AddTagsForm.value.commentaire,
                                        maxchar: Number(this.AddTagsForm.value.maxchar)
                                    };
                                    _a.label = 1;
                                case 1:
                                    _a.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__["AddNewAdministrationService"].createNewTags(this.http, tags)];
                                case 2:
                                    result = (_a.sent());
                                    //@ts-ignore
                                    if (result.status) {
                                        this.showAlert("success", "Tags ajouté!");
                                        document.getElementById("closeAddTgs").click();
                                        this.resetPage();
                                    }
                                    else {
                                        //@ts-ignore
                                        this.showAlert("danger", "Tags n'est pas ajouté");
                                        document.getElementById("closeAddTgs").click();
                                    }
                                    this.isSubmitted = false;
                                    return [3 /*break*/, 4];
                                case 3:
                                    e_4 = _a.sent();
                                    console.log("erooor " + e_4);
                                    this.showAlert("danger", "Une ereur est survenue");
                                    document.getElementById("closeAddTgs").click();
                                    return [3 /*break*/, 4];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); });
                })).subscribe();
                return [2 /*return*/];
            });
        });
    };
    AddNewAdministrationComponent.prototype.showAlert = function (type, text) {
        this.type = type;
        this.alertText = text;
        if (document.getElementById("alert"))
            document.getElementById("alert").hidden = false;
    };
    AddNewAdministrationComponent.prototype.resetPage = function () {
        this.AddForm.reset();
        this.selectedTags = [];
        this.selectedFlags = [];
        this.isSubmitted = false;
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__["RoleService"].resetPage();
        this.isMaster = false;
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__["RoleService"].setMaster(this.isMaster);
    };
    AddNewAdministrationComponent.ctorParameters = function () { return [
        { type: _angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__["AngularFireAuth"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"] },
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"] },
        { type: _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__["AngularFireStorage"] }
    ]; };
    AddNewAdministrationComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-add-new-adminstration',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./add-new-adminstration.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./add-new-adminstration.component.scss */ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__["AngularFireAuth"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"],
            _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"],
            _angular_fire_storage__WEBPACK_IMPORTED_MODULE_8__["AngularFireStorage"]])
    ], AddNewAdministrationComponent);
    return AddNewAdministrationComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.module.ts":
/*!***************************************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.module.ts ***!
  \***************************************************************************************/
/*! exports provided: AddNewAdminstrationModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddNewAdminstrationModule", function() { return AddNewAdminstrationModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _add_new_adminstration_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./add-new-adminstration-routing.module */ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration-routing.module.ts");
/* harmony import */ var _add_new_adminstration_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./add-new-adminstration.component */ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.component.ts");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _roles_roles_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../roles/roles.module */ "./src/app/demo/dashboard/roles/roles.module.ts");











var AddNewAdminstrationModule = /** @class */ (function () {
    function AddNewAdminstrationModule() {
    }
    AddNewAdminstrationModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _add_new_adminstration_routing_module__WEBPACK_IMPORTED_MODULE_3__["AddNewAdminstrationRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_5__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__["NgbTabsetModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_8__["HttpClientModule"],
                angular_webstorage_service__WEBPACK_IMPORTED_MODULE_9__["StorageServiceModule"],
                _roles_roles_module__WEBPACK_IMPORTED_MODULE_10__["RolesModule"],
            ],
            declarations: [
                _add_new_adminstration_component__WEBPACK_IMPORTED_MODULE_4__["AddNewAdministrationComponent"],
            ],
            providers: [
                _angular_common_http__WEBPACK_IMPORTED_MODULE_8__["HttpClient"]
            ]
        })
    ], AddNewAdminstrationModule);
    return AddNewAdminstrationModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/dashboard-routing.module.ts":
/*!************************************************************!*\
  !*** ./src/app/demo/dashboard/dashboard-routing.module.ts ***!
  \************************************************************/
/*! exports provided: DashboardRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DashboardRoutingModule", function() { return DashboardRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _add_new_adminstrations_add_new_adminstration_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./add-new-adminstrations/add-new-adminstration.module */ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration.module.ts");




var routes = [
    {
        path: '',
        children: [
            {
                path: '',
                loadChildren: function () { return __webpack_require__.e(/*! import() | index-index-module */ "index-index-module").then(__webpack_require__.bind(null, /*! ./index/index.module */ "./src/app/demo/dashboard/index/index.module.ts")).then(function (module) { return module.IndexModule; }); }
            },
            {
                path: 'manager',
                loadChildren: function () { return Promise.all(/*! import() | dash-analytics-dash-analytics-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("dash-analytics-dash-analytics-module")]).then(__webpack_require__.bind(null, /*! ./dash-analytics/dash-analytics.module */ "./src/app/demo/dashboard/dash-analytics/dash-analytics.module.ts")).then(function (module) { return module.DashAnalyticsModule; }); }
            },
            {
                path: 'traceability',
                loadChildren: function () { return Promise.all(/*! import() | dashboard-traceability-dashboard-traceability-module */[__webpack_require__.e("common"), __webpack_require__.e("dashboard-traceability-dashboard-traceability-module")]).then(__webpack_require__.bind(null, /*! ./dashboard-traceability/dashboard-traceability.module */ "./src/app/demo/dashboard/dashboard-traceability/dashboard-traceability.module.ts")).then(function (module) { return module.DashboardTraceabilityModule; }); }
            },
            {
                path: 'add-new-admin',
                loadChildren: function () { return __webpack_require__.e(/*! import() | add-new-admin-add-new-admin-module */ "add-new-admin-add-new-admin-module").then(__webpack_require__.bind(null, /*! ./add-new-admin/add-new-admin.module */ "./src/app/demo/dashboard/add-new-admin/add-new-admin.module.ts")).then(function (module) { return module.AddNewAdminModule; }); }
            },
            {
                path: 'profile',
                loadChildren: function () { return __webpack_require__.e(/*! import() | admin-profile-admin-profile-module */ "admin-profile-admin-profile-module").then(__webpack_require__.bind(null, /*! ./admin-profile/admin-profile.module */ "./src/app/demo/dashboard/admin-profile/admin-profile.module.ts")).then(function (module) { return module.AdminProfileModule; }); }
            },
            {
                path: 'admins-list',
                loadChildren: function () { return Promise.all(/*! import() | admins-list-admins-list-module */[__webpack_require__.e("common"), __webpack_require__.e("admins-list-admins-list-module")]).then(__webpack_require__.bind(null, /*! ./admins-list/admins-list.module */ "./src/app/demo/dashboard/admins-list/admins-list.module.ts")).then(function (module) { return module.AdminsListModule; }); }
            },
            {
                path: 'consult-demandes',
                loadChildren: function () { return Promise.all(/*! import() | consulter-demandes-consulter-demandes-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~82a83a8a"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330"), __webpack_require__.e("consulter-demandes-consulter-demandes-module")]).then(__webpack_require__.bind(null, /*! ./consulter-demandes/consulter-demandes.module */ "./src/app/demo/dashboard/consulter-demandes/consulter-demandes.module.ts")).then(function (module) { return module.ConsulterDemandesModule; }); }
            },
            {
                path: 'consult-users',
                loadChildren: function () { return Promise.all(/*! import() | consulter-users-consulter-users-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~82a83a8a"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330"), __webpack_require__.e("default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~b0ca2ddf"), __webpack_require__.e("default~consulter-paiement-consulter-paiement-module~consulter-paiementEncrs-consulter-paiement-modu~3f8526d5"), __webpack_require__.e("common"), __webpack_require__.e("consulter-users-consulter-users-module")]).then(__webpack_require__.bind(null, /*! ./consulter-users/consulter-users.module */ "./src/app/demo/dashboard/consulter-users/consulter-users.module.ts")).then(function (module) { return module.ConsulterUsersModule; }); }
            },
            {
                path: 'consult-ticket',
                loadChildren: function () { return Promise.all(/*! import() | consulter-ticket-consulter-ticket-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~82a83a8a"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330"), __webpack_require__.e("default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~b0ca2ddf"), __webpack_require__.e("default~consulter-paiement-consulter-paiement-module~consulter-paiementEncrs-consulter-paiement-modu~3f8526d5"), __webpack_require__.e("common"), __webpack_require__.e("consulter-ticket-consulter-ticket-module")]).then(__webpack_require__.bind(null, /*! ./consulter-ticket/consulter-ticket.module */ "./src/app/demo/dashboard/consulter-ticket/consulter-ticket.module.ts")).then(function (module) { return module.ConsulterTicketModule; }); }
            },
            {
                path: 'consult-sms',
                loadChildren: function () { return Promise.all(/*! import() | consulter-sms-consulter-sms-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~82a83a8a"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330"), __webpack_require__.e("default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~b0ca2ddf"), __webpack_require__.e("default~consulter-paiement-consulter-paiement-module~consulter-paiementEncrs-consulter-paiement-modu~3f8526d5"), __webpack_require__.e("common"), __webpack_require__.e("consulter-sms-consulter-sms-module")]).then(__webpack_require__.bind(null, /*! ./consulter-sms/consulter-sms.module */ "./src/app/demo/dashboard/consulter-sms/consulter-sms.module.ts")).then(function (module) { return module.ConsulterSMSModule; }); }
            },
            {
                path: 'consult-paiement',
                loadChildren: function () { return Promise.all(/*! import() | consulter-paiement-consulter-paiement-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~82a83a8a"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330"), __webpack_require__.e("default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~b0ca2ddf"), __webpack_require__.e("default~consulter-paiement-consulter-paiement-module~consulter-paiementEncrs-consulter-paiement-modu~3f8526d5"), __webpack_require__.e("common"), __webpack_require__.e("consulter-paiement-consulter-paiement-module")]).then(__webpack_require__.bind(null, /*! ./consulter-paiement/consulter-paiement.module */ "./src/app/demo/dashboard/consulter-paiement/consulter-paiement.module.ts")).then(function (module) { return module.ConsulterPaiementService; }); }
            },
            {
                path: 'consult-paiementerr',
                loadChildren: function () { return Promise.all(/*! import() | consulter-paiementErr-consulter-paiement-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~82a83a8a"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330"), __webpack_require__.e("default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~b0ca2ddf"), __webpack_require__.e("default~consulter-paiement-consulter-paiement-module~consulter-paiementEncrs-consulter-paiement-modu~3f8526d5"), __webpack_require__.e("common"), __webpack_require__.e("consulter-paiementErr-consulter-paiement-module")]).then(__webpack_require__.bind(null, /*! ./consulter-paiementErr/consulter-paiement.module */ "./src/app/demo/dashboard/consulter-paiementErr/consulter-paiement.module.ts")).then(function (module) { return module.ConsulterPaiementErrService; }); }
            },
            {
                path: 'consult-paiementencrs',
                loadChildren: function () { return Promise.all(/*! import() | consulter-paiementEncrs-consulter-paiement-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~82a83a8a"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8295d330"), __webpack_require__.e("default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~b0ca2ddf"), __webpack_require__.e("default~consulter-paiement-consulter-paiement-module~consulter-paiementEncrs-consulter-paiement-modu~3f8526d5"), __webpack_require__.e("common"), __webpack_require__.e("consulter-paiementEncrs-consulter-paiement-module")]).then(__webpack_require__.bind(null, /*! ./consulter-paiementEncrs/consulter-paiement.module */ "./src/app/demo/dashboard/consulter-paiementEncrs/consulter-paiement.module.ts")).then(function (module) { return module.ConsulterPaiementEncrsService; }); }
            },
            {
                path: 'consult-claims',
                loadChildren: function () { return Promise.all(/*! import() | consulter-claims-consulter-claims-module */[__webpack_require__.e("default~consulter-claims-consulter-claims-module~consulter-paiement-consulter-paiement-module~consul~b0ca2ddf"), __webpack_require__.e("common"), __webpack_require__.e("consulter-claims-consulter-claims-module")]).then(__webpack_require__.bind(null, /*! ./consulter-claims/consulter-claims.module */ "./src/app/demo/dashboard/consulter-claims/consulter-claims.module.ts")).then(function (module) { return module.ConsulterClaimsModule; }); }
            },
            {
                path: 'consult-claimsArch',
                loadChildren: function () { return Promise.all(/*! import() | consulter-claimsArch-consulter-claims-arch-module */[__webpack_require__.e("common"), __webpack_require__.e("consulter-claimsArch-consulter-claims-arch-module")]).then(__webpack_require__.bind(null, /*! ./consulter-claimsArch/consulter-claims-arch.module */ "./src/app/demo/dashboard/consulter-claimsArch/consulter-claims-arch.module.ts")).then(function (module) { return module.ConsulterClaimsArchModule; }); }
            },
            {
                path: 'consult-agree',
                loadChildren: function () { return Promise.all(/*! import() | map-agree-mapAgree-module */[__webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~8540f448"), __webpack_require__.e("default~consulter-demandes-consulter-demandes-module~consulter-paiement-consulter-paiement-module~co~82a83a8a"), __webpack_require__.e("map-agree-mapAgree-module")]).then(__webpack_require__.bind(null, /*! ./map-agree/mapAgree.module */ "./src/app/demo/dashboard/map-agree/mapAgree.module.ts")).then(function (module) { return module.MapAgreeModule; }); }
            },
            {
                path: 'add-new-administration',
                loadChildren: function () { return Promise.resolve(/*! import() */).then(__webpack_require__.bind(null, /*! ./add-new-adminstrations/add-new-adminstration-routing.module */ "./src/app/demo/dashboard/add-new-adminstrations/add-new-adminstration-routing.module.ts")).then(function (module) { return _add_new_adminstrations_add_new_adminstration_module__WEBPACK_IMPORTED_MODULE_3__["AddNewAdminstrationModule"]; }); }
            }
        ]
    }
];
var DashboardRoutingModule = /** @class */ (function () {
    function DashboardRoutingModule() {
    }
    DashboardRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], DashboardRoutingModule);
    return DashboardRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/dashboard.module.ts":
/*!****************************************************!*\
  !*** ./src/app/demo/dashboard/dashboard.module.ts ***!
  \****************************************************/
/*! exports provided: DashboardModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DashboardModule", function() { return DashboardModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _dashboard_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./dashboard-routing.module */ "./src/app/demo/dashboard/dashboard-routing.module.ts");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");






var DashboardModule = /** @class */ (function () {
    function DashboardModule() {
    }
    DashboardModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _dashboard_routing_module__WEBPACK_IMPORTED_MODULE_3__["DashboardRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_4__["SharedModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTooltipModule"],
            ],
        })
    ], DashboardModule);
    return DashboardModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/roles/RoleService.ts":
/*!*****************************************************!*\
  !*** ./src/app/demo/dashboard/roles/RoleService.ts ***!
  \*****************************************************/
/*! exports provided: RoleService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RoleService", function() { return RoleService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");




var RoleService = /** @class */ (function () {
    function RoleService() {
    }
    RoleService.getAllRoles = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getAllRoles, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result.status ? result.roles : []];
                }
            });
        });
    };
    RoleService.setAdminRoles = function (adminRoles, affectedRoles) {
        this.fire.emit({ "setAdminRoles": true, adminRoles: adminRoles, affectedRoles: affectedRoles });
    };
    RoleService.get = function () {
        return this.fire;
    };
    RoleService.resetPage = function () {
        this.fire.emit({ "resetPage": true });
    };
    RoleService.initializeRole = function (admin) {
        this.fire.emit({ "initRoles": true, admin: admin });
    };
    RoleService.setMaster = function (isMaster) {
        this.fire.emit({ 'master': true, isMaster: isMaster });
    };
    RoleService.fire = new _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"]();
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Output"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"])
    ], RoleService, "fire", void 0);
    RoleService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Injectable"])()
    ], RoleService);
    return RoleService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/roles/roles.component.scss":
/*!***********************************************************!*\
  !*** ./src/app/demo/dashboard/roles/roles.component.scss ***!
  \***********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL3JvbGVzL3JvbGVzLmNvbXBvbmVudC5zY3NzIn0= */");

/***/ }),

/***/ "./src/app/demo/dashboard/roles/roles.component.ts":
/*!*********************************************************!*\
  !*** ./src/app/demo/dashboard/roles/roles.component.ts ***!
  \*********************************************************/
/*! exports provided: AffectedRoles, RolesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AffectedRoles", function() { return AffectedRoles; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RolesComponent", function() { return RolesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _RoleService__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./RoleService */ "./src/app/demo/dashboard/roles/RoleService.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");




var AffectedRoles = /** @class */ (function () {
    function AffectedRoles() {
    }
    return AffectedRoles;
}());

var RolesComponent = /** @class */ (function () {
    function RolesComponent(http) {
        this.http = http;
        this.isLoaded = false;
        this.rolesGroupKeys = [];
        this.rolesGroupIds = [];
        this.rolesGroupe = [[], [], []];
        this.roleGroupChecked = [[], [], []];
        this.adminRoles = [];
        this.isMaster = false;
        this.affectedRoles = [];
    }
    RolesComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var _a;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = this;
                        return [4 /*yield*/, _RoleService__WEBPACK_IMPORTED_MODULE_2__["RoleService"].getAllRoles(this.http)];
                    case 1:
                        _a.snapshotRoles = _b.sent();
                        _RoleService__WEBPACK_IMPORTED_MODULE_2__["RoleService"].get().subscribe(function (item) {
                            if (item.resetPage) {
                                _this.resetPage();
                            }
                            else if (item.initRoles) {
                                var admin = item.admin;
                                if (!_this.isLoaded) {
                                    while (!_this.isLoaded)
                                        ;
                                }
                                _this.initRoles(admin);
                            }
                            else if (item.master) {
                                _this.isMaster = item.isMaster;
                                _this.roleGroupChecked[0] = [];
                            }
                            else {
                            }
                        });
                        this.initRoles();
                        return [2 /*return*/];
                }
            });
        });
    };
    RolesComponent.prototype.ngAfterViewInit = function () {
    };
    RolesComponent.prototype.initRoles = function (admin) {
        this.adminRoles = [];
        this.roleGroupChecked = [[], [], []];
        this.rolesGroupe = [[], [], []];
        var allgroupedRoles = this.snapshotRoles;
        var groupedRoles = Object.values(allgroupedRoles);
        for (var i = 0; i < groupedRoles.length; i++) {
            var groupe = groupedRoles[i];
            var des = groupe.description;
            var id = groupe.id;
            if (this.rolesGroupKeys.length < groupedRoles.length && this.rolesGroupIds.length < groupedRoles.length) {
                this.rolesGroupIds.push(id);
                this.rolesGroupKeys.push(des);
                delete groupe.description;
                delete groupe.id;
            }
            var roles = Object.values(groupe);
            for (var j = 0; j < roles.length; j++) {
                this.rolesGroupe[i][j] = Object.values(roles[j]);
                if (admin && admin.rolesGroupe) {
                    this.roleGroupChecked[i][j] = (admin.rolesGroupe.indexOf(this.rolesGroupe[i][j][1]) >= 0);
                    if (this.roleGroupChecked[i][j]) {
                        this.adminRoles.push(this.rolesGroupe[i][j][1]);
                    }
                }
                else {
                    this.roleGroupChecked[i][j] = false;
                }
            }
        }
        this.affectedRoles = [];
        this.isLoaded = true;
    };
    RolesComponent.prototype.roleCheck = function (roleGroupIndex, rolesIndex) {
        return this.roleGroupChecked[roleGroupIndex][rolesIndex];
    };
    RolesComponent.prototype.roleClick = function (roleGroupIndex, rolesIndex) {
        var affectedRole = new AffectedRoles();
        this.roleGroupChecked[roleGroupIndex][rolesIndex] = !this.roleGroupChecked[roleGroupIndex][rolesIndex];
        if (this.roleGroupChecked[roleGroupIndex][rolesIndex]) {
            this.adminRoles.push(this.rolesGroupe[roleGroupIndex][rolesIndex][1]);
            affectedRole.status = "Ajouté";
        }
        else {
            var index = this.adminRoles.indexOf(this.rolesGroupe[roleGroupIndex][rolesIndex][1]);
            this.adminRoles.splice(index, 1);
            affectedRole.status = "Supprimer";
        }
        affectedRole.role = this.rolesGroupe[roleGroupIndex][rolesIndex][0];
        var result = this.roleAlreadyAffected(affectedRole, this.affectedRoles);
        if (!result.exist) {
            this.affectedRoles[this.affectedRoles.length] = affectedRole;
        }
        else {
            this.affectedRoles.splice(result.index, 1);
        }
        _RoleService__WEBPACK_IMPORTED_MODULE_2__["RoleService"].setAdminRoles(this.adminRoles, this.affectedRoles);
    };
    RolesComponent.prototype.roleAlreadyAffected = function (affectedRole, affectedRoles) {
        var exist = false;
        var index = -1;
        for (var i = 0; i < affectedRoles.length; i++) {
            if (affectedRole.role === affectedRoles[i].role) {
                exist = true;
                index = i;
            }
        }
        return { exist: exist, index: index };
    };
    RolesComponent.prototype.resetPage = function () {
        this.roleGroupChecked = [[], [], [], []];
        this.adminRoles = [];
    };
    RolesComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClient"] }
    ]; };
    RolesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-roles',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./roles.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/roles/roles.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./roles.component.scss */ "./src/app/demo/dashboard/roles/roles.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_3__["HttpClient"]])
    ], RolesComponent);
    return RolesComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/roles/roles.module.ts":
/*!******************************************************!*\
  !*** ./src/app/demo/dashboard/roles/roles.module.ts ***!
  \******************************************************/
/*! exports provided: RolesModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RolesModule", function() { return RolesModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _roles_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./roles.component */ "./src/app/demo/dashboard/roles/roles.component.ts");
/* harmony import */ var src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");








var RolesModule = /** @class */ (function () {
    function RolesModule() {
    }
    RolesModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            declarations: [_roles_component__WEBPACK_IMPORTED_MODULE_3__["RolesComponent"]],
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_4__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_5__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_6__["NgbTabsetModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_7__["HttpClientModule"],
            ],
            exports: [
                _roles_component__WEBPACK_IMPORTED_MODULE_3__["RolesComponent"]
            ]
        })
    ], RolesModule);
    return RolesModule;
}());



/***/ })

}]);
//# sourceMappingURL=demo-dashboard-dashboard-module.js.map