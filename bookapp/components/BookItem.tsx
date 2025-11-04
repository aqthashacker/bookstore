type BookProps = {
  title: string;
  author: string;
};

export default function BookItem({ title, author }: BookProps) {
  return (
    <li>
      <strong>{title}</strong> by {author}
    </li>
  );
}
