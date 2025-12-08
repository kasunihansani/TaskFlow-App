import Header from "../components/Header/Header.tsx";
import Body from "../components/Body/Body.tsx";
import Footer from "../components/Footer/Footer.tsx";
import Styles from "./Home.module.scss";
function Home(){
    return (
        <div className={Styles.container}>
            <Header/>
            <Body />
            <Footer/>

        </div>

    )
}

export default Home;