'use client';
import { routes } from '@/helpers/constants';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './breadcrumbs.scss';
export default function Breadcrumbs({ custom, popular }: any) {
  const pathname = usePathname();

  return (
    <ul className="crumbs">
      <li className="item">
        <Link href={routes[0].href}>{routes[0].label}</Link>
      </li>
      {popular && (
        <li className="item">
          <Link href={`${popular.slug}`}>{popular.title}</Link>
        </li>
      )}
      {custom && custom.length === 1 && (
        <li className="item">
          <Link href={`/${custom[0].slug}`}>{custom[0].title}</Link>
        </li>
      )}
      {custom && custom.length === 2 && (
        <>
          <li className="item">
            <Link href={`/${custom[0].slug}`}>{custom[0].title}</Link>
          </li>
          <li className="item">
            <Link href={`/${custom[0].slug}/${custom[1].slug}`}>
              {custom[1].title}
            </Link>
          </li>
        </>
      )}
      {custom && custom.length === 3 && (
        <>
          <li className="item">
            <Link href={`/${custom[0].slug}`}>{custom[0].title}</Link>
          </li>
          <li className="item">
            <Link href={`/${custom[0].slug}/${custom[1].slug}`}>
              {custom[1].title}
            </Link>
          </li>
          <li className="item">
            <Link
              href={`/${custom[0].slug}/${custom[1].slug}/${custom[2].slug}`}
            >
              {custom[2].title}
            </Link>
          </li>
        </>
      )}
      {custom && custom.length === 4 && (
        <>
          <li className="item">
            <Link href={`/${custom[0].slug}`}>{custom[0].title}</Link>
          </li>
          <li className="item">
            <Link href={`/${custom[0].slug}/${custom[1].slug}`}>
              {custom[1].title}
            </Link>
          </li>
          <li className="item">
            <Link
              href={`/${custom[0].slug}/${custom[1].slug}/${custom[2].slug}`}
            >
              {custom[2].title}
            </Link>
          </li>
          <li className="item">
            <Link
              href={`/${custom[0].slug}/${custom[1].slug}/${custom[2].slug}/${custom[3].slug}`}
            >
              {custom[3].title}
            </Link>
          </li>
        </>
      )}
      {!popular && !custom && (
        <li className="item">
          <Link aria-disabled href={pathname}>
            {routes.find(el => el.href === pathname)?.label}
          </Link>
        </li>
      )}
    </ul>
  );
}
