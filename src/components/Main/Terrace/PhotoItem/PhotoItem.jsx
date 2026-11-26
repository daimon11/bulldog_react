import PropTypes from 'prop-types';
import classNames from 'classnames';


import style from '../Terrace.module.scss';

import {Reveal} from '../../../../UI/Reveal';

export const PhotoItem = ({data, handleIndexPhoto, pos}) =>
  <Reveal as='picture' mode='block' delay={pos}>
    <source srcSet={data.imgAvif} type='image/avif' />
    <source srcSet={data.imgWebp} type='image/webp' />
    <img
      src={data.img}
      className={classNames(style.about__pic)}
      alt={data.desc || 'Фотография летней террасы паба'}
      onClick={() => handleIndexPhoto(pos)} />
  </Reveal>;

PhotoItem.propTypes = {
  data: PropTypes.object.isRequired,
  handleIndexPhoto: PropTypes.func.isRequired,
  pos: PropTypes.number.isRequired,
};
