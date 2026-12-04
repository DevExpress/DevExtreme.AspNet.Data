"use strict";

module.exports = function(config) {
    var options = {
        basePath: "",
        // pnpm doesn't place karma-* next to karma, so auto-loading finds nothing
        plugins: [
            require("karma-chrome-launcher"),
            require("karma-coverage"),
            require("karma-qunit")
        ],
        frameworks: [ "qunit" ],
        reporters: [ "dots" ],
        browsers: [ "ChromeHeadless" ],
        singleRun: true
    };

    if(config.bundled) {
        options.files = [ "test-bundle.js" ];
    } else {
        options.files = require("./test-deps.js");
        options.files.push(
            "test.js"
        );
        options.preprocessors = {
            "../packages/devextreme-aspnet-data/js/*.js": "coverage"
        };
        options.reporters.push("coverage");
        options.coverageReporter = {
            reporters: [
                {
                    type: "lcovonly",
                    dir: "coverage",
                    subdir: "."
                },
                { type: "text-summary" },
            ]
        };
    }

    config.set(options);
};
