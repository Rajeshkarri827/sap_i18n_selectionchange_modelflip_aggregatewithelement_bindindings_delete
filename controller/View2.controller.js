sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("naruto.project5.controller.View2", {
        onShowDepartment: function () {
            MessageToast.show("You are viewing the Research & Development Department!");
        }
    });
});
