/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["my/first/ui5/demouiapp/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
