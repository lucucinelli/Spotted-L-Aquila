import classNames from "classnames";

function Button({ children, success,  warning,  danger, nav, outline, secondary, rounded, primary, size = 'md',  academic,  community,  edit,  lostAndFound,  ...rest}) {
  const classes = classNames(
    rest.className, // a className passed from outside is kept
    "inline-flex items-center justify-center gap-2 rounded-full border font-semibold shadow-sm transition-all duration-150 hover:brightness-95 active:scale-[0.98] active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    {
      "min-h-11 px-5 text-sm": size !== 'sm',
      "min-h-8 px-3 text-xs": size === 'sm',
      // the border: always the colour of the purpose
      "border-blue-700": academic,
      "border-pink-500": community,
      "border-orange-400": lostAndFound,
      "border-white-900": edit,
      "border-yellow-400": warning,
      "border-green-500": success,
      "border-red-500": danger,
      // filled (the default): coloured background, white text
      "text-white": !outline,
      "bg-blue-700": academic,
      "bg-pink-500": community,
      "bg-white-900": edit || nav,
      "bg-green-500": success,
      "bg-orange-400": lostAndFound,
      "bg-yellow-400": warning,
      "bg-red-500": danger,
      // outline: white background, coloured text
      "bg-white": outline,
      "text-black-900": outline && nav,
      "text-blue-700": outline && (primary || academic),
      "text-pink-500": outline && community,
      "text-orange-500": outline && lostAndFound,
      "text-gray-900": outline && secondary,
      "text-green-500": outline && success,
      "text-yellow-400": outline && warning,
      "text-red-500": outline && danger,
      "rounded-full": rounded,
    },
  );

  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}

export default Button;