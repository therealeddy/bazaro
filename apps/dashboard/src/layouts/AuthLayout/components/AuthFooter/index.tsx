import { Link } from 'react-router';

type AuthFooterProps = {
  question: string;
  linkLabel: string;
  to: string;
};

export function AuthFooter({ question, linkLabel, to }: AuthFooterProps) {
  return (
    <p className="mt-8 text-sm text-muted">
      {question}{' '}
      <Link
        to={to}
        className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {linkLabel}
      </Link>
    </p>
  );
}
