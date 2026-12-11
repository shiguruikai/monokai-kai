/*
 * Block comment: https://example.com/docs
 */
package example;

import java.util.*;
import java.util.regex.Pattern;

/** Status of a {@link User}. */
enum Status {
    ACTIVE,
    /** @deprecated Use {@link #ACTIVE} instead. */
    @Deprecated
    LEGACY
}

/**
 * A type that can format a value.
 * @param <T> The type of the value.
 */
@FunctionalInterface
interface Printable<T> {
    /**
     * Formats a value.
     * @param value The value to format.
     * @return The formatted text.
     */
    String print(T value);
}

/** An immutable user record. */
record User(int id, String name, Status status) {}

abstract class Base {}

/**
 * Sample class for <b>Monokai Kai</b> with <i>italic</i> and {@code code} text.
 * @see <a href="https://example.com">example.com</a>
 */
public class Example<T> extends Base implements Printable<T> {
    public static final int MAX_COUNT = 0xff;
    public static final String VERSION = "1.2.3";
    static int count = 0;
    private final String name;

    public Example(String name) {
        this.name = name;
        count++;
    }

    @Override
    public String print(T value) {
        var pattern = Pattern.compile("^v?(\\d+)\\.[0-9a-z]+$", Pattern.CASE_INSENSITIVE);
        String label = pattern.matcher(VERSION).matches() ? "valid" : "invalid";
        return String.format("%s: %s (%s, %s)\n", this.name, value, label, 1.5e-3f);
    }

    /** @deprecated Use {@link #print(Object)} instead. */
    @Deprecated(since = "1.2.3")
    public void legacyPrint(T value) {
        System.out.println(print(value));
    }

    public static Example<User> create() {
        return new Example<>("Example".toLowerCase(Locale.ROOT));
    }

    public static void main(String[] args) {
        // Line comment: https://example.com
        var user = new User(1, "Kai", Status.ACTIVE);
        Example<User> example = create();
        for (int id : List.of(1, 2, 3).stream().filter(n -> n % 2 != 0).mapToInt(Integer::intValue).toArray()) {
            example.legacyPrint(new User(id, user.name(), user.status()));
        }
        System.out.println(Arrays.asList(user.status(), null, true, Math.max(MAX_COUNT, count)));
    }
}
