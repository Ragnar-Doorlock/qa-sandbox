namespace QaSandbox.Tests.Models;

/// <summary>C# version of the Interest type.</summary>
public enum Interest
{
    Manual,
    Automation,
    Performance,
    Localization,
    Api,
}

public static class InterestExtensions
{
    /// <summary>'manual', 'api', ...: the part used in test ids (interest-checkbox-manual).</summary>
    public static string Id(this Interest interest) => interest.ToString().ToLowerInvariant();

    /// <summary>How the app stores and displays the interest (same as INTEREST_LABELS in TS).</summary>
    public static string Label(this Interest interest) => interest switch
    {
        Interest.Manual => "Manual testing",
        Interest.Automation => "Automation testing",
        Interest.Performance => "Performance testing",
        Interest.Localization => "Localization testing",
        Interest.Api => "API testing",
        _ => throw new ArgumentOutOfRangeException(nameof(interest)),
    };
}
