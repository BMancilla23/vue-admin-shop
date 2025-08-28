import { addIcons } from 'oh-vue-icons';
import {
  BiBell,
  BiBox,
  BiChevronDown,
  BiGrid,
  BiMoon,
  BiSearch,
  BiShop,
  BiSun,
  BiThreeDots,
} from 'oh-vue-icons/icons/bi';
import {
  FaAngleLeft,
  FaAngleRight,
  FaBars,
  FaEllipsisH,
  FaPlus,
  FaRegularUserCircle,
} from 'oh-vue-icons/icons/fa';
import { HiChevronDown, HiChevronLeft, HiChevronRight } from 'oh-vue-icons/icons/hi';

import { IoCloseOutline, IoSettingsOutline } from 'oh-vue-icons/icons/io';
import { LaShoppingBagSolid } from 'oh-vue-icons/icons/la';
import { MdContactsupportOutlined } from 'oh-vue-icons/icons/md';
import { RiLoader4Line, RiLogoutBoxLine } from 'oh-vue-icons/icons/ri';

export function registerIcons() {
  addIcons(
    FaAngleLeft,
    FaAngleRight,
    HiChevronLeft,
    HiChevronDown,
    HiChevronRight,
    LaShoppingBagSolid,
    BiSearch,
    BiGrid,
    BiBox,
    BiShop,
    BiChevronDown,
    FaBars,
    FaEllipsisH,
    IoCloseOutline,
    BiThreeDots,
    BiSun,
    BiMoon,
    BiBell,
    FaRegularUserCircle,
    IoSettingsOutline,
    MdContactsupportOutlined,
    RiLogoutBoxLine,
    BiSearch,
    RiLoader4Line,
    FaPlus,
  );
}
