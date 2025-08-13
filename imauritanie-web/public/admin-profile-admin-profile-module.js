(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["admin-profile-admin-profile-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/admin-profile/admin-profile.component.html":
/*!*****************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/admin-profile/admin-profile.component.html ***!
  \*****************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<app-alert type=\"{{type}}\" dismiss=\"true\" class=\"alert\" id=\"alert\" hidden>{{alertText}}</app-alert>\n<div class=\"row\">\n    <div class=\"col-sm-12\">\n        <app-card [options]=\"false\" [hidHeader]=\"true\">\n            <div class=\"row\">\n                <div style=\"width: 300px; margin-left: 25px;\">\n                    <div class=\"card\" style=\"width: 100%;\">\n                        <img class=\"card-img-top\" [src]=\"imageurl\" alt=\"\">\n                        <button [disabled]=\"isSubmitted\" class=\"btn btn-primary\"\n                            (click)=\"exampleModalPopoversLabel.show()\">\n                            Changer\n                        </button>\n                        \n\n                    </div>\n                    <button class=\"btn btn-dark\" [disabled]=\"isSent\" (click)=\"sendResetPasswordMail()\" style=\"width: 100%;\">\n                        Réiniliser le mot de passe\n                    </button>\n                </div>\n                <div style=\"width: 300px;margin-left: 25px;\">\n                    <div>\n                        <form [formGroup]=\"updateForm\" autocomplete=\"off\">\n                            <div class=\"form-group\">\n                                <label for=\"exampleInputEmail1\">Adresse Email</label>\n                                <input type=\"email\" class=\"form-control\" [readonly]=\"true\" [disabled]='true'\n                                    value=\"{{email}}\" style=\"cursor: not-allowed;\">\n                            </div>\n                            <div class=\"form-group\">\n                                <label for=\"exampleInputEmail1\">Username</label>\n                                <input type=\"text\" class=\"form-control\" [readonly]=\"true\" [disabled]='true'\n                                    value=\"{{admin.userName}}\" style=\"cursor: not-allowed;\">\n                            </div>\n                            <div class=\"form-group\">\n                                <label for=\"exampleInputNom1\">Nom</label>\n                                <input type=\"text\" class=\"form-control\" id=\"test\" formControlName=\"nom\"\n                                    value=\"{{admin.nom}}\">\n                            </div>\n                            <div class=\"form-group\">\n                                <label for=\"exampleInputPrenom1\">Prénom</label>\n                                <input type=\"text\" class=\"form-control\" id=\"test\" formControlName=\"prenom\">\n                            </div>\n                            <div class=\"form-group\">\n                                <label for=\"exampleInputPhoneNumber1\">Numéro Téléphone</label>\n                                <input type=\"tel\" class=\"form-control\" id=\"test\" formControlName=\"phoneNumber\">\n                            </div>\n\n                        </form>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"col-sm-12\">\n                <div class=\"row\">\n                    \n                    <div class=\"ml-auto\" style=\"width: 250px;\">\n                        <button class=\"btn btn-primary\" [disabled]=\"isSubmitted\" (click)=\"update()\" style=\"width: 100%;\">Mise à jour</button>\n                    </div>\n                </div>\n            </div>\n        </app-card>\n    </div>\n    \n</div>\n\n\n<app-ui-modal #exampleModalPopoversLabel [containerClick]=\"false\">\n    <div class=\"app-modal-header\">\n        <h5 class=\"modal-title\">Changer la photo de profil</h5>\n        <button type=\"button\" class=\"close basic-close\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" aria-label=\"Close\"\n            (click)=\"exampleModalPopoversLabel.hide()\"><span aria-hidden=\"true\">&times;</span></button>\n        <div class=\"col-md-9\">\n            <div class=\"card\">\n                <img class=\"card-img-top\" id=\"uploadedFile\" alt=\"\">\n            </div>\n        </div>\n    </div>\n    <div class=\"app-modal-body\">\n        <div class=\"mb-4\">\n            <p>{{Uploadingstatus}}</p>\n        </div>\n        <div>\n            <h5>Choisir une image</h5>\n            <div class=\"custom-file\">\n                <input [disabled]=\"isUploading\" type=\"file\" class=\"custom-file-input\" id=\"validatedCustomFile\"\n                    accept=\".jpg,.jpeg,.png\" (change)=\"fileLoaded($event)\">\n                <label class=\"custom-file-label\" for=\"validatedCustomFile\">image (.jpg .jpeg .png)\n                    ...</label>\n            </div>\n        </div>\n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\"\n            (click)=\"exampleModalPopoversLabel.hide()\">Fermer</button>\n        <button type=\"button\" class=\"btn btn-primary\" [disabled]=\"fileIsSelected\" id=\"saveChangeBtn\"\n            style=\"cursor: not-allowed;\" (click)=\"saveChanges();exampleModalPopoversLabel.hide();\">Sauvegarder les\n            changement</button>\n    </div>\n</app-ui-modal>");

/***/ }),

/***/ "./src/app/demo/dashboard/admin-profile/admin-profile-routing.module.ts":
/*!******************************************************************************!*\
  !*** ./src/app/demo/dashboard/admin-profile/admin-profile-routing.module.ts ***!
  \******************************************************************************/
/*! exports provided: AdminProfileRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdminProfileRoutingModule", function() { return AdminProfileRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _admin_profile_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./admin-profile.component */ "./src/app/demo/dashboard/admin-profile/admin-profile.component.ts");




var routes = [
    {
        path: '',
        component: _admin_profile_component__WEBPACK_IMPORTED_MODULE_3__["AdminProfileComponent"]
    }
];
var AdminProfileRoutingModule = /** @class */ (function () {
    function AdminProfileRoutingModule() {
    }
    AdminProfileRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], AdminProfileRoutingModule);
    return AdminProfileRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/admin-profile/admin-profile.component.scss":
/*!***************************************************************************!*\
  !*** ./src/app/demo/dashboard/admin-profile/admin-profile.component.scss ***!
  \***************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2FkbWluLXByb2ZpbGUvYWRtaW4tcHJvZmlsZS5jb21wb25lbnQuc2NzcyJ9 */");

/***/ }),

/***/ "./src/app/demo/dashboard/admin-profile/admin-profile.component.ts":
/*!*************************************************************************!*\
  !*** ./src/app/demo/dashboard/admin-profile/admin-profile.component.ts ***!
  \*************************************************************************/
/*! exports provided: AdminProfileComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdminProfileComponent", function() { return AdminProfileComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_fire_auth__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/fire/auth */ "./node_modules/@angular/fire/auth/index.js");
/* harmony import */ var _angular_fire_storage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/fire/storage */ "./node_modules/@angular/fire/storage/index.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Admin-Profile-Service */ "./src/app/demo/dashboard/admin-profile/Admin-Profile-Service.ts");








var AdminProfileComponent = /** @class */ (function () {
    function AdminProfileComponent(formBuilder, AUTH, strorage, http) {
        this.formBuilder = formBuilder;
        this.AUTH = AUTH;
        this.strorage = strorage;
        this.http = http;
        this.reader = new FileReader();
        this.uploadedFile = "";
        this.email = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].authAdmin.email;
        this.isSent = false;
        this.isUploading = false;
        this.Uploadingstatus = "";
        this.imageurl = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].imgsrc;
        this.admin = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin;
        this.fileIsSelected = true;
        this.isSubmitted = false;
        this.UplodedImage = null;
        this.adminGotTheRole = false;
        if (src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.rolesGroupe.indexOf(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["RolesId"].profile_admin) !== -1) {
            this.adminGotTheRole = true;
        }
    }
    AdminProfileComponent.prototype.ngOnInit = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.getMondata();
                this.updateForm = this.formBuilder.group({
                    nom: [this.admin.nom],
                    prenom: [this.admin.prenom],
                    phoneNumber: [this.admin.phoneNumber],
                });
                this.reader.onload = function (e) {
                    //@ts-ignore
                    document.getElementById("uploadedFile").setAttribute('src', e.target.result.toString());
                };
                return [2 /*return*/];
            });
        });
    };
    AdminProfileComponent.prototype.fileLoaded = function (event) {
        this.fileIsSelected = event.target.files.length < 0 || !this.validateFileType(event.target.value);
        if (this.fileIsSelected) {
            document.getElementById("saveChangeBtn").style.cursor = "not-allowed";
            document.getElementById("uploadedFile").setAttribute('src', "");
        }
        else {
            document.getElementById("saveChangeBtn").style.cursor = "pointer";
            this.UplodedImage = event.target.files[0];
            this.reader.readAsDataURL(this.UplodedImage);
        }
    };
    AdminProfileComponent.prototype.validateFileType = function (fileName) {
        var isVerifyed = false;
        var idxDot = fileName.lastIndexOf(".") + 1;
        var extFile = fileName.substr(idxDot, fileName.length).toLowerCase();
        if (extFile == "jpg" || extFile == "jpeg" || extFile == "png") {
            isVerifyed = true;
            this.imagPath = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].imageStorageRef + this.admin.id + ".jpg";
        }
        return isVerifyed;
    };
    AdminProfileComponent.prototype.update = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var time, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this.validateForm(this.updateForm)) return [3 /*break*/, 2];
                        if (!!this.isSubmitted) return [3 /*break*/, 2];
                        this.isSubmitted = true;
                        time = new Date().getTime().toString();
                        this.type = "info";
                        this.alertText = "Mise à jour du profile";
                        document.getElementById("alert").hidden = false;
                        src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.id = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.id;
                        src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.nom = this.updateForm.value.nom;
                        src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.prenom = this.updateForm.value.prenom;
                        src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.phoneNumber = this.updateForm.value.phoneNumber;
                        src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.profileImgUrl = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.profileImgUrl ? src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.profileImgUrl : "";
                        return [4 /*yield*/, _Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_7__["AdminProfileService"].updateAdminProfile(this.http, src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin, src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["UpdateType"].PROFILE)];
                    case 1:
                        result = _a.sent();
                        if (result.status) {
                            _Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_7__["AdminProfileService"].updateNameandUrl(this.updateForm.value.nom + " " + this.updateForm.value.prenom, src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].imgsrc);
                            this.isSubmitted = false;
                            this.type = "success";
                            this.alertText = "Profile est à jour";
                            document.getElementById("alert").hidden = false;
                        }
                        else {
                            this.type = "danger";
                            this.alertText = "Erreur dans la mise à jour du profile";
                            document.getElementById("alert").hidden = false;
                        }
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    AdminProfileComponent.prototype.validateForm = function (updateForm) {
        return (updateForm.value.nom !== "" && updateForm.value.prenom !== "" && updateForm.value.phoneNumber !== "");
    };
    AdminProfileComponent.prototype.sendResetPasswordMail = function () {
        var _this = this;
        this.isSent = true;
        _Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_7__["AdminProfileService"].sendResetPassword(this.AUTH).then(function (e) {
            //<app-alert type="{{type}}" dismiss="true" class="alert" id="alert" hidden>{{alertText}}</app-alert>
            _this.type = "success";
            _this.alertText = "E-mail envoyé! Verifier vos emails";
            document.getElementById("alert").hidden = false;
            _this.isSent = false;
        });
    };
    AdminProfileComponent.prototype.getMondata = function () {
        //console.log(Constants.admin.rolesGroupe)
        //console.log(Constants.claims);
    };
    AdminProfileComponent.prototype.saveChanges = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isSubmitted = true;
                        this.type = "info";
                        this.alertText = "Téléchargement ...";
                        document.getElementById("alert").hidden = false;
                        this.Uploadingstatus = "Téléchargement ...";
                        this.isUploading = true;
                        document.getElementById("validatedCustomFile").value = "";
                        this.fileIsSelected = true;
                        document.getElementById("saveChangeBtn").style.cursor = "not-allowed";
                        return [4 /*yield*/, this.strorage.storage.ref(this.imagPath).put(this.UplodedImage)
                                .catch(function (e) {
                                _this.type = "danger";
                                _this.alertText = "Erreur dans le téléchargement";
                                document.getElementById("alert").hidden = false;
                                _this.Uploadingstatus = "Erreur dans le téléchargement";
                            }).then(function () { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                                var url, geturl, result;
                                return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            url = this.strorage.storage.ref(this.imagPath).toString();
                                            return [4 /*yield*/, this.strorage.storage.refFromURL(url).getDownloadURL()];
                                        case 1:
                                            geturl = _a.sent();
                                            src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].imgsrc = geturl;
                                            src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin.profileImgUrl = url;
                                            this.type = "info";
                                            this.alertText = "Mise à jour du profile ...";
                                            document.getElementById("alert").hidden = false;
                                            this.Uploadingstatus = "Mise à jour du profile ...";
                                            return [4 /*yield*/, _Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_7__["AdminProfileService"].updateAdminProfile(this.http, src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].admin, src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["UpdateType"].PROFILE)];
                                        case 2:
                                            result = _a.sent();
                                            if (result.status) {
                                                this.type = "success";
                                                this.alertText = "Téléchargement et mise à jour términés!";
                                                document.getElementById("alert").hidden = false;
                                                this.Uploadingstatus = "Téléchargement et mise à jour términés!";
                                                this.imageurl = src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].imgsrc;
                                            }
                                            else {
                                                this.type = "danger";
                                                this.alertText = "Erreur dans la mise à jour du profile";
                                                document.getElementById("alert").hidden = false;
                                                this.Uploadingstatus = "Erreur dans la mise à jour du profile";
                                            }
                                            this.isUploading = false;
                                            _Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_7__["AdminProfileService"].updateNameandUrl(this.updateForm.value.nom + " " + this.updateForm.value.prenom, src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["Constants"].imgsrc);
                                            this.isSubmitted = false;
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AdminProfileComponent.ctorParameters = function () { return [
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"] },
        { type: _angular_fire_auth__WEBPACK_IMPORTED_MODULE_4__["AngularFireAuth"] },
        { type: _angular_fire_storage__WEBPACK_IMPORTED_MODULE_5__["AngularFireStorage"] },
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"] }
    ]; };
    AdminProfileComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-admin-profile',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./admin-profile.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/admin-profile/admin-profile.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./admin-profile.component.scss */ "./src/app/demo/dashboard/admin-profile/admin-profile.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_forms__WEBPACK_IMPORTED_MODULE_3__["FormBuilder"],
            _angular_fire_auth__WEBPACK_IMPORTED_MODULE_4__["AngularFireAuth"],
            _angular_fire_storage__WEBPACK_IMPORTED_MODULE_5__["AngularFireStorage"],
            _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClient"]])
    ], AdminProfileComponent);
    return AdminProfileComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/admin-profile/admin-profile.module.ts":
/*!**********************************************************************!*\
  !*** ./src/app/demo/dashboard/admin-profile/admin-profile.module.ts ***!
  \**********************************************************************/
/*! exports provided: AdminProfileModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AdminProfileModule", function() { return AdminProfileModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _admin_profile_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./admin-profile-routing.module */ "./src/app/demo/dashboard/admin-profile/admin-profile-routing.module.ts");
/* harmony import */ var _admin_profile_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./admin-profile.component */ "./src/app/demo/dashboard/admin-profile/admin-profile.component.ts");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Admin-Profile-Service */ "./src/app/demo/dashboard/admin-profile/Admin-Profile-Service.ts");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");










var AdminProfileModule = /** @class */ (function () {
    function AdminProfileModule() {
    }
    AdminProfileModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _admin_profile_routing_module__WEBPACK_IMPORTED_MODULE_3__["AdminProfileRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_5__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_6__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_7__["NgbTooltipModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_9__["HttpClientModule"]
            ],
            declarations: [
                _admin_profile_component__WEBPACK_IMPORTED_MODULE_4__["AdminProfileComponent"],
            ],
            providers: [
                _Admin_Profile_Service__WEBPACK_IMPORTED_MODULE_8__["AdminProfileService"]
            ]
        })
    ], AdminProfileModule);
    return AdminProfileModule;
}());



/***/ })

}]);
//# sourceMappingURL=admin-profile-admin-profile-module.js.map