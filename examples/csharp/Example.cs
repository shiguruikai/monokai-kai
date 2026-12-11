/*
 * Block comment: https://example.com/docs
 */
using System;
using System.Text.RegularExpressions;

namespace MonokaiKai;

/// <summary>Status of a <see cref="User"/>.</summary>
public enum Status
{
  Active,
  /// <summary>Use <see cref="Active"/> instead.</summary>
  [Obsolete("Use Active instead.")]
  Legacy,
}

/// <summary>A type that can format a value.</summary>
/// <typeparam name="T">The type of the value.</typeparam>
public interface IPrintable<T>
{
  /// <summary>Formats a value.</summary>
  /// <param name="value">The value to format.</param>
  /// <returns>The formatted text.</returns>
  string Print(T value);
}

/// <summary>An immutable user record.</summary>
public record User(int Id, string Name, Status? Status);

public abstract class Base { }

/// <summary>Sample class for <b>Monokai Kai</b> with <i>italic</i> and <c>code</c> text.</summary>
/// <seealso href="https://example.com"/>
public sealed class Example<T> : Base, IPrintable<T>
{
  public const int MaxCount = 0xff;
  public const string Version = "1.2.3";
  public static int Count { get; private set; }
  private readonly string name;

  public Example(string name)
  {
    this.name = name;
    Count++;
  }

  public string Print(T value)
  {
    var pattern = new Regex(@"^v?(\d+)\.[0-9a-z]+$", RegexOptions.IgnoreCase);
    var label = pattern.IsMatch(Version) ? "valid" : "invalid";
    return $"{this.name}: {value} ({label}, {1.5e-3f})\n";
  }

  /// <summary>Prints a value.</summary>
  [Obsolete("Use Print instead.")]
  public void LegacyPrint(T value) => Console.WriteLine(Print(value));

  public static Example<User> Create() => new("Example".ToLowerInvariant());
}

public static class Program
{
  public static void Main()
  {
    // Line comment: https://example.com
    var user = new User(1, "Kai", Status.Active);
    var example = Example<User>.Create();
    foreach (var id in Array.FindAll(new[] { 1, 2, 3 }, n => n % 2 != 0))
    {
      example.LegacyPrint(user with { Id = id });
    }
    Console.WriteLine(string.Join(" ", user.Status, null, true, Math.Max(Example<User>.MaxCount, Example<User>.Count)));
  }
}
