import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs";
import { Container } from "@/components/v2/container/container";
import { Main } from "@/components/v2/main/main";
import { server_fetcher } from "@/helpers/server-fetcher";
import styles from './page.module.scss'
import { ProductCard } from "@/components/product-card/product-card";
import { Pagination } from "@/components/pagination/pagination";
import { IMeta, IProduct } from "@/types";
import { Section } from "@/components/section/section";
import { Suspense } from "react";

export const dynamic = 'force-dynamic'

export default async function Omega({ params: { page } }: any) {
    const { data, meta }: { data: IProduct[], meta: IMeta } = await fetch(`${process.env.NEXT_PUBLIC_API_URL}v1/seller/126/products?page=${page}`).then(res => res.json());
    return <Main>
        <Container>
            <Breadcrumbs custom={[{ slug: "omega", title: "Товары для стоматологии" }]} />
            <Section title={"Товары для стоматологии"} h1 />
            <div className={styles.products}>
                {data &&
                    data.map((product: any) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
            </div>
            <Suspense fallback="...">
                <Pagination slug='/omega' currentPage={page} pageCount={Math.ceil(meta.total / 15)} />
            </Suspense>
        </Container>
    </Main>
}