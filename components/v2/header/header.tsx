import { Burger } from "../burger/burger";
import { UserControls } from "../button/user-controls/user-controls";
import { CatalogButton } from "../catalog-button/catalog-button";
import { Container } from "../container/container";
import { HeaderTopBanner } from "../header-top-banner/header-top-banner";
import { Logo } from "../logo/logo";
import { Search } from "../search/search";
import styles from './header.module.scss';


export function Header() {
    return (
        <header className={styles.root}>
            <HeaderTopBanner />
            <Container>
                <div className={styles.position}>
                    <Logo />
                    <div className={styles.controls}>
                        <CatalogButton />
                        <Search />
                    </div>
                    <UserControls />
                    <Burger />
                </div>
            </Container>
        </header>
    )
}
