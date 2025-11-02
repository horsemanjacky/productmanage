sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"productionrequest/test/integration/pages/MproductList",
	"productionrequest/test/integration/pages/MproductObjectPage"
], function (JourneyRunner, MproductList, MproductObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('productionrequest') + '/test/flp.html#app-preview',
        pages: {
			onTheMproductList: MproductList,
			onTheMproductObjectPage: MproductObjectPage
        },
        async: true
    });

    return runner;
});

