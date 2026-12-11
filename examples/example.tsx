import { useState } from "react";
import { Status, type User } from "./example";

interface UserListProps {
  users: readonly User[];
  title?: string;
}

/** Renders a list of users. */
export function UserList({ users, title = "Users" }: UserListProps) {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <>
      <h2 className="card__title" aria-live="polite">{title}</h2>
      <ul id="app" data-count={users.length}>
        {users.map((user) => (
          <li key={user.id} onClick={() => setSelected(user.id)}>
            {user.name}
            {user.status === Status.Active && <Badge {...user} />}
          </li>
        ))}
      </ul>
      {selected !== null ? <p>Selected: {selected}</p> : <hr />}
    </>
  );
}

function Badge({ name }: User) {
  return <span className="badge">{name.toUpperCase()}</span>;
}
