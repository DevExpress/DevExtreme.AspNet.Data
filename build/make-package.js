"use strict";

const fs = require("fs");
const path = require("path");

const outputPath = path.join(__dirname, "../packages/devextreme-aspnet-data");

[ "README.md", "LICENSE" ].forEach(fileName => fs.copyFileSync(
    path.join(__dirname, "..", fileName),
    path.join(outputPath, fileName)
));
