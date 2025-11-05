sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("naruto.project5.controller.View3", {
        onMarkCompleted: function () {
            MessageToast.show("Project marked as completed successfully!");
        }
    });
});
