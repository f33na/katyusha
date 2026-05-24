import { WithChilrden } from "@/shared/lib/props";

// С experimental.viewTransition: true Next.js сам вызывает document.startViewTransition()
// — анимация управляется через ::view-transition-* в root.css
export const PageTransition = ({ children }: WithChilrden) => {
    return <>{children}</>;
};
