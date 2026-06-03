import { logoutAction } from "../model/logout-action";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="text-sm text-black/60 hover:text-black"
      >
        Выйти
      </button>
    </form>
  );
}
