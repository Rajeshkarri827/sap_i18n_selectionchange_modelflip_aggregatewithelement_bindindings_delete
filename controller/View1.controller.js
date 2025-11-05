sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/core/Fragment"
], function (Controller, JSONModel, MessageToast,Fragment) {
    "use strict";

    return Controller.extend("naruto.project5.controller.View1", {
        onInit: function () {
            
            this.oModel = new JSONModel("../model/data.json");
            this.flipModel = new JSONModel("../model/data2.json");

            this.getView().setModel(this.oModel);

            this.index = undefined; 
        },

        onOpenDialog: function () {
            var oView = this.getView();

            // if (!this.pDialog) {
            //     this.pDialog = Fragment.load({
            //         id: oView.getId(),
            //         name: "naruto.project5.fragments.dialog",
            //         controller: this
            //     }).then(function (oDialog) {
            //         oView.addDependent(oDialog);
            //         oDialog.open();
            //         return oDialog;
            //     });
            // } else {
            //     this.pDialog.then(function (oDialog) {
            //         oDialog.open();
            //     });
            // }

         if (!this.pDialog) {
                   this.pDialog=this.loadFragment({
                       name:"naruto.project5.fragments.dialog"
                   });
 
               }
               this.pDialog.then(function (tDailog) {
                   tDailog.open();
               }.bind(this)
            );
         },

       
 

        onClick: function () {
            this.pDialog.then(function (oDialog) {
                oDialog.close();
            });
        },

        onSelectEmployee: function (oEvent) {
            var oSelectedItem = oEvent.getParameter("listItem");
            var oContext = oSelectedItem.getBindingContext();
            this.byId("empForm").bindElement({
                path: oContext.getPath()
            });
            this.index = parseInt(oContext.getPath().split("/")[2]);
        },

        onDeleteEmployee: function () {
            if (this.index === undefined) {
                MessageToast.show("Please select a row");
                return;
            }
            var aData = this.oModel.getProperty("/employees");
            aData.splice(this.index, 1);
            this.oModel.setProperty("/employees", aData);
            this.index = undefined;
            MessageToast.show("Employee deleted successfully");
        },

        onSwitchModel: function (oEvent) {
            var bSwitchState = oEvent.getParameter("state"); 
            var oView = this.getView();

            if (bSwitchState) {
                oView.setModel(this.oModel);   
            } else {
                oView.setModel(this.flipModel); 
            }
        }
    });
});



