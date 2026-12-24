using Microsoft.Playwright;
using QaSandbox.Tests.Config;

namespace QaSandbox.Tests.PageObjects;

public class ForgotPasswordPage : BasePage
{
    public override ILocator Root => Page.GetByTestId("forgot-password-form");
    public ILocator EmailInput => Page.GetByTestId("forgot-email-input");
    public ILocator EmailError => Page.GetByTestId("forgot-email-error");
    public ILocator SubmitButton => Page.GetByTestId("reset-password-button");
    public ILocator SuccessMessage => Page.GetByTestId("reset-success-message");
    public ILocator GoBackButton => Page.GetByTestId("back-to-login-button");

    public ForgotPasswordPage(IPage page) : base(page) { }

    public async Task GotoAsync() => await Page.GotoAsync(Env.ForgotPasswordPage);

    public async Task FillEmailAsync(string email) => await EmailInput.FillAsync(email);

    public async Task SubmitAsync() => await SubmitButton.ClickAsync();

    public async Task ResetPassword(string email)
    {
        await FillEmailAsync(email);
        await SubmitAsync();
    }

    public async Task GoBack() => await GoBackButton.ClickAsync();
}
