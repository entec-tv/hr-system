"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.minutesBetween = minutesBetween;
exports.calcEmployeeDeductions = calcEmployeeDeductions;
/** Minutes between two HH:MM strings (b - a). Returns 0 if invalid or negative. */
function minutesBetween(a, b) {
    if (!a || !b)
        return 0;
    var _a = a.split(":").map(Number), ah = _a[0], am = _a[1];
    var _b = b.split(":").map(Number), bh = _b[0], bm = _b[1];
    if ([ah, am, bh, bm].some(Number.isNaN))
        return 0;
    var diff = bh * 60 + bm - (ah * 60 + am);
    return diff > 0 ? diff : 0;
}
function inMonth(date, month) {
    return (date === null || date === void 0 ? void 0 : date.slice(0, 7)) === month;
}
function workingDaysInMonth(month) {
    // count Sun..Thu by default
    var _a = month.split("-").map(Number), y = _a[0], m = _a[1];
    var days = new Date(y, m, 0).getDate();
    var n = 0;
    for (var d = 1; d <= days; d++) {
        var wd = new Date(y, m - 1, d).getDay(); // 0 sun..6 sat
        if (wd !== 5 && wd !== 6)
            n++; // exclude Fri/Sat
    }
    return n;
}
function calcEmployeeDeductions(opts) {
    var employeeId = opts.employeeId, baseSalary = opts.baseSalary, month = opts.month, attendance = opts.attendance, leaves = opts.leaves, settings = opts.settings;
    // --- Approved leaves (this month) ---
    var approved = leaves.filter(function (l) { return l.employeeId === employeeId && l.status === "موافق عليها"; });
    var leaveDaysSet = new Set();
    for (var _i = 0, approved_1 = approved; _i < approved_1.length; _i++) {
        var l = approved_1[_i];
        if (l.isPermission)
            continue;
        var ds = expandDates(l.from, l.to).filter(function (d) { return inMonth(d, month); });
        ds.forEach(function (d) { return leaveDaysSet.add(d); });
    }
    // --- Late ---
    var empAtt = attendance.filter(function (a) { return a.employeeId === employeeId && inMonth(a.date, month); });
    var lateMinutes = 0;
    var _loop_1 = function (a) {
        if (!a.checkIn)
            return "continue";
        // Skip late calculation if day is fully covered by an approved leave
        if (leaveDaysSet.has(a.date))
            return "continue";
        var effectiveStart = settings.workStart;
        var perm = approved.find(function (l) { return l.isPermission && l.from === a.date; });
        if (perm && perm.startTime && perm.endTime) {
            if (perm.startTime <= settings.workStart) {
                effectiveStart = perm.endTime;
            }
        }
        var late = minutesBetween(effectiveStart, a.checkIn);
        var beyondGrace = late - (settings.lateMinutes || 0);
        if (beyondGrace > 0)
            lateMinutes += beyondGrace;
    };
    for (var _a = 0, empAtt_1 = empAtt; _a < empAtt_1.length; _a++) {
        var a = empAtt_1[_a];
        _loop_1(a);
    }
    var lateDeduction = Math.round(lateMinutes * (settings.lateDeductionPerMinute || 0));
    // Per-day rate for unpaid leave & absence
    var dayRate = settings.unpaidLeavePerDay && settings.unpaidLeavePerDay > 0
        ? settings.unpaidLeavePerDay
        : baseSalary / (settings.workingDaysPerMonth || 26);
    // --- Unpaid leave deduction ---
    var unpaidDays = 0;
    var unpaidDeduction = 0;
    for (var _b = 0, approved_2 = approved; _b < approved_2.length; _b++) {
        var l = approved_2[_b];
        if (l.isPermission)
            continue;
        if (!(l.unpaid || l.type === "بدون راتب"))
            continue;
        // only count days that fall in this month
        var d = daysOverlappingMonth(l.from, l.to, month);
        if (d <= 0)
            continue;
        unpaidDays += d;
        if (typeof l.deductionAmount === "number" && l.deductionAmount > 0) {
            unpaidDeduction += l.deductionAmount;
        }
        else {
            unpaidDeduction += Math.round(d * dayRate);
        }
    }
    // --- Permission deduction ---
    var permissionMinutes = 0;
    var permissionDeduction = 0;
    for (var _c = 0, approved_3 = approved; _c < approved_3.length; _c++) {
        var l = approved_3[_c];
        if (!l.isPermission)
            continue;
        if (!inMonth(l.from, month))
            continue;
        var mins = minutesBetween(l.startTime || "", l.endTime || "");
        permissionMinutes += mins;
        if (typeof l.deductionAmount === "number" && l.deductionAmount > 0) {
            permissionDeduction += l.deductionAmount;
        }
        else {
            permissionDeduction += Math.round(mins * (settings.permissionDeductionPerMinute || 0));
        }
    }
    // --- Absence: working days in month minus attended minus approved leave days ---
    var totalWorking = workingDaysInMonth(month);
    var attendedDates = new Set(empAtt.map(function (a) { return a.date; }));
    var consideredDays = new Set(__spreadArray(__spreadArray([], attendedDates, true), leaveDaysSet, true));
    // Count working days in month that are not covered
    var _d = month.split("-").map(Number), y = _d[0], mm = _d[1];
    var today = new Date();
    var absenceDays = 0;
    var endDay = (today.getFullYear() === y && today.getMonth() + 1 === mm)
        ? today.getDate()
        : new Date(y, mm, 0).getDate();
    for (var d = 1; d <= endDay; d++) {
        var date = new Date(y, mm - 1, d);
        var wd = date.getDay();
        if (wd === 5 || wd === 6)
            continue;
        var key = "".concat(y, "-").concat(String(mm).padStart(2, "0"), "-").concat(String(d).padStart(2, "0"));
        if (!consideredDays.has(key))
            absenceDays++;
    }
    void totalWorking;
    var absencePerDay = settings.absenceDeductionPerDay && settings.absenceDeductionPerDay > 0
        ? settings.absenceDeductionPerDay
        : dayRate;
    var absenceDeduction = Math.round(absenceDays * absencePerDay);
    var total = lateDeduction + absenceDeduction + unpaidDeduction + permissionDeduction;
    var breakdown = "\u062A\u0623\u062E\u064A\u0631: ".concat(lateMinutes, "\u062F (").concat(lateDeduction, ") \u2014 \u063A\u064A\u0627\u0628: ").concat(absenceDays, "\u064A (").concat(absenceDeduction, ") \u2014 \u0628\u062F\u0648\u0646 \u0631\u0627\u062A\u0628: ").concat(unpaidDays, "\u064A (").concat(unpaidDeduction, ") \u2014 \u0623\u0630\u0648\u0646\u0627\u062A: ").concat(permissionMinutes, "\u062F (").concat(permissionDeduction, ")");
    return {
        lateMinutes: lateMinutes,
        lateDeduction: lateDeduction,
        absenceDays: absenceDays,
        absenceDeduction: absenceDeduction,
        unpaidDays: unpaidDays,
        unpaidDeduction: unpaidDeduction,
        permissionMinutes: permissionMinutes,
        permissionDeduction: permissionDeduction,
        total: total,
        breakdown: breakdown,
    };
}
function expandDates(from, to) {
    if (!from || !to)
        return [];
    var out = [];
    var start = new Date(from + "T00:00:00Z");
    var end = new Date(to + "T00:00:00Z");
    if (isNaN(+start) || isNaN(+end))
        return [];
    var d = new Date(start);
    while (d <= end) {
        out.push(d.toISOString().slice(0, 10));
        d.setUTCDate(d.getUTCDate() + 1);
    }
    return out;
}
function daysOverlappingMonth(from, to, month) {
    return expandDates(from, to).filter(function (d) { return inMonth(d, month); }).length;
}
