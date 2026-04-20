interface ErrorBannerProps {
  message: string;
}

export const ErrorBanner = ({ message }: ErrorBannerProps) => (
  <div className="rounded-3xl border border-rose-300 bg-rose-50 px-6 py-4 text-sm text-rose-800 dark:border-rose-600 dark:bg-rose-900/20 dark:text-rose-100">
    <strong className="font-semibold">Error:</strong> {message}
  </div>
);
