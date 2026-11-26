import style from './Stocks.module.scss';

import {Reveal} from '../../../UI/Reveal';


export const Stocks = () => <article className={style.stocks}>
  <div className='container'>
    <h2 className='visually-hidden'>Акции</h2>

    <div
      className={style.stocks__wrapper}>

      <ul
        className={style.stocks__list_left}>
        <Reveal as='li' mode='block'
          className={style.stocks__item}>
          <p
            className={style.stocks__item_title}>
            Бизнес-обеды
          </p>
          <p
            className={style.stocks__item_text}>
            с 12.00 до 16.00
          </p>
        </Reveal>

        <Reveal as='li' mode='block' delay={1}
          className={style.stocks__item}>
          <p
            className={style.stocks__item_title}>
            Доставка<br></br>и Take away - 10%
          </p>
          <span className={style.stocks__item_subtext}>тел. 600-333</span>
          <p
            className={style.stocks__item_text}>с 12.00 до 23.00
          </p>
        </Reveal>

        <Reveal as='li' mode='block' delay={2}
          className={style.stocks__item}>
          <p
            className={style.stocks__item_title}>
            День рождения -10%
          </p>
          <p
            className={style.stocks__item_text}>
            скидка от 30000 ₽
          </p>
        </Reveal>

        <Reveal as='li' mode='block' delay={3}
          className={style.stocks__item}>
          <p
            className={style.stocks__item_title}>
            Подарочные сертификаты
          </p>
        </Reveal>
      </ul>

      <ul
        className={style.stocks__list_right}>
        <Reveal as='li' mode='block'
          className={`${style['stocks__item']} 
            ${style['stocks__item--gap']}`}>
          <p
            className={`${style.stocks__item_title} 
              ${style['stocks__item_title--mb']}`}>
            Корпоративы
          </p>
          <p
            className={`${style.stocks__item_title}
              ${style['stocks__item_title--mb']}`}>
            Банкеты
          </p>
          <p
            className={style.stocks__item_title}>
            Закрытые Мероприятия
          </p>
          <p
            className={style.stocks__item_text}>
            по предварительной брони
          </p>
        </Reveal>

        <Reveal as='li' mode='block' delay={1}
          className={style.stocks__item}>
          <p
            className={style.stocks__item_title}>
            Спортивные трансляции
          </p>
        </Reveal>

        <Reveal as='li' mode='block' delay={2}
          className={style.stocks__item}>
          <p
            className={style.stocks__item_title}>
            Самый большой ассортимент напитков
          </p>
        </Reveal>
      </ul>
    </div>
  </div>
</article>;

