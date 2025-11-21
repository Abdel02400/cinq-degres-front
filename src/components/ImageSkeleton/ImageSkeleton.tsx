import { type ReactElement, useRef } from 'react';
import { assets } from '@utils/utils';

type Props = {
  imageSrc: string;
  imageAlt: string;
  externalSrc?: boolean;
};

function ImageSkeleton({ imageSrc, imageAlt, externalSrc = false }: Props): ReactElement {
  const divRef = useRef<HTMLDivElement | null>(null);

  const handleLoaded = () => divRef.current?.classList.add('image__is-loaded');

  return (
    <div ref={divRef} className='image-skeleton'>
      <img
        onLoad={handleLoaded}
        src={externalSrc ? imageSrc : assets(imageSrc)}
        alt={imageAlt}
        draggable={false}
      />
    </div>
  );
}

export default ImageSkeleton;
