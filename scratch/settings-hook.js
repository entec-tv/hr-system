"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.defaultSettings = void 0;
exports.useSettings = useSettings;
exports.loadSettings = loadSettings;
var react_1 = require("react");
var use_collection_1 = require("./use-collection");
var firestore_1 = require("firebase/firestore");
var firebase_1 = require("./firebase");
exports.defaultSettings = {
    companyName: "EN TEC",
    taxNumber: "",
    address: "القاهرة، مصر",
    currency: "ج.م",
    payDay: 25,
    insuranceRate: 11,
    taxRate: 10,
    workStart: "09:00",
    workEnd: "17:00",
    lateMinutes: 10,
    workDays: "الأحد - الخميس",
    lateDeductionPerMinute: 2,
    absenceDeductionPerDay: 0,
    unpaidLeavePerDay: 0,
    permissionDeductionPerMinute: 1,
    workingDaysPerMonth: 26,
};
function useSettings() {
    var _a = (0, react_1.useState)(exports.defaultSettings), settings = _a[0], setSettings = _a[1];
    var _b = (0, react_1.useState)(true), loading = _b[0], setLoading = _b[1];
    (0, react_1.useEffect)(function () {
        var ref = (0, firestore_1.doc)(firebase_1.db, "settings_doc", "general");
        var unsub = (0, firestore_1.onSnapshot)(ref, function (snap) {
            if (snap.exists()) {
                setSettings(__assign(__assign({}, exports.defaultSettings), snap.data()));
            }
            setLoading(false);
        }, function () { return setLoading(false); });
        return function () { return unsub(); };
    }, []);
    return { settings: settings, loading: loading };
}
function loadSettings() {
    return __awaiter(this, void 0, void 0, function () {
        var d;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, use_collection_1.getDocOnce)("settings_doc", "general")];
                case 1:
                    d = _a.sent();
                    return [2 /*return*/, __assign(__assign({}, exports.defaultSettings), (d || {}))];
            }
        });
    });
}
