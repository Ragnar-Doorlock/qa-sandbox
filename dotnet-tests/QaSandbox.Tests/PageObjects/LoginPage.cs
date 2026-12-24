using Microsoft.Playwright;
using QaSandbox.Tests.Config;

namespace QaSandbox.Tests.PageObjects;

public class LoginPage : BasePage
{
    public override ILocator Root => Page.GetByTestId("login-form");
    public ILocator EmailInput => Page.GetByTestId("login-email-input");
    public ILocator EmailError => Page.GetByTestId("login-email-error");
    public ILocator PasswordInput => Page.GetByTestId("login-password-input");
    public ILocator PasswordError => Page.GetByTestId("login-password-error");
    public ILocator ForgotPasswordLink => Page.GetByTestId("forgot-password-link");
    public ILocator SubmitButton => Page.GetByTestId("login-submit-button");

    public LoginPage(IPage page) : base(page) { }

    public async Task GotoAsync() => await Page.GotoAsync(Env.LandingPage);

    public async Task FillEmailAsync(string email) => await EmailInput.FillAsync(email);

    public async Task FillPasswordAsync(string password) => await PasswordInput.FillAsync(password);

    public async Task SubmitAsync() => await SubmitButton.ClickAsync();

    public async Task LoginAsync(string email, string password)
    {
        await FillEmailAsync(email);
        await FillPasswordAsync(password);
        await SubmitAsync();
    }

    public async Task OpenForgotPasswordAsync() => await ForgotPasswordLink.ClickAsync();
}
