(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["consulter-categorie-consulter-categorie-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.html":
/*!*****************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.html ***!
  \*****************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"row\" style=\"margin-left: -15px;\">\n    <div class=\"col-sm-12 m-b-15\">\n        <div id=\"main-search\" class=\"main-search open\">\n            <!-- <div class=\"input-group\">\n                <input type=\"text\" id=\"m-search\" class=\"form-control\" #searchInput placeholder=\"Chercher une réclamation par le numéro de téléphone de l'utilisateur\" autocomplete=\"off\" onkeydown = \"if (event.keyCode == 13)\n                document.getElementById('click-search').click()\"> -->\n\n<div class=\"input-group\">\n    <input \n    type=\"text\" \n    id=\"searchInput\" \n    class=\"form-control\" \n    [formControl]=\"searchInput\" \n    placeholder=\"Chercher une catégorie par son nom\" \n    autocomplete=\"true\"\n  >\n\n\n                <!-- (keyup)=\"verifyingSearch($event)\"  -->\n                <!-- <input type=\"date\" id=\"createdDate\" #searchInputdate required=\"required\"> -->\n                <!-- <span id=\"click-search\" class=\"input-group-append search-btn btn btn-primary feather icon-search input-group-text\" (click)=\"GetClaimsBynum(searchInput.value)\" >\n                </span>\n                <span class=\"input-group-append search-btn btn btn-primary feather icon-cancel input-group-text\" [hidden]=\"isSearching\" (click)=\"endSearch()\">\n                    <span aria-hidden=\"true\">×</span>\n                </span> -->\n            </div>\n        </div>\n        <div *ngIf=\"nexitticket\">\n            <app-alert type=\"danger\" dismiss=\"true\" class=\"alert\" id=\"no-search\">\n                <h6>Aucune résultat trouvée</h6>\n            </app-alert>\n        </div>\n        \n    </div>    <div class=\"col-md-4\">\n        <app-card [options]=\"false\" cardTitle=\"Liste Des Catégories\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-350)+'px'\" [style.min-height]=\"(window.innerHeight-350)+'px'\">\n                <div class=\"text-center\" *ngIf=\"initClaims\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n\n                <ng-container *ngFor=\"let cat of filtredcategorie;let claimsindex=index\">\n                    <app-alert (mouseenter)=\"hoverOn(claimsindex)\" (mouseleave)=\"hoverOff(claimsindex)\" (click)=\"clickRec(cat)\" style=\"cursor: pointer;\" [type]=\"reclamationColor[claimsindex]\">\n                     \n                            <i class=\"col-md-6\"> {{cat.nomfr}}</i>\n                   \n                    </app-alert>\n                </ng-container>\n            </perfect-scrollbar>\n        </app-card>\n    </div>\n \n    <div class=\"col-md-8\" *ngIf=\"clickedCategorie.id\">\n        <app-card [options]=\"false\" cardTitle=\"Details de la catégorie\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-380)+'px'\" [style.min-height]=\"(window.innerHeight-380)+'px'\">\n\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedCategorie.id\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Id de la catégorie</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedCategorie.id}}</i></app-alert>\n                    </div>\n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedCategorie.nomfr\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Nom fr</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedCategorie.nomfr}}</i></app-alert>\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedCategorie.nomar\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Nom ar</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{clickedCategorie.nomar}}</i></app-alert>\n                    </div>\n                  \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedCategorie.pin\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Pin</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n\n                        <img [src]=\"'../../../../assets/images/pin/' + clickedCategorie.pin+'.png'\" style=\"width: 30px;height: 30px;\">\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedCategorie.urlc\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>urlc</i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i><a href=\"{{clickedCategorie.urlc}}\">cliquer ici</a></i></app-alert>\n\n                    </div>\n                  \n                    \n                </div>\n                <div class=\"row\" style=\"width: 100%\"  *ngIf=\"clickedCategorie.isShow\">\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>Visible dans my location </i></app-alert>\n                    </div>\n                    <div class=\"col-md-5\">\n                        <app-alert type=\"light\"><i>{{(clickedCategorie.isShow)}}</i></app-alert>\n\n\n                    </div>\n                  \n                    \n                </div>\n              \n                \n\n              <div class=\"tag-grid\">\n                        <div *ngFor=\"let tag of ClickCategorieTags\" \n                             class=\"tag-item\" \n                            \n                             >\n                          <img [src]=\"tag.urlt\" alt=\"{{ tag.libell }}\">\n                          <span>{{ tag.libell }}</span>\n                        </div>\n                      </div> \n                  \n               \n            </perfect-scrollbar>\n\n            <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\" id=\"closeAdd\" (click)=\"ModifyCategorie.show();ShowModifyAdministration()\">Modifier</button>\n\n        </app-card>\n    </div>\n\n</div>\n\n\n<app-ui-modal #ModifyCategorie [dialogClass]=\"'modal-lg'\" [containerClick]=\"false\">\n    <div class=\"app-modal-body\">\n            <perfect-scrollbar [style.max-height]=\"(window.innerHeight-410)+'px'\" [style.min-height]=\"(window.innerHeight-410)+'px'\">\n                <div class=\"text-center\" *ngIf=\"isSubmited\">\n                    <div class=\"spinner-border\" role=\"status\">\n                        <span class=\"sr-only\">Loading...</span>\n                    </div>\n                </div>\n                <form autocomplete=\"off\" [formGroup]=\"ModifyForm\">\n                 \n                          \n                                            <label for=\"\">Nom fr</label>\n                                            <input type=\"text\" class=\"form-control\" formControlName=\"nomfr\" required\n                                               >\n                              \n                                            <label style=\"font: bold;\">Nom ar</label>\n                                            <input type=\"text\" class=\"form-control\" formControlName=\"nomar\" required\n                                                >\n                   \n                                            <label for=\"exampleInputNom1\">pin  </label>\n                                            <img [src]=\"'../../../../assets/images/pin/' + clickedCategorie.pin+'.png'\" style=\"width: 30px;height: 30px;\">\n<br>                                            <img [src]='clickedCategorie.urlc' style=\"width: 30px;height: 30px;\">\n\n                                      \n<input  type=\"file\" (change)=\"uploadImage($event)\"><br>\n\n                                          \n                                 \n                                            <label for=\"ischecked\">isShow</label>\n                                         \n                                               <input type=\"checkbox\"  id=\"ischecked\"  (change)=\"updateisShecked()\"  [checked]=\"CheckIsChecked()\" >\n\n                                     \n                                            \n                                              \n                        \n</form>  \n\n\n\n<div class=\"tag-grid\">\n    <div *ngFor=\"let tag of tags\" \n         class=\"tag-item\" \n         (click)=\"onTagSelected(tag)\"\n         [class.selected]=\"isSelected(tag)\">\n      <img [src]=\"tag.urlt\" alt=\"{{ tag.libell }}\">\n      <span>{{ tag.libell }}</span>\n    </div>\n  </div>\n\n            </perfect-scrollbar>\n        \n    </div>\n    <div class=\"app-modal-footer\">\n        <button type=\"button\" class=\"btn btn-secondary\" data-dismiss=\"modal\"  style=\"margin-right: 10px;\"  style=\"margin-right: 10px;\" id=\"closeModify\" (click)=\"ModifyCategorie.hide()\">Fermer</button>\n        <button class=\"btn btn-primary\" type=\"button\" (click)=\"ModifierCategorie()\"\n        [disabled]=\"isSubmited\">Modifier</button>\n    </div>\n</app-ui-modal>\n\n");

/***/ }),

/***/ "./src/Models/Categories.ts":
/*!**********************************!*\
  !*** ./src/Models/Categories.ts ***!
  \**********************************/
/*! exports provided: Categories */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Categories", function() { return Categories; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var Categories = /** @class */ (function () {
    function Categories() {
        this.tags = [];
    }
    return Categories;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-categorie/CategorieService.ts":
/*!************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-categorie/CategorieService.ts ***!
  \************************************************************************/
/*! exports provided: CategorieService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CategorieService", function() { return CategorieService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var src_Services_Service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/Services/Service */ "./src/Services/Service.ts");
/* harmony import */ var src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/Constants/Constants */ "./src/Constants/Constants.ts");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");




var CategorieService = /** @class */ (function () {
    function CategorieService() {
    }
    CategorieService.setClaim = function (claim) {
        this.fire.emit({ claim: claim });
    };
    CategorieService.processClaim = function (index) {
        this.fire.emit({ process: true, index: index });
    };
    CategorieService.getData = function () {
        return this.fire;
    };
    CategorieService.getTagsbyid = function (http, id) {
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
    CategorieService.getAllTags = function (http) {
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
    CategorieService.ModifyCategorie = function (http, catego) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.post(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].ModifyCategorie, {
                                "categorie": catego,
                            }, options).toPromise()];
                    case 2:
                        result = _a.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    CategorieService.getAllcategories = function (http) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var options, result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, src_Services_Service__WEBPACK_IMPORTED_MODULE_1__["Service"].getHeadersWithIdToken()];
                    case 1:
                        options = _a.sent();
                        return [4 /*yield*/, http.get(src_Constants_Constants__WEBPACK_IMPORTED_MODULE_2__["URLS"].getAllcategories, options).toPromise()];
                    case 2:
                        result = (_a.sent());
                        return [2 /*return*/, result];
                }
            });
        });
    };
    CategorieService.fire = new _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"]();
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Output"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _angular_core__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"])
    ], CategorieService, "fire", void 0);
    CategorieService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Injectable"])()
    ], CategorieService);
    return CategorieService;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-categorie/consulter-categorie-routing.module.ts":
/*!******************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-categorie/consulter-categorie-routing.module.ts ***!
  \******************************************************************************************/
/*! exports provided: ConsulterCategorieRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterCategorieRoutingModule", function() { return ConsulterCategorieRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _consulter_categorie_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./consulter-categorie.component */ "./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.ts");




var routes = [
    {
        path: '',
        component: _consulter_categorie_component__WEBPACK_IMPORTED_MODULE_3__["ConsulterCategorieComponent"]
    }
];
var ConsulterCategorieRoutingModule = /** @class */ (function () {
    function ConsulterCategorieRoutingModule() {
    }
    ConsulterCategorieRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forChild(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], ConsulterCategorieRoutingModule);
    return ConsulterCategorieRoutingModule;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.scss":
/*!***************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.scss ***!
  \***************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("i {\n  color: black;\n  font-style: normal;\n  font-weight: bold;\n}\n\n.app-alert.alert {\n  color: black;\n}\n\nimg {\n  cursor: pointer;\n}\n\n.row {\n  margin: 0px;\n}\n\n/* ==================== autocomplete ================*/\n\n.dropdown {\n  position: relative;\n  display: inline-block;\n  margin-left: 0.5%;\n}\n\n/*\n.dropdown-content {\n    display: none;\n    position: relative;\n    background-color: #f6f6f6;\n    min-width: 230px;\n    overflow: auto;\n    border: 1px solid #ddd;\n    z-index: 1;\n}*/\n\n/*\n#newsearch {\n    width: 1002px;\n    box-sizing: border-box;\n    background-position: 14px 12px;\n    background-repeat: no-repeat;\n    font-size: 16px;\n    //border-radius: 5px;\n    //border-bottom: 1px solid #ddd;\n    padding-bottom: 10px;\n    border: 2px solid #bbbbbb;\n    border-radius: 8px;\n    font-family: Georgia, 'Times New Roman', Times, serif;\n    margin-bottom: 10px;\n    //padding: 14px 770px 12px 45px;\n}*/\n\n.dropdown-content {\n  background-color: #ddd;\n  display: none;\n  position: absolute;\n  background-color: #f6f6f6;\n  margin-left: 10px;\n  margin-top: -10px;\n  overflow: auto;\n  border: 2px solid #bbbbbb;\n  border-radius: 8px;\n  z-index: 1;\n}\n\n.dropdown-content dt {\n  color: black;\n  text-decoration: none;\n  display: block;\n}\n\n.dropdown dt:hover {\n  background-color: #ddd;\n}\n\n.show {\n  display: block;\n}\n\n.search-filter {\n  display: -webkit-box;\n  display: flex;\n  flex-wrap: wrap;\n  -webkit-box-align: center;\n          align-items: center;\n  padding: 8px;\n  background-color: #fff;\n  border-radius: 16px;\n}\n\n.filter-chip {\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-align: center;\n          align-items: center;\n  margin: 4px;\n  padding: 8px;\n  background-color: #e0e0e0;\n  border-radius: 16px;\n  cursor: pointer;\n  /* Changed to row to align children horizontally */\n  -webkit-box-orient: horizontal;\n  -webkit-box-direction: normal;\n          flex-direction: row;\n  /* Add wrap in case the contents do not fit in a single row */\n  flex-wrap: wrap;\n}\n\n.description {\n  font-size: 0.9rem;\n  color: #666;\n  margin-left: 8px;\n  /* Add some spacing between the description and preceding content */\n}\n\n.stars {\n  color: #d2b300;\n  margin-left: 8px;\n  /* Add some spacing between the stars and preceding content */\n}\n\n.close-btn {\n  margin-left: 8px;\n  font-weight: bold;\n  cursor: pointer;\n}\n\ninput {\n  border: none;\n  outline: none;\n  padding: 8px;\n  margin: 4px;\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n}\n\ninput::-webkit-input-placeholder {\n  color: #9e9e9e;\n}\n\ninput::-moz-placeholder {\n  color: #9e9e9e;\n}\n\ninput::-ms-input-placeholder {\n  color: #9e9e9e;\n}\n\ninput::placeholder {\n  color: #9e9e9e;\n}\n\n/* tag-grid.component.css */\n\n.tag-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  gap: 10px;\n}\n\n.tag-item {\n  text-align: center;\n  display: -webkit-box;\n  display: flex;\n  -webkit-box-orient: vertical;\n  -webkit-box-direction: normal;\n          flex-direction: column;\n  -webkit-box-align: center;\n          align-items: center;\n  cursor: pointer;\n  -webkit-transition: background-color 0.3s, -webkit-transform 0.2s;\n  transition: background-color 0.3s, -webkit-transform 0.2s;\n  transition: background-color 0.3s, transform 0.2s;\n  transition: background-color 0.3s, transform 0.2s, -webkit-transform 0.2s;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  overflow: hidden;\n  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);\n}\n\n.tag-item img {\n  max-width: 80%;\n  max-height: 100px;\n  margin-bottom: 5px;\n  margin-top: 5px;\n  padding: 5px;\n}\n\n.tag-item span {\n  -webkit-box-flex: 1;\n          flex-grow: 1;\n  padding: 8px;\n}\n\n.tag-item.selected {\n  background-color: #006508;\n  /* Selected tag background color */\n  color: #fff;\n  /* Text color for selected tags */\n  -webkit-transform: scale(1.05);\n          transform: scale(1.05);\n  /* Slightly scale up on hover */\n}\n\nselect[multiple] {\n  width: 200px;\n  height: 100px;\n  padding: 5px;\n}\n\nbutton {\n  margin-top: 10px;\n  padding: 5px 10px;\n  background-color: #4CAF50;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}\n\nbutton:hover {\n  background-color: #45a049;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9Vc2Vycy9tdWx0aS9TZWxhbVBheS90ZXN0IGltYXVyaSBkYXNoc3RwL3NyYy9hcHAvZGVtby9kYXNoYm9hcmQvY29uc3VsdGVyLWNhdGVnb3JpZS9jb25zdWx0ZXItY2F0ZWdvcmllLmNvbXBvbmVudC5zY3NzIiwic3JjL2FwcC9kZW1vL2Rhc2hib2FyZC9jb25zdWx0ZXItY2F0ZWdvcmllL2NvbnN1bHRlci1jYXRlZ29yaWUuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtBQ0NKOztBREdJO0VBQ0ksWUFBQTtBQ0FSOztBRElBO0VBRUksZUFBQTtBQ0ZKOztBREtBO0VBQ0ksV0FBQTtBQ0ZKOztBRE1BLHNEQUFBOztBQUVBO0VBQ0ksa0JBQUE7RUFDQSxxQkFBQTtFQUNBLGlCQUFBO0FDSko7O0FEUUE7Ozs7Ozs7OztFQUFBOztBQVlBOzs7Ozs7Ozs7Ozs7Ozs7RUFBQTs7QUFpQkE7RUFDSSxzQkFBQTtFQUNBLGFBQUE7RUFDQSxrQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUJBQUE7RUFDQSxpQkFBQTtFQUNBLGNBQUE7RUFDQSx5QkFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQ1JKOztBRFdBO0VBQ0ksWUFBQTtFQUVBLHFCQUFBO0VBQ0EsY0FBQTtBQ1RKOztBRFlBO0VBQ0ksc0JBQUE7QUNUSjs7QURZQTtFQUNJLGNBQUE7QUNUSjs7QURZQTtFQUNJLG9CQUFBO0VBQUEsYUFBQTtFQUNBLGVBQUE7RUFDQSx5QkFBQTtVQUFBLG1CQUFBO0VBQ0EsWUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7QUNUSjs7QURZRTtFQUNFLG9CQUFBO0VBQUEsYUFBQTtFQUNBLHlCQUFBO1VBQUEsbUJBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLHlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0VBQ0Esa0RBQUE7RUFDQSw4QkFBQTtFQUFBLDZCQUFBO1VBQUEsbUJBQUE7RUFDQSw2REFBQTtFQUNBLGVBQUE7QUNUSjs7QURZRTtFQUNFLGlCQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0VBQWtCLG1FQUFBO0FDUnRCOztBRFdFO0VBQ0UsY0FBQTtFQUNBLGdCQUFBO0VBQWtCLDZEQUFBO0FDUHRCOztBRFdFO0VBQ0UsZ0JBQUE7RUFDQSxpQkFBQTtFQUNBLGVBQUE7QUNSSjs7QURXRTtFQUNFLFlBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtFQUNBLFdBQUE7RUFDQSxtQkFBQTtVQUFBLFlBQUE7QUNSSjs7QURXRTtFQUNFLGNBQUE7QUNSSjs7QURPRTtFQUNFLGNBQUE7QUNSSjs7QURPRTtFQUNFLGNBQUE7QUNSSjs7QURPRTtFQUNFLGNBQUE7QUNSSjs7QURXRSwyQkFBQTs7QUFDRjtFQUNFLGFBQUE7RUFDQSw0REFBQTtFQUNBLFNBQUE7QUNSRjs7QURXQTtFQUNFLGtCQUFBO0VBQ0Esb0JBQUE7RUFBQSxhQUFBO0VBQ0EsNEJBQUE7RUFBQSw2QkFBQTtVQUFBLHNCQUFBO0VBQ0EseUJBQUE7VUFBQSxtQkFBQTtFQUNBLGVBQUE7RUFDQSxpRUFBQTtFQUFBLHlEQUFBO0VBQUEsaURBQUE7RUFBQSx5RUFBQTtFQUNBLHNCQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLHdDQUFBO0FDUkY7O0FEV0E7RUFDRSxjQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxZQUFBO0FDUkY7O0FEV0E7RUFDRSxtQkFBQTtVQUFBLFlBQUE7RUFDQSxZQUFBO0FDUkY7O0FEV0E7RUFDRSx5QkFBQTtFQUFrQyxrQ0FBQTtFQUNsQyxXQUFBO0VBQWEsaUNBQUE7RUFDYiw4QkFBQTtVQUFBLHNCQUFBO0VBQXdCLCtCQUFBO0FDTDFCOztBRFNBO0VBQ0UsWUFBQTtFQUNBLGFBQUE7RUFDQSxZQUFBO0FDTkY7O0FEU0E7RUFDRSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0EseUJBQUE7RUFDQSxZQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtBQ05GOztBRFNBO0VBQ0UseUJBQUE7QUNORiIsImZpbGUiOiJzcmMvYXBwL2RlbW8vZGFzaGJvYXJkL2NvbnN1bHRlci1jYXRlZ29yaWUvY29uc3VsdGVyLWNhdGVnb3JpZS5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImkge1xuICAgIGNvbG9yOiBibGFjaztcbiAgICBmb250LXN0eWxlOiBub3JtYWw7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5hcHAtYWxlcnQge1xuICAgICYuYWxlcnQge1xuICAgICAgICBjb2xvcjogYmxhY2s7XG4gICAgfVxufVxuXG5pbWcge1xuICAgIFxuICAgIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLnJvdyB7XG4gICAgbWFyZ2luOiAwcHg7XG59XG5cblxuLyogPT09PT09PT09PT09PT09PT09PT0gYXV0b2NvbXBsZXRlID09PT09PT09PT09PT09PT0qL1xuXG4uZHJvcGRvd24ge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgbWFyZ2luLWxlZnQ6IDAuNSU7XG59XG5cblxuLypcbi5kcm9wZG93bi1jb250ZW50IHtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjZmNmY2O1xuICAgIG1pbi13aWR0aDogMjMwcHg7XG4gICAgb3ZlcmZsb3c6IGF1dG87XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcbiAgICB6LWluZGV4OiAxO1xufSovXG5cblxuLypcbiNuZXdzZWFyY2gge1xuICAgIHdpZHRoOiAxMDAycHg7XG4gICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiAxNHB4IDEycHg7XG4gICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgLy9ib3JkZXItcmFkaXVzOiA1cHg7XG4gICAgLy9ib3JkZXItYm90dG9tOiAxcHggc29saWQgI2RkZDtcbiAgICBwYWRkaW5nLWJvdHRvbTogMTBweDtcbiAgICBib3JkZXI6IDJweCBzb2xpZCAjYmJiYmJiO1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICBmb250LWZhbWlseTogR2VvcmdpYSwgJ1RpbWVzIE5ldyBSb21hbicsIFRpbWVzLCBzZXJpZjtcbiAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuICAgIC8vcGFkZGluZzogMTRweCA3NzBweCAxMnB4IDQ1cHg7XG59Ki9cblxuLmRyb3Bkb3duLWNvbnRlbnQge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNkZGQ7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgICBtYXJnaW4tbGVmdDogMTBweDtcbiAgICBtYXJnaW4tdG9wOiAtMTBweDtcbiAgICBvdmVyZmxvdzogYXV0bztcbiAgICBib3JkZXI6IDJweCBzb2xpZCAjYmJiYmJiO1xuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICB6LWluZGV4OiAxO1xufVxuXG4uZHJvcGRvd24tY29udGVudCBkdCB7XG4gICAgY29sb3I6IGJsYWNrO1xuICAgIC8vcGFkZGluZzogMTJweCAxNnB4O1xuICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbiAgICBkaXNwbGF5OiBibG9jaztcbn1cblxuLmRyb3Bkb3duIGR0OmhvdmVyIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZGRkO1xufVxuXG4uc2hvdyB7XG4gICAgZGlzcGxheTogYmxvY2s7XG59XG5cbi5zZWFyY2gtZmlsdGVyIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtd3JhcDogd3JhcDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIHBhZGRpbmc6IDhweDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmO1xuICAgIGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gIH1cbiAgXG4gIC5maWx0ZXItY2hpcCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIG1hcmdpbjogNHB4O1xuICAgIHBhZGRpbmc6IDhweDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZTBlMGUwO1xuICAgIGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIC8qIENoYW5nZWQgdG8gcm93IHRvIGFsaWduIGNoaWxkcmVuIGhvcml6b250YWxseSAqL1xuICAgIGZsZXgtZGlyZWN0aW9uOiByb3c7IFxuICAgIC8qIEFkZCB3cmFwIGluIGNhc2UgdGhlIGNvbnRlbnRzIGRvIG5vdCBmaXQgaW4gYSBzaW5nbGUgcm93ICovXG4gICAgZmxleC13cmFwOiB3cmFwOyBcbiAgfVxuICBcbiAgLmRlc2NyaXB0aW9uIHtcbiAgICBmb250LXNpemU6IDAuOXJlbTtcbiAgICBjb2xvcjogIzY2NjtcbiAgICBtYXJnaW4tbGVmdDogOHB4OyAvKiBBZGQgc29tZSBzcGFjaW5nIGJldHdlZW4gdGhlIGRlc2NyaXB0aW9uIGFuZCBwcmVjZWRpbmcgY29udGVudCAqL1xuICB9XG4gIFxuICAuc3RhcnMge1xuICAgIGNvbG9yOiAjZDJiMzAwO1xuICAgIG1hcmdpbi1sZWZ0OiA4cHg7IC8qIEFkZCBzb21lIHNwYWNpbmcgYmV0d2VlbiB0aGUgc3RhcnMgYW5kIHByZWNlZGluZyBjb250ZW50ICovXG4gIH1cbiAgXG4gIFxuICAuY2xvc2UtYnRuIHtcbiAgICBtYXJnaW4tbGVmdDogOHB4O1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgfVxuICBcbiAgaW5wdXQge1xuICAgIGJvcmRlcjogbm9uZTtcbiAgICBvdXRsaW5lOiBub25lO1xuICAgIHBhZGRpbmc6IDhweDtcbiAgICBtYXJnaW46IDRweDtcbiAgICBmbGV4LWdyb3c6IDE7XG4gIH1cbiAgXG4gIGlucHV0OjpwbGFjZWhvbGRlciB7XG4gICAgY29sb3I6ICM5ZTllOWU7XG4gIH1cblxuICAvKiB0YWctZ3JpZC5jb21wb25lbnQuY3NzICovXG4udGFnLWdyaWQge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdChhdXRvLWZpbGwsIG1pbm1heCgxNTBweCwgMWZyKSk7XG4gIGdhcDogMTBweDtcbn1cblxuLnRhZy1pdGVtIHtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcywgdHJhbnNmb3JtIDAuMnM7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNkZGQ7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgYm94LXNoYWRvdzogMCA0cHggOHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuLnRhZy1pdGVtIGltZyB7XG4gIG1heC13aWR0aDogODAlO1xuICBtYXgtaGVpZ2h0OiAxMDBweDtcbiAgbWFyZ2luLWJvdHRvbTogNXB4O1xuICBtYXJnaW4tdG9wOiA1cHg7XG4gIHBhZGRpbmc6IDVweDtcbn1cblxuLnRhZy1pdGVtIHNwYW4ge1xuICBmbGV4LWdyb3c6IDE7XG4gIHBhZGRpbmc6IDhweDtcbn1cblxuLnRhZy1pdGVtLnNlbGVjdGVkIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiKDAsIDEwMSwgOCk7IC8qIFNlbGVjdGVkIHRhZyBiYWNrZ3JvdW5kIGNvbG9yICovXG4gIGNvbG9yOiAjZmZmOyAvKiBUZXh0IGNvbG9yIGZvciBzZWxlY3RlZCB0YWdzICovXG4gIHRyYW5zZm9ybTogc2NhbGUoMS4wNSk7IC8qIFNsaWdodGx5IHNjYWxlIHVwIG9uIGhvdmVyICovXG59XG5cblxuc2VsZWN0W211bHRpcGxlXSB7XG4gIHdpZHRoOiAyMDBweDtcbiAgaGVpZ2h0OiAxMDBweDtcbiAgcGFkZGluZzogNXB4O1xufVxuXG5idXR0b24ge1xuICBtYXJnaW4tdG9wOiAxMHB4O1xuICBwYWRkaW5nOiA1cHggMTBweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzRDQUY1MDtcbiAgY29sb3I6IHdoaXRlO1xuICBib3JkZXI6IG5vbmU7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG5idXR0b246aG92ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNDVhMDQ5O1xufVxuXG4iLCJpIHtcbiAgY29sb3I6IGJsYWNrO1xuICBmb250LXN0eWxlOiBub3JtYWw7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uYXBwLWFsZXJ0LmFsZXJ0IHtcbiAgY29sb3I6IGJsYWNrO1xufVxuXG5pbWcge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5yb3cge1xuICBtYXJnaW46IDBweDtcbn1cblxuLyogPT09PT09PT09PT09PT09PT09PT0gYXV0b2NvbXBsZXRlID09PT09PT09PT09PT09PT0qL1xuLmRyb3Bkb3duIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gIG1hcmdpbi1sZWZ0OiAwLjUlO1xufVxuXG4vKlxuLmRyb3Bkb3duLWNvbnRlbnQge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmNmY2ZjY7XG4gICAgbWluLXdpZHRoOiAyMzBweDtcbiAgICBvdmVyZmxvdzogYXV0bztcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xuICAgIHotaW5kZXg6IDE7XG59Ki9cbi8qXG4jbmV3c2VhcmNoIHtcbiAgICB3aWR0aDogMTAwMnB4O1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgYmFja2dyb3VuZC1wb3NpdGlvbjogMTRweCAxMnB4O1xuICAgIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gICAgZm9udC1zaXplOiAxNnB4O1xuICAgIC8vYm9yZGVyLXJhZGl1czogNXB4O1xuICAgIC8vYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNkZGQ7XG4gICAgcGFkZGluZy1ib3R0b206IDEwcHg7XG4gICAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgZm9udC1mYW1pbHk6IEdlb3JnaWEsICdUaW1lcyBOZXcgUm9tYW4nLCBUaW1lcywgc2VyaWY7XG4gICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICAvL3BhZGRpbmc6IDE0cHggNzcwcHggMTJweCA0NXB4O1xufSovXG4uZHJvcGRvd24tY29udGVudCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNkZGQ7XG4gIGRpc3BsYXk6IG5vbmU7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y2ZjZmNjtcbiAgbWFyZ2luLWxlZnQ6IDEwcHg7XG4gIG1hcmdpbi10b3A6IC0xMHB4O1xuICBvdmVyZmxvdzogYXV0bztcbiAgYm9yZGVyOiAycHggc29saWQgI2JiYmJiYjtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICB6LWluZGV4OiAxO1xufVxuXG4uZHJvcGRvd24tY29udGVudCBkdCB7XG4gIGNvbG9yOiBibGFjaztcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICBkaXNwbGF5OiBibG9jaztcbn1cblxuLmRyb3Bkb3duIGR0OmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2RkZDtcbn1cblxuLnNob3cge1xuICBkaXNwbGF5OiBibG9jaztcbn1cblxuLnNlYXJjaC1maWx0ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LXdyYXA6IHdyYXA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIHBhZGRpbmc6IDhweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZjtcbiAgYm9yZGVyLXJhZGl1czogMTZweDtcbn1cblxuLmZpbHRlci1jaGlwIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luOiA0cHg7XG4gIHBhZGRpbmc6IDhweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2UwZTBlMDtcbiAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICAvKiBDaGFuZ2VkIHRvIHJvdyB0byBhbGlnbiBjaGlsZHJlbiBob3Jpem9udGFsbHkgKi9cbiAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgLyogQWRkIHdyYXAgaW4gY2FzZSB0aGUgY29udGVudHMgZG8gbm90IGZpdCBpbiBhIHNpbmdsZSByb3cgKi9cbiAgZmxleC13cmFwOiB3cmFwO1xufVxuXG4uZGVzY3JpcHRpb24ge1xuICBmb250LXNpemU6IDAuOXJlbTtcbiAgY29sb3I6ICM2NjY7XG4gIG1hcmdpbi1sZWZ0OiA4cHg7XG4gIC8qIEFkZCBzb21lIHNwYWNpbmcgYmV0d2VlbiB0aGUgZGVzY3JpcHRpb24gYW5kIHByZWNlZGluZyBjb250ZW50ICovXG59XG5cbi5zdGFycyB7XG4gIGNvbG9yOiAjZDJiMzAwO1xuICBtYXJnaW4tbGVmdDogOHB4O1xuICAvKiBBZGQgc29tZSBzcGFjaW5nIGJldHdlZW4gdGhlIHN0YXJzIGFuZCBwcmVjZWRpbmcgY29udGVudCAqL1xufVxuXG4uY2xvc2UtYnRuIHtcbiAgbWFyZ2luLWxlZnQ6IDhweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuaW5wdXQge1xuICBib3JkZXI6IG5vbmU7XG4gIG91dGxpbmU6IG5vbmU7XG4gIHBhZGRpbmc6IDhweDtcbiAgbWFyZ2luOiA0cHg7XG4gIGZsZXgtZ3JvdzogMTtcbn1cblxuaW5wdXQ6OnBsYWNlaG9sZGVyIHtcbiAgY29sb3I6ICM5ZTllOWU7XG59XG5cbi8qIHRhZy1ncmlkLmNvbXBvbmVudC5jc3MgKi9cbi50YWctZ3JpZCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KGF1dG8tZmlsbCwgbWlubWF4KDE1MHB4LCAxZnIpKTtcbiAgZ2FwOiAxMHB4O1xufVxuXG4udGFnLWl0ZW0ge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzLCB0cmFuc2Zvcm0gMC4ycztcbiAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBib3gtc2hhZG93OiAwIDRweCA4cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xufVxuXG4udGFnLWl0ZW0gaW1nIHtcbiAgbWF4LXdpZHRoOiA4MCU7XG4gIG1heC1oZWlnaHQ6IDEwMHB4O1xuICBtYXJnaW4tYm90dG9tOiA1cHg7XG4gIG1hcmdpbi10b3A6IDVweDtcbiAgcGFkZGluZzogNXB4O1xufVxuXG4udGFnLWl0ZW0gc3BhbiB7XG4gIGZsZXgtZ3JvdzogMTtcbiAgcGFkZGluZzogOHB4O1xufVxuXG4udGFnLWl0ZW0uc2VsZWN0ZWQge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMDA2NTA4O1xuICAvKiBTZWxlY3RlZCB0YWcgYmFja2dyb3VuZCBjb2xvciAqL1xuICBjb2xvcjogI2ZmZjtcbiAgLyogVGV4dCBjb2xvciBmb3Igc2VsZWN0ZWQgdGFncyAqL1xuICB0cmFuc2Zvcm06IHNjYWxlKDEuMDUpO1xuICAvKiBTbGlnaHRseSBzY2FsZSB1cCBvbiBob3ZlciAqL1xufVxuXG5zZWxlY3RbbXVsdGlwbGVdIHtcbiAgd2lkdGg6IDIwMHB4O1xuICBoZWlnaHQ6IDEwMHB4O1xuICBwYWRkaW5nOiA1cHg7XG59XG5cbmJ1dHRvbiB7XG4gIG1hcmdpbi10b3A6IDEwcHg7XG4gIHBhZGRpbmc6IDVweCAxMHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNENBRjUwO1xuICBjb2xvcjogd2hpdGU7XG4gIGJvcmRlcjogbm9uZTtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbmJ1dHRvbjpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICM0NWEwNDk7XG59Il19 */");

/***/ }),

/***/ "./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.ts":
/*!*************************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.ts ***!
  \*************************************************************************************/
/*! exports provided: ConsulterCategorieComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterCategorieComponent", function() { return ConsulterCategorieComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var _CategorieService__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./CategorieService */ "./src/app/demo/dashboard/consulter-categorie/CategorieService.ts");
/* harmony import */ var src_Models_Categories__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/Models/Categories */ "./src/Models/Categories.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_fire_storage__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/fire/storage */ "./node_modules/@angular/fire/storage/index.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");









var ConsulterCategorieComponent = /** @class */ (function () {
    function ConsulterCategorieComponent(http, titleService, formBuilder, storage) {
        this.http = http;
        this.titleService = titleService;
        this.formBuilder = formBuilder;
        this.storage = storage;
        this.categorie = [];
        this.filtredcategorie = [];
        this.listeCategorieBytype = [];
        this.listeType = [];
        this.CategorieBytype = [];
        this.DemandeBytype = [];
        this.window = window;
        this.type = '';
        this.alertText = '';
        this.ValueCalim = '';
        this.reclamationColor = [];
        this.clickedIndex = -1;
        this.searching = false;
        this.typeExiste = false;
        this.clickedCategorie = new src_Models_Categories__WEBPACK_IMPORTED_MODULE_5__["Categories"]();
        this.initClaims = false;
        this.isModerateur = false;
        this.isSearching = false;
        this.ischecked = false;
        this.mycontributions = [];
        this.ClickedClaimUrl = "";
        this.ClickedClaimPosUrl = "";
        this.TagsClaim = [];
        this.isloading = false;
        this.adminGotTheRoleofTrait = false;
        this.isSubmited = false;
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
        this.ClickCategorieTags = [];
        this.tags = [];
        this.searchInput = new _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormControl"]('');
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
    ConsulterCategorieComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.titleService.setTitle('Consulter les Catégories');
        this.initializecategorie();
        this.initilaseTags();
        this.ModifyForm = this.formBuilder.group({
            nomfr: ['',],
            nomar: [''],
            pin: [''],
            urlc: [''],
            isShow: [''],
        });
        this.searchInput.valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_8__["debounceTime"])(100), // Add debounce time to avoid too many calls
        Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_8__["distinctUntilChanged"])()).subscribe(function (value) {
            _this.filtercatgorie(value);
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
    };
    ConsulterCategorieComponent.prototype.filtercatgorie = function (query) {
        console.log("filteeer");
        if (!query) {
            this.filtredcategorie = this.categorie;
        }
        else {
            console.log("filtred " + this.filtredcategorie.length);
            var lowerCaseQuery_1 = query.toLowerCase();
            this.filtredcategorie = this.categorie.filter(function (cat) {
                return cat.nomfr && cat.nomfr.toString().toLowerCase().includes(lowerCaseQuery_1);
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
    ConsulterCategorieComponent.prototype.updateSelectedFlags = function (flag) {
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
    ConsulterCategorieComponent.prototype.onTagSelected = function (tag) {
        // Check if the tag is already selected
        var index = this.ClickCategorieTags.findIndex(function (selectedTag) { return selectedTag.id === tag.id; });
        if (index === -1) {
            // Tag not selected, add it to the list
            this.ClickCategorieTags.push(tag);
        }
        else {
            // Tag already selected, remove it from the list
            this.ClickCategorieTags.splice(index, 1);
        }
        console.log("leeeen " + this.ClickCategorieTags.length);
    };
    ConsulterCategorieComponent.prototype.isSelected = function (tag) {
        return this.ClickCategorieTags.some(function (selectedTag) { return selectedTag.id === tag.id; });
    };
    ConsulterCategorieComponent.prototype.ModifierCategorie = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var tagsList_1, path, filePath, fileNameWithoutExtension_1, storageRef_1, uploadTask, categorie, result, e_1;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 4, , 5]);
                        this.isSubmited = true;
                        tagsList_1 = this.ClickCategorieTags.map(function (tag) { return tag.id; });
                        if (!this.file) return [3 /*break*/, 1];
                        console.log('hoooon ');
                        path = 'categorie-path';
                        filePath = path + "/" + this.file.name;
                        fileNameWithoutExtension_1 = this.file.name.split('.').slice(0, -1).join('.');
                        storageRef_1 = this.storage.ref(filePath);
                        uploadTask = this.storage.upload(filePath, this.file);
                        uploadTask.snapshotChanges().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_8__["finalize"])(function () {
                            storageRef_1.getDownloadURL().subscribe(function (downloadURL) { return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](_this, void 0, void 0, function () {
                                var categorie, result;
                                return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            console.log('Image uploaded. Download URL:', downloadURL);
                                            categorie = {
                                                id: this.clickedCategorie.id,
                                                pin: fileNameWithoutExtension_1,
                                                tags: tagsList_1,
                                                urlc: downloadURL,
                                                isShow: this.ischecked == false ? 0 : 1,
                                                nomar: this.ModifyForm.value.nomar,
                                                nomfr: this.ModifyForm.value.nomfr,
                                            };
                                            return [4 /*yield*/, _CategorieService__WEBPACK_IMPORTED_MODULE_4__["CategorieService"].ModifyCategorie(this.http, categorie)];
                                        case 1:
                                            result = (_a.sent());
                                            //@ts-ignore
                                            if (result.status) {
                                                document.getElementById("closeModify").click();
                                                this.showAlert("success", "Categorie modifiéer !");
                                                this.resetPage();
                                            }
                                            else {
                                                document.getElementById("closeModify").click();
                                                this.showAlert("danger", "Categorie n'est pas modifiée");
                                            }
                                            return [2 /*return*/];
                                    }
                                });
                            }); });
                        })).subscribe();
                        return [3 /*break*/, 3];
                    case 1:
                        console.log('hoooon 1');
                        categorie = {
                            id: this.clickedCategorie.id,
                            pin: this.clickedCategorie.pin,
                            tags: tagsList_1,
                            urlc: this.ModifyForm.value.urlc,
                            isShow: this.ischecked == false ? 0 : 1,
                            nomar: this.ModifyForm.value.nomar,
                            nomfr: this.ModifyForm.value.nomfr,
                        };
                        return [4 /*yield*/, _CategorieService__WEBPACK_IMPORTED_MODULE_4__["CategorieService"].ModifyCategorie(this.http, categorie)];
                    case 2:
                        result = (_a.sent());
                        //@ts-ignore
                        if (result.status) {
                            document.getElementById("closeModify").click();
                            this.showAlert("success", "Categorie modifiéer !");
                            this.resetPage();
                        }
                        else {
                            document.getElementById("closeModify").click();
                            this.showAlert("danger", "Categorie n'est pas modifiée");
                        }
                        _a.label = 3;
                    case 3:
                        this.isSubmited = false;
                        return [3 /*break*/, 5];
                    case 4:
                        e_1 = _a.sent();
                        console.log("erooor " + JSON.stringify(e_1));
                        document.getElementById("closeModify").click();
                        this.showAlert("danger", "Une ereur est survenue");
                        this.isSubmited = false;
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    ConsulterCategorieComponent.prototype.updateisShecked = function () {
        this.ischecked = !this.ischecked;
    };
    ConsulterCategorieComponent.prototype.myFunction = function () {
        document.getElementById('myDropdown').classList.toggle('show');
        var x = document.getElementById('contenuUtlisateur');
        if (x.style.display === 'none') {
            x.style.display = 'block';
        }
        else {
            x.style.display = 'none';
        }
    };
    ConsulterCategorieComponent.prototype.initilaseTags = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _CategorieService__WEBPACK_IMPORTED_MODULE_4__["CategorieService"].getAllTags(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.tags = (result.tags ? Object.values(result.tags) : []);
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterCategorieComponent.prototype.getStars = function (starCount) {
        return new Array(starCount);
    };
    ConsulterCategorieComponent.prototype.getStatus = function (status) {
        var st = "Non traitée ";
        if (status == 1) {
            st = "En Cours";
        }
        else if (status == 2) {
            st = "traitée";
        }
        return st;
    };
    ConsulterCategorieComponent.prototype.clickRec = function (cat) {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.selectedFlags = [];
                this.clickedCategorie = null;
                this.clickedAdminCatego = '';
                this.ClickCategorieTags = [];
                this.clickedCategorie = cat;
                if (this.clickedCategorie.tags) {
                    this.ClickCategorieTags = this.tags.filter(function (tag) { return _this.clickedCategorie.tags.includes(tag.id); });
                }
                // let binaryFlags = this.clickedAdminCatego.flags.toString(2); 
                // console.log(" flaaaaags "+binaryFlags)
                // for (const key in this.Flagsbinary) {
                //   if (this.Flagsbinary.hasOwnProperty(key)) {
                //     const binaryValue: number = this.Flagsbinary[key];
                //     console.log("bin val "+binaryValue +"  ")
                //     const flagSet: boolean = this.bitwiseAndBinary(binaryFlags.toString(),binaryValue.toString()) == binaryValue.toString();
                //     if (flagSet) {
                //       console.log("trrrrue "+key)
                //       this.selectedFlags.push(key);
                //     }
                //   }
                // }
                // for (let i = 0; i < binaryFlags.length; i++) {
                //   if (binaryFlags.charAt(i) === '1') {
                //     const flagKey = Object.keys(this.Flagsbinary)[i];
                //     this.selectedFlags.push(flagKey);
                //   }
                // }
                console.log("taaaaaa " + this.tags.length);
                _CategorieService__WEBPACK_IMPORTED_MODULE_4__["CategorieService"].setClaim(this.clickedCategorie);
                return [2 /*return*/];
            });
        });
    };
    ConsulterCategorieComponent.prototype.roleCheck = function (flag) {
        return this.selectedFlags.includes(flag);
    };
    ConsulterCategorieComponent.prototype.objectToBase64String = function (obj) {
        // Step 1: Convert the JavaScript object to a JSON string
        var jsonString = JSON.stringify(obj);
        // Step 2: Encode the JSON string to Base64
        var base64String = btoa(jsonString);
        return base64String;
    };
    ConsulterCategorieComponent.prototype.bitwiseAndBinary = function (binary1, binary2) {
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
    ConsulterCategorieComponent.prototype.timestampToDate = function (timestamp) {
        var date = new Date(timestamp);
        return this.valueOf(date.getDate()) + '/' + this.valueOf(date.getMonth().valueOf() + 1) + '/' + date.getFullYear() + ' - ' + this.valueOf(date.getHours()) + ':' + this.valueOf(date.getMinutes()) + ':' + this.valueOf(date.getSeconds());
    };
    ConsulterCategorieComponent.prototype.valueOf = function (i) {
        if (i < 10) {
            return '0' + i;
        }
        return i.toString();
    };
    ConsulterCategorieComponent.prototype.hoverOn = function (claimIndex) {
        this.reclamationColor[claimIndex] = 'dark';
    };
    ConsulterCategorieComponent.prototype.hoverOff = function (claimIndex) {
        if (claimIndex === this.clickedIndex) {
            this.reclamationColor[claimIndex] = 'primary';
        }
        else {
            this.reclamationColor[claimIndex] = 'light';
        }
    };
    ConsulterCategorieComponent.prototype.filterFunction = function () {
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
    ConsulterCategorieComponent.prototype.initializecategorie = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var result;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.initClaims = true;
                        return [4 /*yield*/, _CategorieService__WEBPACK_IMPORTED_MODULE_4__["CategorieService"].getAllcategories(this.http)];
                    case 1:
                        result = (_a.sent());
                        console.log("res " + result);
                        this.CategorieBytype = (result.categories ? Object.values(result.categories) : []);
                        this.typeExiste = true; // affiche les details
                        this.categorie = this.CategorieBytype.reverse();
                        this.filtredcategorie = this.categorie;
                        this.initClaims = false;
                        console.log("caaaaaaaat len " + this.categorie.length.toString());
                        return [2 /*return*/];
                }
            });
        });
    };
    ConsulterCategorieComponent.prototype.ShowModifyAdministration = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                this.ModifyForm.get('nomfr').setValue(this.clickedCategorie.nomfr);
                this.ModifyForm.get('nomar').setValue(this.clickedCategorie.nomar);
                this.ModifyForm.get('pin').setValue(this.clickedCategorie.pin);
                this.ModifyForm.get('isShow').setValue(this.clickedCategorie.isShow);
                this.clickedCategorie.isShow == 1 ? this.ischecked = true : this.ischecked = false;
                return [2 /*return*/];
            });
        });
    };
    ConsulterCategorieComponent.prototype.CheckIsChecked = function () {
        return this.ischecked;
    };
    ConsulterCategorieComponent.prototype.map = function (visible) {
        if (visible == 1) {
            return "Oui";
        }
        else {
            return 'Non';
        }
    };
    ConsulterCategorieComponent.prototype.uploadImage = function (event) {
        this.file = event.target.files[0];
    };
    ConsulterCategorieComponent.prototype.ModifyAdministrations = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var flags, tagsList, Tagss;
            var _this = this;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                try {
                    flags = this.selectedFlags.reduce(function (sum, flag) { return sum + _this.Flagsbin[flag]; }, 0);
                    tagsList = this.ClickCategorieTags.map(function (tag) { return tag.id; });
                    Tagss = tagsList.join(',');
                    // let admin: Administrations = {
                    //   id:this.clickedAdmin.id,
                    //   nip:this.clickedAdmin.nip,
                    //   Lat: this.ModifyForm.value.latitude,
                    //   Long: this.ModifyForm.value.longitutide,
                    //   categorie: this.clickedAdmin.categorie,
                    //   frnomapp: this.ModifyForm.value.nomfr,
                    //   imagefacade: "",
                    //   mail: this.ModifyForm.value.mail,
                    //   nomar: this.ModifyForm.value.nomar,
                    //   nomfr: this.ModifyForm.value.nomfr,
                    //   positionAdm: {
                    //     lat:this.ModifyForm.value.latitude,
                    //     lon:this.ModifyForm.value.longitutide,
                    //   },
                    //   flags:flags,
                    //   tel: this.ModifyForm.value.phoneNumber,
                    //   maxselec: Number(this.ModifyForm.value.maxselec),
                    //   tags:Tagss,
                    //   tagsguidefr:this.ModifyForm.value.guidefr,
                    //   tagsguidear:this.ModifyForm.value.guidear,
                    // }
                    // console.log("prenom : "+admin.tags)
                    // console.log("prenom : "+admin.flags)
                    // const result = (await CategorieService.ModifyAdministartion(this.http,admin));
                    // //@ts-ignore
                    // if(result.status){
                    //   document.getElementById("closeModify").click(); 
                    //   this.showAlert("success", "Administrateur ajouté!");
                    //   this.resetPage();
                    // } else {
                    //   document.getElementById("closeModify").click(); 
                    //   this.showAlert("danger", "Administrateur n'est pas ajouté");
                    // }
                }
                catch (e) {
                    console.log("erooor " + e);
                    document.getElementById("closeModify").click();
                    this.showAlert("danger", "Une ereur est survenue");
                }
                return [2 /*return*/];
            });
        });
    };
    ConsulterCategorieComponent.prototype.showAlert = function (type, text) {
        this.type = type;
        this.alertText = text;
        if (document.getElementById("alert"))
            document.getElementById("alert").hidden = false;
    };
    ConsulterCategorieComponent.prototype.resetPage = function () {
        this.ModifyForm.reset();
        this.selectedFlags = [];
    };
    ConsulterCategorieComponent.ctorParameters = function () { return [
        { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["Title"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormBuilder"] },
        { type: _angular_fire_storage__WEBPACK_IMPORTED_MODULE_7__["AngularFireStorage"] }
    ]; };
    ConsulterCategorieComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-consulter-categorie',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./consulter-categorie.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./consulter-categorie.component.scss */ "./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_common_http__WEBPACK_IMPORTED_MODULE_2__["HttpClient"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["Title"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__["FormBuilder"],
            _angular_fire_storage__WEBPACK_IMPORTED_MODULE_7__["AngularFireStorage"]])
    ], ConsulterCategorieComponent);
    return ConsulterCategorieComponent;
}());



/***/ }),

/***/ "./src/app/demo/dashboard/consulter-categorie/consulter-categorie.module.ts":
/*!**********************************************************************************!*\
  !*** ./src/app/demo/dashboard/consulter-categorie/consulter-categorie.module.ts ***!
  \**********************************************************************************/
/*! exports provided: ConsulterCategorieModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConsulterCategorieModule", function() { return ConsulterCategorieModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../theme/shared/shared.module */ "./src/app/theme/shared/shared.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ng-bootstrap/ng-bootstrap */ "./node_modules/@ng-bootstrap/ng-bootstrap/fesm5/ng-bootstrap.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _consulter_categorie_routing_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./consulter-categorie-routing.module */ "./src/app/demo/dashboard/consulter-categorie/consulter-categorie-routing.module.ts");
/* harmony import */ var _consulter_categorie_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./consulter-categorie.component */ "./src/app/demo/dashboard/consulter-categorie/consulter-categorie.component.ts");









var ConsulterCategorieModule = /** @class */ (function () {
    function ConsulterCategorieModule() {
    }
    ConsulterCategorieModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _consulter_categorie_routing_module__WEBPACK_IMPORTED_MODULE_7__["ConsulterCategorieRoutingModule"],
                _theme_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__["SharedModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbProgressbarModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbPopoverModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbTabsetModule"],
                _ng_bootstrap_ng_bootstrap__WEBPACK_IMPORTED_MODULE_5__["NgbCollapseModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_6__["HttpClientModule"],
            ],
            declarations: [
                _consulter_categorie_component__WEBPACK_IMPORTED_MODULE_8__["ConsulterCategorieComponent"],
            ],
            providers: [],
        })
    ], ConsulterCategorieModule);
    return ConsulterCategorieModule;
}());



/***/ })

}]);
//# sourceMappingURL=consulter-categorie-consulter-categorie-module.js.map