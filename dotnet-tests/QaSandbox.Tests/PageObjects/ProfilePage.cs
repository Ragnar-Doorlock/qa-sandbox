using Microsoft.Playwright;
using QaSandbox.Tests.Config;
using QaSandbox.Tests.Models;

namespace QaSandbox.Tests.PageObjects;

public class ProfilePage : BasePage
{
    public override ILocator Root => Page.GetByTestId("profile-form");
    public ILocator FirstNameInput => Page.GetByTestId("profile-first-name-input");
    public ILocator LastNameInput => Page.GetByTestId("profile-last-name-input");
    public ILocator DobInput => Page.GetByTestId("profile-dob-input");
    public ILocator OccupationInput => Page.GetByTestId("profile-occupation-select");
    public ILocator SubmitButton => Page.GetByTestId("profile-submit-button");
    public ILocator FirstNameError => Page.GetByTestId("profile-first-name-error");
    public ILocator LastNameError => Page.GetByTestId("profile-last-name-error");
    public ILocator DobError => Page.GetByTestId("profile-dob-error");
    public ILocator OccupationError => Page.GetByTestId("profile-occupation-error");
    public ILocator InterestError => Page.GetByTestId("profile-interests-error");
    public ILocator ProfileLogo => Page.GetByTestId("profile-logo");
    public ILocator Header => ProfileLogo.Locator("xpath=..");
    public ILocator IntroMessage => Header.Locator("h1");
    public ILocator IntroBubMessage => Header.Locator("p");

    public ProfilePage(IPage page) : base(page) { }

    public async Task GotoAsync() => await Page.GotoAsync(Env.ProfilePage);

    /// <summary>Checkbox for any interest, built from the test id pattern.</summary>
    public ILocator InterestCheckbox(Interest interest) =>
        Page.GetByTestId($"interest-checkbox-{interest.Id()}");

    public async Task FillFirstNameAsync(string firstName) => await FirstNameInput.FillAsync(firstName);

    public async Task FillLastNameAsync(string lastName) => await LastNameInput.FillAsync(lastName);

    /// <param name="date">'yyyy-MM-dd'</param>
    public async Task FillDobAsync(string date) => await DobInput.FillAsync(date);

    public async Task SelectOccupationAsync(Occupation occupation) =>
        await OccupationInput.SelectOptionAsync(occupation.ToString());

    public async Task SelectInterestsAsync(IEnumerable<Interest> interests)
    {
        foreach (var interest in interests)
        {
            await InterestCheckbox(interest).CheckAsync();
        }
    }

    public async Task SubmitAsync() => await SubmitButton.ClickAsync();

    public async Task FillProfileAsync(
        string firstName,
        string lastName,
        string dob,
        Occupation occupation,
        IEnumerable<Interest> interests)
    {
        await FillFirstNameAsync(firstName);
        await FillLastNameAsync(lastName);
        await FillDobAsync(dob);
        await SelectOccupationAsync(occupation);
        await SelectInterestsAsync(interests);
        await SubmitAsync();
    }
}
