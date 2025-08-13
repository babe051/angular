(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["admins-list-admins-list-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/admins-list/admins-list.component.html":
/*!*************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/admins-list/admins-list.component.html ***!
  \*************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<app-alert type=\"{{type}}\" dismiss=\"true\" class=\"alert\" id=\"alert\" hidden>{{alertText}}</app-alert>\n<div *ngIf=\"!adminGotTheRole\" class=\"col-sm-12\">\n  <app-alert type=\"danger\" dismiss=\"false\" class=\"alert\">\n    <h3>Vous ne posséde pas la permission de consulter les administrateurs!<br>\n      Veuillez contacter votre administrateur pour cette permission</h3>\n  </app-alert>\n</div>\n<div *ngIf=\"adminGotTheRole\" class=\"row\">\n\n  <div class=\"col-sm-12 m-b-15\">\n    <div id=\"main-search\" class=\"main-search open\">\n        <!-- <div class=\"input-group\">\n            <input type=\"text\" id=\"m-search\" class=\"form-control\" #searchInput placeholder=\"Chercher une réclamation par le numéro de téléphone de l'utilisateur\" autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n            document.getElementById('click-search').click()\"> -->\n\n<div class=\"input-group\">\n<input \ntype=\"text\" \nid=\"searchInput\" \nclass=\"form-control\" \n[formControl]=\"searchInput\" \nplaceholder=\"Chercher un admin par son nom\" \nautocomplete=\"true\"\n>\n\n\n            <!-- (keyup)=\"verifyingSearch($event)\"  -->\n            <!-- <input type=\"date\" id=\"createdDate\" #searchInputdate required=\"required\"> -->\n            <!-- <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\" (click)=\"GetClaimsBynum(searchInput.value)\" >\n            </span>\n            <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\" [hidden]=\"isSearching\" (click)=\"endSearch()\">\n                <span aria-hidden=\"true\">×</span>\n            </span> -->\n        </div>\n    </div>\n    <div *ngIf=\"nexitticket\">\n        <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n            <h6>Aucune résultat trouvée</h6>\n        </app-alert>\n    </div>\n    \n</div>\n    <!-- <div id=\"main-search\" class=\"main-search open\">\n      <div class=\"input-group\">\n        <input type=\"text\" id=\"m-search\" class=\"form-control\" placeholder=\"Chercher\" [style.width]=\"'130px'\" #search>\n        <span class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\"\n          (click)=\"search(search.value)\">\n        </span>\n      </div>\n    </div> -->\n \n  \n  <div class=\"col-md-4\" style=\"margin-left: -15px;\">\n    <app-card [options]=\"false\" cardTitle=\"Liste des Administrateurs\">\n\n      <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\"\n        [style.min-height]=\"(window.innerHeight-350)+'px'\">\n        <div class=\"text-center\" *ngIf=\"isLoading\">\n          <div class=\"spinner-border\" role=\"status\">\n            <span class=\"sr-only\">Loading...</span>\n          </div>\n        </div>\n        <div class=\"col-md-12\">\n          <ng-container>\n            <ng-container *ngFor=\"let admin of filteredadmins;let adminIndex=index;\">\n              <app-alert style=\"cursor: pointer;\" [type]=\"adminsColor[adminIndex]\" (mouseenter)=\"hoverOn(adminIndex)\"\n                (mouseleave)=\"hoverOff(adminIndex)\" (click)=\"adminClicked(admin)\">\n                <div class=\"row\" style=\"margin-left: -20px;margin-right: -10px;\">\n                  <i *ngIf=\"!admin.nom && !admin.prenom\" class=\"col-md-12 text-left\">{{admin.userName}} </i>\n                  <i *ngIf=\"admin.nom && admin.prenom\" class=\"col-md-12 text-left\">{{admin.nom}} {{admin.prenom}}</i>\n                </div>\n              </app-alert>\n            </ng-container>\n          </ng-container>\n        </div>\n      </perfect-scrollbar>\n    </app-card>\n  </div>\n  <div class=\"col-md-8\">\n    <app-card [options]=\"false\" cardTitle=\"Details de l'Administrateur\">\n      <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\"\n        [style.min-height]=\"(window.innerHeight-350)+'px'\">\n        <div class=\"table-responsive\" *ngIf=\"clickedAdmin.email\">\n          <table class=\"table\">\n            <thead>\n            </thead>\n            <tbody>\n              <tr>\n                <th>Statut</th>\n                <th>{{clickedAdmin.accountStatut === 1 ?'Débloqué' : 'Bloqué'}}</th>\n                <th style=\"text-align: center;\" *ngIf=\"adminCanBlockUnblock\">\n                  <div *ngIf=\"clickedAdmin.accountStatut === 1\"> \n                    <img src=\"assets/images/block.png\"  (click)=\"blockOrUnblockAdmin($event)\">\n                  </div>\n                  <div *ngIf=\"clickedAdmin.accountStatut != 1\"> \n                    <img src=\"assets/images/unblock.png\" (click)=\"blockOrUnblockAdmin($event)\">\n                  </div>\n\n                </th>\n              </tr>\n              <tr>\n                <th>Administrateur supérieur</th>\n                <th>{{clickedAdmin.isMaster ?'Oui' : 'Non'}}</th>\n                <th style=\"text-align: center;\" *ngIf=\"adminCanMakeOtherMaster\">\n                  <img src=\"assets/images/loading.gif\" #img hidden style=\"cursor: auto;\">\n                  <div class=\"custom-control custom-switch\" #checkbox>\n                    <input type=\"checkbox\" class=\"custom-control-input\" id=\"isMaster\" [disabled]=\"isSubmitted\"\n                      [checked]=\"clickedAdmin.isMaster\" (change)=\"master(checkbox,img)\">\n                    <label class=\"custom-control-label\" for=\"isMaster\">\n                    </label>\n                  </div>\n\n                </th>\n              </tr>\n              <tr>\n                <th>Prénom</th>\n                <th>{{clickedAdmin.prenom}}</th>\n                <th>\n                  <!-- <img src=\"assets/images/showInfo.png\" #justifyingImage -->\n                </th>\n              </tr>\n              <tr>\n                <th>Nom</th>\n                <th>{{clickedAdmin.nom}}</th>\n                <th style=\"text-align: right;\">\n                  <!-- <img src=\"assets/images/showInfo.png\" #justifyingImage> -->\n                </th>\n              </tr>\n              <tr>\n                <th>Numéro de Téléphone</th>\n                <th>{{clickedAdmin.phoneNumber}}</th>\n                <!-- <th style=\"text-align: center;\">\n                  <img src=\"assets/images/showInfo.png\" #justifyingImage1\n                    (click)=\"justifying('phoneNumber',justificationModal,justification,justifyingImage1)\">\n                </th> -->\n              </tr>\n              <tr>\n                <th>Adresse Email</th>\n                <th>{{clickedAdmin.email}}</th>\n                <!-- <th style=\"text-align: center;\">\n                  <img src=\"assets/images/showInfo.png\" #justifyingImage2\n                    (click)=\"justifying('email',justificationModal,justification,justifyingImage2)\">\n                </th> -->\n              </tr>\n\n              <tr>\n                <th>Rôle</th>\n                <th>{{clickedAdmin.rolesGroupe ? clickedAdmin.rolesGroupe.length : 0}}</th>\n                <th style=\"text-align: center;\">\n                  <img *ngIf=\"adminCanChangeRoles\" src=\"assets/images/edit.png\"\n                    (click)=\"editRolesPop.show();editRoles()\">\n                </th>\n              </tr>\n              <tr>\n                <th>Date de la création</th>\n                <th>{{timestampToDate(clickedAdmin.created)}}</th>\n                <th style=\"text-align: right;\">\n                </th>\n              </tr>\n              <tr *ngIf=\"clickedAdmin.updated\">\n                <th>Dernière mise à jour</th>\n                <th>{{timestampToDate(clickedAdmin.updated)}}</th>\n                <th style=\"text-align: right;\">\n                </th>\n              </tr>\n              <!-- <tr *ngIf=\"clickedAdmin.administration\">\n                <th>Administrations</th>\n                <th>{{clickedAdmin.administration}}</th>\n                <th style=\"text-align: right;\">\n                </th>\n              </tr> -->\n            </tbody>\n          </table>\n        </div>\n      </perfect-scrollbar>\n    </app-card>\n  </div>\n</div>\n\n\n\n<app-ui-modal #editRolesPop [dialogClass]=\"'modal-xl'\" [containerClick]=\"false\">\n  <div class=\"app-modal-body\">\n    <div class=\"container\" *ngIf=\"adminGotTheRole\">\n      <app-roles></app-roles>\n    </div>\n  </div>\n  <div class=\"app-modal-footer\">\n    <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" (click)=\"editRolesPop.hide()\">Fermer</button>\n    <button type=\"button\" class=\"btn btn-primary\" id=\"saveChangeBtn\"\n      (click)=\"saveChanges(editRolesPop)\">Sauvegarder</button>\n  </div>\n</app-ui-modal>\n\n<app-ui-modal #justificationModal [containerClick]=\"false\">\n  <div class=\"app-modal-header\">\n    <h5 class=\"modal-title\">Justification pour voir la donnée cachée </h5>\n    <button type=\"button\" class=\"close basic-close\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" aria-label=\"Close\"\n      (click)=\"justificationModal.hide()\"><span aria-hidden=\"true\">&times;</span></button>\n  </div>\n  <div class=\"app-modal-body\">\n    <div class=\"col-md-12\">\n      <input type=\"text\" class=\"form-control\" #justification placeholder=\"Justification\">\n    </div>\n  </div>\n  <div class=\"app-modal-footer\">\n    <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\"\n      (click)=\"justificationModal.hide();justification.value=''\">Fermer</button>\n    <button type=\"button\" class=\"btn btn-primary\" (click)=\"justify(justificationModal,justification)\">Justifier</button>\n  </div>\n</app-ui-modal>");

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

/***/ "./src/app/demo/dashboard/admins-list/admins-list-routing.module.ts":
/*!**************************************************************************!*\
  !*** ./src/app/demo/dashboard/admins-list/admins-list-routing.module.ts ***!
  \**************************************************************************/
/*! exports provided: AdminsListRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdminsListRoutingModule", function() { return AdminsListRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _admins_list_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./admins-list.component */ "./src/app/demo/dashboard/admins-list/admins-list.component.ts");




var routes = [
    {
        path: '',
        component: _admins_list_component__WEBPACK_IMPORTED_MODULE_3__["AdminListComponent"]
    }
];
var AdminsListRoutingModule = /** @class */ (function () {
    function AdminsListRoutingModule() {
    }
    AdminsListRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], AdminsListRoutingModule);
    return AdminsListRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/admins-list/admins-list.component.scss":
/*!***********************************************************************!*\
  !*** ./src/app/demo/dashboard/admins-list/admins-list.component.scss ***!
  \***********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("img {\n  width: 25px;\n  cursor: pointer;\n}\n\ni {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\n.row {\n  margin: 0px;\n}\n\nth {\n  width: 50%;\n  border: 0;\n  padding: 0.5rem;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvYWRtaW5zLWxpc3QvYWRtaW5zLWxpc3QuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2FkbWlucy1saXN0L2FkbWlucy1saXN0LmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksV0FBQTtFQUNBLGVBQUE7QUNDSjs7QURDQTtFQUNJLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGlCQUFBO0FDRUo7O0FEQ0k7RUFDSSxZQUFBO0FDRVI7O0FERUE7RUFDSSxXQUFBO0FDQ0o7O0FERUE7RUFDSSxVQUFBO0VBQ0EsU0FBQTtFQUNBLGVBQUE7QUNDSiIsImZpbGUiOiJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2FkbWlucy1saXN0L2FkbWlucy1saXN0LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiaW1nIHtcbiAgICB3aWR0aDoyNXB4OyBcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gfVxuaXtcbiAgICBjb2xvcjpibGFjaztcbiAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG4uYXBwLWFsZXJ0e1xuICAgICYuYWxlcnR7XG4gICAgICAgIGNvbG9yOmJsYWNrO1xuICAgIH1cbn1cblxuLnJvd3tcbiAgICBtYXJnaW46IDBweDtcbn1cblxudGh7XG4gICAgd2lkdGg6IDUwJTtcbiAgICBib3JkZXI6IDA7XG4gICAgcGFkZGluZzogMC41cmVtO1xufSIsImltZyB7XG4gIHdpZHRoOiAyNXB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbmkge1xuICBjb2xvcjogYmxhY2s7XG4gIGZvbnQtc3R5bGU6IG5vcm1hbDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5hcHAtYWxlcnQuYWxlcnQge1xuICBjb2xvcjogYmxhY2s7XG59XG5cbi5yb3cge1xuICBtYXJnaW46IDBweDtcbn1cblxudGgge1xuICB3aWR0aDogNTAlO1xuICBib3JkZXI6IDA7XG4gIHBhZGRpbmc6IDAuNXJlbTtcbn0iXX0= */");

/***/ }),

/***/ "./src/app/demo/dashboard/admins-list/admins-list.component.ts":
/*!*********************************************************************!*\
  !*** ./src/app/demo/dashboard/admins-list/admins-list.component.ts ***!
  \*********************************************************************/
/*! exports provided: AdminListComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdminListComponent", function() { return AdminListComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var src_Models_Administrateur__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Models/Administrateur */ "./src/Models/Administrateur.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _roles_RoleService__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../roles/RoleService */ "./src/app/demo/dashboard/roles/RoleService.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _admin_profile_Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../admin-profile/Admin-Profile-Service */ "./src/app/demo/dashboard/admin-profile/Admin-Profile-Service.ts");
/* harmony import */ var _AdminListService__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./AdminListService */ "./src/app/demo/dashboard/admins-list/AdminListService.ts");
/* harmony import */ var src_Models_Justification__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/Models/Justification */ "./src/Models/Justification.ts");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");













var AdminListComponent = /** @class */ (function () {
    function AdminListComponent(http, titleService) {
        this.http = http;
        this.titleService = titleService;
        this.admins = [];
        this.filteredadmins = [];
        this.isLoading = true;
        this.adminRoles = [];
        this.type = "";
        this.alertText = "";
        this.adminIndex = -1;
        this.clickedAdmin = new src_Models_Administrateur__WEBPACK_IMPORTED_MODULE_2__["Administrateur"]();
        this.window = window;
        this.adminsColor = [];
        this.adminManagementRoles = [
            src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].add_admin,
            src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].admin_Consultation,
            src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].Affect_Role_To_Admin,
            src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].block_unblock_admin,
            src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].Edit_Admin_Roles,
            src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].Make_Admin_Master,
        ];
        this.adminGotTheRole = false;
        this.adminCanChangeRoles = false;
        this.adminCanBlockUnblock = false;
        this.adminCanMakeOtherMaster = false;
        this.searchInput = new _angular_forms__WEBPACK_IMPORTED_MODULE_11__["FormControl"]('');
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].admin_Consultation) !== -1) {
            this.adminGotTheRole = true;
            this.verifyRoles();
        }
    }
    AdminListComponent.prototype.verifyRoles = function () {
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].Edit_Admin_Roles) !== -1) {
            this.adminCanChangeRoles = true;
        }
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].block_unblock_admin) !== -1) {
            this.adminCanBlockUnblock = true;
        }
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["RolesId"].Make_Admin_Master) !== -1) {
            this.adminCanMakeOtherMaster = true;
        }
    };
    AdminListComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.titleService.setTitle("Consulter les Administrateurs");
                this.searchInput.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["debounceTime"])(100), // Add debounce time to avoid too many calls
                Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_12__["distinctUntilChanged"])()).subscribe(function (value) {
                    _this.filteradmins(value);
                });
                return [2 /*return*/];
            });
        });
    };
    AdminListComponent.prototype.filteradmins = function (query) {
        console.log("filteeer");
        if (!query) {
            this.filteredadmins = this.admins;
        }
        else {
            console.log("filtred " + this.filteredadmins.length);
            var lowerCaseQuery_1 = query.toLowerCase();
            this.filteredadmins = this.admins.filter(function (admin) {
                return admin.nom && admin.nom.toString().toLowerCase().includes(lowerCaseQuery_1);
            });
        }
    };
    AdminListComponent.prototype.ngAfterViewInit = function () {
        var _this = this;
        if (this.adminGotTheRole) {
            this.getAllAdmin();
            _roles_RoleService__WEBPACK_IMPORTED_MODULE_4__["RoleService"].get().subscribe(function (item) {
                if (item.setAdminRoles) {
                    _this.adminRoles = item.adminRoles;
                    _this.affectedRoles = item.affectedRoles;
                }
            });
        }
    };
    AdminListComponent.prototype.master = function (checkbox, img) {
        var _this = this;
        var checked = checkbox.firstChild.checked;
        var confirmed = confirm("Vous êtes sur de changer le type de cet administrateur ?");
        if (!confirmed) {
            checkbox.firstChild.checked = !checked;
        }
        else {
            this.clickedAdmin.isMaster = !this.clickedAdmin.isMaster;
            checkbox.hidden = true;
            img.hidden = false;
            if (!this.clickedAdmin.isMaster) {
                if (!this.clickedAdmin.rolesGroupe)
                    this.clickedAdmin.rolesGroupe = [];
                for (var i = 0; i < this.adminManagementRoles.length; i++) {
                    var index = this.clickedAdmin.rolesGroupe.indexOf(this.adminManagementRoles[i]);
                    if (index != -1)
                        this.clickedAdmin.rolesGroupe.splice(index, 1);
                }
            }
            this.admins[this.adminIndex].rolesGroupe = this.clickedAdmin.rolesGroupe;
            this.admins[this.adminIndex].isMaster = this.clickedAdmin.isMaster;
            var admin = this.admins[this.adminIndex];
            this.showAlert("info", "Mise à jour " + this.admins[this.adminIndex].userName + " ...");
            _admin_profile_Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_6__["AdminProfileService"].updateAdminProfile(this.http, admin, src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["UpdateType"].MODIFICATION).then(function (res) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                var justification, _a;
                return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            if (!res.status) return [3 /*break*/, 3];
                            justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_8__["Justification"]();
                            _a = justification;
                            return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_9__["Service"].getIPAddress(this.http)];
                        case 1:
                            _a.ipAdresse = _b.sent();
                            justification.type = "Trace";
                            justification.interface = "Les Administrateurs";
                            justification.fromCollection = "admin";
                            justification.description = (this.clickedAdmin.isMaster == true ? "Donner" : "Retirer") + " les privilèges d'un administrateur supérieur";
                            justification.object.id = this.admins[this.adminIndex].id;
                            return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_9__["Service"].sendJustification(this.http, justification)];
                        case 2:
                            _b.sent();
                            this.showAlert("success", "Mise à jour " + this.admins[this.adminIndex].userName + " terminée avec succès");
                            return [3 /*break*/, 4];
                        case 3:
                            this.showAlert("danger", "Mise à jour " + this.admins[this.adminIndex].userName + " terminée avec échec");
                            _b.label = 4;
                        case 4:
                            checkbox.hidden = false;
                            img.hidden = true;
                            return [2 /*return*/];
                    }
                });
            }); });
        }
    };
    AdminListComponent.prototype.initialize = function (adminIndex) {
        if (!this.admins[adminIndex].rolesGroupe) {
            this.admins[adminIndex].rolesGroupe = [];
            this.adminRoles = [];
        }
        else {
            this.adminRoles = this.admins[adminIndex].rolesGroupe;
        }
    };
    AdminListComponent.prototype.getAllAdmin = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _AdminListService__WEBPACK_IMPORTED_MODULE_7__["AdminListService"].getAdminsAndRefs(this.http)];
                    case 1:
                        result = (_a.sent());
                        if (result.status) {
                            this.admins = result.administrateurs;
                            this.admins.splice(this.getAdminIndex(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["Constants"].admin, this.admins), 1);
                            this.admins.forEach(function (item) {
                                item = null;
                            });
                            this.filteredadmins = this.admins;
                            this.adminsColor.length = this.admins.length;
                            this.adminsColor.fill("light");
                            this.isLoading = false;
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AdminListComponent.prototype.adminClicked = function (admin) {
        this.adminsColor.fill('light');
        this.clickedAdmin = admin;
    };
    AdminListComponent.prototype.getAdminIndex = function (admin, tab) {
        var i = 0;
        var index = -1;
        var repeat = true;
        while (i < tab.length && repeat) {
            if (admin.id == tab[i].id) {
                index = i;
                repeat = !repeat;
            }
            i++;
        }
        return index;
    };
    AdminListComponent.prototype.refresh = function () {
        this.isLoading = true;
        this.getAllAdmin();
    };
    AdminListComponent.prototype.editRoles = function () {
        var admin = this.clickedAdmin;
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_4__["RoleService"].setMaster(admin.isMaster);
        _roles_RoleService__WEBPACK_IMPORTED_MODULE_4__["RoleService"].initializeRole(admin);
    };
    AdminListComponent.prototype.saveChanges = function (editRolesPop) {
        var _this = this;
        this.showAlert("info", "Mise à jour " + this.admins[this.adminIndex].userName + " ...");
        var admin = this.admins[this.adminIndex];
        this.clickedAdmin.rolesGroupe = this.adminRoles;
        admin.rolesGroupe = this.adminRoles;
        this.admins[this.adminIndex].rolesGroupe = this.clickedAdmin.rolesGroupe;
        editRolesPop.hide();
        _admin_profile_Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_6__["AdminProfileService"].updateAdminProfile(this.http, admin, src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["UpdateType"].MODIFICATION).then(function (res) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                if (res.status) {
                    this.showAlert("success", "Mise à jour " + this.admins[this.adminIndex].userName + " terminée avec succès");
                }
                else {
                    this.showAlert("danger", "Mise à jour " + this.admins[this.adminIndex].userName + " terminée avec échec");
                }
                return [2 /*return*/];
            });
        }); });
    };
    AdminListComponent.prototype.showAlert = function (type, text) {
        this.type = type;
        this.alertText = text;
        if (document.getElementById("alert"))
            document.getElementById("alert").hidden = false;
    };
    AdminListComponent.prototype.blockOrUnblockAdmin = function (event) {
        var _this = this;
        var traitement = "";
        this.clickedAdmin.accountStatut == 1 ? traitement = "Blocage" : traitement = "Déblocage";
        var confirmed = confirm("Vous êtes sur de faire le " + traitement.toLowerCase() + " pour cet administrateur ?");
        if (confirmed) {
            event.target.disabled = true;
            this.showAlert("info", traitement + " " + this.admins[this.adminIndex].userName + " ...");
            this.clickedAdmin.accountStatut = this.clickedAdmin.accountStatut == 1 ? 2 : 1;
            this.admins[this.adminIndex].accountStatut = this.clickedAdmin.accountStatut;
            _admin_profile_Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_6__["AdminProfileService"].updateAdminProfile(this.http, this.admins[this.adminIndex], src_Constants_Constants__WEBPACK_IMPORTED_MODULE_3__["UpdateType"].MODIFICATION).then(function (res) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                var justification, _a;
                return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            if (!res.status) return [3 /*break*/, 3];
                            justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_8__["Justification"]();
                            _a = justification;
                            return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_9__["Service"].getIPAddress(this.http)];
                        case 1:
                            _a.ipAdresse = _b.sent();
                            justification.type = "Trace";
                            justification.interface = "Les Administrateurs";
                            justification.fromCollection = "admin";
                            justification.description = traitement + " d'un administrateur";
                            justification.object.id = this.admins[this.adminIndex].id;
                            return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_9__["Service"].sendJustification(this.http, justification)];
                        case 2:
                            _b.sent();
                            this.showAlert("success", traitement + " " + this.admins[this.adminIndex].userName + " terminé avec succès");
                            return [3 /*break*/, 4];
                        case 3:
                            this.showAlert("danger", traitement + " " + this.admins[this.adminIndex].userName + " terminé avec échec");
                            _b.label = 4;
                        case 4: return [2 /*return*/];
                    }
                });
            }); }).finally(function () {
                event.target.disabled = false;
            });
        }
    };
    AdminListComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + "/" + this.valueOf(date.getMonth().valueOf() + 1) + "/" + date.getFullYear() + " - " + this.valueOf(date.getHours()) + ":" + this.valueOf(date.getMinutes()) + ":" + this.valueOf(date.getSeconds());
    };
    AdminListComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return "0" + i;
        }
        return i.toString();
    };
    AdminListComponent.prototype.getAdminStatus = function () {
        var image = "";
        var title = "";
        if (this.admins[this.adminIndex].accountStatut === 2) {
            image = "assets/images/unblock.png";
            title = "unblock";
        }
        else {
            image = "assets/images/block.png";
            title = "block";
        }
        return { image: image, title: title };
    };
    AdminListComponent.prototype.getAdminImage = function (adminIndex) {
        var admin = this.admins[adminIndex];
        var imageUrl = "assets/images/user/anonymous.png";
        if (admin.profileImgUrl != null && admin.profileImgUrl != undefined) {
            imageUrl = admin.profileImgUrl;
        }
        return imageUrl;
    };
    AdminListComponent.prototype.justifying = function (propertie, justificationModal, justification, justifyingImage) {
        if (justifyingImage.src.indexOf("showInfo.png") !== -1) {
            justification.value = "";
            justificationModal.show();
            this.propertie = propertie;
            this.justifyingImage = justifyingImage;
        }
    };
    AdminListComponent.prototype.justify = function (justificationModal, justify) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var justification, _a;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(justify.value !== "")) return [3 /*break*/, 2];
                        justificationModal.hide();
                        this.justifyingImage.src = "assets/images/loading.gif";
                        justification = new src_Models_Justification__WEBPACK_IMPORTED_MODULE_8__["Justification"]();
                        _a = justification;
                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_9__["Service"].getIPAddress(this.http)];
                    case 1:
                        _a.ipAdresse = _b.sent();
                        justification.description = "Voir une donnée cachée";
                        justification.type = "Justification";
                        justification.interface = "Les Administrateurs";
                        justification.fromCollection = "admin";
                        justification.justification = justify.value;
                        justification.object.id = this.admins[this.adminIndex].id;
                        justification.object.attribute = this.propertie;
                        src_Services_Service__WEBPACK_IMPORTED_MODULE_9__["Service"].sendJustification(this.http, justification)
                            .then(function (result) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                            var res;
                            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!result.status) return [3 /*break*/, 2];
                                        return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_9__["Service"].getHiddenData(this.http, {
                                                database: "admins",
                                                ref: "admin",
                                                children: [this.clickedAdmin.id],
                                                value: this.propertie
                                            })];
                                    case 1:
                                        res = _a.sent();
                                        if (res.status) {
                                            this.admins[this.adminIndex][this.propertie] = res.data;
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
    AdminListComponent.prototype.hoverOn = function (adminIndex) {
        if (adminIndex !== this.adminIndex)
            this.adminsColor[adminIndex] = "primary";
    };
    AdminListComponent.prototype.hoverOff = function (adminIndex) {
        if (adminIndex === this.adminIndex) {
            this.adminsColor[adminIndex] = "primary";
        }
        else {
            this.adminsColor[adminIndex] = "light";
        }
    };
    AdminListComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_5__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_10__["Title"] }
    ]; };
    AdminListComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-admins-list',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./admins-list.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/admins-list/admins-list.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./admins-list.component.scss */ "./src/app/demo/dashboard/admins-list/admins-list.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_5__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_10__["Title"]])
    ], AdminListComponent);
    return AdminListComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/admins-list/admins-list.module.ts":
/*!******************************************************************!*\
  !*** ./src/app/demo/dashboard/admins-list/admins-list.module.ts ***!
  \******************************************************************/
/*! exports provided: AdminsListModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdminsListModule", function() { return AdminsListModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _admins_list_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./admins-list.component */ "./src/app/demo/dashboard/admins-list/admins-list.component.ts");
/* harmony import */ var src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _admins_list_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./admins-list-routing.module */ "./src/app/demo/dashboard/admins-list/admins-list-routing.module.ts");
/* harmony import */ var _roles_roles_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../roles/roles.module */ "./src/app/demo/dashboard/roles/roles.module.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");









var AdminsListModule = /** @class */ (function () {
    function AdminsListModule() {
    }
    AdminsListModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _admins_list_routing_module__WEBPACK_IMPORTED_MODULE_6__["AdminsListRoutingModule"],
                src_app_theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_4__["SharedModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                // FormsModule,
                // ReactiveFormsModule,
                // NgbProgressbarModule,
                // NgbPopoverModule,
                // NgbTooltipModule
                _roles_roles_module__WEBPACK_IMPORTED_MODULE_7__["RolesModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_8__["HttpClientModule"]
            ],
            declarations: [
                _admins_list_component__WEBPACK_IMPORTED_MODULE_3__["AdminListComponent"],
            ]
        })
    ], AdminsListModule);
    return AdminsListModule;
}());



/***/ })

}]);
//# sourceMappingURL=admins-list-admins-list-module.js.map