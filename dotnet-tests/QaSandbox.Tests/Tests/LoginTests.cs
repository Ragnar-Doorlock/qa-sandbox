using Microsoft.Playwright.NUnit;
using QaSandbox.Tests.Config;
using QaSandbox.Tests.PageObjects;

namespace QaSandbox.Tests.Tests;

// test.describe('Login page')  ->  a class with [TestFixture]
// PageTest (from Microsoft.Playwright.NUnit) gives every test a fresh `Page`, like the `page` fixture in TS
[TestFixture]
[Parallelizable(ParallelScope.Self)]
public class LoginTests : PageTest
{
    private const string InvalidEmail = "not-an-email";
    private const string InvalidPassword = "123";

    private LoginPage _loginPage = null!;

    // test.beforeAll  ->  [OneTimeSetUp]  (runs once before all tests in this class)
    [OneTimeSetUp]
    public void BeforeAll()
    {
        // e.g. create test data via API
    }

    // test.beforeEach  ->  [SetUp]  (runs after PageTest's own setup, so Page already exists)
    [SetUp]
    public async Task BeforeEach()
    {
        _loginPage = new LoginPage(Page);
        await _loginPage.GotoAsync();
        await _loginPage.ExpectLoadedAsync();
    }

    // test('...')  ->  [Test] method
    [Test]
    public async Task ShouldLoginWithValidCredentials()
    {
        await _loginPage.LoginAsync(Env.Email, Env.Password);
        await Expect(Page).ToHaveURLAsync(Env.ProfilePage);
    }

    [Test]
    public async Task ShouldDisplayErrorIfEmailIsInvalid()
    {
        await _loginPage.LoginAsync(InvalidEmail, Env.Password);
        await Expect(_loginPage.EmailError).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldDisplayErrorIfPasswordIsInvalid()
    {
        await _loginPage.LoginAsync(Env.Email, InvalidPassword);
        await Expect(_loginPage.PasswordError).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldDisplayErrorsIfPasswordAndEmailAreNotFilledIn()
    {
        await _loginPage.SubmitAsync();
        await Expect(_loginPage.EmailError).ToBeVisibleAsync();
        await Expect(_loginPage.PasswordError).ToBeVisibleAsync();
    }

    [Test]
    public async Task ShouldOpenForgotPasswordPage()
    {
        await _loginPage.OpenForgotPasswordAsync();
        await Expect(Page).ToHaveURLAsync(Env.ForgotPasswordPage);
    }

    // test.skip  ->  [Ignore("reason")]
    // test.afterEach / afterAll  ->  [TearDown] / [OneTimeTearDown]
}
