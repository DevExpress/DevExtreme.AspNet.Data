"use strict";

const fs = require("fs");
const path = require("path");

const README = `# DevExtreme ASP.NET Data

jQuery-free version of [devextreme-aspnet-data](https://www.npmjs.com/package/devextreme-aspnet-data).

## Software Bill of Materials (SBOM)

[Download the SBOM file for this package](https://sbom.devexpress.com/npm/devextreme-aspnet-data-nojquery/6.0.1)

Refer to the following help topic for additional information: [Software Bill of Materials (SBOM) for DevExpress .NET assemblies/NuGet packages, JavaScript, VCL and other redistributable artifacts](https://www.devexpress.com/go/DevExpress_Security_SBOM.aspx).

See Also: [Information Security](https://www.devexpress.com/support/information-security.xml) | [Security - What You Need to Know](https://docs.devexpress.com/GeneralInformation/403365/security/security)
`;

const AJAX_SETTINGS_SURROGATE = `{
        cache?: boolean;
        contentType?: any;
        data?: any;
        dataType?: string;
        headers?: { [key: string]: any; };
        method?: string;
        password?: string;
        timeout?: number;
        url?: string;
        username?: string;
        xhrFields?: { [key: string]: any; };
    }`;

const sourcePath = path.join(__dirname, "../packages/devextreme-aspnet-data/js");
const outputPath = path.join(__dirname, "../packages/devextreme-aspnet-data-nojquery");

fs.writeFileSync(
    path.join(outputPath, "index.js"),
    fs.readFileSync(path.join(sourcePath, "dx.aspnet.data.js"), "utf-8")
        .replace(/\brequire\("jquery"\).Deferred/g, `require("devextreme/core/utils/deferred").Deferred`)
        .replace(/\brequire\("jquery"\).extend/g, `require("devextreme/core/utils/extend").extend`)
        .replace(/DevExpress\.data\.AspNet = [^]+?\)/, `throw "This script should be used with an AMD or CommonJS loader"`)
        .replace(/\/\* global .+?\*\//, "/* global define, module, require */")
);

fs.writeFileSync(
    path.join(outputPath, "index.d.ts"),
    fs.readFileSync(path.join(sourcePath, "dx.aspnet.data.d.ts"), "utf-8")
        .replace("JQueryAjaxSettings", AJAX_SETTINGS_SURROGATE)
        .replace("JQueryXHR", "XMLHttpRequest")
);

fs.writeFileSync(
    path.join(__dirname, "../js-test/check-ts-compilation.nojquery.ts"),
    fs.readFileSync(path.join(__dirname, "../js-test/check-ts-compilation.ts"), "utf-8")
        .replace("devextreme-aspnet-data/js/dx.aspnet.data", "devextreme-aspnet-data-nojquery")
);

fs.writeFileSync(path.join(outputPath, "README.md"), README);

fs.copyFileSync(
    path.join(__dirname, "../LICENSE"),
    path.join(outputPath, "LICENSE")
);
