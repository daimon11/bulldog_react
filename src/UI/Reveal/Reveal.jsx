import {useEffect, useRef} from 'react';
import PropTypes from 'prop-types';
import style from './Reveal.module.scss';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const LINE_STEP = 50;

const splitIntoLines = (element) => {
  if (element.dataset.revealSplit) return;

  const text = element.textContent;
  if (!text.trim()) return;

  const words = [];
  element.textContent = '';

  text.split(/(\s+)/).forEach((part) => {
    if (!part) return;

    if (/^\s+$/.test(part)) {
      element.appendChild(document.createTextNode(part));
      return;
    }

    const word = document.createElement('span');
    word.className = style.word;
    word.textContent = part;
    element.appendChild(word);
    words.push(word);
  });

  const lines = [];
  let previousTop = null;

  words.forEach((word) => {
    const top = Math.round(word.getBoundingClientRect().top);

    if (previousTop === null || top > previousTop + 2) {
      lines.push([]);
      previousTop = top;
    }

    lines[lines.length - 1].push(word);
  });

  lines.forEach((line, index) => {
    line.forEach((word) => {
      word.style.setProperty(
        '--reveal-line-delay',
        `${index * LINE_STEP}ms`
      );
    });
  });

  element.dataset.revealSplit = 'true';
};

export const Reveal = ({
  as: As = 'p',
  className,
  children,
  mode = 'text',
  delay = 0,
  ...rest
}) => {
  const ref = useRef(null);
  const isText = mode === 'text';

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      element.dataset.reveal = isText ? 'lines' : 'in';
      return;
    }

    element.style.setProperty('--reveal-delay', `${delay * 70}ms`);
    element.dataset.reveal = 'wait';

    const visibleState = isText ? 'lines' : 'in';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          element.dataset.reveal = visibleState;
          observer.unobserve(element);
        });
      },
      {threshold: 0.1, rootMargin: '0px 0px -10% 0px'}
    );

    let cancelled = false;

    const start = () => {
      if (cancelled) return;
      if (isText) splitIntoLines(element);
      observer.observe(element);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
    } else {
      requestAnimationFrame(start);
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [isText, delay]);

  const classes = [style.reveal, className].filter(Boolean).join(' ');

  return (
    <As ref={ref} className={classes} {...rest}>
      {children}
    </As>
  );
};

Reveal.propTypes = {
  as: PropTypes.elementType,
  className: PropTypes.string,
  children: PropTypes.node,
  mode: PropTypes.oneOf(['text', 'block']),
  delay: PropTypes.number,
};
