"use client"
import styles from "./dashboard.module.css"
import { useRouter } from "next/navigation"
export default function Dashboard() {

    const router = useRouter()
    const logout = () => {
        alert("successfully logout")
        setTimeout(() => {
            router.push("/login")
        }, 2000);
    }

    return (
        <div  className={styles.main}>
            <div  className={styles.navber} >
                <h1  className={styles.logo} >dashboard</h1>
                <div   className={styles.points}>
                    <li>home</li>
                    <li>about</li>
                    <li>scroll</li> 
                     </div>
            </div>


            <button onClick={logout} >logout</button>
        </div>
    )
}
