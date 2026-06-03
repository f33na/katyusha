import { Button } from "@/shared/ui";
import { logoutAction } from "../model/logout-action";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <Button type="submit" variant="secondary" size="sm">
        Выйти
      </Button>
    </form>
  );
}
