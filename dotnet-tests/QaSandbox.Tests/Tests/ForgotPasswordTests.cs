using Microsoft.Playwright.NUnit;
using QaSandbox.Tests.Config;
using QaSandbox.Tests.PageObjects;

namespace QaSandbox.Tests.Tests;

[TestFixture]
[Parallelizable(ParallelScope.Self)]
public class ForgotPasswordTests : PageTest
{
    private const string InvalidEmail = "not-an-email";

    private ForgotPasswordPage _forgotPasswordPage = null!;

    [SetUp]
    public async Task BeforeEach()
    {
        _forgotPasswordPage = new ForgotPasswordPage(Page);
        await _forgotPasswordPage.GotoAsync();
        await _forgotPasswordPage.ExpectLoadedAsync();
    }

    [Test]
    public async Task ShouldResetPassword()
    {
        await _forgotPasswordPage.ResetPassword(Env.Email);
        await Expect(_forgotPasswordPage.SuccessMessage).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldGoBackToLoginPage()
    {
        await _forgotPasswordPage.GoBackButton.ClickAsync();
        await Expect(Page).ToHaveURLAsync(Env.LandingPage);
    }

    [Test]
    public async Task ShouldDisplayErrorifEmailIsEmpty()
    {
        await _forgotPasswordPage.SubmitButton.ClickAsync();
        await Expect(_forgotPasswordPage.EmailError).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldDisplayErrorIfEmailIsIncorrect()
    {
        await _forgotPasswordPage.ResetPassword("some-email@gmail.com");
        await Expect(_forgotPasswordPage.EmailError).ToBeVisibleAsync();
    }
    
    [Test]
    public async Task ShouldDisplayErrorIfEmailIsInvalid()
    {
        await _forgotPasswordPage.ResetPassword("definitely-not-email");
        await Expect(_forgotPasswordPage.EmailError).ToBeVisibleAsync();
    }

}
