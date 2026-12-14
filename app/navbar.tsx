
"use client";
import Link from "next/link";
import styles from "./navbar.module.css";
import { useSession, signOut } from "next-auth/react";

export default function NavBar()
{
    const { data: session, status } = useSession();
    const navList = [
        {"href":"/","label":"Home|"},
        {"href":"/equipment","label":"Equipment|"},
        {"href":"/requestTracker","label":"Request Tracker|"},
        {"href":"/newRequest","label":"Create a New Request|"},
        {"href":"/staff","label":"Staff|"},
        {"href":"/coordinator","label":"Co-Ordinator|"},
        {"href":"/login","label":"Login|"},
        {"href":"/logout","label":"Logout"}
    ];
    function handleLogOut()
    {
        console.log("Handle logout");
    }
    return (
        <nav className={styles.navbar}>
            <ul className={styles.list}>
                {
                    navList.map(function(nav)
                    {
                        
                        if(nav["href"]==="/login" && session && status==="authenticated")
                        {
                            return;
                        }
                        if(nav["href"]==="/staff" && session && session.user.accessLevel!="member")
                        {
                           return;
                        }
                         if(nav["href"]==="/staff" && !session)
                        {
                            return;
                        }
                        
                        if(nav["href"]==="/coordinator" && session && session.user.accessLevel!="admin")
                        {
                            return;
                        }
                        if(nav["href"]==="/coordinator" && !session)
                        {
                            return;
                        }

                        if(nav["href"]==="/logout" && session && status==="authenticated")
                        {
                            return <button onClick={() => signOut({ callbackUrl: "/" })}>Log out</button>;
                        }
                        if(nav["href"]==="/logout")
                        {
                            return;
                        }
                          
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