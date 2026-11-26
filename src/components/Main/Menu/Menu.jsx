import style from './Menu.module.scss';

import {menuList} from './MenuList';

import {
  MenuItem
} from './MenuItem/MenuItem';

import {Reveal} from '../../../UI/Reveal';

export const Menu = () => (
  <article
    className={style.menu}
    id='menu'>
    <div className='container'>
      <Reveal as='h2' className='title_size_2'>Меню</Reveal>

      <ul className={style.menu__list}>

        {menuList.map(item => <MenuItem data={item} key={item.name} />)}

      </ul>
    </div>
  </article>
);

