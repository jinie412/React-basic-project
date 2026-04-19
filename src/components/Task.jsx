export default function Task(props) {
  const { title, status } = props;
  return (
    <div>
      <p>{title}</p>
      <p>{status}</p>
    </div>
  );
}
