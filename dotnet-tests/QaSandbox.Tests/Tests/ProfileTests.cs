using Microsoft.Playwright.NUnit;
using QaSandbox.Tests.Config;
using QaSandbox.Tests.PageObjects;
using QaSandbox.Tests.TestData;
using QaSandbox.Tests.Models;
using QaSandbox.Tests.Utils;
using System.Text.Json;

namespace QaSandbox.Tests.Tests;

[TestFixture]
[Parallelizable(ParallelScope.Self)]
public class ProfileTests : PageTest
{
    private ProfilePage _profilePage = null!;

    [SetUp]
    public async Task BeforeEach()
    {
        _profilePage = new ProfilePage(Page);
        await _profilePage.GotoAsync();
        await _profilePage.ExpectLoadedAsync();
    }

    [Test]
    public async Task ShouldProceedToSummaryIfAllFieldsWereFilledWithValidData()
    {
        var user = TestUsers.ValidUser;
        await _profilePage.FillProfileAsync(
            user.FirstName,
            user.LastName,
            user.Dob,
            user.Occupation,
            user.Interests
            );
        await Expect(Page).ToHaveURLAsync(Env.SummaryPage);

        var json = await Page.EvaluateAsync<string>("() => localStorage.getItem('qa_profile')");
        var stored = JsonSerializer.Deserialize<StoredProfile>(json, new JsonSerializerOptions(JsonSerializerDefaults.Web));

        Assert.That(stored, Is.Not.Null);
        Assert.Multiple(() =>
        {
            Assert.That(stored!.FirstName, Is.EqualTo(user.FirstName));
            Assert.That(stored.LastName, Is.EqualTo(user.LastName));
            Assert.That(stored.Dob, Is.EqualTo(user.Dob));
            Assert.That(stored.Occupation, Is.EqualTo(user.Occupation.ToString()));
            Assert.That(stored.Interests, Is.EqualTo(user.Interests.Select(i => i.Label())));
        });
    }

    [Test]
    public async Task ShouldProceedToSummaryIfNamesAreWithDash()
    {
        var user = TestUsers.ValidUser;
        await _profilePage.FillProfileAsync(
            "a-a",
            "b-b",
            user.Dob,
            user.Occupation,
            user.Interests
        );
        await Expect(Page).ToHaveURLAsync(Env.SummaryPage);
    }

    [Test]
    public async Task ShouldContainProfileLogoAndTextNextToIt()
    {
        await Expect(_profilePage.ProfileLogo).ToBeVisibleAsync();
        await Expect(_profilePage.IntroMessage).ToBeVisibleAsync();
        await Expect(_profilePage.IntroBubMessage).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldDIsplayErrorsIfFieldsAreEmpty()
    {
        await _profilePage.SubmitAsync();
        await Expect(_profilePage.FirstNameError).ToBeVisibleAsync();
        await Expect(_profilePage.LastNameError).ToBeVisibleAsync();
        await Expect(_profilePage.DobError).ToBeVisibleAsync();
        await Expect(_profilePage.OccupationError).ToBeVisibleAsync();
        await Expect(_profilePage.InterestError).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldDisplayErrorsIfFirstAndLastNamesHaveSpecialSymbol()
    {
        await _profilePage.FillFirstNameAsync("aa!");
        await _profilePage.FillLastNameAsync("aa!");
        await _profilePage.SubmitAsync();
        await Expect(_profilePage.FirstNameError).ToBeVisibleAsync();
        await Expect(_profilePage.LastNameError).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldDisplayErrorsIfFirstAndLastNamesHaveSpace()
    {
        await _profilePage.FillFirstNameAsync("a a");
        await _profilePage.FillLastNameAsync("a a");
        await _profilePage.SubmitAsync();
        await Expect(_profilePage.FirstNameError).ToBeVisibleAsync();
        await Expect(_profilePage.LastNameError).ToBeVisibleAsync();
    }

    ///will FAIL
    [Test]
    public async Task ShouldDisplayErrorIfDobDateIsMoreThanCurrentDate()
    {
        await _profilePage.FillDobAsync("2039-11-12");
        await _profilePage.SubmitAsync();
        await Expect(_profilePage.DobError).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldProceedToSummaryIfOccupationAndInterestsAreFilledRandomly()
    {
        var user = TestUsers.ValidUser;

        // Enum.GetValues<T>() = every value of the enum, like OCCUPATIONS / INTERESTS in TS
        var occupation = RandomHelper.RandomItem(Enum.GetValues<Occupation>());
        var interests = RandomHelper.RandomItems(Enum.GetValues<Interest>());

        // Shows the picked values in the test output, so a failure can be reproduced
        TestContext.Out.WriteLine($"Occupation: {occupation}, interests: {string.Join(", ", interests)}");

        await _profilePage.FillProfileAsync(
            user.FirstName,
            user.LastName,
            user.Dob,
            occupation,
            interests);

        await Expect(Page).ToHaveURLAsync(Env.SummaryPage);
    }

    [Test]
    public async Task ShouldDisplayErrorIfFirstAndLAstNamesContainNumbers()
    {
        await _profilePage.FillFirstNameAsync("11");
        await _profilePage.FillLastNameAsync("22");
        await _profilePage.SubmitAsync();
        await Expect(_profilePage.FirstNameError).ToBeVisibleAsync();
        await Expect(_profilePage.LastNameError).ToBeVisibleAsync();
    }
}
