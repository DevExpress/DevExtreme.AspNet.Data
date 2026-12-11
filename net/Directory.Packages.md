# Target Frameworks Map

## Summary

[.NET 10.0](#net-100-projects)

- tfm: `net10.0`: [Assemblies: 6, Package References: 14, References: 1](#net-100-dependencies)

[.NET 11.0](#net-110-projects)

- tfm: `net11.0`: [Assemblies: 2, Package References: 7 (override version 2)](#net-110-dependencies)

[.NET Framework 4.7.2](#net-framework-472-projects)

- tfm: `net472`: [Assemblies: 5, Package References: 10, References: 4](#net-framework-472-dependencies)

## Package References (by Target Framework)

### .NET 10.0 Dependencies

TFM: `net10.0`

- `DevExpress.Xpo`
- `FluentNHibernate`
- `LinqKit.Microsoft.EntityFrameworkCore`
- `Microsoft.EntityFrameworkCore.SqlServer`
- `Microsoft.IdentityModel.Protocols.OpenIdConnect`
- `Microsoft.NET.Test.Sdk`
- `NHibernate`
- `System.Data.SqlClient`[Deprecated ->](#systemdatasqlclient-tfmnet100)
- `System.Linq.Dynamic.Core`
- `System.Text.Json`
- `xunit`
- `xunit.assert`
- `xunit.core`
- `xunit.runner.visualstudio`

### .NET 11.0 Dependencies

TFM: `net11.0`

- `LinqKit.Microsoft.EntityFrameworkCore`
- `Microsoft.EntityFrameworkCore.SqlServer`
- `Microsoft.NET.Test.Sdk`
- `Microsoft.Web.LibraryManager.Build`
- `Newtonsoft.Json`[Deprecated ->](#newtonsoftjson-tfmnet110)
- `xunit`
- `xunit.runner.visualstudio`
---
- `LinqKit.Microsoft.EntityFrameworkCore` VersionOverride=`11.0.2`[->](#linqkitmicrosoftentityframeworkcore-versionoverride1102)
- `Microsoft.EntityFrameworkCore.SqlServer` VersionOverride=`11.0.0`[->](#microsoftentityframeworkcoresqlserver-versionoverride1100)

### .NET Framework 4.7.2 Dependencies

TFM: `net472`

- `EntityFramework`
- `LinqKit.EntityFramework`
- `Newtonsoft.Json`[Deprecated ->](#newtonsoftjson-tfmnet472)
- `System.Data.SqlClient`[Deprecated ->](#systemdatasqlclient-tfmnet472)
- `System.Linq.Dynamic.Core`
- `System.Text.Json`
- `xunit`
- `xunit.assert`
- `xunit.core`
- `xunit.runner.visualstudio`

## Projects (by Target Framework)

### .NET 10.0 Projects

TFM: `net10.0`

- DevExtreme.AspNet.Data (`\DevExtreme.AspNet.Data\DevExtreme.AspNet.Data.csproj`)
- DevExtreme.AspNet.Data.Tests (`\DevExtreme.AspNet.Data.Tests\DevExtreme.AspNet.Data.Tests.csproj`)
- DevExtreme.AspNet.Data.Tests.Common (`\DevExtreme.AspNet.Data.Tests.Common\DevExtreme.AspNet.Data.Tests.Common.csproj`)
- DevExtreme.AspNet.Data.Tests.EFCore10 (`\DevExtreme.AspNet.Data.Tests.EFCore10\DevExtreme.AspNet.Data.Tests.EFCore10.csproj`)
- DevExtreme.AspNet.Data.Tests.NH (`\DevExtreme.AspNet.Data.Tests.NH\DevExtreme.AspNet.Data.Tests.NH.csproj`)
- DevExtreme.AspNet.Data.Tests.Xpo (`\DevExtreme.AspNet.Data.Tests.Xpo\DevExtreme.AspNet.Data.Tests.Xpo.csproj`)

### .NET 11.0 Projects

TFM: `net11.0`

- DevExtreme.AspNet.Data.Tests.EFCore11 (`\DevExtreme.AspNet.Data.Tests.EFCore11\DevExtreme.AspNet.Data.Tests.EFCore11.csproj`)
- Sample (`\Sample\Sample.csproj`)

### .NET Framework 4.7.2 Projects

TFM: `net472`

- DevExtreme.AspNet.Data (`\DevExtreme.AspNet.Data\DevExtreme.AspNet.Data.csproj`)
- DevExtreme.AspNet.Data.Tests (`\DevExtreme.AspNet.Data.Tests.NET4\DevExtreme.AspNet.Data.Tests.NET4.csproj`)
- DevExtreme.AspNet.Data.Tests.Common (`\DevExtreme.AspNet.Data.Tests.Common\DevExtreme.AspNet.Data.Tests.Common.csproj`)
- DevExtreme.AspNet.Data.Tests.EF6 (`\DevExtreme.AspNet.Data.Tests.EF6\DevExtreme.AspNet.Data.Tests.EF6.csproj`)
- DevExtreme.AspNet.Data.Tests.L2S (`\DevExtreme.AspNet.Data.Tests.L2S\DevExtreme.AspNet.Data.Tests.L2S.csproj`)

## Projects with dependencies provided by FrameworkReference ⚠️

### TFM: `net10.0`

#### Microsoft.NETCore.App
- `\DevExtreme.AspNet.Data.Tests.Common\DevExtreme.AspNet.Data.Tests.Common.csproj`
- `\DevExtreme.AspNet.Data.Tests.EFCore10\DevExtreme.AspNet.Data.Tests.EFCore10.csproj`
- `\DevExtreme.AspNet.Data.Tests.NH\DevExtreme.AspNet.Data.Tests.NH.csproj`
- `\DevExtreme.AspNet.Data.Tests.Xpo\DevExtreme.AspNet.Data.Tests.Xpo.csproj`
- `\DevExtreme.AspNet.Data.Tests\DevExtreme.AspNet.Data.Tests.csproj`
- `\DevExtreme.AspNet.Data\DevExtreme.AspNet.Data.csproj`

### TFM: `net11.0`

#### Microsoft.AspNetCore.App
- `\Sample\Sample.csproj`

#### Microsoft.NETCore.App
- `\DevExtreme.AspNet.Data.Tests.EFCore11\DevExtreme.AspNet.Data.Tests.EFCore11.csproj`
- `\Sample\Sample.csproj`

### TFM: `net472`

#### Microsoft.NETCore.App
- `\DevExtreme.AspNet.Data.Tests.Common\DevExtreme.AspNet.Data.Tests.Common.csproj`
- `\DevExtreme.AspNet.Data.Tests.EF6\DevExtreme.AspNet.Data.Tests.EF6.csproj`
- `\DevExtreme.AspNet.Data.Tests.L2S\DevExtreme.AspNet.Data.Tests.L2S.csproj`
- `\DevExtreme.AspNet.Data.Tests.NET4\DevExtreme.AspNet.Data.Tests.NET4.csproj`
- `\DevExtreme.AspNet.Data\DevExtreme.AspNet.Data.csproj`

## Projects with exact Versions or VersionOverrides

### TFM: `net11.0`

#### `LinqKit.Microsoft.EntityFrameworkCore` VersionOverride=`11.0.2`
- `\DevExtreme.AspNet.Data.Tests.EFCore11\DevExtreme.AspNet.Data.Tests.EFCore11.csproj`

#### `Microsoft.EntityFrameworkCore.SqlServer` VersionOverride=`11.0.0`
- `\DevExtreme.AspNet.Data.Tests.EFCore11\DevExtreme.AspNet.Data.Tests.EFCore11.csproj`
- `\Sample\Sample.csproj`

## Projects with deprecated packages ❌

### TFM: `net10.0`

#### System.Data.SqlClient tfm=`net10.0`
- `\DevExtreme.AspNet.Data.Tests.Common\DevExtreme.AspNet.Data.Tests.Common.csproj`

### TFM: `net11.0`

#### Newtonsoft.Json tfm=`net11.0`
- `\Sample\Sample.csproj`

### TFM: `net472`

#### Newtonsoft.Json tfm=`net472`
- `\DevExtreme.AspNet.Data.Tests.NET4\DevExtreme.AspNet.Data.Tests.NET4.csproj`

#### System.Data.SqlClient tfm=`net472`
- `\DevExtreme.AspNet.Data.Tests.Common\DevExtreme.AspNet.Data.Tests.Common.csproj`
- `\DevExtreme.AspNet.Data.Tests.EF6\DevExtreme.AspNet.Data.Tests.EF6.csproj`
- `\DevExtreme.AspNet.Data.Tests.L2S\DevExtreme.AspNet.Data.Tests.L2S.csproj`