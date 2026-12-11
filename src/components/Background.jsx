export const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-40 left-0 h-30 w-20 rounded-r-full bg-accent/50 dark:bg-accent/30 blur-2xl" />
      <div className="absolute top-90 right-0 h-20 w-10 rounded-l-full bg-accent/50 dark:bg-accent/30 blur-2xl" />
    </div>
  );
};
