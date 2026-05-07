function PageHeader({ eyebrow, title, description, action }) {
  return <header className="mb-5 flex items-start justify-between gap-4">
      <div className="min-w-0">
        {eyebrow ? <p className="mb-1 text-xs font-semibold uppercase text-primary-300">{eyebrow}</p> : null}
        <h1 className="text-2xl font-bold tracking-normal text-white sm:text-3xl">{title}</h1>
        {description ? <p className="mt-1 max-w-xl text-sm leading-6 text-dark-400">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>;
}
export {
  PageHeader
};
