import classNames from "classnames";

function Button({
  children,
  primary,
  secondary,
  success,
  warning,
  danger,
  outline,
  rounded,
  size = 'md',
  academic,
  community,
  edit,
  lostAndFound,
  ...rest
}) {
  const classes = classNames(
    rest.className, // a className passed from outside is kept
    "inline-flex items-center justify-center gap-2 rounded-full border font-semibold shadow-sm transition-all duration-150 hover:brightness-95 active:scale-[0.98] active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    {
      "min-h-11 px-5 text-sm": size !== 'sm',
      "min-h-8 px-3 text-xs": size === 'sm',
      // the border: always the colour of the purpose
      "border-blue-500": academic,
      "border-pink-500": community,
      "border-white-900": edit,
      "border-green-500": success,
      "border-orange-400": lostAndFound,
      "border-red-500": danger,
      // filled (the default): coloured background, white text
      "text-white": !outline,
      "bg-blue-500": academic,
      "bg-pink-500": community,
      "bg-gray-900": edit,
      "bg-green-500": success,
      "bg-orange-400": lostAndFound,
      "bg-yellow-400": warning,
      "bg-red-500": danger,
/*       // outline: white background, coloured text
      "bg-white": outline,
      "text-blue-500": outline && (primary || academic),
      "text-pink-500": outline && community,
      "text-gray-900": outline && secondary,
      "text-green-500": outline && success,
      "text-yellow-400": outline && warning,
      "text-red-500": outline && danger,
      "rounded-full": rounded, */
    },
  );

  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}

export default Button;