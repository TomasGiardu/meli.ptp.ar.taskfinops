/*global QUnit*/

sap.ui.define([
	"meliptpartaskfinops/workflow-ui-module/controller/melitaskfinops.controller"
], function (Controller) {
	"use strict";

	QUnit.module("melitaskfinops Controller");

	QUnit.test("I should test the melitaskfinops controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
