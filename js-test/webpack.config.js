"use strict";

const path = require("path");
const DefinePlugin = require("webpack").DefinePlugin;

function createConfig(filename, aspNetDataScript, cjs) {
    const definitions = {
        ASPNET_DATA_SCRIPT: JSON.stringify(aspNetDataScript)
    };

    if(cjs) {
        definitions["define"] = false;
    }

    return {
        mode: "development",
        entry: "./test.js",
        output: {
            path: __dirname,
            filename: filename
        },
        resolve: {
            // The linked packages resolve their peers (devextreme, jquery) from their own folders,
            // look in js-test first so the bundle gets the tested versions, one copy each
            modules: [ path.join(__dirname, "node_modules"), "node_modules" ]
        },
        plugins: [
            new DefinePlugin(definitions)
        ],
        devtool: false
    }
}

module.exports = [
    createConfig("test-bundle.js", "devextreme-aspnet-data/js/dx.aspnet.data.js"),
    createConfig("test-bundle-nojquery.js", "devextreme-aspnet-data-nojquery"),
    createConfig("test-bundle-nojquery-cjs.js", "devextreme-aspnet-data-nojquery", true)
];
