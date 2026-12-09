"use strict";

const path = require("path");
const DefinePlugin = require("webpack").DefinePlugin;

module.exports = function(env) {
    const definitions = {
        ASPNET_DATA_SCRIPT: JSON.stringify(Boolean(env.NOJQUERY)
            ? "devextreme-aspnet-data-nojquery"
            : "devextreme-aspnet-data/js/dx.aspnet.data.js"
        )
    };

    if(Boolean(env.CJS)) {
        definitions["define"] = false;
    }

    return {
        mode: "development",
        entry: "./test.js",
        output: {
            path: __dirname,
            filename: "test-bundle.js"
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
};
