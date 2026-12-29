
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Brand from "./Brand";
import "./Header.css";

const navigation = [
  { label: "Home", to: "/" },
  {
    label: "Portfolio",
    to: "/portfolio",
    children: [
      {
        label: "Portfolio",
        to: "/portfolio",
      },
      {
        label: "Congress Stands",
        to: "/portfolio/congress-stands",
      },
    ],
  },
  { label: "Projects", to: "/projects" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  const portfolioRef = useRef(null);
  const portfolioToggleRef = useRef(null);
  const { pathname } = useLocation();

  // Close menus after navigation.
  useEffect(() => {
    setOpen(false);
    setPortfolioOpen(false);
  }, [pathname]);

  // Close menus with Escape.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (portfolioOpen) {
          setPortfolioOpen(false);
          portfolioToggleRef.current?.focus();
        } else {
          setOpen(false);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [portfolioOpen]);

  // Reset menus when switching between desktop and mobile.
  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");

    const onBreakpointChange = () => {
      setOpen(false);
      setPortfolioOpen(false);
    };

    media.addEventListener("change", onBreakpointChange);

    return () => {
      media.removeEventListener("change", onBreakpointChange);
    };
  }, []);

  // Close the submenu when clicking outside.
  useEffect(() => {
    const onPointerDown = (event) => {
      if (!portfolioRef.current?.contains(event.target)) {
        setPortfolioOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const closeMenus = () => {
    setOpen(false);
    setPortfolioOpen(false);
  };

  return (
    <header className="kg-header">
      <div className="kg-container kg-header__inner">
        <Brand />

        <button
          type="button"
          className={`kg-header__toggle${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="kg-navigation"
          aria-expanded={open}
          onClick={() => {
            setOpen((previous) => !previous);
            setPortfolioOpen(false);
          }}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="kg-navigation"
          className={`kg-header__nav${open ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <div className="kg-header__links">
            {navigation.map(({ label, to, children }) =>
              children ? (
                <div
                  key={to}
                  ref={portfolioRef}
                  className={`kg-header__dropdown${
                    portfolioOpen ? " is-open" : ""
                  }`}
                  onMouseEnter={() => {
                    if (
                      window.matchMedia(
                        "(min-width: 861px) and (hover: hover)"
                      ).matches
                    ) {
                      setPortfolioOpen(true);
                    }
                  }}
                  onMouseLeave={() => {
                    if (
                      window.matchMedia(
                        "(min-width: 861px) and (hover: hover)"
                      ).matches
                    ) {
                      setPortfolioOpen(false);
                    }
                  }}
                >
                  <div className="kg-header__dropdown-trigger">
                    <NavLink
                      to={to}
                      onClick={closeMenus}
                      className={({ isActive }) =>
                        `kg-header__link${isActive ? " is-active" : ""}`
                      }
                    >
                      {label}
                    </NavLink>

                    <button
                      ref={portfolioToggleRef}
                      type="button"
                      className="kg-header__dropdown-toggle"
                      aria-label="Toggle Portfolio submenu"
                      aria-expanded={portfolioOpen}
                      aria-controls="kg-portfolio-submenu"
                      onClick={() =>
                        setPortfolioOpen((previous) => !previous)
                      }
                    >
                      <KeyboardArrowDownIcon aria-hidden="true" />
                    </button>
                  </div>

                  <div
                    id="kg-portfolio-submenu"
                    className="kg-header__submenu"
                  >
                    {children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        onClick={closeMenus}
                        className={({ isActive }) =>
                          `kg-header__submenu-link${
                            isActive ? " is-active" : ""
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `kg-header__link${isActive ? " is-active" : ""}`
                  }
                >
                  {label}
                </NavLink>
              )
            )}
          </div>

          <a
            className="kg-button kg-button--gold kg-header__cta"
            href="mailto:info@k-g.gr?subject=Exhibition%20Stand%20Enquiry"
            onClick={closeMenus}
          >
            <span>Get in Touch</span>
            <ArrowRightAltIcon
              aria-hidden="true"
              fontSize="small"
            />
          </a>
        </nav>
      </div>
    </header>
  );
}
