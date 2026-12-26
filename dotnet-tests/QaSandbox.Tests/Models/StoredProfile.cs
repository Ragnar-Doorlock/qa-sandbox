namespace QaSandbox.Tests.Models;

/// <summary>How the app saves the profile in localStorage ('qa_profile').</summary>
public record StoredProfile(
    string FirstName,
    string LastName,
    string Dob,
    string Occupation,
    List<string> Interests);
