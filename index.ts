/**
 * A Map that returns a default value when a key is not found.
 */

export class DefaultMap<K, V> extends Map<K, V> {
  private defaultValue: V;

  /**
   *@param defaultValue The value to return if a key does not exist.
   *@param entries Optional initial entries (like a standard Map).
   */
  constructor(defaultValue: V, entries?: Iterable<readonly [K, V]> | null) {
    // Pass the entries to the base Map constructor
    super(entries);
    this.defaultValue = defaultValue;
  }

  /**
   * Returns the value associated to the input key.
   * If the key does not exist, returns the defaultValue provided in the constructor.
   */
  override get(key: K): V {
    if (this.has(key)) {
      return super.get(key) as V;
    }
    return this.defaultValue;
  }
}

export default DefaultMap;
