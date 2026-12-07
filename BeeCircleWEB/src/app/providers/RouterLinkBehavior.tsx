import type { Ref } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type RouterLinkBehaviorProps = Omit<LinkProps, 'to'> & {
  href: LinkProps['to'];
  ref?: Ref<HTMLAnchorElement>;
};

/** MUI `LinkComponent` adapter: `href` on MUI buttons/list items navigates with React Router. */
export function RouterLinkBehavior({ href, ...props }: RouterLinkBehaviorProps) {
  return <Link to={href} {...props} />;
}
