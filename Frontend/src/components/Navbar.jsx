import { useCallback, useEffect, useRef, useState } from "react";
import { navbarStyles } from "../assets/dummyStyles.js";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import {
  SignedOut,
  SignOutButton,
  useAuth,
  useClerk,
  useUser,
} from "@clerk/clerk-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user } = useUser();
  const { getToken, isSignedIn } = useAuth();
  const clerk = useClerk();

  const navigate = useNavigate();
  const profileRef = useRef(null);
  const TOKEN_KEY = "token";

  // for token generation(meaning fetch and store also refresh if not found)
  const fetchAndStoreToken = useCallback(async () => {
    try {
      if (!getToken) {
        return null;
      }
      const token = await getToken().catch(() => null);
      if (token) {
        try {
          localStorage.setItem(TOKEN_KEY, token);
          console.log("Token fetched and stored:", token);
        } catch (error) {
          //ignore
        }
        return token;
      } else {
        console.warn("No token received from getToken");
        return null;
      }
    } catch (error) {
      return null;
    }
  }, [getToken]);

  //keep the local storage token in sync with the clerk auth state
  useEffect(() => {
    let mount = true;

    (async () => {
      if (isSignedIn) {
        const t = await fetchAndStoreToken({ template: "default" }).catch(
          () => null,
        );
        if (mount && !t) {
          await fetchAndStoreToken({ forceRefresh: true }).catch(() => null);
        }
      } else {
        try {
          localStorage.removeItem(TOKEN_KEY);
        } catch (error) {
          //ignore
        }
      }
    })();
    return () => {
      mount = false;
    };
  }, [isSignedIn, user, fetchAndStoreToken]);

  //after successful sign out
  useEffect(() => {
    if (isSignedIn) {
      const pathname = window.location.pathname || "/";
      if (
        pathname === "/login" ||
        pathname === "/signup" ||
        pathname === "/" ||
        pathname.startsWith("/auth")
      ) {
        navigate("/app/dashboard", { replace: true });
      }
    }
  });
  // Close profile popover on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (!profileRef.current) return;
      if (!profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    if (profileOpen) {
      document.addEventListener("mousedown", onDocClick);
      document.addEventListener("touchstart", onDocClick);
    }
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("touchstart", onDocClick);
    };
  }, [profileOpen]);
  //to open the sign in page
  const openSignIn = () => {
    try {
      if (clerk && typeof clerk.openSignIn === "function") {
        clerk.openSignIn();
      } else {
        navigate("/login");
      }
    } catch (error) {
      console.error("Error opening sign in page:", error);
      navigate("/login");
    }
  };

  const openSignUp = () => {
    try {
      if (clerk && typeof clerk.openSignUp === "function") {
        clerk.openSignUp();
      } else {
        navigate("/signup");
      }
    } catch (error) {
      console.error("Error opening sign up page:", error);
      navigate("/signup");
    }
  };
  return (
    <>
      <header className={navbarStyles.header}>
        <div className={navbarStyles.navbarContainer}>
          <nav className={navbarStyles.nav}>
            <div className={navbarStyles.logoSection}>
              <Link to="/" className={navbarStyles.logoLink}>
                <img
                  src={logo}
                  alt="AI Billing System Logo"
                  className={navbarStyles.logoImage}
                />
                <span className={navbarStyles.logoText}>AI Billing System</span>
              </Link>

              <div className={navbarStyles.desktopNav}>
                <a href="#features" className={navbarStyles.navLink}>
                  Features
                </a>
                <a href="#pricing" className={navbarStyles.navLinkInactive}>
                  Pricing
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className={navbarStyles.authSection}>
                <SignedOut>
                  <button
                    onClick={openSignIn}
                    className={navbarStyles.signInButton}
                    type="button"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={openSignUp}
                    className={navbarStyles.signUpButton}
                    type="button"
                  >
                    <div className={navbarStyles.signUpOverlay}></div>
                    <span className={navbarStyles.signUpText}>Get Started</span>
                    <svg
                      className={navbarStyles.signUpIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14m-7-7l7 7-7 7" />
                    </svg>
                  </button>
                </SignedOut>
              </div>
            </div>

            <div
              onClick={() => setOpen(!open)}
              className={navbarStyles.mobileMenuButton}
            >
              <div className={navbarStyles.mobileMenuIcon}>
                <span
                  className={`${navbarStyles.mobileMenuLine1} ${open ? navbarStyles.mobileMenuLine1Open : navbarStyles.mobileMenuLine1Closed}`}
                ></span>
                <span
                  className={`${navbarStyles.mobileMenuLine2} ${open ? navbarStyles.mobileMenuLine2Open : navbarStyles.mobileMenuLine2Closed}`}
                ></span>
                <span
                  className={`${navbarStyles.mobileMenuLine3} ${open ? navbarStyles.mobileMenuLine3Open : navbarStyles.mobileMenuLine3Closed}`}
                ></span>
              </div>
            </div>
          </nav>
        </div>
        <div
          className={`${open ? "block" : "hidden"} ${navbarStyles.mobileMenu}`}
        >
          <div className={navbarStyles.mobileMenuContainer}>
            <a href="#features" className={navbarStyles.mobileNavLink}>
              Features
            </a>
            <a href="#pricing" className={navbarStyles.mobileNavLink}>
              Pricing
            </a>

            <div className={navbarStyles.mobileAuthSection}>
              <SignedOut>
                <button
                  onClick={openSignIn}
                  className={navbarStyles.signInButton}
                  type="button"
                >
                  <span className={navbarStyles.signUpText}>Sign In</span>
                </button>
                <br />
                <button
                  onClick={openSignUp}
                  className={navbarStyles.signUpButton}
                  type="button"
                >
                  <div className={navbarStyles.signUpOverlay}></div>
                  <span className={navbarStyles.signUpText}>Get Started</span>
                  <svg
                    className={navbarStyles.signUpIcon}
                    viewBox="0 0 22 22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14m-7-7l7 7-7 7" />
                  </svg>
                </button>
              </SignedOut>
            </div>
          </div>
        </div>
      </header>
      ;
    </>
  );
};

export default Navbar;
