import React from 'react';
import './Typography.css';

const Typography = ({ 
  children, 
  variant = 'body1',
  component = 'p',
  className = '',
  color = 'textPrimary',
  align = 'left',
  ...props
}) => {
  const getComponent = () => {
    switch (variant) {
      case 'h1':
        return 'h1';
      case 'h2':
        return 'h2';
      case 'h3':
        return 'h3';
      case 'h4':
        return 'h4';
      case 'h5':
        return 'h5';
      case 'h6':
        return 'h6';
      case 'body1':
        return 'p';
      case 'body2':
        return 'p';
      case 'caption':
        return 'span';
      default:
        return 'p';
    }
  };

  const getTypographyClasses = () => {
    const classes = ['typography'];
    
    classes.push(`typography--${variant}`);
    
    if (color !== 'textPrimary') {
      classes.push(`typography--${color}`);
    }
    
    if (align !== 'left') {
      classes.push(`typography--${align}`);
    }
    
    if (className) {
      classes.push(className);
    }
    
    return classes.join(' ');
  };

  const Component = getComponent();

  return (
    <Component className={getTypographyClasses()} {...props}>
      {children}
    </Component>
  );
};

export default Typography;
