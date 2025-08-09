"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultPreferencesRuntime = exports.defaultPreferences = void 0;
exports.formatAddresses = formatAddresses;
exports.findNumUniqueLabels = findNumUniqueLabels;
exports.getFileLength = getFileLength;
exports.setPreference = setPreference;
exports.configurePreferences = configurePreferences;
function formatAddresses(addresses) {
    var formatted = "";
    for (var _i = 0, addresses_1 = addresses; _i < addresses_1.length; _i++) {
        var address = addresses_1[_i];
        if (address.kind === "internal") {
            formatted += "".concat(address.firstName, ".").concat(address.lastName, "@support.ai, ");
        }
        if (address.kind === "external") {
            formatted += "".concat(address.username, "@").concat(address.domain, ", ");
        }
    }
    return formatted.slice(0, -2);
}
function findNumUniqueLabels(formattedAddresses) {
    var setOfAdressess = new Set(formattedAddresses);
    return setOfAdressess.size;
}
function getFileLength(files, filename) {
    var foundFile = files.get(filename);
    var bitEncoder = new TextEncoder();
    return bitEncoder.encode(foundFile).length;
}
function setPreference(preferences, key, value) {
    var exists = key in preferences;
    preferences[key] = value;
    return exists;
}
exports.defaultPreferences = {
    name: "Kreese",
    doNotDisturb: false,
    outOfOffice: false,
};
exports.defaultPreferencesRuntime = Object.freeze({
    name: "Kreese",
    doNotDisturb: false,
    outOfOffice: false,
});
function configurePreferences(doNotDisturb, outOfOffice, useSystemTheme, theme) {
    if (typeof outOfOffice === "string") {
        return {
            doNotDisturb: false,
            outOfOffice: false,
            useSystemTheme: doNotDisturb,
            theme: outOfOffice,
        };
    }
    else if (useSystemTheme !== undefined && theme !== undefined) {
        return {
            doNotDisturb: doNotDisturb,
            outOfOffice: outOfOffice,
            useSystemTheme: useSystemTheme,
            theme: theme,
        };
    }
    else {
        return {
            doNotDisturb: doNotDisturb,
            outOfOffice: outOfOffice,
        };
    }
}
