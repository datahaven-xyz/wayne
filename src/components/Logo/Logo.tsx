import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { useIsDark } from '@/hooks/useIsDark';
import dark from '@/images/logo-dark.svg';
import white from '@/images/logo-white.svg';

interface Props {
  width?: number | string;
  height?: number;
  withLink?: boolean;
  style?: CSSProperties;
  onClick?: () => void;
}

export function Logo({
  width = 140,
  height,
  withLink = true,
  style,
  onClick,
  // ...rest
}: Props) {
  const isDark = useIsDark();
  const img = (
    <Image
      // {...rest}
      src={isDark ? white : dark}
      alt={'DataHaven'}
      width={typeof width === 'number' ? width : 400}
      height={height}
      style={{
        width: typeof width === 'string' ? width : undefined,
        height: 'auto',
        ...style,
      }}
      priority
    />
  );

  if (!withLink) {
    return img;
  }

  return (
    <Link href={'/'} onClick={onClick}>
      {img}
    </Link>
  );
}
