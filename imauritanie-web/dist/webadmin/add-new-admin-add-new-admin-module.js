(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["add-new-admin-add-new-admin-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/add-new-admin/add-new-admin.component.html":
/*!*****************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/add-new-admin/add-new-admin.component.html ***!
  \*****************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"!adminGotTheRole\" class=\"col-sm-12\">\n    <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\">\n        <h3>Vous ne posséde pas la permission d'ajouter un administrateur!<br>\n            Veuillez contacter votre administrateur pour cette permission</h3>\n    </app-alert>\n</div>\n<app-alert type=\"{{type}}\" dismiss=\"true\" class=\"alert\" id=\"alert\" hidden>{{alertText}}</app-alert>\n<div *ngIf=\"adminGotTheRole\" class=\"row\">\n    <div class=\"col-sm-12\">\n        <app-card [options]=\"false\" cardTitle=\"Informations de l'administrateur\">\n            <form autocomplete=\"off\" [formGroup]=\"AddForm\">\n                <div class=\"custom-control custom-switch mb-3\">\n                    <input type=\"checkbox\" class=\"custom-control-input\" id=\"isMaster\" [disabled]=\"isSubmitted\"\n                        [checked]=\"isMaster\" (change)=\"master()\">\n                    <label class=\"custom-control-label\" for=\"isMaster\">\n                        Administrateur supérieur</label>\n                </div>\n                <div class=\"row\">\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputEmail1\">Adresse Email</label>\n                            <input type=\"email\" class=\"form-control\" formControlName=\"email\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label style=\"font: bold;\">Prénom</label>\n                            <input type=\"text\" class=\"form-control\" formControlName=\"prenom\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3\">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNom1\">Nom</label>\n                            <input type=\"text\" class=\"form-control\" formControlName=\"nom\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3 \">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Numéro Téléphone</label>\n                            <input type=\"tel\" class=\"form-control\" formControlName=\"phoneNumber\" required\n                                [readonly]=\"isSubmitted\">\n                        </div>\n                    </div>\n                    <div class=\"col-md-3\">\n                        <div class=\"form-group\">\n                            <label for=\"exampleInputNumTel1\">Administration</label>\n                            <select class=\"form-control\" formControlName=\"selectedOption\" required [disabled]=\"isSubmitted\">\n                                <option *ngFor=\"let option of options\" [value]=\"option.value\">{{ option.label }}</option>\n                            </select>\n                        </div>\n                    </div>\n                    \n                </div>\n\n            </form>\n\n        </app-card>\n    </div>\n\n    <div class=\"col-sm-12\" style=\"margin-bottom: 20px;\">\n        <div *ngIf=\"adminCanSeeRoles\">\n            <app-roles></app-roles>\n        </div>\n\n        <div style=\"float: right;\">\n           \n            <button class=\"btn btn-secondary\" style=\"margin-right: 5px;\" [disabled]=\"isSubmitted\" (click)=\"resetPage()\">Réinitialiser la page</button>\n            <button class=\"btn btn-primary\" (click)=\"addAdmin()\" type=\"button\"\n                [disabled]=\"isSubmitted\">Ajouter Administrateur</button>\n            \n        </div>\n    </div>\n\n    <!-- <div class=\"col-sm-12\" *ngIf=\"!adminCanSeeRoles\">\n        <app-alert type=\"info\" dismiss=\"true\">\n            <h3>Vous ne posséde pas la permission d'affecter les rôles au administrateur!<br>\n                Vous pouvez que ajouter des administrateurs sans leurs rôles<br>\n                Veuillez contacter votre administrateur pour cette permission<br>\n\n            </h3>\n        </app-alert>\n    </div> -->\n</div>");

/***/ }),

/***/ "./src/app/demo/dashboard/add-new-admin/Add-New-Admin-Service.ts":
/*!***********************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-admin/Add-New-Admin-Service.ts ***!
  \***********************************************************************/
/*! exports provided: AddNewAdminService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddNewAdminService", function() { return AddNewAdminService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");



var AddNewAdminService = /** @class */ (function () {
    function AddNewAdminService() {
    }
    AddNewAdminService.createNewAdmin = function (http, admin, isAuth) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].createNewAdmin, {
                                "admin": admin,
                                "isAuth": isAuth,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AddNewAdminService.getAllAdministration = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_2__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_1__["URLS"].getAlladminstartion, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return AddNewAdminService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/add-new-admin/add-new-admin-routing.module.ts":
/*!******************************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-admin/add-new-admin-routing.module.ts ***!
  \******************************************************************************/
/*! exports provided: AddNewAdminRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddNewAdminRoutingModule", function() { return AddNewAdminRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _add_new_admin_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./add-new-admin.component */ "./src/app/demo/dashboard/add-new-admin/add-new-admin.component.ts");




var routes = [
    {
        path: '',
        component: _add_new_admin_component__WEBPACK_IMPORTED_MODULE_3__["AddNewAdminComponent"]
    }
];
var AddNewAdminRoutingModule = /** @class */ (function () {
    function AddNewAdminRoutingModule() {
    }
    AddNewAdminRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], AddNewAdminRoutingModule);
    return AddNewAdminRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/add-new-admin/add-new-admin.component.scss":
/*!***************************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-admin/add-new-admin.component.scss ***!
  \***************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2FkZC1uZXctYWRtaW4vYWRkLW5ldy1hZG1pbi5jb21wb25lbnQuc2NzcyJ9 */");

/***/ }),

/***/ "./src/app/demo/dashboard/add-new-admin/add-new-admin.component.ts":
/*!*************************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-admin/add-new-admin.component.ts ***!
  \*************************************************************************/
/*! exports provided: AddNewAdminComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddNewAdminComponent", function() { return AddNewAdminComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/fire/auth */ "./node_modules/@angular/fire/auth/index.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Add-New-Admin-Service */ "./src/app/demo/dashboard/add-new-admin/Add-New-Admin-Service.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../roles/RoleService */ "./src/app/demo/dashboard/roles/RoleService.ts");








var AddNewAdminComponent = /** @class */ (function () {
    function AddNewAdminComponent(AUTH, formBuilder, http) {
        this.AUTH = AUTH;
        this.formBuilder = formBuilder;
        this.http = http;
        this.type = "";
        this.alertText = "";
        this.adminRoles = [];
        this.isMaster = false;
        this.isSubmitted = false;
        this.adminGotTheRole = false;
        this.adminCanSeeRoles = false;
        this.administrations = [];
        this.options = [];
        // Add more options as needed
        this.selectedOption = ''; // This variable will hold the selected option value
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["RolesId"].add_admin) !== -1) {
            this.adminGotTheRole = true;
            if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_4__["RolesId"].Affect_Role_To_Admin) !== -1) {
                this.adminCanSeeRoles = true;
            }
        }
    }
    AddNewAdminComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.AddForm = this.formBuilder.group({
            email: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__["Validators"].required],
            nom: [''],
            prenom: [''],
            phoneNumber: [''],
            selectedOption: ['']
        });
        this.initilaseAdministartion();
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__["RoleService"].get().subscribe(function (item) {
            if (item.adminRoles) {
                _this.adminRoles = item.adminRoles;
            }
        });
    };
    AddNewAdminComponent.prototype.ngAfterViewInit = function () {
    };
    AddNewAdminComponent.prototype.master = function () {
        this.isMaster = !this.isMaster;
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__["RoleService"].setMaster(this.isMaster);
    };
    AddNewAdminComponent.prototype.initilaseAdministartion = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__["AddNewAdminService"].getAllAdministration(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.administrations = (result.administration ? Object.values(result.administration) : []);
                        this.options = this.administrations.map(function (admin) { return ({
                            value: admin.id,
                            label: admin.nomfr,
                        }); });
                        return [2 /*return*/];
                }
            });
        });
    };
    AddNewAdminComponent.prototype.addAdmin = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var email, regex, adminstration, email_1, admin, result, e_1;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 9, , 10]);
                        if (!(this.AddForm.value.email !== "")) return [3 /*break*/, 7];
                        email = this.AddForm.value.email;
                        regex = "^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$";
                        if (!email.match(regex)) return [3 /*break*/, 5];
                        adminstration = [];
                        if (!this.adminRoles.includes('moderator')) {
                            adminstration.push(this.AddForm.value.selectedOption);
                        }
                        else {
                            adminstration.push("all");
                        }
                        this.isSubmitted = true;
                        this.showAlert("info", "Ajout de l'administrateur . . .");
                        email_1 = this.AddForm.value.email;
                        admin = {
                            nom: this.AddForm.value.nom,
                            prenom: this.AddForm.value.prenom,
                            phoneNumber: this.AddForm.value.phoneNumber,
                            isMaster: this.isMaster,
                            rolesGroupe: this.adminRoles,
                            email: email_1,
                            administration: adminstration
                        };
                        console.log("email : " + email_1);
                        console.log("prenom : " + this.AddForm.value.prenom);
                        console.log("phoneNumber : " + this.AddForm.value.phoneNumber);
                        console.log("nom : " + this.AddForm.value.nom);
                        return [4 /*yield*/, _Add_New_Admin_Service__WEBPACK_IMPORTED_MODULE_5__["AddNewAdminService"].createNewAdmin(this.http, admin, false)];
                    case 1:
                        result = _a.sent();
                        if (!result.status) return [3 /*break*/, 3];
                        // let justification: Justification = new Justification();
                        // justification.type = "Trace";
                        // justification.description = "Ajout d'un nouvel administrateur";
                        // justification.interface = "Ajouter un nouvel Admin"
                        // justification.ipAdresse = await Service.getIPAddress(this.http);
                        // justification.object.emailUser = email;
                        // await Service.sendJustification(this.http, justification);
                        return [4 /*yield*/, this.AUTH.auth.sendPasswordResetEmail(email_1)];
                    case 2:
                        // let justification: Justification = new Justification();
                        // justification.type = "Trace";
                        // justification.description = "Ajout d'un nouvel administrateur";
                        // justification.interface = "Ajouter un nouvel Admin"
                        // justification.ipAdresse = await Service.getIPAddress(this.http);
                        // justification.object.emailUser = email;
                        // await Service.sendJustification(this.http, justification);
                        _a.sent();
                        this.showAlert("success", "Administrateur ajouté!");
                        this.resetPage();
                        return [3 /*break*/, 4];
                    case 3:
                        //@ts-ignore
                        this.showAlert("danger", "Administrateur n'est pas ajouté");
                        _a.label = 4;
                    case 4:
                        this.isSubmitted = false;
                        return [3 /*break*/, 6];
                    case 5:
                        this.showAlert("danger", "Le format de l'email est incorrect");
                        _a.label = 6;
                    case 6: return [3 /*break*/, 8];
                    case 7:
                        this.showAlert("danger", "Certains champs sont vides");
                        _a.label = 8;
                    case 8: return [3 /*break*/, 10];
                    case 9:
                        e_1 = _a.sent();
                        console.log("erooor " + e_1);
                        return [3 /*break*/, 10];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    AddNewAdminComponent.prototype.showAlert = function (type, text) {
        this.type = type;
        this.alertText = text;
        if (document.getElementById("alert"))
            document.getElementById("alert").hidden = false;
    };
    AddNewAdminComponent.prototype.resetPage = function () {
        this.AddForm.reset();
        this.isSubmitted = false;
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__["RoleService"].resetPage();
        this.isMaster = false;
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_7__["RoleService"].setMaster(this.isMaster);
    };
    AddNewAdminComponent.ctorParameters = function () { return [
        { type: _angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__["AngularFireAuth"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"] },
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"] }
    ]; };
    AddNewAdminComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-add-new-admin',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./add-new-admin.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/add-new-admin/add-new-admin.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./add-new-admin.component.scss */ "./src/app/demo/dashboard/add-new-admin/add-new-admin.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_fire_auth__WEBPACK_IMPORTED_MODULE_2__["AngularFireAuth"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"],
            _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"]])
    ], AddNewAdminComponent);
    return AddNewAdminComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/add-new-admin/add-new-admin.module.ts":
/*!**********************************************************************!*\
  !*** ./src/app/demo/dashboard/add-new-admin/add-new-admin.module.ts ***!
  \**********************************************************************/
/*! exports provided: AddNewAdminModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddNewAdminModule", function() { return AddNewAdminModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _add_new_admin_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./add-new-admin-routing.module */ "./src/app/demo/dashboard/add-new-admin/add-new-admin-routing.module.ts");
/* harmony import */ var _add_new_admin_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./add-new-admin.component */ "./src/app/demo/dashboard/add-new-admin/add-new-admin.component.ts");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var angular_webstorage_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! angular-webstorage-service */ "./node_modules/angular-webstorage-service/bundles/angular-webstorage-service.es5.js");
/* harmony import */ var _roles_roles_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../roles/roles.module */ "./src/app/demo/dashboard/roles/roles.module.ts");











var AddNewAdminModule = /** @class */ (function () {
    function AddNewAdminModule() {
    }
    AddNewAdminModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _add_new_admin_routing_module__WEBPACK_IMPORTED_MODULE_3__["AddNewAdminRoutingModule"],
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
                _add_new_admin_component__WEBPACK_IMPORTED_MODULE_4__["AddNewAdminComponent"],
            ],
            providers: [
                _angular_common_http__WEBPACK_IMPORTED_MODULE_8__["HttpClient"]
            ]
        })
    ], AddNewAdminModule);
    return AddNewAdminModule;
}());



/***/ })

}]);
//# sourceMappingURL=add-new-admin-add-new-admin-module.js.map