"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var test_1 = require("@playwright/test");
var Login_1 = require("../page-objects/Login");
var Dashboard_1 = require("../page-objects/Dashboard");
var Cart_1 = require("../page-objects/Cart");
var UserDetails_1 = require("../page-objects/UserDetails");
var Summary_1 = require("../page-objects/Summary");
(0, test_1.test)('Page Playwright test', function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var username, password, productName, login, dashboard, cart, userDetails, summary;
    var page = _b.page;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                username = "standard_user";
                password = "secret_sauce";
                productName = 'Sauce Labs Backpack';
                login = new Login_1.Login(page);
                return [4 /*yield*/, login.goto()];
            case 1:
                _c.sent();
                return [4 /*yield*/, login.validLogin(username, password)];
            case 2:
                _c.sent();
                dashboard = new Dashboard_1.Dashboard(page);
                return [4 /*yield*/, dashboard.selectProduct(productName)];
            case 3:
                _c.sent();
                return [4 /*yield*/, dashboard.moveToCart()];
            case 4:
                _c.sent();
                cart = new Cart_1.Cart(page);
                return [4 /*yield*/, cart.getChecked()];
            case 5:
                _c.sent();
                return [4 /*yield*/, cart.onCheckout()];
            case 6:
                _c.sent();
                userDetails = new UserDetails_1.UserDetails(page);
                return [4 /*yield*/, userDetails.enterDetails("Sreeja", "Anil", "680308")];
            case 7:
                _c.sent();
                return [4 /*yield*/, userDetails.clickContinue()];
            case 8:
                _c.sent();
                summary = new Summary_1.Summary(page);
                return [4 /*yield*/, summary.getSummary()];
            case 9:
                _c.sent();
                return [4 /*yield*/, summary.clickFinish()];
            case 10:
                _c.sent();
                return [4 /*yield*/, (0, test_1.expect)(page.locator(".complete-header")).toHaveText("Thank you for your order!")];
            case 11:
                _c.sent();
                return [4 /*yield*/, page.pause()];
            case 12:
                _c.sent(); // optional
                return [2 /*return*/];
        }
    });
}); });
