import styles from "./navbar-element.module.css"

export default function NavbarElement({ children }) {
    return (
        <span className={styles.navbarElement}>{children}</span>
    );
}
