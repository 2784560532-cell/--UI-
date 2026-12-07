import { NavLink } from "react-router-dom";
import { assetPaths } from "../data/works.js";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink className="brand" to="/" aria-label="菜心设计铺首页">
          <img src={assetPaths.logo} alt="菜心设计铺" />
        </NavLink>
        <nav className="site-nav" aria-label="主导航">
          <NavLink
            className={({ isActive }) => `site-nav__link${isActive ? " is-active" : ""}`}
            end
            to="/"
          >
            作品展示
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
