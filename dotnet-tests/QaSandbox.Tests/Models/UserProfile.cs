namespace QaSandbox.Tests.Models;

/// <summary>
/// Shape of the profile data: the C# version of `type ValidUser` in valid-user.ts.
/// A `record` is a class for data: read-only properties, compared by value, readable ToString().
/// </summary>
public record UserProfile(
    string FirstName,
    string LastName,
    string Dob,                       // 'yyyy-MM-dd', same format the date input uses
    Occupation Occupation,
    IReadOnlyList<Interest> Interests);
