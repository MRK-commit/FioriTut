sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("my.first.ui5.demouiapp.controller.Main", {
        onInit() {
//new comment added to test git
            var localDataObj={name:"Mohan",cell:"987654321",Address:"New York",Country:"USA"};

            var localJson=new sap.ui.model.json.JSONModel(localDataObj);

            this.getView().setModel(localJson);
///////////Table data ///////////////
        var tabData =    {
  "Employees": [
    { "empId": "E001", "name": "Ravi", "age": 30, "department": "IT","country":"India" },
    { "empId": "E002", "name": "Kiran", "age": 26, "department": "HR" },
    { "empId": "E003", "name": "Anu", "age": 32, "department": "Finance" },
    { "empId": "E004", "name": "Murali", "age": 28, "department": "Development" }
  ]
}

var jsonTabData=new sap.ui.model.json.JSONModel(tabData);

this.getView().byId("idEmpTable").setModel(jsonTabData);


        },

        submit:function(){
            alert("Hello User !");
        },

        onClickFragment:function(){
            if (!this.empDialog) {
        this.empDialog = sap.ui.xmlfragment(
            "my.first.ui5.demouiapp.fragments.MyDialog",
            this
        );
        this.getView().addDependent(this.empDialog);
    }
    this.empDialog.open();
        }
    });
});