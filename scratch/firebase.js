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
exports.isFirebaseConfigured = exports.db = exports.auth = exports.firebaseApp = exports.firebaseConfig = void 0;
exports.createUserSecondary = createUserSecondary;
var app_1 = require("firebase/app");
var auth_1 = require("firebase/auth");
var firestore_1 = require("firebase/firestore");
exports.firebaseConfig = {
    apiKey: "AIzaSyCnm5vRwE7Cm7CTF9tuLIUmfefd9oWgYDo",
    authDomain: "hr-entec.firebaseapp.com",
    projectId: "hr-entec",
    storageBucket: "hr-entec.firebasestorage.app",
    messagingSenderId: "539558143909",
    appId: "1:539558143909:web:5f491a516d042e5dad6a4c",
    measurementId: "G-4LZR8R521N",
};
exports.firebaseApp = (0, app_1.getApps)().length ? (0, app_1.getApp)() : (0, app_1.initializeApp)(exports.firebaseConfig);
exports.auth = (0, auth_1.getAuth)(exports.firebaseApp);
exports.db = (0, firestore_1.getFirestore)(exports.firebaseApp);
exports.isFirebaseConfigured = true;
/**
 * Create a Firebase Auth user WITHOUT signing the admin out of the current session.
 * Uses a secondary Firebase app instance that is destroyed right after.
 */
function createUserSecondary(email, password) {
    return __awaiter(this, void 0, void 0, function () {
        var tmpName, tmpApp, tmpAuth, cred, _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    tmpName = "tmp-create-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 8));
                    tmpApp = (0, app_1.initializeApp)(exports.firebaseConfig, tmpName);
                    tmpAuth = (0, auth_1.getAuth)(tmpApp);
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, , 3, 10]);
                    return [4 /*yield*/, (0, auth_1.createUserWithEmailAndPassword)(tmpAuth, email, password)];
                case 2:
                    cred = _c.sent();
                    return [2 /*return*/, cred.user.uid];
                case 3:
                    _c.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, tmpAuth.signOut()];
                case 4:
                    _c.sent();
                    return [3 /*break*/, 6];
                case 5:
                    _a = _c.sent();
                    return [3 /*break*/, 6];
                case 6:
                    _c.trys.push([6, 8, , 9]);
                    return [4 /*yield*/, (0, app_1.deleteApp)(tmpApp)];
                case 7:
                    _c.sent();
                    return [3 /*break*/, 9];
                case 8:
                    _b = _c.sent();
                    return [3 /*break*/, 9];
                case 9: return [7 /*endfinally*/];
                case 10: return [2 /*return*/];
            }
        });
    });
}
