import {useEffect, useState} from 'react';
import Modal from 'react-modal';
import PropTypes from 'prop-types';
import style from './PhotoModal.module.scss';

export const PhotoModal = ({photo, onClose, alt = 'Фотография паба'}) => {
  const [visiblePhoto, setVisiblePhoto] = useState(photo);
  const [isZoomed, setIsZoomed] = useState(false);
  const currentPhoto = photo || visiblePhoto;

  useEffect(() => {
    if (!photo) return;
    setVisiblePhoto(photo);
    setIsZoomed(false);
  }, [photo]);

  const handleAfterClose = () => {
    setVisiblePhoto(null);
    setIsZoomed(false);
  };

  return (
    <Modal
      isOpen={Boolean(photo)}
      onRequestClose={onClose}
      onAfterClose={handleAfterClose}
      closeTimeoutMS={300}
      contentLabel={alt}
      preventScroll
      className={{
        base: style.content,
        afterOpen: style.contentAfterOpen,
        beforeClose: style.contentBeforeClose,
      }}
      overlayClassName={{
        base: style.overlay,
        afterOpen: style.overlayAfterOpen,
        beforeClose: style.overlayBeforeClose,
      }}
      style={{
        overlay: {
          backgroundColor: 'rgba(3, 8, 7, 0.88)',
          zIndex: 1000,
        },
        content: {
          position: 'relative',
          inset: 'auto',
          border: 'none',
          borderRadius: 0,
          background: 'transparent',
          padding: 0,
          overflow: 'visible',
        },
      }}>
      {currentPhoto && (
        <>
          <img
            src={currentPhoto}
            alt={alt}
            className={isZoomed ?
              `${style.image} ${style.imageZoomed}` :
              style.image}
            onClick={() => setIsZoomed((zoomed) => !zoomed)} />
          <button
            type='button'
            className={style.closeButton}
            onClick={onClose}
            aria-label='Закрыть фотографию'>
            <svg
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.75'
              strokeLinecap='round'
              aria-hidden='true'>
              <path d='M6 6l12 12M18 6L6 18' />
            </svg>
          </button>
        </>
      )}
    </Modal>
  );
};

PhotoModal.propTypes = {
  photo: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  alt: PropTypes.string,
};
