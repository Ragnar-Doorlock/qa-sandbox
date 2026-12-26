namespace QaSandbox.Tests.Utils;

/// <summary>C# version of tests/utils/random.ts</summary>
public static class RandomHelper
{
    /// <summary>Returns one random item from the list.</summary>
    public static T RandomItem<T>(IReadOnlyList<T> items) =>
        items[Random.Shared.Next(items.Count)];

    /// <summary>
    /// Returns <paramref name="count"/> unique random items from the list.
    /// If count is omitted, returns a random number of items (from 1 to all).
    /// </summary>
    public static List<T> RandomItems<T>(IReadOnlyList<T> items, int? count = null)
    {
        var n = count ?? Random.Shared.Next(1, items.Count + 1);

        var shuffled = items.ToArray();      // copy, so the original list is not changed
        Random.Shared.Shuffle(shuffled);     // proper random shuffle, built into .NET
        return shuffled.Take(n).ToList();
    }
}
