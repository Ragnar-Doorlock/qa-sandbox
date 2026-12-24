using DotNetEnv;

namespace QaSandbox.Tests.Config;

/// <summary>
/// Reads values from the shared .development.env file in the repo root
/// (the same file the TypeScript tests use). C# equivalent of process.env.X.
/// </summary>
public static class Env
{
    static Env()
    {
        // Walk up from the build output folder (bin/Debug/net11.0) until the .env file is found
        var dir = new DirectoryInfo(AppContext.BaseDirectory);
        while (dir != null && !File.Exists(Path.Combine(dir.FullName, ".development.env")))
        {
            dir = dir.Parent;
        }

        if (dir == null)
        {
            throw new FileNotFoundException(".development.env not found in any parent folder");
        }

        DotNetEnv.Env.Load(Path.Combine(dir.FullName, ".development.env"));
    }

    private static string Get(string key) =>
        Environment.GetEnvironmentVariable(key)
        ?? throw new InvalidOperationException($"Missing env variable: {key}");

    public static string Email => Get("EMAIL");
    public static string Password => Get("PASSWORD");
    public static string LandingPage => Get("LANDINGPAGE");
    public static string ProfilePage => Get("PROFILEPAGE");
    public static string ForgotPasswordPage => Get("FORGOTPASSWORD");
    public static string SummaryPage => Get("SUMMARYPAGE");
}
