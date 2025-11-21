import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import ReactDOM from 'react-dom';
import { getOffsetTop } from '@utils/utils';

interface Props {
  content: string | ReactNode;
  children: ReactNode;
}

function Tooltip(props: Props) {
  const { content, children } = props;
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const tooltipTextRef = useRef<HTMLDivElement | null>(null);
  const tooltipRef = useRef<HTMLSpanElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const clickAwayListener = (event: MouseEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
        handleMouseLeave();
      }
    };
    document.body.addEventListener('click', clickAwayListener, true);

    return () => {
      document.body.removeEventListener('click', clickAwayListener, true);
    };
  }, []);

  useEffect(() => {
    if (!tooltipTextRef.current) return;

    const rect = tooltipRef.current!.getBoundingClientRect();
    const [centerX, centerY] = [
      rect.x + (rect.right - rect.x) / 2,
      getOffsetTop(tooltipRef.current!),
    ];
    let positionX = centerX - tooltipTextRef.current.offsetWidth / 2;

    let positionY = centerY - tooltipTextRef.current!.offsetHeight + 8;

    const showToBottom = rect.top - 16 < window.innerHeight / 2;
    if (showToBottom) positionY = centerY + 16;

    if (centerX + tooltipTextRef.current.offsetWidth / 2 > document.body.offsetWidth - 16) {
      positionX = document.body.offsetWidth - 16 - tooltipTextRef.current.offsetWidth;
    }

    if (positionX < 16) {
      positionX = 16;
    }

    tooltipTextRef.current!.style.top = `${positionY}px`;
    tooltipTextRef.current!.style.left = `${positionX}px`;
    document.documentElement.style.setProperty(
      '--tooltip-left-position',
      `${centerX - (positionX + 10)}px`,
    );

    setTimeout(() => {
      tooltipTextRef.current!.classList.add('tooltip__text--open');
      if (showToBottom) tooltipTextRef.current!.classList.add('tooltip__text--bottom');
      else tooltipTextRef.current!.classList.add('tooltip__text--top');
    }, 10);
  }, [tooltipOpen]);

  const handleTouch = (event: TouchEvent<HTMLSpanElement>) => {
    event.stopPropagation();
    event.preventDefault();
    setTooltipOpen(true);
  };

  const handleMouseEnter = () => {
    // parfois un mouseleave est trigger puis directement un mouseenter
    // le clear timeout permet d'éviter que le tooltip soit masqué alors qu'il y
    // a bien eu un mouseenter
    if (timeoutRef.current !== undefined) clearTimeout(timeoutRef.current);
    setTooltipOpen(true);
  };

  const handleMouseLeave = () => {
    if (tooltipTextRef.current) {
      tooltipTextRef.current!.classList.remove('tooltip__text--open');
      tooltipTextRef.current!.classList.remove('tooltip__text--bottom');
      tooltipTextRef.current!.classList.remove('tooltip__text--top');
      timeoutRef.current = setTimeout(() => {
        setTooltipOpen(false);
      }, 200);
    }
  };

  return (
    <span
      className={`tooltip${tooltipOpen ? ' tooltip--open' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchEnd={handleTouch}
      ref={tooltipRef}
    >
      {children}
      {/* Note : createPortal crée un enfant dans une autre partie du DOM, mais il est tjr considéré */}
      {/* comme élement enfant du parent, donc impacté par ces events. */}
      {/* Ici, c'est util pour les mouseEnter & mouseLeave qui permettent de garder le tooltip */}
      {/* ouvert quand on survole le contenu mais c'est bloquant au niveau du touchEnd en mobile */}
      {/* car les liens dans le contenu sont bloqués par le preventDefault du span tooltip (qui est util dans le cas */}
      {/* ou le tooltip est dans un label pour éviter de trigger l'input) */}
      {/* Par conséquent on doit ajouter, touchEnd => stopPropagation() sur la div container du tooltip pour fix ce problème. */}
      {/* Plus de détails sur cette longue issue : https://github.com/facebook/react/issues/11387 */}
      {tooltipOpen &&
        ReactDOM.createPortal(
          <div
            className='tooltip__text'
            ref={tooltipTextRef}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            {typeof content === 'string' ? (
              <span dangerouslySetInnerHTML={{ __html: content }} />
            ) : (
              <span>{content}</span>
            )}
          </div>,
          document.body,
        )}
    </span>
  );
}

export default Tooltip;
