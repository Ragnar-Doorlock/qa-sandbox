using QaSandbox.Tests.Models;

namespace QaSandbox.Tests.TestData;

/// <summary>C# version of `validUser` in valid-user.ts.</summary>
public static class TestUsers
{
    public static readonly UserProfile ValidUser = new(
        FirstName: "Noname",
        LastName: "Anon",
        Dob: "2001-09-11",
        Occupation: Occupation.Engineer,
        Interests:
        [
            Interest.Manual,
            Interest.Automation,
            Interest.Performance,
            Interest.Localization,
            Interest.Api,
        ]);
}
