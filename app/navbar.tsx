import Link from "next/link";
import styles from "./navbar.module.css";

export default function NavBar()
{
    const navList = [
        {"href":"/","label":"Home|"},
        {"href":"/equipment","label":"Equipment|"},
        {"href":"/requestTracker","label":"Request Tracker|"}
    ]
    return (
        <nav className={styles.navbar}>
            <ul className={styles.list}>
                {
                    navList.map(function(nav)
                {
                    return(
                        <li key={nav.href}>
                            <Link href={nav.href}>
                            {nav.label}
                            </Link>
                            </li>
                    )
                })
                }
                </ul>
            </nav>
    )
}