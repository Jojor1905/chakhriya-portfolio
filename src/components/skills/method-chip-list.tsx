type MethodChipListProps = {
  methods: readonly string[];
};

export function MethodChipList({ methods }: MethodChipListProps) {
  return (
    <ul className="methods-list" aria-label="Methods and frameworks">
      {methods.map((method) => (
        <li className="method-chip" key={method}>
          {method}
        </li>
      ))}
    </ul>
  );
}
