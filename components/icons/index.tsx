import { Instagram } from './instagram';
import { Telegram } from './telegram';
import { Whatsap } from './whatsap';
import { Arrow } from './arrow';
import { Cart } from './cart';
import { User } from './user';
import { Orders } from './orders';
import { ShopingBag } from './shoping-bag';
import { Logo } from './logo';
import { Qlixmed } from './qlixmed';
import { Catalog } from './catalog';
import { Search } from './search';
import { Close } from './close';
import { Home } from './home';
import { MobileCatalog } from './mobile-catalog';
import { Info } from './info';
import { Trash } from './trash';
import { Plus } from './plus';

const icons = {
  Whatsap,
  Telegram,
  Instagram,
  Arrow,
  Close,
  Cart,
  User,
  Orders,
  ShopingBag,
  Logo,
  Qlixmed,
  Catalog,
  Search,
  Home,
  MobileCatalog,
  Info,
  Trash,
  Plus
};

export type IIcons = keyof typeof icons;

export function Icon({
  name,
  className,
  onClick,
}: {
  name: IIcons;
  className?: string;
  onClick?: () => void;
}) {
  const Result = icons[name];
  return (
    <div className={className} style={{ display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClick}>
      <Result />
    </div>
  );
}
