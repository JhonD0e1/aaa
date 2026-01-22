declare namespace JSX {
  interface IntrinsicElements {
    'iconify-icon': {
      icon?: string;
      width?: string | number;
      height?: string | number;
      className?: string;
      style?: React.CSSProperties;
    };
  }
}
