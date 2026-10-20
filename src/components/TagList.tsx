interface TagListProps {
  items: string[]
}

export function TagList({ items }: TagListProps) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  )
}
