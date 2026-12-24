using Microsoft.Playwright;
using static Microsoft.Playwright.Assertions;

namespace QaSandbox.Tests.PageObjects;

/// <summary>C# version of base.page.ts</summary>
public abstract class BasePage
{
    public IPage Page { get; }

    /// <summary>The element that proves this page is loaded. Every child class must provide it.</summary>
    public abstract ILocator Root { get; }

    protected BasePage(IPage page)
    {
        Page = page;
    }

    public async Task ExpectLoadedAsync()
    {
        await Expect(Root).ToBeVisibleAsync();
    }
}
